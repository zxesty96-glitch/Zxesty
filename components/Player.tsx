'use client'
import { useRef, useState } from 'react'
const fmt = (s: number) => (isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '0:00')
export default function Player({ src, poster }: { src: string; poster?: string }) {
  const v = useRef<HTMLVideoElement>(null), box = useRef<HTMLDivElement>(null)
  const [playing, setPlaying] = useState(false), [t, setT] = useState(0), [d, setD] = useState(0), [vol, setVol] = useState(1), [rate, setRate] = useState(1), [wait, setWait] = useState(false), [err, setErr] = useState(false)
  const toggle = () => { const e = v.current!; e.paused ? e.play().catch(() => setErr(true)) : e.pause() }
  const full = () => { if (document.fullscreenElement) return document.exitFullscreen(); const b: any = box.current, e: any = v.current; b.requestFullscreen ? b.requestFullscreen() : e.webkitEnterFullscreen?.() }
  return <div ref={box} className="group relative aspect-video overflow-hidden rounded-lg bg-black">
    <video ref={v} src={src} poster={poster} preload="metadata" playsInline className="h-full w-full" onClick={toggle}
      onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onTimeUpdate={(e) => setT(e.currentTarget.currentTime)}
      onLoadedMetadata={(e) => setD(e.currentTarget.duration)} onWaiting={() => setWait(true)} onPlaying={() => setWait(false)} onError={() => setErr(true)} />
    {wait && !err && <div className="pointer-events-none absolute inset-0 grid place-items-center"><div className="h-8 w-8 animate-spin rounded-full border-2 border-white/30 border-t-white" /></div>}
    {err && <div className="absolute inset-0 grid place-items-center p-4 text-center text-sm text-mute">This video can't be played. Check your connection and reload the page.</div>}
    {!playing && !err && <button onClick={toggle} aria-label="Play" className="absolute inset-0 m-auto grid h-16 w-16 place-items-center rounded-full bg-black/60"><svg width="22" height="22" viewBox="0 0 24 24" fill="#fff"><path d="M7 4l13 8-13 8z" /></svg></button>}
    <div className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-3 pb-2 pt-6 transition-opacity ${playing ? 'opacity-0 group-hover:opacity-100 focus-within:opacity-100' : ''}`}>
      <input type="range" aria-label="Seek" min={0} max={d || 0} step={0.1} value={t} onChange={(e) => (v.current!.currentTime = +e.target.value)} className="w-full accent-amber" />
      <div className="flex items-center gap-3 text-xs text-white">
        <button onClick={toggle}>{playing ? 'Pause' : 'Play'}</button><span className="tabular-nums">{fmt(t)} / {fmt(d)}</span>
        <input type="range" aria-label="Volume" min={0} max={1} step={0.05} value={vol} className="hidden w-20 accent-white sm:block"
          onChange={(e) => { const x = +e.target.value; v.current!.volume = x; v.current!.muted = x === 0; setVol(x) }} />
        <select aria-label="Playback speed" value={rate} className="ml-auto bg-transparent" onChange={(e) => { const x = +e.target.value; v.current!.playbackRate = x; setRate(x) }}>
          {[0.5, 0.75, 1, 1.25, 1.5, 2].map((r) => <option key={r} value={r} className="bg-black">{r}×</option>)}</select>
        <button onClick={full}>Fullscreen</button></div></div></div>
}
