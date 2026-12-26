import { formatDate } from '@/domain/dates'
import type { Occurrence } from '@/domain/types'
import styles from '../record.module.css'
import { SeverityTag } from '../severity-tag/severity-tag'

export function OccurrenceItem({ occurrence }: { occurrence: Occurrence }) {
  return (
    <li className={styles.record}>
      <p className={styles.heading}>
        <SeverityTag severity={occurrence.severity} />
        {formatDate(occurrence.occurredOn)}
      </p>
      <p className={styles.text}>{occurrence.description}</p>
      <p className={styles.support}>{occurrence.authorName}</p>
    </li>
  )
}
