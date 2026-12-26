import { formatDate } from '@/domain/dates'
import type { Occurrence } from '@/domain/types'
import { SeverityTag } from '../severity-tag/severity-tag'

export function OccurrenceItem({ occurrence }: { occurrence: Occurrence }) {
  return (
    <li className="flex flex-col gap-1 border-b border-divider py-3.5">
      <p className="flex items-center gap-2">
        <SeverityTag severity={occurrence.severity} />
        {formatDate(occurrence.occurredOn)}
      </p>
      <p className="whitespace-pre-line">{occurrence.description}</p>
      <p className="text-sm text-muted">{occurrence.authorName}</p>
    </li>
  )
}
