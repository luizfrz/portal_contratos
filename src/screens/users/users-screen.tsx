'use client'

import { useState } from 'react'
import { ROLE_LABELS } from '@/components/labels'
import { Loading } from '@/components/loading/loading'
import { LoadFailure } from '@/components/status-message/load-failure'
import type { User } from '@/domain/types'
import { useAsyncData } from '@/hooks/use-async-data'
import { useListAddress } from '@/hooks/use-list-address'
import { portal } from '@/services/portal'
import { ManagerPage } from '../manager-page'
import { UserForm } from './user-form'
import styles from './users-screen.module.css'

function UserList() {
  const { data: users, error, reload } = useAsyncData(portal.listUsers)
  if (error) return <LoadFailure error={error} onRetry={reload} />
  if (!users) return <Loading label="Carregando usuários…" />
  return (
    <ul>
      {users.map((user) => (
        <li key={user.id} className={styles.user}>
          <p className={styles.name}>{user.name}</p>
          <p className={styles.support}>
            {ROLE_LABELS[user.role]}, {user.email}
          </p>
        </li>
      ))}
    </ul>
  )
}

export function UsersScreen() {
  const [created, setCreated] = useState<User | null>(null)
  const version = created?.id ?? 0
  return (
    <ManagerPage title="Usuários" backAddress={useListAddress()} backLabel="Voltar para contratos">
      <div role="status">
        {created && (
          <p className={styles.notice}>
            Cadastro concluído: {created.name}, {ROLE_LABELS[created.role].toLowerCase()}.
          </p>
        )}
      </div>
      <div className={styles.columns}>
        <section>
          <h2 className={styles.title}>Cadastrar fiscal ou gestor</h2>
          <UserForm key={version} shouldFocus={created !== null} onSaved={setCreated} />
        </section>
        <section>
          <h2 className={styles.title}>Quem usa o portal</h2>
          <UserList key={version} />
        </section>
      </div>
    </ManagerPage>
  )
}
