'use client'

import { useState } from 'react'
import { ROLE_LABELS } from '@/components/labels'
import { useListAddress } from '@/hooks/use-list-address'
import { ManagerPage } from '../manager-page'
import { UserForm, type Registration } from './user-form'
import { UserList } from './user-list'

export function UsersScreen() {
  const [created, setCreated] = useState<Registration | null>(null)
  const [notice, setNotice] = useState('')
  const version = created?.user.id ?? 0
  return (
    <ManagerPage title="Realizar cadastro" backAddress={useListAddress()} backLabel="Voltar para contratos" notice={notice}>
      <div role="status">
        {created && (
          <div className="mt-6 bg-preview px-4 py-3.5">
            <p className="font-semibold">
              Cadastro concluído: {created.user.name}, {ROLE_LABELS[created.user.role].toLowerCase()}.
            </p>
            <p className="mt-1">
              Senha provisória para entregar à pessoa:{' '}
              <strong className="wrap-anywhere whitespace-pre-wrap select-all">{created.password}</strong>
            </p>
            <p className="mt-1 text-sm">Anote ou copie agora, porque ela não será mostrada de novo. A pessoa cria a própria senha ao entrar.</p>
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
          <UserList key={version} onChanged={setNotice} />
        </section>
      </div>
    </ManagerPage>
  )
}
