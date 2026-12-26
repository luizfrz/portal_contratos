import { ContractRow } from '@/components/contract-row/contract-row'
import type { ContractSummary } from '@/domain/types'
import { CONTRACTS_ADDRESS } from '@/hooks/addresses'
import { useToday } from '@/hooks/use-today'

const COLUMNS = [
  { label: 'Contrato', className: 'text-start' },
  { label: 'Fiscal', className: 'w-41.5 text-start' },
  { label: 'Valor atual', className: 'w-44 text-end' },
  { label: 'Término', className: 'w-29 text-start' },
  { label: 'Prazo', className: 'w-53 text-start' },
]

export function ContractTable({ contracts }: { contracts: ContractSummary[] }) {
  const today = useToday()
  return (
    <table role="table" className="block w-full table-fixed border-collapse desktop:table" aria-label="Contratos">
      <thead role="rowgroup" className="max-desktop:sr-only">
        <tr role="row">
          {COLUMNS.map(({ label, className }) => (
            <th key={label} role="columnheader" scope="col" className={`border-b-[1.5px] border-ink py-2 pr-4 text-sm last:pr-0 font-semibold text-muted ${className}`}>
              {label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody role="rowgroup" className="block desktop:table-row-group">
        {contracts.map((contract) => (
          <ContractRow key={contract.id} contract={contract} today={today} href={`${CONTRACTS_ADDRESS}/${contract.id}`} />
        ))}
      </tbody>
    </table>
  )
}
