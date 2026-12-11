import { notFound } from 'next/navigation'
import { server } from '@/lib/server'
import { media } from '@/lib/sb'
import { VideoCard, PostRow, Section, Empty } from '@/components/Cards'
export default async function Profile({ params }: { params: { username: string } }) {
  const sb = server()
  const { data: u } = await sb.from('profiles').select('*').eq('username', params.username).maybeSingle(); if (!u) notFound()
  const [{ data: v }, { data: p }] = await Promise.all([
    sb.from('videos').select('*').eq('author_id', u.id).eq('status', 'public').order('published_at', { ascending: false }),
    sb.from('posts').select('*').eq('author_id', u.id).eq('status', 'public').order('published_at', { ascending: false })])
  return <div className="wrap pt-12"><div className="flex items-center gap-5">
    <div className="h-20 w-20 overflow-hidden rounded-full bg-raise">{u.avatar_url && <img src={u.avatar_url.startsWith('http') ? u.avatar_url : media(u.avatar_url)} alt="" className="h-full w-full object-cover" />}</div>
    <div><h1 className="text-3xl font-extrabold tracking-tight">{u.display_name}</h1><p className="text-mute">@{u.username}, {v?.length ?? 0} videos, {p?.length ?? 0} posts</p></div></div>
    {u.bio && <p className="mt-5 max-w-prose text-paper/85">{u.bio}</p>}
    <Section title="Videos">{v?.length ? <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">{v.map((x) => <VideoCard key={x.id} v={x} />)}</div> : <Empty text="No videos yet." />}</Section>
    <Section title="Posts">{p?.length ? p.map((x) => <PostRow key={x.id} p={x} />) : <Empty text="No posts yet." />}</Section></div>
}
