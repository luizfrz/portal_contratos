'use client'

import { useRouter } from 'next/navigation'
import { useCallback } from 'react'
import { Loading } from '@/components/loading/loading'
import { LoadFailure } from '@/components/status-message/load-failure'
import { StatusMessage } from '@/components/status-message/status-message'
import type { Contract, Inspector } from '@/domain/types'
import { CONTRACTS_ADDRESS } from '@/hooks/addresses'
import { useAsyncData } from '@/hooks/use-async-data'
import { portal } from '@/services/portal'
import { toContractInput } from './contract-draft'
import { ContractForm } from './contract-form'
import { ManagerPage } from '../manager-page'

type EditFormProps = { contract: Contract; inspectors: Inspector[]; isReloading: boolean; onReload: () => void }

function EditForm({ contract, inspectors, isReloading, onReload }: EditFormProps) {
  const router = useRouter()
  const contractAddress = `${CONTRACTS_ADDRESS}/${contract.id}`
  if (contract.closedAt) {
    return <StatusMessage title="Contrato encerrado" description="Contratos encerrados não aceitam alterações." />
  }
  return (
    <ContractForm
      saved={toContractInput(contract)}
      isAmended={contract.amendments.length > 0}
      currentDocumentName={contract.document?.name}
      inspectors={inspectors}
      submitLabel="Salvar alterações"
      cancelAddress={contractAddress}
      onSubmit={(submission) => portal.updateContract(contract.id, { ...submission, version: contract.version })}
      onSaved={() => router.push(`${contractAddress}?aviso=alterado`)}
      isReloading={isReloading}
      onReload={onReload}
    />
  )
}

export function EditContractScreen({ id }: { id: number }) {
  const load = useCallback(async () => {
    const [contract, inspectors] = await Promise.all([portal.getContract(id), portal.listInspectors()])
    return { contract, inspectors }
  }, [id])
  const { data, error, isLoading, reload } = useAsyncData(load)
  return (
    <ManagerPage title="Alterar contrato" backAddress={`${CONTRACTS_ADDRESS}/${id}`} backLabel="Voltar para o contrato">
      {error && <LoadFailure error={error} onRetry={reload} />}
      {!data && !error && <Loading label="Carregando contrato…" />}
      {data && <EditForm {...data} isReloading={isLoading} onReload={reload} />}
    </ManagerPage>
  )
}
