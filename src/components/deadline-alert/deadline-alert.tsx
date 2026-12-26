import type { DeadlineTone } from '@/domain/contract-status'
import { DEADLINE_TONE_CLASSES } from '../deadline-tone-class'
import { Icon } from '../icon/icon'

type DeadlineAlertProps = { tone: Exclude<DeadlineTone, 'distant'>; children: string }

export function DeadlineAlert({ tone, children }: DeadlineAlertProps) {
  return (
    <p className={`mx-gutter flex w-fit items-center gap-2 rounded-control px-3 py-1.5 font-semibold ${DEADLINE_TONE_CLASSES[tone]}`}>
      <Icon name={tone === 'closed' ? 'done' : 'warning'} />
      {children}
    </p>
  )
}
