import { Dancing_Script } from 'next/font/google'
import type { SignatureMark as Mark } from '@/domain/types'

const handwriting = Dancing_Script({ subsets: ['latin'], weight: '600' })

export const DRAWING_SIZE = { width: 400, height: 150 }
export const DRAWING_VIEW_BOX = `0 0 ${DRAWING_SIZE.width} ${DRAWING_SIZE.height}`

export function DrawnPath({ content }: { content: string }) {
  return <path className="fill-none stroke-current stroke-3" d={content} strokeLinecap="round" strokeLinejoin="round" />
}

export function SignatureMark({ mark, authorName }: { mark: Mark; authorName: string }) {
  if (mark.kind === 'typed') return <p className={`${handwriting.className} text-4xl/normal wrap-anywhere`}>{mark.content}</p>
  return (
    <svg className="w-full max-w-60" viewBox={DRAWING_VIEW_BOX} role="img" aria-label={`Assinatura escrita por ${authorName}`}>
      <DrawnPath content={mark.content} />
    </svg>
  )
}
