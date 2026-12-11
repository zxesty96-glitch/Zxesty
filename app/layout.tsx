import './globals.css'
import { Schibsted_Grotesk } from 'next/font/google'
import Nav from '@/components/Nav'
import Link from 'next/link'
import { site } from '@/lib/site'
const font = Schibsted_Grotesk({ subsets: ['latin'] })
export const metadata = { title: { default: 'ZXESTY', template: '%s | ZXESTY' }, description: 'Films, animation and notes by ZXESTY.' }
export default function Root({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={font.className}><body className="flex min-h-screen flex-col">
    <Nav /><main className="flex-1">{children}</main>
    <footer className="mt-20 border-t border-line"><div className="wrap flex flex-col gap-4 py-8 text-sm text-mute sm:flex-row sm:items-center">
      <span className="mr-auto">© {new Date().getFullYear()} ZXESTY</span>
      <div className="flex flex-wrap gap-5">{site.social.map(([n, h]) => <a key={n} href={h} target="_blank" rel="noopener" className="hover:text-paper">{n}</a>)}</div>
      <Link href="/about" className="hover:text-paper">About</Link></div></footer>
  </body></html>
}
