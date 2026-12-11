'use client'
import { useState } from 'react'
import { browser } from '@/lib/sb'
export default function Login() {
  const [email, setEmail] = useState(''), [code, setCode] = useState(''), [sent, setSent] = useState(false), [err, setErr] = useState(''), [busy, setBusy] = useState(false)
  const mail = () => email.trim().toLowerCase()
  async function send(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setErr('')
    const { error } = await browser().auth.signInWithOtp({ email: mail(), options: { shouldCreateUser: false, emailRedirectTo: location.origin + '/auth/callback' } })
    setBusy(false); if (error) return setErr(error.message); setSent(true)
  }
  async function verify(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setErr('')
    const { error } = await browser().auth.verifyOtp({ email: mail(), token: code.trim(), type: 'email' })
    setBusy(false); if (error) return setErr(error.message); location.href = '/admin'
  }
  return <form onSubmit={sent ? verify : send} className="wrap flex max-w-sm flex-col gap-3 pt-24">
    <h1 className="mb-1 text-2xl font-extrabold">Sign in to Studio</h1>
    {!sent ? <><p className="text-sm text-mute">Enter your email. We'll send you a sign-in link.</p>
      <input className="input" type="email" required autoComplete="email" autoCapitalize="none" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} /></>
    : <><p className="text-sm text-mute">Link sent to {mail()}. Open it in this browser. If your email shows a code, enter it below.</p>
      <input className="input tracking-[0.3em]" inputMode="numeric" autoComplete="one-time-code" required placeholder="Code" value={code} onChange={(e) => setCode(e.target.value)} />
      <button type="button" className="text-left text-sm text-mute underline" onClick={() => { setSent(false); setCode('') }}>Use a different email</button></>}
    {err && <p className="text-sm text-red-400">{err}</p>}
    <button className="btn justify-center bg-paper text-ink hover:bg-white" disabled={busy}>{busy ? 'Please wait…' : sent ? 'Sign in' : 'Send link'}</button>
  </form>
}
