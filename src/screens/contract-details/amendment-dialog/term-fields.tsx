import { useState } from 'react'
import { Field } from '@/components/field/field'
import { formatDate } from '@/domain/dates'
import type { ChangeFieldsProps } from './change-fields'

export function TermFields({ contract, error, onChange }: ChangeFieldsProps) {
  const [newEndDate, setNewEndDate] = useState('')

  function changeDate(date: string) {
    setNewEndDate(date)
    onChange({ type: 'term', newEndDate: date })
  }

  return (
    <Field label="Nova data de término" hint={`Término atual: ${formatDate(contract.endDate)}`} error={error}>
      {(control) => <input {...control} type="date" value={newEndDate} onChange={(event) => changeDate(event.target.value)} />}
    </Field>
  )
}
