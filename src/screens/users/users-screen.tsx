'use client'

import { useState } from 'react'
import { ROLE_LABELS } from '@/components/labels'
import { Loading } from '@/components/loading/loading'
import { LoadFailure } from '@/components/status-message/load-failure'
import { useAsyncData } from '@/hooks/use-async-data'
import { useListAddress } from '@/hooks/use-list-address'
import { portal } from '@/services/portal'
import { ManagerPage } from '../manager-page'
import { UserForm, type Registration } from './user-form'

function UserList() {
  const { data: users, error, reload } = useAsyncData(portal.listUsers)
  if (error) return <LoadFailure error={error} onRetry={reload} />
  if (!users) return <Loading label="Carregando usuários…" />
  return (
    <ul>
      {users.map((user) => (
        <li key={user.id} className="border-b border-divider py-3">
          <p className="font-semibold">{user.name}</p>
          <p className="text-sm text-muted">
            {ROLE_LABELS[user.role]}, {user.email}
          </p>
        </li>
      ))}
    </ul>
  )
}

export function UsersScreen() {
  const [created, setCreated] = useState<Registration | null>(null)
  const version = created?.user.id ?? 0
  return (
    <ManagerPage title="Realizar cadastro" backAddress={useListAddress()} backLabel="Voltar para contratos">
      <div role="status">
        {created && (
          <div className="mt-6 bg-preview px-4 py-3.5">
            <p className="font-semibold">
              Cadastro concluído: {created.user.name}, {ROLE_LABELS[created.user.role].toLowerCase()}.
            </p>
            <p className="mt-1">
              Senha para entregar à pessoa:{' '}
              <strong className="wrap-anywhere whitespace-pre-wrap select-all">{created.password}</strong>
            </p>
            <p className="mt-1 text-sm">Anote ou copie agora. Ela não será mostrada de novo.</p>
          </div>
        )}
      </div>
      <div className="mt-6 grid gap-x-16 gap-y-8 desktop:grid-cols-2">
        <section>
          <h2 className="mb-4 text-xl/tight font-semibold">Cadastrar gestor ou fiscal</h2>
          <UserForm key={version} shouldFocus={created !== null} onSaved={setCreated} />
        </section>
        <section>
          <h2 className="mb-4 text-xl/tight font-semibold">Quem usa o portal</h2>
          <UserList key={version} />
        </section>
      </div>
    </ManagerPage>
  )
}
