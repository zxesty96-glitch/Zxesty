import Link from 'next/link'
import { notFound } from 'next/navigation'
import { server } from '@/lib/server'
import { media, date } from '@/lib/sb'
import Player from '@/components/Player'
import Engage from '@/components/Engage'
const get = (id: string) => server().from('videos').select('*, profiles(username, display_name)').eq('id', id).maybeSingle()
export async function generateMetadata({ params }: any) {
  const { data } = await get(params.id); if (!data) return {}
  return { title: data.title, description: data.description?.slice(0, 160), openGraph: { images: data.thumb_path ? [media(data.thumb_path)] : [] } }
}
export default async function Video({ params }: { params: { id: string } }) {
  const { data: v } = await get(params.id); if (!v) notFound()
  return <div className="wrap max-w-4xl pt-6 sm:pt-10">
    <Player src={media(v.video_path)!} poster={media(v.thumb_path)} />
    <h1 className="mt-6 text-2xl font-extrabold tracking-tight sm:text-3xl">{v.title}</h1>
    <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm text-mute">
      <span>{v.profiles && <Link href={`/u/${v.profiles.username}`} className="text-paper hover:text-amber">{v.profiles.display_name}</Link>} published {date(v.published_at ?? v.created_at)}, {v.views} views</span>
      <Engage kind="video" id={v.id} likes={v.likes} /></div>
    {v.status !== 'public' && <p className="mt-4 text-sm text-amber">Only you can see this ({v.status}).</p>}
    <p className="mt-6 max-w-prose whitespace-pre-line leading-relaxed text-paper/85">{v.description}</p></div>
}
