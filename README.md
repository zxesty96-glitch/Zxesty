# ZXESTY

Next.js 14 + Supabase (Postgres, Auth, Storage).

## Setup
1. Create a project at supabase.com. In SQL Editor, run `supabase/schema.sql`.
2. Authentication → Providers → Email: keep enabled, and turn **off** "Allow new users to sign up" after step 3.
3. Authentication → Users → Add user (your email + strong password). Then in SQL Editor:
   `update profiles set role='admin', username='zxesty', display_name='ZXESTY' where id=(select id from auth.users where email='YOU@EMAIL');`
4. Storage → `media` bucket → raise the file size limit for videos (Settings → Storage → global limit too).
5. `cp .env.example .env.local`, fill in URL and anon key, then `npm install && npm run dev`.
6. Deploy to Vercel with the same two env vars.

Studio is at `/admin`. Access is checked in middleware, again in the admin layout, and enforced by row-level security,
so a non-admin can't read drafts or write anything even with the public key. No passwords are in the code.
Edit `lib/site.ts` for the About text and social links.
Note: media files are in a public bucket, so a private video's file is reachable by anyone who has its exact URL.
git add -A && git commit -m "ZXESTY" && git push
