import { countDays } from '@/components/labels'
import { applyAmendment, exceedsIncreaseLimit, findAmendmentProblem, sumIncreases } from '@/domain/amendments'
import { daysBetween, formatDate } from '@/domain/dates'
import { formatMoney } from '@/domain/money'
import type { AmendmentChange, Contract } from '@/domain/types'
import { IncreaseWarning } from '../increase-warning'

const withSign = (value: number, text: string) => `${value > 0 ? '+' : '−'}${text}`

function TermPreview({ contract, newEndDate }: { contract: Contract; newEndDate: string }) {
  const days = daysBetween(contract.endDate, newEndDate)
  return (
    <p>
      O término passa de {formatDate(contract.endDate)} para <strong className="font-semibold">{formatDate(newEndDate)}</strong> ({withSign(days, countDays(Math.abs(days)))}).
    </p>
  )
}

function ValuePreview({ contract, newValueInCents }: { contract: Contract; newValueInCents: number }) {
  const difference = newValueInCents - contract.valueInCents
  return (
    <p>
      O valor passa de {formatMoney(contract.valueInCents)} para <strong className="font-semibold">{formatMoney(newValueInCents)}</strong> (
      {withSign(difference, formatMoney(Math.abs(difference)))}).
    </p>
  )
}

export function AmendmentPreview({ contract, change }: { contract: Contract; change: AmendmentChange }) {
  const isReady = findAmendmentProblem(contract, change) === null
  const outcome = isReady ? applyAmendment(contract, change) : null
  const addedInCents = change.type === 'value' ? Math.max(0, change.differenceInCents) : 0
  const increaseInCents = sumIncreases(contract.amendments) + addedInCents
  return (
    <div role="status">
      {outcome && (
        <div className="bg-preview px-4 py-3.5">
          {change.type === 'term' ? (
            <TermPreview contract={contract} newEndDate={outcome.endDate} />
          ) : (
            <ValuePreview contract={contract} newValueInCents={outcome.valueInCents} />
          )}
        </div>
      )}
      {outcome && addedInCents > 0 && exceedsIncreaseLimit(increaseInCents, contract.initialValueInCents) && <IncreaseWarning />}
    </div>
  )
}
