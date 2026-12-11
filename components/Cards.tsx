import Link from 'next/link'
import { media, date } from '@/lib/sb'
export function VideoCard({ v }: { v: any }) {
  return <Link href={`/videos/${v.id}`} className="group block">
    <div className="relative aspect-video overflow-hidden rounded-lg bg-raise">
      {v.thumb_path && <img loading="lazy" decoding="async" src={media(v.thumb_path)} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" />}
    </div>
    <h3 className="mt-3 line-clamp-2 font-semibold leading-snug">{v.title}</h3>
    <p className="mt-1 text-xs text-mute">{date(v.published_at ?? v.created_at)}, {v.views} views</p></Link>
}
export function PostRow({ p }: { p: any }) {
  return <Link href={`/posts/${p.id}`} className="group flex gap-4 border-t border-line py-5">
    <div className="min-w-0 flex-1"><p className="text-xs text-mute">{date(p.published_at ?? p.created_at)}</p>
      <h3 className="mt-1 text-lg font-semibold group-hover:text-amber">{p.title}</h3>
      <p className="mt-1 line-clamp-2 max-w-prose text-sm text-mute">{p.body}</p></div>
    {p.image_path && <img loading="lazy" src={media(p.image_path)} alt="" className="h-20 w-28 shrink-0 rounded-md object-cover sm:h-24 sm:w-36" />}</Link>
}
export function Section({ title, href, children }: any) {
  return <section className="mt-16"><div className="mb-5 flex items-baseline justify-between"><h2 className="text-2xl font-bold tracking-tight">{title}</h2>
    {href && <Link href={href} className="text-sm text-mute hover:text-paper">See all</Link>}</div>{children}</section>
}
export const Empty = ({ text }: { text: string }) => <p className="rounded-lg border border-dashed border-line p-8 text-center text-sm text-mute">{text}</p>
