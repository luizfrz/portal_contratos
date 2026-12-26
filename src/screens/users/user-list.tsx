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

type OpenDialog = { action: 'edit' | 'delete'; user: User }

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
            onDelete={user.id === ownId ? undefined : () => setDialog({ action: 'delete', user })}
          />
        ))}
      </ul>
      {dialog?.action === 'edit' && (
        <EditUserDialog
          user={dialog.user}
          isOwnAccount={dialog.user.id === ownId}
          onClose={close}
          onSaved={({ name }) => finish(`Cadastro alterado: ${name}`)}
        />
      )}
      {dialog?.action === 'delete' && (
        <DeleteDialog
          title="Apagar cadastro"
          send={() => portal.deleteUser(dialog.user.id)}
          onClose={close}
          onDeleted={() => finish(`Cadastro apagado: ${dialog.user.name}`)}
        >
          {dialog.user.name} perde o acesso ao portal na hora. O nome continua no histórico dos contratos em que trabalhou.
        </DeleteDialog>
      )}
    </>
  )
}
