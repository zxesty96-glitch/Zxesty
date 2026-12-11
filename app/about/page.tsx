import { site } from '@/lib/site'
export const metadata = { title: 'About' }
export default function About() {
  return <div className="wrap max-w-2xl pt-12"><h1 className="text-5xl font-extrabold tracking-tight">About ZXESTY</h1>
    {site.about.map((t, i) => <p key={i} className="mt-6 text-lg leading-relaxed text-paper/85">{t}</p>)}
    <div className="mt-10 flex flex-wrap gap-2">{site.social.map(([n, h]) => <a key={n} href={h} target="_blank" rel="noopener" className="btn">{n}</a>)}</div></div>
}
