import { useCallback, type ReactNode } from 'react'
import { formatCnpj } from '@/domain/cnpj'
import type { Contract } from '@/domain/types'
import { useAsyncData } from '@/hooks/use-async-data'
import { portal } from '@/services/portal'

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-1">
      <dt className="text-sm font-semibold text-muted">{label}</dt>
      <dd>{children}</dd>
    </div>
  )
}

function DocumentLink({ contractId, name }: { contractId: number; name: string }) {
  const { data: url, isLoading } = useAsyncData(useCallback(() => portal.getDocumentUrl(contractId), [contractId]))
  if (url) {
    return (
      <a className="relative font-semibold text-action underline after:absolute after:inset-x-0 after:-inset-y-2.5" href={url} target="_blank" rel="noreferrer">
        {name}
        <span className="sr-only"> (abre em outra aba)</span>
      </a>
    )
  }
  return (
    <>
      <p className="font-semibold">{name}</p>
      {!isLoading && <p className="mt-1 text-sm text-muted">Arquivo indisponível. A demonstração guarda o PDF enviado só até a página ser recarregada.</p>}
    </>
  )
}

export function ContractFacts({ contract }: { contract: Contract }) {
  return (
    <dl className="grid gap-x-8 gap-y-4 border-y border-divider py-5 desktop:grid-cols-3">
      <Fact label="Fornecedor">
        <p className="font-semibold">{contract.supplierName}</p>
        <p className="mt-1 text-sm text-muted">CNPJ {formatCnpj(contract.supplierCnpj)}</p>
      </Fact>
      <Fact label="Fiscal responsável">
        <p className="font-semibold">{contract.inspectorName}</p>
      </Fact>
      <Fact label="Contrato em PDF">
        {contract.document ? (
          <DocumentLink contractId={contract.id} name={contract.document.name} />
        ) : (
          <p className="mt-1 text-sm text-muted">Nenhum arquivo.</p>
        )}
      </Fact>
    </dl>
  )
}
