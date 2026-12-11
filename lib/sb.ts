import { createBrowserClient } from '@supabase/ssr'
export const URL_ = process.env.NEXT_PUBLIC_SUPABASE_URL!, KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
export const browser = () => createBrowserClient(URL_, KEY)
export const media = (p?: string | null) => (p ? `${URL_}/storage/v1/object/public/media/${p}` : undefined)
export const date = (d: string) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
