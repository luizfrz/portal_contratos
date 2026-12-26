import { Field } from '@/components/field/field'
import { MoneyInput } from '@/components/money-input/money-input'
import type { FieldErrors } from '@/domain/schemas'
import type { ContractInput } from '@/domain/types'
import styles from './contract-form.module.css'

type TermAndValueFieldsProps = {
  data: Pick<ContractInput, 'valueInCents' | 'startDate' | 'endDate'>
  isLocked: boolean
  firstDate: string
  errors: FieldErrors
  onChange: (edits: Partial<ContractInput>) => void
}

export function TermAndValueFields({ data, isLocked, firstDate, errors, onChange }: TermAndValueFieldsProps) {
  const lock = { disabled: isLocked, hint: isLocked ? 'Muda somente por aditivo.' : undefined }
  return (
    <>
      <Field label="Valor do contrato" error={errors.valueInCents} {...lock}>
        {(control) => <MoneyInput control={control} valueInCents={data.valueInCents} onChange={(valueInCents) => onChange({ valueInCents })} />}
      </Field>
      <div className={styles.dates}>
        <Field label="Início" error={errors.startDate} {...lock}>
          {(control) => <input {...control} type="date" min={firstDate} value={data.startDate} onChange={(event) => onChange({ startDate: event.target.value })} />}
        </Field>
        <Field label="Término" error={errors.endDate} {...lock}>
          {(control) => <input {...control} type="date" min={firstDate} value={data.endDate} onChange={(event) => onChange({ endDate: event.target.value })} />}
        </Field>
      </div>
    </>
  )
}
