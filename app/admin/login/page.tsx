'use client'
import { useState } from 'react'
import { browser } from '@/lib/sb'
export default function Login() {
  const [email, setEmail] = useState(''), [pw, setPw] = useState(''), [link, setLink] = useState(false), [msg, setMsg] = useState(''), [err, setErr] = useState(''), [busy, setBusy] = useState(false)
  const mail = () => email.trim().toLowerCase()
  async function go(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setErr(''); setMsg('')
    const sb = browser()
    if (link) {
      const { error } = await sb.auth.signInWithOtp({ email: mail(), options: { shouldCreateUser: false, emailRedirectTo: location.origin + '/auth/callback' } })
      setBusy(false); if (error) return setErr(error.message); return setMsg('Link sent. Open it in this browser.')
    }
    const { error } = await sb.auth.signInWithPassword({ email: mail(), password: pw })
    setBusy(false); if (error) return setErr(error.message === 'Invalid login credentials' ? 'Wrong email or password.' : error.message)
    location.href = '/admin'
  }
  return <form onSubmit={go} className="wrap flex max-w-sm flex-col gap-3 pt-24">
    <h1 className="mb-1 text-2xl font-extrabold">Sign in to Studio</h1>
    <input className="input" type="email" required autoComplete="email" autoCapitalize="none" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
    {!link && <input className="input" type="password" required autoComplete="current-password" placeholder="Password" value={pw} onChange={(e) => setPw(e.target.value)} />}
    {err && <p className="text-sm text-red-400">{err}</p>}{msg && <p className="text-sm text-mute">{msg}</p>}
    <button className="btn justify-center bg-paper text-ink hover:bg-white" disabled={busy}>{busy ? 'Please wait…' : link ? 'Send link' : 'Sign in'}</button>
    <button type="button" className="text-left text-sm text-mute underline" onClick={() => { setLink(!link); setErr(''); setMsg('') }}>{link ? 'Use password instead' : 'Email me a link instead'}</button>
  </form>
}
