import type { Contract, ContractFilters, ContractPage, ContractSummary, Dashboard, DashboardFilters, Expiration } from '@/domain/types'
import { getContractStatus, getExpiryRange } from '../../domain/contract-status.ts'
import { matchesQuery } from '../../domain/search.ts'
import type { MockDatabase } from './storage.ts'

const PAGE_SIZE = 20

const sumValues = (contracts: ContractSummary[]) => contracts.reduce((total, { valueInCents }) => total + valueInCents, 0)

export function filterForDashboard(contracts: Contract[], filters: DashboardFilters, suppliers: MockDatabase['suppliers']) {
  const supplier = suppliers.find(({ id }) => id === filters.supplierId)
  return contracts.filter(
    (contract) =>
      matchesQuery(contract, filters.query ?? '') &&
      (filters.supplierId === undefined || contract.supplierCnpj === supplier?.cnpj) &&
      (filters.inspectorId === undefined || contract.inspectorId === filters.inspectorId),
  )
}

function groupExpirations(contracts: Contract[], today: string): Expiration[] {
  const groups = Map.groupBy(
    contracts.filter((contract) => getExpiryRange(contract, today)),
    ({ endDate }) => endDate,
  )
  return [...groups]
    .map(([endDate, group]) => ({ endDate, contractCount: group.length, totalInCents: sumValues(group) }))
    .toSorted((first, second) => first.endDate.localeCompare(second.endDate))
}

export function buildDashboard(contracts: Contract[], today: string): Dashboard {
  const active = contracts.filter((contract) => getContractStatus(contract, today) === 'active')
  return {
    today,
    activeCount: active.length,
    activeTotalInCents: sumValues(active),
    overdueCount: contracts.filter((contract) => getContractStatus(contract, today) === 'overdue').length,
    expirations: groupExpirations(contracts, today),
  }
}

function compareByDeadline(first: Contract, second: Contract): number {
  const openFirst = Number(first.closedAt !== null) - Number(second.closedAt !== null)
  return openFirst || first.endDate.localeCompare(second.endDate) || first.id - second.id
}

const toSummary = ({ id, number, subject, supplierName, inspectorName, valueInCents, startDate, endDate, closedAt }: Contract): ContractSummary => ({
  id, number, subject, supplierName, inspectorName, valueInCents, startDate, endDate, closedAt,
})

export function buildPage(contracts: Contract[], filters: ContractFilters, today: string): ContractPage {
  const matching = contracts
    .filter((contract) => !filters.status || getContractStatus(contract, today) === filters.status)
    .filter((contract) => !filters.expiryRange || getExpiryRange(contract, today) === filters.expiryRange)
    .toSorted(compareByDeadline)
  const pageCount = Math.max(1, Math.ceil(matching.length / PAGE_SIZE))
  const page = Math.min(filters.page ?? 1, pageCount)
  return {
    items: matching.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).map(toSummary),
    totalCount: matching.length,
    totalInCents: sumValues(matching),
    page,
    pageCount,
  }
}
