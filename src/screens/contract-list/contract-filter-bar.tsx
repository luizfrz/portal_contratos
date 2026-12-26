import { useCallback, useState } from 'react'
import { CONTROL_CLASS } from '@/components/control-class'
import { Filter } from '@/components/filter/filter'
import { STATUS_LABELS } from '@/components/labels'
import { SupplierCombobox } from '@/components/supplier-combobox/supplier-combobox'
import type { ContractFilters, ContractStatus } from '@/domain/types'
import { useAsyncData } from '@/hooks/use-async-data'
import { useCurrentUser } from '@/hooks/current-user'
import { portal } from '@/services/portal'
import { useSearchText } from './use-search-text'

type ContractFilterBarProps = {
  filters: ContractFilters
  onChange: (change: ContractFilters) => void
  onType: (change: ContractFilters) => void
}

const ALL_SUPPLIERS = 'Todos os fornecedores'
const STATUS_OPTIONS = [
  { value: '', label: 'Todas as situações' },
  ...Object.entries(STATUS_LABELS).map(([value, label]) => ({ value, label })),
]

function InspectorFilter({ inspectorId, onChange }: { inspectorId?: number; onChange: ContractFilterBarProps['onChange'] }) {
  const { data: inspectors } = useAsyncData(portal.listInspectors)
  const options = (inspectors ?? []).map(({ id, name }) => ({ value: String(id), label: name }))
  return (
    <Filter
      kind="select"
      label="Fiscal"
      value={String(inspectorId ?? '')}
      options={[{ value: '', label: 'Todos os fiscais' }, ...options]}
      onChange={(value) => onChange({ inspectorId: value ? Number(value) : undefined })}
    />
  )
}

function useSupplierName(supplierId: number | undefined): string {
  const load = useCallback(async () => (supplierId ? portal.getSupplier(supplierId) : null), [supplierId])
  const { data: supplier } = useAsyncData(load)
  return supplier?.id === supplierId ? (supplier?.name ?? '') : ''
}

export function ContractFilterBar({ filters, onChange, onType }: ContractFilterBarProps) {
  const { role } = useCurrentUser()
  const supplierName = useSupplierName(filters.supplierId)
  const search = useSearchText(filters.query ?? '', (query) => onType({ query: query || undefined }))
  const isStatusInMenu = !filters.status || filters.status === 'overdue'
  const [isExpanded, setIsExpanded] = useState(Boolean(filters.supplierId || filters.inspectorId || !isStatusInMenu))

  function changeStatus(value: string) {
    const status = (value || undefined) as ContractStatus | undefined
    const canHaveRange = !status || status === 'active'
    onChange({ status, ...(!canHaveRange && { expiryRange: undefined }) })
  }

  return (
    <div className="grid gap-1" role="search" aria-label="Filtrar contratos">
      <Filter kind="search" label="Número, objeto, fornecedor ou CNPJ" value={search.text} onChange={search.changeText} />
      <details open={isExpanded} onToggle={(event) => setIsExpanded(event.currentTarget.open)}>
        <summary className="w-fit cursor-pointer py-2.5 font-semibold text-action">Mais filtros</summary>
        <div className="grid gap-2 pt-1 pb-2 desktop:auto-cols-fr desktop:grid-flow-col desktop:gap-3">
          <SupplierCombobox
            selectedName={supplierName}
            emptyLabel={ALL_SUPPLIERS}
            control={{ className: `${CONTROL_CLASS} placeholder:text-ink`, placeholder: ALL_SUPPLIERS, 'aria-label': 'Fornecedor' }}
            onSelect={(supplier) => onChange({ supplierId: supplier?.id })}
            search={portal.searchSuppliers}
          />
          <Filter kind="select" label="Situação" value={filters.status ?? ''} options={STATUS_OPTIONS} onChange={changeStatus} />
          {role === 'manager' && <InspectorFilter inspectorId={filters.inspectorId} onChange={onChange} />}
        </div>
      </details>
    </div>
  )
}
