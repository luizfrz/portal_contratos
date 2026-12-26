import { EXPIRY_HORIZON_DAYS, RANGE_FIRST_DAY } from '@/domain/contract-status'
import { daysBetween } from '@/domain/dates'
import { formatCompactMoney } from '@/domain/money'
import type { Expiration, ExpiryRange } from '@/domain/types'
import { countContracts, RANGE_LABELS } from '../labels'
import styles from './timeline-range.module.css'

export const DAY_COUNT = EXPIRY_HORIZON_DAYS + 1
const BAR_WIDTH_IN_DAYS = 0.75
const MINIMUM_BAR_HEIGHT = 4

type TimelineRangeProps = {
  range: ExpiryRange
  today: string
  expirations: Expiration[]
  highestTotalInCents: number
  isSelected: boolean
  onToggle: () => void
}

export function TimelineRange({ range, today, expirations, highestTotalInCents, isSelected, onToggle }: TimelineRangeProps) {
  const firstDay = RANGE_FIRST_DAY[range]
  const dayCount = range - firstDay + 1
  const contractCount = expirations.reduce((total, expiration) => total + expiration.contractCount, 0)
  const totalInCents = expirations.reduce((total, expiration) => total + expiration.totalInCents, 0)
  const toPercentage = (days: number) => `${(days / dayCount) * 100}%`
  return (
    <button
      type="button"
      className={`${styles.range} ${styles[`due${range}`]}`}
      style={{ width: `${(dayCount / DAY_COUNT) * 100}%` }}
      aria-pressed={isSelected}
      onClick={onToggle}
    >
      <span className={styles.label}>{RANGE_LABELS[range]}</span>
      <span className={styles.count}>{countContracts(contractCount)}</span>
      <span className={styles.total}>{formatCompactMoney(totalInCents)}</span>
      <span className={styles.bars} aria-hidden="true">
        {expirations.map((expiration) => (
          <span
            key={expiration.endDate}
            className={styles.bar}
            style={{
              left: toPercentage(daysBetween(today, expiration.endDate) - firstDay + (1 - BAR_WIDTH_IN_DAYS) / 2),
              width: toPercentage(BAR_WIDTH_IN_DAYS),
              height: `max(${MINIMUM_BAR_HEIGHT}px, ${(expiration.totalInCents / highestTotalInCents) * 100}%)`,
            }}
          />
        ))}
      </span>
    </button>
  )
}
