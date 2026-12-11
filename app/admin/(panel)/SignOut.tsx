'use client'
import { browser } from '@/lib/sb'
export default function SignOut() { return <button className="btn" onClick={async () => { await browser().auth.signOut(); location.href = '/' }}>Sign out</button> }
