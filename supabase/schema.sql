-- Run once in Supabase → SQL Editor
create table profiles(id uuid primary key references auth.users on delete cascade, username text unique, display_name text, bio text, avatar_url text, role text not null default 'user', created_at timestamptz default now());
create table videos(id uuid primary key default gen_random_uuid(), author_id uuid references profiles on delete cascade, title text not null, description text default '', video_path text not null, thumb_path text, status text not null default 'draft' check(status in('draft','public','private')), featured boolean default false, views int default 0, likes int default 0, created_at timestamptz default now(), published_at timestamptz);
create table posts(id uuid primary key default gen_random_uuid(), author_id uuid references profiles on delete cascade, title text not null, body text not null default '', image_path text, status text not null default 'draft' check(status in('draft','public','private')), views int default 0, likes int default 0, created_at timestamptz default now(), published_at timestamptz);
create table likes(id bigserial primary key, kind text check(kind in('video','post')), item_id uuid not null, visitor text not null, created_at timestamptz default now(), unique(kind,item_id,visitor));
create table views(id bigserial primary key, kind text check(kind in('video','post')), item_id uuid not null, visitor text not null, created_at timestamptz default now());
create table comments(id uuid primary key default gen_random_uuid(), kind text check(kind in('video','post')), item_id uuid not null, author_id uuid references profiles on delete cascade, body text not null check(length(body) between 1 and 2000), created_at timestamptz default now());
create index on videos(status,published_at desc); create index on posts(status,published_at desc); create index on views(kind,item_id,visitor,created_at);

create function is_admin() returns boolean language sql stable security definer set search_path=public as $$ select exists(select 1 from profiles where id=auth.uid() and role='admin') $$;
create function handle_new_user() returns trigger language plpgsql security definer set search_path=public as $$ begin insert into profiles(id,username,display_name) values(new.id,split_part(new.email,'@',1),split_part(new.email,'@',1)); return new; end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function handle_new_user();

alter table profiles enable row level security; alter table videos enable row level security; alter table posts enable row level security;
alter table likes enable row level security; alter table views enable row level security; alter table comments enable row level security;
create policy "profiles read" on profiles for select using (true);
create policy "profiles admin write" on profiles for update using (is_admin());
create policy "videos read" on videos for select using (status='public' or is_admin());
create policy "videos admin" on videos for all using (is_admin()) with check (is_admin());
create policy "posts read" on posts for select using (status='public' or is_admin());
create policy "posts admin" on posts for all using (is_admin()) with check (is_admin());
create policy "likes admin read" on likes for select using (is_admin());
create policy "views admin read" on views for select using (is_admin());
create policy "comments read" on comments for select using (true);
create policy "comments insert own" on comments for insert to authenticated with check (author_id=auth.uid());
create policy "comments delete" on comments for delete using (author_id=auth.uid() or is_admin());

-- Visitors like and view only through these checked functions, never by writing tables directly.
create function toggle_like(p_kind text,p_id uuid,p_visitor text) returns json language plpgsql security definer set search_path=public as $$
declare n int; liked boolean;
begin
  if length(p_visitor)<20 then raise exception 'invalid visitor'; end if;
  if p_kind='video' then perform 1 from videos where id=p_id and status='public';
  elsif p_kind='post' then perform 1 from posts where id=p_id and status='public';
  else raise exception 'invalid kind'; end if;
  if not found then raise exception 'not found'; end if;
  delete from likes where kind=p_kind and item_id=p_id and visitor=p_visitor;
  liked := not found;
  if liked then insert into likes(kind,item_id,visitor) values(p_kind,p_id,p_visitor); end if;
  if p_kind='video' then update videos set likes=greatest(likes+case when liked then 1 else -1 end,0) where id=p_id returning likes into n;
  else update posts set likes=greatest(likes+case when liked then 1 else -1 end,0) where id=p_id returning likes into n; end if;
  return json_build_object('likes',n,'liked',liked);
end $$;
create function record_view(p_kind text,p_id uuid,p_visitor text) returns void language plpgsql security definer set search_path=public as $$
begin
  if p_kind not in('video','post') or length(p_visitor)<20 then return; end if;
  if exists(select 1 from views where kind=p_kind and item_id=p_id and visitor=p_visitor and created_at>now()-interval '6 hours') then return; end if;
  if p_kind='video' then update videos set views=views+1 where id=p_id and status='public';
  else update posts set views=views+1 where id=p_id and status='public'; end if;
  if found then insert into views(kind,item_id,visitor) values(p_kind,p_id,p_visitor); end if;
end $$;

insert into storage.buckets(id,name,public) values('media','media',true) on conflict do nothing;
create policy "media read" on storage.objects for select using (bucket_id='media');
create policy "media admin insert" on storage.objects for insert with check (bucket_id='media' and public.is_admin());
create policy "media admin update" on storage.objects for update using (bucket_id='media' and public.is_admin());
create policy "media admin delete" on storage.objects for delete using (bucket_id='media' and public.is_admin());
