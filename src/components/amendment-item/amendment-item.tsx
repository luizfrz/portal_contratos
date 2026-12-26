import { daysBetween, formatDate, formatDateTime } from '@/domain/dates'
import { formatExactPercentage, formatMoney } from '@/domain/money'
import type { Amendment } from '@/domain/types'
import { countDays } from '../labels'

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
    <li className="flex flex-col gap-1 border-b border-divider py-3.5">
      <h3 className="font-semibold">
        {amendment.sequence}. {DESCRIBERS[amendment.type](amendment)}
      </h3>
      <p>
        De {before} para {after}
      </p>
      <p className="whitespace-pre-line">{amendment.justification}</p>
      <p className="text-sm text-muted">
        {amendment.authorName}, {formatDateTime(amendment.createdAt)}
      </p>
    </li>
  )
}
