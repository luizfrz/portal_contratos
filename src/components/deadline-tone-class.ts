import type { DeadlineTone } from '@/domain/contract-status'

export const DEADLINE_TONE_CLASSES: Record<Exclude<DeadlineTone, 'distant'>, string> = {
  due30: 'bg-due-30 text-on-due-30',
  due60: 'bg-due-60 text-on-due-60',
  due90: 'bg-due-90 text-on-due-90',
  overdue: 'bg-overdue text-on-overdue',
  closed: 'bg-muted text-page',
}
