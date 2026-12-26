import { useState } from 'react'
import { findUserChangesErrors } from '@/domain/schemas'
import type { User, UserChanges } from '@/domain/types'
import { useSubmit } from '@/hooks/use-submit'
import { portal } from '@/services/portal'
import { DialogForm } from '../dialog-form'
import { UserFields } from './user-fields'

type EditUserDialogProps = { user: User; isOwnAccount: boolean; onClose: () => void; onSaved: (user: User) => void }

export function EditUserDialog({ user, isOwnAccount, onClose, onSaved }: EditUserDialogProps) {
  const [draft, setDraft] = useState<UserChanges>({ name: user.name, email: user.email, role: user.role })
  const submission = useSubmit({
    validate: findUserChangesErrors,
    send: (input: UserChanges) => portal.updateUser(user.id, input),
    onSuccess: onSaved,
  })

  function change(update: Partial<UserChanges>) {
    setDraft((current) => ({ ...current, ...update }))
    Object.keys(update).forEach(submission.clearFieldError)
  }
  return (
    <DialogForm title="Editar cadastro" submitLabel="Salvar alterações" submission={submission} onSubmit={() => submission.submit(draft)} onClose={onClose}>
      <UserFields draft={draft} errors={submission.fieldErrors} isRoleLocked={isOwnAccount} onChange={change} />
    </DialogForm>
  )
}
