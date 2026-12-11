'use client'
import { useState } from 'react'
import { browser } from '@/lib/sb'
export default function Login() {
  const [email, setEmail] = useState(''), [pw, setPw] = useState(''), [err, setErr] = useState(''), [busy, setBusy] = useState(false)
  async function go(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setErr('')
    const { error } = await browser().auth.signInWithPassword({ email, password: pw })
    setBusy(false); if (error) return setErr('Wrong email or password.')
    location.href = '/admin'
  }
  return <form onSubmit={go} className="wrap flex max-w-sm flex-col gap-3 pt-24"><h1 className="mb-3 text-2xl font-extrabold">Sign in to Studio</h1>
    <input className="input" type="email" required autoComplete="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
    <input className="input" type="password" required autoComplete="current-password" placeholder="Password" value={pw} onChange={(e) => setPw(e.target.value)} />
    {err && <p className="text-sm text-red-400">{err}</p>}<button className="btn justify-center bg-paper text-ink hover:bg-white" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button></form>
}
