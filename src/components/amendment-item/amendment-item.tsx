import { daysBetween, formatDate, formatDateTime } from '@/domain/dates'
import { formatExactPercentage, formatMoney } from '@/domain/money'
import type { Amendment } from '@/domain/types'
import { countDays } from '../labels'
import styles from '../record.module.css'

const DESCRIBERS: Record<Amendment['type'], (amendment: Amendment) => string> = {
  term: ({ previousEndDate, newEndDate }) => {
    const days = daysBetween(previousEndDate, newEndDate)
    return days > 0 ? `Prorrogação de ${countDays(days)}` : `Redução de prazo de ${countDays(-days)}`
  },
  value: ({ previousValueInCents, newValueInCents }) => {
    const difference = newValueInCents - previousValueInCents
    return `${difference > 0 ? 'Acréscimo' : 'Supressão'} de ${formatMoney(Math.abs(difference))}`
  },
  adjustment: ({ percentage }) => `Reajuste de ${formatExactPercentage(percentage ?? 0)}`,
}

export function AmendmentItem({ amendment }: { amendment: Amendment }) {
  const [before, after] =
    amendment.type === 'term'
      ? [formatDate(amendment.previousEndDate), formatDate(amendment.newEndDate)]
      : [formatMoney(amendment.previousValueInCents), formatMoney(amendment.newValueInCents)]
  return (
    <li className={styles.record}>
      <h3 className={styles.title}>
        {amendment.sequence}. {DESCRIBERS[amendment.type](amendment)}
      </h3>
      <p>
        De {before} para {after}
      </p>
      <p className={styles.text}>{amendment.justification}</p>
      <p className={styles.support}>
        {amendment.authorName}, {formatDateTime(amendment.createdAt)}
      </p>
    </li>
  )
}
