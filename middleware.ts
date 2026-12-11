import { NextResponse, type NextRequest } from 'next/server'
import { createServerClient } from '@supabase/ssr'
export async function middleware(req: NextRequest) {
  const res = NextResponse.next({ request: req })
  if (!req.cookies.get('zx_vid')) res.cookies.set('zx_vid', crypto.randomUUID(), { maxAge: 31536000, sameSite: 'lax', path: '/' })
  const p = req.nextUrl.pathname
  if (!p.startsWith('/admin') || p === '/admin/login') return res
  const sb = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: { getAll: () => req.cookies.getAll(), setAll: (l) => l.forEach(({ name, value, options }) => res.cookies.set(name, value, options)) } })
  const { data: { user } } = await sb.auth.getUser()
  if (!user) return NextResponse.redirect(new URL('/admin/login', req.url))
  const { data } = await sb.from('profiles').select('role').eq('id', user.id).single()
  if (data?.role !== 'admin') return NextResponse.redirect(new URL('/', req.url))
  return res
}
export const config = { matcher: ['/((?!_next|favicon|.*\\..*).*)'] }
