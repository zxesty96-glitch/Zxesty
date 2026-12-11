import Link from 'next/link'
import { server } from '@/lib/server'
import { date } from '@/lib/sb'
export default async function Dashboard() {
  const sb = server()
  const [v, p, vw, lk] = await Promise.all([sb.from('videos').select('id,title,status,views,likes,created_at').order('created_at', { ascending: false }),
    sb.from('posts').select('id,title,status,views,likes,created_at').order('created_at', { ascending: false }),
    sb.from('views').select('kind,item_id,created_at').order('created_at', { ascending: false }).limit(10),
    sb.from('likes').select('kind,item_id,created_at').order('created_at', { ascending: false }).limit(10)])
  const vids = v.data ?? [], posts = p.data ?? [], all = [...vids, ...posts], title = new Map(all.map((x) => [x.id, x.title]))
  const sum = (k: string) => all.reduce((s, x: any) => s + x[k], 0)
  const activity = [...(vw.data ?? []).map((a) => ({ ...a, act: 'View' })), ...(lk.data ?? []).map((a) => ({ ...a, act: 'Like' }))].sort((a, b) => b.created_at.localeCompare(a.created_at)).slice(0, 10)
  const stats = [['Total views', sum('views')], ['Videos', vids.length], ['Posts', posts.length], ['Total likes', sum('likes')]]
  const Table = ({ rows, kind }: any) => <div className="overflow-x-auto"><table className="w-full min-w-[520px] text-sm"><tbody>{rows.map((r: any) => <tr key={r.id} className="border-t border-line">
    <td className="py-3 pr-3"><Link href={`/admin/edit/${kind}/${r.id}`} className="font-medium hover:text-amber">{r.title}</Link></td>
    <td className="text-mute">{r.status}</td><td className="text-mute">{r.views} views</td><td className="text-mute">{r.likes} likes</td><td className="text-right text-mute">{date(r.created_at)}</td></tr>)}</tbody></table>
    {!rows.length && <p className="border-t border-line py-4 text-sm text-mute">Nothing here yet.</p>}</div>
  return <div className="space-y-12">
    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line lg:grid-cols-4">{stats.map(([l, n]) => <div key={l} className="bg-ink p-5"><p className="text-3xl font-extrabold tabular-nums">{n}</p><p className="mt-1 text-sm text-mute">{l}</p></div>)}</div>
    <section><h2 className="mb-2 text-lg font-bold">Videos</h2><Table rows={vids} kind="video" /></section>
    <section><h2 className="mb-2 text-lg font-bold">Posts</h2><Table rows={posts} kind="post" /></section>
    <section><h2 className="mb-2 text-lg font-bold">Recent activity</h2>{activity.map((a, i) => <p key={i} className="border-t border-line py-2.5 text-sm"><span className="text-mute">{a.act} on</span> {title.get(a.item_id) ?? 'deleted item'} <span className="text-mute">({new Date(a.created_at).toLocaleString('en-GB')})</span></p>)}
      {!activity.length && <p className="text-sm text-mute">No activity yet.</p>}</section></div>
}
