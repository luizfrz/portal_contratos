import { useState } from 'react'
import { Field } from '@/components/field/field'
import { MoneyInput } from '@/components/money-input/money-input'
import { SegmentedControl } from '@/components/segmented-control/segmented-control'
import { formatMoney } from '@/domain/money'
import type { ChangeFieldsProps } from './change-fields'

type Direction = 'increase' | 'reduction'
const DIRECTIONS: { value: Direction; label: string }[] = [
  { value: 'increase', label: 'Acréscimo' },
  { value: 'reduction', label: 'Supressão' },
]

export function ValueFields({ contract, error, onChange }: ChangeFieldsProps) {
  const [draft, setDraft] = useState<{ direction: Direction; amountInCents: number }>({ direction: 'increase', amountInCents: 0 })

  function changeDraft(update: Partial<typeof draft>) {
    const next = { ...draft, ...update }
    setDraft(next)
    onChange({ type: 'value', differenceInCents: next.direction === 'increase' ? next.amountInCents : -next.amountInCents })
  }

  return (
    <>
      <SegmentedControl legend="O valor aumenta ou diminui?" options={DIRECTIONS} value={draft.direction} onChange={(direction) => changeDraft({ direction })} />
      <Field label="Valor do aditivo" hint={`Valor atual: ${formatMoney(contract.valueInCents)}`} error={error}>
        {(control) => <MoneyInput control={control} valueInCents={draft.amountInCents} onChange={(amountInCents) => changeDraft({ amountInCents })} />}
      </Field>
    </>
  )
}
