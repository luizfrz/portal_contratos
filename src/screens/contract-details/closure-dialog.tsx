import { useState } from 'react'
import { Field } from '@/components/field/field'
import { findClosureErrors } from '@/domain/schemas'
import { useSubmit } from '@/hooks/use-submit'
import { portal } from '@/services/portal'
import { DialogForm } from '../dialog-form'
import type { ContractDialogProps } from './dialog-props'

export function ClosureDialog({ contract, isReloading, onClose, onReload, onSaved }: ContractDialogProps) {
  const [reason, setReason] = useState('')
  const submission = useSubmit({
    validate: findClosureErrors,
    send: (input: { reason: string }) => portal.closeContract(contract.id, { ...input, version: contract.version }),
    onSuccess: onSaved,
  })
  return (
    <DialogForm title="Encerrar contrato" submission={submission} isReloading={isReloading} onSubmit={() => submission.submit({ reason })} onClose={onClose} onReload={onReload}>
      <p>
        O contrato nº {contract.number} sai dos ativos e deixa de aceitar aditivos, alterações e ocorrências. Não é
        possível reabrir.
      </p>
      <Field label="Motivo do encerramento" error={submission.fieldErrors.reason}>
        {(control) => (
          <textarea
            {...control}
            value={reason}
            onChange={(event) => {
              setReason(event.target.value)
              submission.clearFieldError('reason')
            }}
          />
        )}
      </Field>
    </DialogForm>
  )
}
