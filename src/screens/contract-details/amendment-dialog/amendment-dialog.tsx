import { useState } from 'react'
import { Field } from '@/components/field/field'
import { SegmentedControl } from '@/components/segmented-control/segmented-control'
import { findAmendmentErrors } from '@/domain/schemas'
import type { AmendmentChange } from '@/domain/types'
import { useSubmit } from '@/hooks/use-submit'
import { portal } from '@/services/portal'
import { DialogForm } from '../../dialog-form'
import type { ContractDialogProps } from '../dialog-props'
import { AdjustmentFields } from './adjustment-fields'
import { AmendmentPreview } from './amendment-preview'
import type { ChangeFields } from './change-fields'
import { TermFields } from './term-fields'
import { ValueFields } from './value-fields'

type AmendmentType = AmendmentChange['type']
type AmendmentForm = { label: string; Fields: ChangeFields; emptyChange: AmendmentChange; errorField: string }

const FORMS: Record<AmendmentType, AmendmentForm> = {
  term: { label: 'Prazo', Fields: TermFields, emptyChange: { type: 'term', newEndDate: '' }, errorField: 'newEndDate' },
  value: { label: 'Valor', Fields: ValueFields, emptyChange: { type: 'value', differenceInCents: 0 }, errorField: 'differenceInCents' },
  adjustment: { label: 'Reajuste', Fields: AdjustmentFields, emptyChange: { type: 'adjustment', percentage: NaN }, errorField: 'percentage' },
}
const TYPE_OPTIONS = (Object.keys(FORMS) as AmendmentType[]).map((type) => ({ value: type, label: FORMS[type].label }))

export function AmendmentDialog({ contract, isReloading, onClose, onReload, onSaved }: ContractDialogProps) {
  const [change, setChange] = useState<AmendmentChange>(FORMS.term.emptyChange)
  const [justification, setJustification] = useState('')
  const submission = useSubmit({
    validate: (input: AmendmentChange & { justification: string }) => findAmendmentErrors(contract, input),
    send: (input) => portal.addAmendment(contract.id, { ...input, version: contract.version }),
    onSuccess: onSaved,
  })
  const { Fields, errorField } = FORMS[change.type]

  function updateChange(next: AmendmentChange) {
    setChange(next)
    submission.clearFieldError(errorField)
  }

  return (
    <DialogForm
      title="Registrar aditivo"
      submission={submission}
      isReloading={isReloading}
      onSubmit={() => submission.submit({ ...change, justification })}
      onClose={onClose}
      onReload={onReload}
    >
      <SegmentedControl legend="O que muda no contrato?" options={TYPE_OPTIONS} value={change.type} onChange={(type) => updateChange(FORMS[type].emptyChange)} />
      <Fields contract={contract} error={submission.fieldErrors[errorField]} onChange={updateChange} />
      <AmendmentPreview contract={contract} change={change} />
      <Field label="Justificativa" error={submission.fieldErrors.justification}>
        {(control) => (
          <textarea
            {...control}
            value={justification}
            onChange={(event) => {
              setJustification(event.target.value)
              submission.clearFieldError('justification')
            }}
          />
        )}
      </Field>
    </DialogForm>
  )
}
