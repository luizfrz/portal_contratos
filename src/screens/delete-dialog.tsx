import type { ReactNode } from 'react'
import { useSubmit } from '@/hooks/use-submit'
import { DialogForm } from './dialog-form'

type DeleteDialogProps = { title: string; children: ReactNode; send: () => Promise<void>; onClose: () => void; onDeleted: () => void }

export function DeleteDialog({ title, children, send, onClose, onDeleted }: DeleteDialogProps) {
  const submission = useSubmit({ validate: () => ({}), send, onSuccess: onDeleted })
  return (
    <DialogForm title={title} submission={submission} onSubmit={() => submission.submit(undefined)} onClose={onClose}>
      <p>{children}</p>
    </DialogForm>
  )
}
