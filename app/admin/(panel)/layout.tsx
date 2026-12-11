import Link from 'next/link'
import { redirect } from 'next/navigation'
import { server } from '@/lib/server'
import SignOut from './SignOut'
export const dynamic = 'force-dynamic'
export default async function Panel({ children }: { children: React.ReactNode }) {
  const sb = server(); const { data: { user } } = await sb.auth.getUser()
  if (!user) redirect('/admin/login')
  const { data } = await sb.from('profiles').select('role').eq('id', user.id).single()
  if (data?.role !== 'admin') redirect('/')
  return <div className="wrap pt-8"><div className="mb-8 flex flex-wrap items-center gap-2"><h1 className="mr-auto text-2xl font-extrabold">Studio</h1>
    <Link className="btn" href="/admin">Dashboard</Link><Link className="btn" href="/admin/edit/video/new">Upload video</Link><Link className="btn" href="/admin/edit/post/new">New post</Link><SignOut /></div>{children}</div>
}
