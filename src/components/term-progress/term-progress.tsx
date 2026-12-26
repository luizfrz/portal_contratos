import { daysBetween, formatDate } from '@/domain/dates'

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
      <div className="relative h-4 bg-remaining" aria-hidden="true">
        {isExtended && <span className="absolute inset-y-0 right-0 bg-brand-accent" style={{ left: `${initialEnd}%` }} />}
        <span className="absolute inset-y-0 left-0 bg-action" style={{ width: `${elapsed}%` }} />
        {isExtended && <span className="absolute -inset-y-1 w-0.5 bg-ink" style={{ left: `${initialEnd}%` }} />}
      </div>
      <p>
        {Math.round(elapsed)}% do prazo decorrido.
        {endDate !== initialEndDate && ` Término original em ${formatDate(initialEndDate)}.`}
      </p>
    </>
  )
}
