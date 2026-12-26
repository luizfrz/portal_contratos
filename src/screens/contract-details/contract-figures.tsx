import { TermProgress } from '@/components/term-progress/term-progress'
import { exceedsIncreaseLimit, getIncreasePercentage, sumIncreases } from '@/domain/amendments'
import { dateInBrasilia, formatDate } from '@/domain/dates'
import { formatMoney, formatRoundedPercentage } from '@/domain/money'
import type { Contract } from '@/domain/types'
import { useToday } from '@/hooks/use-today'
import styles from './contract-figures.module.css'
import { IncreaseWarning } from './increase-warning'

function describeInitialValue({ initialValueInCents, valueInCents }: Contract, increaseInCents: number): string {
  if (valueInCents === initialValueInCents && increaseInCents === 0) return 'Igual ao valor inicial.'
  const initial = `Valor inicial de ${formatMoney(initialValueInCents)}.`
  if (increaseInCents === 0) return initial
  const percentage = getIncreasePercentage(increaseInCents, initialValueInCents)
  return `${initial} Acréscimos por aditivo somam ${formatRoundedPercentage(percentage)} do valor inicial.`
}

export function ContractFigures({ contract }: { contract: Contract }) {
  const today = useToday()
  const increaseInCents = sumIncreases(contract.amendments)
  const currentDate = contract.closedAt ? dateInBrasilia(new Date(contract.closedAt)) : today
  return (
    <section className={styles.figures} aria-label="Valor e vigência">
      <div className={styles.figure}>
        <h2 className={styles.label}>Valor atual</h2>
        <p className={styles.number}>{formatMoney(contract.valueInCents)}</p>
        <p className={styles.explanation}>{describeInitialValue(contract, increaseInCents)}</p>
        {exceedsIncreaseLimit(increaseInCents, contract.initialValueInCents) && <IncreaseWarning />}
      </div>
      <div className={styles.figure}>
        <h2 className={styles.label}>Vigência</h2>
        <p className={styles.number}>
          {formatDate(contract.startDate)} a {formatDate(contract.endDate)}
        </p>
        <TermProgress
          startDate={contract.startDate}
          initialEndDate={contract.initialEndDate}
          endDate={contract.endDate}
          currentDate={currentDate}
        />
      </div>
    </section>
  )
}
