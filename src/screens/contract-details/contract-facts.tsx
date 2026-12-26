import type { ReactNode } from 'react'
import { formatCnpj } from '@/domain/cnpj'
import type { Contract } from '@/domain/types'
import { DocumentLink } from './document-link'

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-1">
      <dt className="text-sm font-semibold text-muted">{label}</dt>
      <dd>{children}</dd>
    </div>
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
