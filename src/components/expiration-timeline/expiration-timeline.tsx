import { EXPIRY_HORIZON_DAYS, EXPIRY_RANGES, findRangeOfDay } from '@/domain/contract-status'
import { addDays, daysBetween, firstDaysOfMonth, formatMonth } from '@/domain/dates'
import type { Expiration, ExpiryRange } from '@/domain/types'
import styles from './expiration-timeline.module.css'
import { DAY_COUNT, TimelineRange } from './timeline-range'

const FIRST_DAY_WITH_ROOM_FOR_LABEL = 10
const LAST_DAY_WITH_ROOM_FOR_LABEL = 75

type ExpirationTimelineProps = {
  today: string
  expirations: Expiration[]
  selectedRange: ExpiryRange | undefined
  onToggleRange: (range: ExpiryRange) => void
}

function MonthTick({ day, date }: { day: number; date: string }) {
  const isNearEnd = day > LAST_DAY_WITH_ROOM_FOR_LABEL
  return (
    <span className={isNearEnd ? styles.endTick : styles.tick} style={{ left: `${(day / DAY_COUNT) * 100}%` }}>
      {day >= FIRST_DAY_WITH_ROOM_FOR_LABEL && (
        <>
          <span className={styles.longLabel}>1º de {formatMonth(date, 'long')}</span>
          <span className={styles.shortLabel}>1º {formatMonth(date, 'short')}</span>
        </>
      )}
    </span>
  )
}

export function ExpirationTimeline({ today, expirations, selectedRange, onToggleRange }: ExpirationTimelineProps) {
  const highestTotalInCents = Math.max(...expirations.map(({ totalInCents }) => totalInCents))
  const months = firstDaysOfMonth(addDays(today, 1), addDays(today, EXPIRY_HORIZON_DAYS))
  return (
    <div role="group" aria-label="Vencimentos nos próximos 90 dias. Escolha uma faixa para filtrar a lista.">
      <div className={styles.ranges}>
        {EXPIRY_RANGES.map((range) => (
          <TimelineRange
            key={range}
            range={range}
            today={today}
            expirations={expirations.filter(({ endDate }) => findRangeOfDay(daysBetween(today, endDate)) === range)}
            highestTotalInCents={highestTotalInCents}
            isSelected={range === selectedRange}
            onToggle={() => onToggleRange(range)}
          />
        ))}
      </div>
      <div className={styles.axis} aria-hidden="true">
        <span className={styles.tick}>hoje</span>
        {months.map((date) => (
          <MonthTick key={date} date={date} day={daysBetween(today, date)} />
        ))}
      </div>
    </div>
  )
}
