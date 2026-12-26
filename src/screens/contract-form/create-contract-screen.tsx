'use client'

import { useRouter } from 'next/navigation'
import { Loading } from '@/components/loading/loading'
import { LoadFailure } from '@/components/status-message/load-failure'
import { CONTRACTS_ADDRESS } from '@/hooks/addresses'
import { useAsyncData } from '@/hooks/use-async-data'
import { useConfirmation } from '@/hooks/use-confirmation'
import { useListAddress } from '@/hooks/use-list-address'
import { portal } from '@/services/portal'
import { ContractConfirmation } from './contract-confirmation'
import { EMPTY_CONTRACT } from './contract-draft'
import { ContractForm, type Submission } from './contract-form'
import { ManagerPage } from '../manager-page'

async function createContract({ data, document }: Submission) {
  if (!document) throw new Error('The form must require a document before creating a contract.')
  return portal.createContract(data, document)
}

export function CreateContractScreen() {
  const router = useRouter()
  const listAddress = useListAddress()
  const { data: inspectors, error, reload } = useAsyncData(portal.listInspectors)
  const { pendingInput, confirm, answer } = useConfirmation<Submission>()
  return (
    <ManagerPage title="Cadastrar contrato" backAddress={listAddress} backLabel="Voltar para contratos">
      {error && <LoadFailure error={error} onRetry={reload} />}
      {!inspectors && !error && <Loading label="Carregando formulário…" />}
      {inspectors && (
        <ContractForm
          saved={EMPTY_CONTRACT}
          isAmended={false}
          inspectors={inspectors}
          submitLabel="Cadastrar contrato"
          cancelAddress={listAddress}
          confirm={confirm}
          onSubmit={createContract}
          onSaved={({ id }) => router.push(`${CONTRACTS_ADDRESS}/${id}?aviso=cadastrado`)}
        />
      )}
      {inspectors && pendingInput && <ContractConfirmation submission={pendingInput} inspectors={inspectors} onAnswer={answer} />}
    </ManagerPage>
  )
}
