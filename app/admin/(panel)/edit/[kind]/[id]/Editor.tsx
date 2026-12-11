'use client'
import { useEffect, useState } from 'react'
import { browser, media } from '@/lib/sb'
const VIDEO = ['video/mp4', 'video/webm'], IMG = ['image/jpeg', 'image/png', 'image/webp']
export default function Editor({ kind, id }: { kind: 'video' | 'post'; id: string }) {
  const sb = browser(), table = kind === 'video' ? 'videos' : 'posts', isNew = id === 'new'
  const [f, setF] = useState<any>({ title: '', description: '', body: '', status: 'draft', featured: false })
  const [files, setFiles] = useState<Record<string, File | undefined>>({}), [busy, setBusy] = useState(''), [err, setErr] = useState(''), [ready, setReady] = useState(isNew)
  useEffect(() => { if (!isNew) sb.from(table).select('*').eq('id', id).single().then(({ data, error }) => { error ? setErr('This item could not be loaded.') : setF(data); setReady(true) }) }, [])
  const set = (k: string) => (e: any) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })
  const pick = (k: string, ok: string[]) => (e: any) => { const x: File = e.target.files[0]; if (x && !ok.includes(x.type)) { setErr(`Unsupported file type: ${x.type || 'unknown'}`); e.target.value = ''; return } setErr(''); setFiles({ ...files, [k]: x }) }
  async function up(x: File) {
    const path = `${kind}s/${crypto.randomUUID()}.${x.name.split('.').pop()!.toLowerCase()}`
    const { error } = await sb.storage.from('media').upload(path, x, { cacheControl: '31536000', contentType: x.type }); if (error) throw error; return path
  }
  async function save(e: React.FormEvent) {
    e.preventDefault(); setErr('')
    try {
      if (kind === 'video' && !files.video && !f.video_path) throw new Error('Choose a video file to upload.')
      const row: any = kind === 'video' ? { title: f.title, description: f.description, featured: f.featured } : { title: f.title, body: f.body }
      row.status = f.status; if (f.status === 'public' && !f.published_at) row.published_at = new Date().toISOString()
      if (files.video) { setBusy('Uploading video…'); row.video_path = await up(files.video) }
      if (files.thumb) { setBusy('Uploading thumbnail…'); row.thumb_path = await up(files.thumb) }
      if (files.image) { setBusy('Uploading image…'); row.image_path = await up(files.image) }
      setBusy('Saving…')
      const { data: { user } } = await sb.auth.getUser()
      const { error } = isNew ? await sb.from(table).insert({ ...row, author_id: user!.id }) : await sb.from(table).update(row).eq('id', id)
      if (error) throw error
      const old = [files.video && f.video_path, files.thumb && f.thumb_path, files.image && f.image_path].filter(Boolean)
      if (old.length) await sb.storage.from('media').remove(old)
      location.href = '/admin'
    } catch (x: any) { setErr(x.message ?? 'Save failed.'); setBusy('') }
  }
  async function remove() {
    if (!confirm('Delete this permanently? This cannot be undone.')) return
    setBusy('Deleting…'); const { error } = await sb.from(table).delete().eq('id', id)
    if (error) { setErr(error.message); return setBusy('') }
    const paths = [f.video_path, f.thumb_path, f.image_path].filter(Boolean); if (paths.length) await sb.storage.from('media').remove(paths)
    location.href = '/admin'
  }
  if (!ready) return <p className="text-mute">Loading…</p>
  const L = ({ t, children }: any) => <label className="block space-y-1.5"><span className="text-sm text-mute">{t}</span>{children}</label>
  return <form onSubmit={save} className="max-w-2xl space-y-5">
    <h2 className="text-xl font-bold">{isNew ? (kind === 'video' ? 'Upload video' : 'New post') : `Edit ${kind}`}</h2>
    <L t="Title"><input className="input" required maxLength={140} value={f.title} onChange={set('title')} /></L>
    {kind === 'video' ? <>
      <L t={f.video_path ? 'Replace video (MP4 or WebM)' : 'Video file (MP4 or WebM)'}><input type="file" accept="video/mp4,video/webm" onChange={pick('video', VIDEO)} className="text-sm" /></L>
      <L t="Thumbnail (JPG, PNG or WebP, 16:9)">{f.thumb_path && <img src={media(f.thumb_path)} alt="" className="mb-2 aspect-video w-48 rounded object-cover" />}<input type="file" accept="image/*" onChange={pick('thumb', IMG)} className="text-sm" /></L>
      <L t="Description"><textarea className="input min-h-[140px]" value={f.description} onChange={set('description')} /></L>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={!!f.featured} onChange={set('featured')} />Feature on the home page</label>
    </> : <>
      <L t="Text"><textarea className="input min-h-[240px]" required value={f.body} onChange={set('body')} /></L>
      <L t="Image (optional)">{f.image_path && <img src={media(f.image_path)} alt="" className="mb-2 w-48 rounded" />}<input type="file" accept="image/*" onChange={pick('image', IMG)} className="text-sm" /></L></>}
    <L t="Visibility"><select className="input" value={f.status} onChange={set('status')}><option value="draft">Draft</option><option value="public">Public</option><option value="private">Private</option></select></L>
    {err && <p className="text-sm text-red-400">{err}</p>}
    <div className="flex flex-wrap items-center gap-2"><button className="btn bg-paper text-ink hover:bg-white" disabled={!!busy}>{busy || (f.status === 'public' ? 'Publish' : 'Save')}</button>
      {!isNew && <a href={`/${kind}s/${id}`} target="_blank" className="btn">Preview</a>}
      {!isNew && <button type="button" onClick={remove} disabled={!!busy} className="btn ml-auto border-red-900 text-red-400">Delete</button>}</div></form>
}
