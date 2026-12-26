import { ContractRow } from '@/components/contract-row/contract-row'
import type { ContractSummary } from '@/domain/types'
import { CONTRACTS_ADDRESS } from '@/hooks/addresses'
import { useToday } from '@/hooks/use-today'
import styles from './contract-table.module.css'

const COLUMNS = ['Contrato', 'Fiscal', 'Valor atual', 'Término', 'Prazo']

export function ContractTable({ contracts }: { contracts: ContractSummary[] }) {
  const today = useToday()
  return (
    <table role="table" className={styles.table} aria-label="Contratos">
      <thead role="rowgroup">
        <tr role="row">
          {COLUMNS.map((column) => (
            <th key={column} role="columnheader" scope="col">
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody role="rowgroup">
        {contracts.map((contract) => (
          <ContractRow key={contract.id} contract={contract} today={today} href={`${CONTRACTS_ADDRESS}/${contract.id}`} />
        ))}
      </tbody>
    </table>
  )
}
