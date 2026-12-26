import type { Severity } from '@/domain/types'
import { SEVERITY_LABELS } from '../labels'

const SEVERITY_CLASSES: Record<Severity, string> = {
  info: 'bg-preview',
  warning: 'bg-due-60 text-on-due-60',
  critical: 'bg-overdue text-on-overdue',
}

export function SeverityTag({ severity }: { severity: Severity }) {
  return <span className={`inline-block rounded-tag px-2 py-px font-semibold ${SEVERITY_CLASSES[severity]}`}>{SEVERITY_LABELS[severity]}</span>
}
