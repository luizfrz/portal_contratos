import { TermProgress } from '@/components/term-progress/term-progress'
import { exceedsIncreaseLimit, getIncreasePercentage, sumIncreases } from '@/domain/amendments'
import { dateInBrasilia, formatDate } from '@/domain/dates'
import { formatMoney, formatRoundedPercentage } from '@/domain/money'
import type { Contract } from '@/domain/types'
import { useToday } from '@/hooks/use-today'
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
    <section className="grid gap-x-16 gap-y-8 desktop:grid-cols-2" aria-label="Valor e vigência">
      <div className="flex min-w-0 flex-col gap-1">
        <h2 className="text-sm font-semibold text-muted">Valor atual</h2>
        <p className="text-figure">{formatMoney(contract.valueInCents)}</p>
        <p className="max-w-125">{describeInitialValue(contract, increaseInCents)}</p>
        {exceedsIncreaseLimit(increaseInCents, contract.initialValueInCents) && <IncreaseWarning />}
      </div>
      <div className="flex min-w-0 flex-col gap-1">
        <h2 className="text-sm font-semibold text-muted">Vigência</h2>
        <p className="text-figure">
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
