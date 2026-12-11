import Link from 'next/link'
import { server } from '@/lib/server'
import { media, date } from '@/lib/sb'
import Player from '@/components/Player'
import { VideoCard, PostRow, Section, Empty } from '@/components/Cards'
export default async function Home() {
  const sb = server()
  const [{ data: vids }, { data: posts }] = await Promise.all([
    sb.from('videos').select('*').eq('status', 'public').order('featured', { ascending: false }).order('published_at', { ascending: false }).limit(7),
    sb.from('posts').select('*').eq('status', 'public').order('published_at', { ascending: false }).limit(4)])
  const [f, ...rest] = vids ?? []
  return <div className="wrap pt-8 sm:pt-12">
    {f ? <section className="grid gap-6 lg:grid-cols-[1.7fr_1fr] lg:items-end">
      <Player src={media(f.video_path)!} poster={media(f.thumb_path)} />
      <div><h1 className="text-3xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl"><Link href={`/videos/${f.id}`} className="hover:text-amber">{f.title}</Link></h1>
        <p className="mt-4 line-clamp-4 max-w-prose text-mute">{f.description}</p>
        <p className="mt-4 text-sm text-mute">{date(f.published_at ?? f.created_at)}, {f.views} views</p></div></section>
      : <Empty text="No videos published yet." />}
    <Section title="Latest videos" href="/videos">{rest.length ? <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">{rest.map((v) => <VideoCard key={v.id} v={v} />)}</div> : <Empty text="More videos are on the way." />}</Section>
    <Section title="Latest posts" href="/posts">{posts?.length ? posts.map((p) => <PostRow key={p.id} p={p} />) : <Empty text="No posts yet." />}</Section>
  </div>
}
