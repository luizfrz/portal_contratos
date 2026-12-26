import { useState } from 'react'
import { ROLE_LABELS } from '@/components/labels'
import { Loading } from '@/components/loading/loading'
import { RecordItem } from '@/components/record-item/record-item'
import { LoadFailure } from '@/components/status-message/load-failure'
import type { User } from '@/domain/types'
import { useCurrentUser, useReloadCurrentUser } from '@/hooks/current-user'
import { useAsyncData } from '@/hooks/use-async-data'
import { portal } from '@/services/portal'
import { DeleteDialog } from '../delete-dialog'
import { EditUserDialog } from './edit-user-dialog'
import { ResetPasswordDialog } from './reset-password-dialog'

type OpenDialog = { action: 'edit' | 'resetPassword' | 'delete'; user: User }

type UserDialogProps = OpenDialog & { isOwnAccount: boolean; onClose: () => void; onDone: (notice: string) => void }

function UserDialog({ action, user, isOwnAccount, onClose, onDone }: UserDialogProps) {
  if (action === 'resetPassword') return <ResetPasswordDialog user={user} onClose={onClose} />
  if (action === 'edit') {
    return <EditUserDialog user={user} isOwnAccount={isOwnAccount} onClose={onClose} onSaved={({ name }) => onDone(`Cadastro alterado: ${name}`)} />
  }
  return (
    <DeleteDialog title="Apagar cadastro" send={() => portal.deleteUser(user.id)} onClose={onClose} onDeleted={() => onDone(`Cadastro apagado: ${user.name}`)}>
      {user.name} perde o acesso ao portal na hora. O nome continua no histórico dos contratos em que trabalhou.
    </DeleteDialog>
  )
}

export function UserList({ onChanged }: { onChanged: (notice: string) => void }) {
  const { id: ownId } = useCurrentUser()
  const reloadCurrentUser = useReloadCurrentUser()
  const { data: users, error, reload } = useAsyncData(portal.listUsers)
  const [dialog, setDialog] = useState<OpenDialog | null>(null)
  const close = () => setDialog(null)

  function finish(notice: string) {
    close()
    reload()
    onChanged(notice)
    if (dialog?.user.id === ownId) reloadCurrentUser()
  }

  if (error) return <LoadFailure error={error} onRetry={reload} />
  if (!users) return <Loading label="Carregando usuários…" />
  return (
    <>
      <ul>
        {users.map((user) => (
          <RecordItem
            key={user.id}
            icon="person"
            name={user.name}
            detail={`${ROLE_LABELS[user.role]}, ${user.email}`}
            onEdit={() => setDialog({ action: 'edit', user })}
            onResetPassword={user.id === ownId ? undefined : () => setDialog({ action: 'resetPassword', user })}
            onDelete={user.id === ownId ? undefined : () => setDialog({ action: 'delete', user })}
          />
        ))}
      </ul>
      {dialog && <UserDialog {...dialog} isOwnAccount={dialog.user.id === ownId} onClose={close} onDone={finish} />}
    </>
  )
}
