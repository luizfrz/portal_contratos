'use client'

import { useRouter } from 'next/navigation'
import { LoadFailure } from '@/components/status-message/load-failure'
import { StatusMessage } from '@/components/status-message/status-message'
import type { ContractInput } from '@/domain/types'
import { CONTRACTS_ADDRESS } from '@/hooks/addresses'
import { useAsyncData } from '@/hooks/use-async-data'
import { useListAddress } from '@/hooks/use-list-address'
import { portal } from '@/services/portal'
import { EMPTY_CONTRACT } from './contract-draft'
import { ContractForm } from './contract-form'
import { ManagerFormPage } from './form-page'

async function createContract({ data, document }: { data: ContractInput; document: File | null }) {
  if (!document) throw new Error('The form must require a document before creating a contract.')
  return portal.createContract(data, document)
}

export function CreateContractScreen() {
  const router = useRouter()
  const listAddress = useListAddress()
  const { data: inspectors, error, reload } = useAsyncData(portal.listInspectors)
  return (
    <ManagerFormPage title="Cadastrar contrato" backAddress={listAddress} backLabel="Voltar para contratos">
      {error && <LoadFailure error={error} onRetry={reload} />}
      {!inspectors && !error && <StatusMessage title="Carregando formulário…" />}
      {inspectors && (
        <ContractForm
          saved={EMPTY_CONTRACT}
          isAmended={false}
          inspectors={inspectors}
          submitLabel="Cadastrar contrato"
          cancelAddress={listAddress}
          onSubmit={createContract}
          onSaved={({ id }) => router.push(`${CONTRACTS_ADDRESS}/${id}?aviso=cadastrado`)}
        />
      )}
    </ManagerFormPage>
  )
}
