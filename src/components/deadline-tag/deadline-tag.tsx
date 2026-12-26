import type { ReactNode } from 'react'
import type { DeadlineTone } from '@/domain/contract-status'
import { DEADLINE_TONE_CLASSES } from '../deadline-tone-class'

export function DeadlineTag({ tone, children }: { tone: DeadlineTone; children: ReactNode }) {
  const toneClass = tone === 'distant' || tone === 'closed' ? 'text-muted' : `px-2.25 ${DEADLINE_TONE_CLASSES[tone]}`
  return <span className={`inline-block rounded-tag py-px whitespace-nowrap ${toneClass}`}>{children}</span>
}
