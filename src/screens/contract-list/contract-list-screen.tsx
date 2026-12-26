'use client'

import { useCallback, useRef } from 'react'
import { Button, ButtonLink } from '@/components/button/button'
import { countContracts, RANGE_LABELS } from '@/components/labels'
import { Pagination } from '@/components/pagination/pagination'
import { LoadFailure } from '@/components/status-message/load-failure'
import { StatusMessage } from '@/components/status-message/status-message'
import { formatMoney } from '@/domain/money'
import type { ContractFilters, ContractPage, ExpiryRange } from '@/domain/types'
import { useCurrentUser } from '@/hooks/current-user'
import { useAsyncData } from '@/hooks/use-async-data'
import { portal } from '@/services/portal'
import { ContractFilterBar } from './contract-filter-bar'
import styles from './contract-list-screen.module.css'
import { ContractTable } from './contract-table'
import { DashboardPanel } from './dashboard-panel'
import { buildListAddress } from './filter-address'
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
    <div className={styles.result} aria-busy={isLoading}>
      <div className={styles.count}>
        <p role="status">{describeResult(page, filters.expiryRange)}</p>
        {hasFilters && (
          <Button variant="text" onClick={onClear}>
            Limpar filtros
          </Button>
        )}
      </div>
      {page.items.length > 0 ? <ContractTable contracts={page.items} /> : <EmptyList hasFilters={hasFilters} isManager={isManager} />}
      <Pagination page={page.page} pageCount={page.pageCount} onChange={onChangePage} />
    </div>
  )
}

function useContractList(filters: ContractFilters) {
  const { query, supplierId, inspectorId } = filters
  const dashboard = useAsyncData(useCallback(() => portal.getDashboard({ query, supplierId, inspectorId }), [query, supplierId, inspectorId]))
  const list = useAsyncData(useCallback(async () => ({ page: await portal.listContracts(filters), filters }), [filters]))
  return {
    dashboard: dashboard.data,
    list: list.data,
    error: dashboard.error ?? list.error,
    isLoading: list.isLoading,
    reload: () => {
      dashboard.reload()
      list.reload()
    },
  }
}

export function ContractListScreen() {
  const listRef = useRef<HTMLElement>(null)
  const isManager = useCurrentUser().role === 'manager'
  const { filters, applyFilters, applyTypedFilters } = useContractFilters()
  const { dashboard, list, error, isLoading, reload } = useContractList(filters)

  function toggleRange(range: ExpiryRange) {
    const status = filters.status === 'active' ? filters.status : undefined
    applyFilters({ status, expiryRange: filters.expiryRange === range ? undefined : range })
  }
  function changePage(next: number) {
    applyFilters({ page: next })
    listRef.current?.scrollIntoView()
  }

  return (
    <>
      <DashboardPanel
        dashboard={dashboard}
        selectedRange={filters.expiryRange}
        overdueAddress={buildListAddress({ ...filters, status: 'overdue', expiryRange: undefined, page: undefined })}
        onToggleRange={toggleRange}
      />
      <section ref={listRef} className={styles.list}>
        <div className={styles.heading}>
          <h2 className={styles.title}>{isManager ? 'Contratos' : 'Contratos sob sua responsabilidade'}</h2>
          {isManager && (
            <ButtonLink variant="primary" href="/contratos/novo">
              Cadastrar contrato
            </ButtonLink>
          )}
        </div>
        <ContractFilterBar filters={filters} onChange={applyFilters} onType={applyTypedFilters} />
        {error && <LoadFailure error={error} onRetry={reload} />}
        {!list && !error && <StatusMessage title="Carregando contratos…" />}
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
    </>
  )
}
