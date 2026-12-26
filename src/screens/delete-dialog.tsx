import { useState, type ReactNode } from 'react'
import { Field } from '@/components/field/field'
import { useSubmit } from '@/hooks/use-submit'
import { DialogForm } from './dialog-form'

const CONFIRMATION = 'APAGAR ESSE CADASTRO'

type DeleteDialogProps = { title: string; children: ReactNode; send: () => Promise<void>; onClose: () => void; onDeleted: () => void }

export function DeleteDialog({ title, children, send, onClose, onDeleted }: DeleteDialogProps) {
  const [text, setText] = useState('')
  const submission = useSubmit({
    validate: () => ({ ...(text.trim() !== CONFIRMATION && { confirmation: `Digite ${CONFIRMATION}, em letras maiúsculas.` }) }),
    send,
    onSuccess: onDeleted,
  })
  return (
    <DialogForm title={title} submission={submission} onSubmit={() => submission.submit(undefined)} onClose={onClose}>
      <p>{children}</p>
      <Field label={`Para confirmar, digite ${CONFIRMATION}`} error={submission.fieldErrors.confirmation}>
        {(control) => (
          <input
            {...control}
            autoCapitalize="characters"
            autoComplete="off"
            value={text}
            onChange={(event) => {
              setText(event.target.value)
              submission.clearFieldError('confirmation')
            }}
          />
        )}
      </Field>
    </DialogForm>
  )
}
