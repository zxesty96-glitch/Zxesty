import { NextResponse } from 'next/server'
import { server } from '@/lib/server'
export async function GET(req: Request) {
  const u = new URL(req.url), code = u.searchParams.get('code')
  if (code) { const { error } = await server().auth.exchangeCodeForSession(code); if (!error) return NextResponse.redirect(new URL('/admin', u.origin)) }
  return NextResponse.redirect(new URL('/admin/login', u.origin))
}
