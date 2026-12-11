'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
const links = [['/', 'Home'], ['/videos', 'Videos'], ['/posts', 'Posts'], ['/about', 'About']]
export function Logo() {
  return <span className="flex items-center gap-2 text-[17px] font-extrabold tracking-tight text-paper">
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden><path d="M3 4h18L8 15" stroke="currentColor" strokeWidth="3" fill="none" /><path d="M11 20h10" stroke="#F2B23D" strokeWidth="3" /><path d="M3 20l5-5" stroke="currentColor" strokeWidth="3" /></svg>ZXESTY</span>
}
export default function Nav() {
  const p = usePathname(), [open, setOpen] = useState(false)
  const on = (h: string) => (h === '/' ? p === '/' : p.startsWith(h))
  return <header className="sticky top-0 z-40 border-b border-line bg-ink/95 backdrop-blur">
    <div className="wrap flex h-14 items-center justify-between">
      <Link href="/" onClick={() => setOpen(false)} aria-label="ZXESTY home"><Logo /></Link>
      <nav className={`${open ? 'flex' : 'hidden'} absolute left-0 top-14 w-full flex-col border-b border-line bg-ink px-4 pb-3 sm:static sm:flex sm:w-auto sm:flex-row sm:gap-7 sm:border-0 sm:p-0`}>
        {links.map(([h, t]) => <Link key={h} href={h} onClick={() => setOpen(false)} className={`py-2.5 text-sm sm:py-0 ${on(h) ? 'text-paper' : 'text-mute hover:text-paper'}`}>{t}</Link>)}
      </nav>
      <button className="text-sm text-mute sm:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
    </div></header>
}
