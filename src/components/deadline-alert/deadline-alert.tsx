import type { DeadlineTone } from '@/domain/contract-status'
import { DEADLINE_TONE_CLASSES } from '../deadline-tone-class'

type DeadlineAlertProps = { tone: Exclude<DeadlineTone, 'distant' | 'closed'>; children: string }

export function DeadlineAlert({ tone, children }: DeadlineAlertProps) {
  return (
    <p className={`mx-gutter flex w-fit items-center gap-2 rounded-control px-3 py-1.5 font-semibold ${DEADLINE_TONE_CLASSES[tone]}`}>
      <svg className="size-5 shrink-0 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" aria-hidden="true">
        <path d="M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19M12 7v6M12 16.8v.2" />
      </svg>
      {children}
    </p>
  )
}
