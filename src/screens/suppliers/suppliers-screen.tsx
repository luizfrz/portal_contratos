'use client'

import { useState } from 'react'
import { useListAddress } from '@/hooks/use-list-address'
import { ManagerPage } from '../manager-page'
import { SupplierForm } from './supplier-form'
import { SupplierList } from './supplier-list'

export function SuppliersScreen() {
  const [notice, setNotice] = useState('')
  const [createdId, setCreatedId] = useState(0)
  return (
    <ManagerPage title="Empresas" backAddress={useListAddress()} backLabel="Voltar para contratos" notice={notice}>
      <div className="mt-6 grid gap-x-16 gap-y-8 desktop:grid-cols-2">
        <section>
          <h2 className="mb-4 text-xl/tight font-semibold">Cadastrar empresa</h2>
          <SupplierForm
            key={createdId}
            onSaved={({ id, name }) => {
              setCreatedId(id)
              setNotice(`Empresa cadastrada: ${name}`)
            }}
          />
        </section>
        <section>
          <h2 className="mb-4 text-xl/tight font-semibold">Empresas cadastradas</h2>
          <SupplierList key={createdId} onChanged={setNotice} />
        </section>
      </div>
    </ManagerPage>
  )
}
