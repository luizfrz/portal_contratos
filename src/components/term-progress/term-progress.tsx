import { daysBetween, formatDate } from '@/domain/dates'
import styles from './term-progress.module.css'

type TermProgressProps = { startDate: string; initialEndDate: string; endDate: string; currentDate: string }

const clampPercentage = (value: number) => Math.min(100, Math.max(0, value))

export function TermProgress({ startDate, initialEndDate, endDate, currentDate }: TermProgressProps) {
  const dayCount = daysBetween(startDate, endDate)
  const toPercentage = (date: string) => clampPercentage((daysBetween(startDate, date) / dayCount) * 100)
  const elapsed = toPercentage(currentDate)
  const initialEnd = toPercentage(initialEndDate)
  const isExtended = endDate > initialEndDate
  return (
    <>
      <div className={styles.bar} aria-hidden="true">
        {isExtended && <span className={styles.extension} style={{ left: `${initialEnd}%` }} />}
        <span className={styles.elapsed} style={{ width: `${elapsed}%` }} />
        {isExtended && <span className={styles.initialEnd} style={{ left: `${initialEnd}%` }} />}
      </div>
      <p>
        {Math.round(elapsed)}% do prazo decorrido.
        {endDate !== initialEndDate && ` Término original em ${formatDate(initialEndDate)}.`}
      </p>
    </>
  )
}
