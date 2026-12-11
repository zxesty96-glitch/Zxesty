import { server } from '@/lib/server'
import { VideoCard, Empty } from '@/components/Cards'
export const metadata = { title: 'Videos' }
export default async function Videos() {
  const { data, error } = await server().from('videos').select('*').eq('status', 'public').order('published_at', { ascending: false }).limit(120)
  return <div className="wrap pt-10"><h1 className="mb-8 text-4xl font-extrabold tracking-tight">Videos</h1>
    {error ? <Empty text="Videos couldn't load. Refresh the page." /> : data?.length ? <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">{data.map((v) => <VideoCard key={v.id} v={v} />)}</div> : <Empty text="No videos published yet." />}</div>
}
