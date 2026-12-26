'use client'

import { useCallback, useRef } from 'react'
import { Button } from '@/components/button/button'
import { countContracts, RANGE_LABELS } from '@/components/labels'
import { Loading, LoadingLabel } from '@/components/loading/loading'
import { Pagination } from '@/components/pagination/pagination'
import { LoadFailure } from '@/components/status-message/load-failure'
import { StatusMessage } from '@/components/status-message/status-message'
import { formatMoney } from '@/domain/money'
import type { ContractFilters, ContractPage, ExpiryRange } from '@/domain/types'
import { useCurrentUser } from '@/hooks/current-user'
import { useAsyncData } from '@/hooks/use-async-data'
import { portal } from '@/services/portal'
import { ContractFilterBar } from './contract-filter-bar'
import { ContractTable } from './contract-table'
import { DeadlineMenu } from './deadline-menu'
import { useContractFilters } from './use-contract-filters'

const NO_FILTERS: ContractFilters = {
  query: undefined,
  supplierId: undefined,
  inspectorId: undefined,
  status: undefined,
  expiryRange: undefined,
}

function describeResult({ totalCount, totalInCents }: ContractPage, range: ExpiryRange | undefined): string {
  const parts = [countContracts(totalCount), range && `vencendo em ${RANGE_LABELS[range].toLowerCase()}`, `somando ${formatMoney(totalInCents)}`]
  return parts.filter(Boolean).join(', ')
}

function EmptyList({ hasFilters, isManager }: { hasFilters: boolean; isManager: boolean }) {
  if (hasFilters) {
    return <StatusMessage title="Nenhum contrato com estes filtros" description="Mude a busca ou limpe os filtros para ver todos." />
  }
  const description = isManager ? 'Cadastre o primeiro para acompanhar o prazo por aqui.' : 'Quando o gestor indicar você como fiscal, o contrato aparece aqui.'
  return <StatusMessage title="Nenhum contrato por enquanto" description={description} />
}

type ContractListResultProps = {
  page: ContractPage
  filters: ContractFilters
  isLoading: boolean
  isManager: boolean
  onClear: () => void
  onChangePage: (page: number) => void
}

function ContractListResult({ page, filters, isLoading, isManager, onClear, onChangePage }: ContractListResultProps) {
  const hasFilters = Object.entries(filters).some(([name, value]) => name !== 'page' && value !== undefined)
  return (
    <div className="flex flex-col gap-4" aria-busy={isLoading}>
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-muted">
        <p role="status">{describeResult(page, filters.expiryRange)}</p>
        {hasFilters && (
          <Button variant="text" onClick={onClear}>
            Limpar filtros
          </Button>
        )}
        {isLoading && <LoadingLabel>Atualizando…</LoadingLabel>}
      </div>
      {page.items.length > 0 ? <ContractTable contracts={page.items} /> : <EmptyList hasFilters={hasFilters} isManager={isManager} />}
      <Pagination page={page.page} pageCount={page.pageCount} onChange={onChangePage} />
    </div>
  )
}

function useContractList(filters: ContractFilters) {
  return useAsyncData(useCallback(async () => ({ page: await portal.listContracts(filters), filters }), [filters]))
}

export function ContractListScreen() {
  const listRef = useRef<HTMLElement>(null)
  const isManager = useCurrentUser().role === 'manager'
  const { filters, applyFilters, applyTypedFilters } = useContractFilters()
  const { data: list, error, isLoading, reload } = useContractList(filters)

  function changePage(next: number) {
    applyFilters({ page: next })
    listRef.current?.scrollIntoView()
  }

  return (
    <section ref={listRef} className="flex flex-col gap-4 px-gutter py-8">
      <h1 className="text-page-title">{isManager ? 'Contratos' : 'Contratos sob sua responsabilidade'}</h1>
      <DeadlineMenu filters={filters} />
      <ContractFilterBar filters={filters} onChange={applyFilters} onType={applyTypedFilters} />
      {error && <LoadFailure error={error} onRetry={reload} />}
      {!list && !error && <Loading label="Carregando contratos…" />}
      {list && !error && (
        <ContractListResult
          {...list}
          isLoading={isLoading}
          isManager={isManager}
          onClear={() => applyFilters(NO_FILTERS)}
          onChangePage={changePage}
        />
      )}
    </section>
  )
}
