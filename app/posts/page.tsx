import { server } from '@/lib/server'
import { PostRow, Empty } from '@/components/Cards'
export const metadata = { title: 'Posts' }
export default async function Posts() {
  const { data, error } = await server().from('posts').select('*').eq('status', 'public').order('published_at', { ascending: false }).limit(100)
  return <div className="wrap max-w-3xl pt-10"><h1 className="mb-6 text-4xl font-extrabold tracking-tight">Posts</h1>
    {error ? <Empty text="Posts couldn't load. Refresh the page." /> : data?.length ? data.map((p) => <PostRow key={p.id} p={p} />) : <Empty text="No posts yet." />}</div>
}
