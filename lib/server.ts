import { cookies } from 'next/headers'
import { createServerClient } from '@supabase/ssr'
import { URL_, KEY } from './sb'
export function server() {
  const c = cookies()
  return createServerClient(URL_, KEY, { cookies: { getAll: () => c.getAll(), setAll: (l) => { try { l.forEach(({ name, value, options }) => c.set(name, value, options)) } catch {} } } })
}
