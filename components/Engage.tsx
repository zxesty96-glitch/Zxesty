'use client'
import { useEffect, useState } from 'react'
import { browser } from '@/lib/sb'
const visitor = () => document.cookie.match(/zx_vid=([^;]+)/)?.[1] ?? ''
export default function Engage({ kind, id, likes }: { kind: 'video' | 'post'; id: string; likes: number }) {
  const [n, setN] = useState(likes), [liked, setLiked] = useState(false), [msg, setMsg] = useState('')
  useEffect(() => { browser().rpc('record_view', { p_kind: kind, p_id: id, p_visitor: visitor() }) }, [kind, id])
  async function like() {
    const { data, error } = await browser().rpc('toggle_like', { p_kind: kind, p_id: id, p_visitor: visitor() })
    if (error) return setMsg('Like not saved. Try again.')
    setN(data.likes); setLiked(data.liked); setMsg('')
  }
  async function share() {
    try { if (navigator.share) await navigator.share({ url: location.href, title: document.title }); else { await navigator.clipboard.writeText(location.href); setMsg('Link copied') } } catch {}
  }
  return <div className="flex flex-wrap items-center gap-2">
    <button onClick={like} aria-pressed={liked} className={`btn ${liked ? 'border-amber text-amber' : ''}`}>
      <svg width="15" height="15" viewBox="0 0 24 24" fill={liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z" /></svg>{n}</button>
    <button onClick={share} className="btn">Share</button>{msg && <span className="text-xs text-mute">{msg}</span>}</div>
}
