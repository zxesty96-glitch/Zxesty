import { notFound } from 'next/navigation'
import { server } from '@/lib/server'
import { media, date } from '@/lib/sb'
import Engage from '@/components/Engage'
const get = (id: string) => server().from('posts').select('*').eq('id', id).maybeSingle()
export async function generateMetadata({ params }: any) {
  const { data } = await get(params.id); if (!data) return {}
  return { title: data.title, description: data.body.slice(0, 160), openGraph: { images: data.image_path ? [media(data.image_path)] : [] } }
}
export default async function Post({ params }: { params: { id: string } }) {
  const { data: p } = await get(params.id); if (!p) notFound()
  return <article className="wrap max-w-2xl pt-10">
    <p className="text-sm text-mute">{date(p.published_at ?? p.created_at)}</p>
    <h1 className="mt-2 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{p.title}</h1>
    {p.image_path && <img src={media(p.image_path)} alt="" className="mt-8 w-full rounded-lg" />}
    <div className="mt-8 whitespace-pre-line text-[17px] leading-[1.7] text-paper/90">{p.body}</div>
    <div className="mt-10 border-t border-line pt-6"><Engage kind="post" id={p.id} likes={p.likes} /></div></article>
}
