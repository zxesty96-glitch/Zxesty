import { notFound } from 'next/navigation'
import Editor from './Editor'
export default function Edit({ params }: { params: { kind: string; id: string } }) {
  if (params.kind !== 'video' && params.kind !== 'post') notFound()
  return <Editor kind={params.kind} id={params.id} />
}
