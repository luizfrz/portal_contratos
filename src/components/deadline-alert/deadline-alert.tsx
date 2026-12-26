import type { DeadlineTone } from '@/domain/contract-status'
import { DEADLINE_TONE_CLASSES } from '../deadline-tone-class'

type DeadlineAlertProps = { tone: Exclude<DeadlineTone, 'distant'>; deadline: string; nextStep: string }

export function DeadlineAlert({ tone, deadline, nextStep }: DeadlineAlertProps) {
  const toneClass = tone === 'closed' ? 'bg-preview' : DEADLINE_TONE_CLASSES[tone]
  return (
    <p className={`px-gutter py-3.5 ${toneClass}`}>
      <strong className="font-semibold">{deadline}</strong> {nextStep}
    </p>
  )
}
