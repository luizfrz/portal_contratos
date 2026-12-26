import { useState } from 'react'
import { Field } from '@/components/field/field'
import { formatMoney, parsePercentage } from '@/domain/money'
import type { ChangeFieldsProps } from './change-fields'

export function AdjustmentFields({ contract, error, onChange }: ChangeFieldsProps) {
  const [text, setText] = useState('')

  function changeText(next: string) {
    setText(next)
    onChange({ type: 'adjustment', percentage: parsePercentage(next) })
  }

  return (
    <Field label="Percentual de reajuste" hint={`Aplicado sobre o valor atual, de ${formatMoney(contract.valueInCents)}. Exemplo: 4,56`} error={error}>
      {(control) => <input {...control} autoComplete="off" value={text} onChange={(event) => changeText(event.target.value)} />}
    </Field>
  )
}
