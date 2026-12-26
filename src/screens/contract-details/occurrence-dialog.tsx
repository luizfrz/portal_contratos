import { useState } from 'react'
import { Field } from '@/components/field/field'
import { SEVERITY_LABELS } from '@/components/labels'
import { SegmentedControl } from '@/components/segmented-control/segmented-control'
import { findOccurrenceErrors } from '@/domain/schemas'
import type { OccurrenceInput, Severity } from '@/domain/types'
import { useSubmit } from '@/hooks/use-submit'
import { useToday } from '@/hooks/use-today'
import { portal } from '@/services/portal'
import { DialogForm } from '../dialog-form'
import type { ContractDialogProps } from './dialog-props'

const SEVERITIES: Severity[] = ['info', 'warning', 'critical']
const SEVERITY_OPTIONS = SEVERITIES.map((severity) => ({ value: severity, label: SEVERITY_LABELS[severity] }))

export function OccurrenceDialog({ contract, isReloading, onClose, onReload, onSaved }: ContractDialogProps) {
  const today = useToday()
  const [draft, setDraft] = useState<OccurrenceInput>({ severity: 'info', occurredOn: today, description: '' })
  const submission = useSubmit({
    validate: (input: OccurrenceInput) => findOccurrenceErrors(contract, input, today),
    send: (input) => portal.addOccurrence(contract.id, input),
    onSuccess: onSaved,
  })

  function change(update: Partial<OccurrenceInput>) {
    setDraft((current) => ({ ...current, ...update }))
    Object.keys(update).forEach(submission.clearFieldError)
  }

  return (
    <DialogForm title="Registrar ocorrência" submission={submission} isReloading={isReloading} onSubmit={() => submission.submit(draft)} onClose={onClose} onReload={onReload}>
      <SegmentedControl legend="Gravidade" options={SEVERITY_OPTIONS} value={draft.severity} onChange={(severity) => change({ severity })} />
      <Field label="Data em que aconteceu" error={submission.fieldErrors.occurredOn}>
        {(control) => (
          <input
            {...control}
            type="date"
            min={contract.startDate}
            max={today}
            value={draft.occurredOn}
            onChange={(event) => change({ occurredOn: event.target.value })}
          />
        )}
      </Field>
      <Field label="O que aconteceu" hint="Depois de gravada, a ocorrência não pode ser alterada." error={submission.fieldErrors.description}>
        {(control) => <textarea {...control} value={draft.description} onChange={(event) => change({ description: event.target.value })} />}
      </Field>
    </DialogForm>
  )
}
