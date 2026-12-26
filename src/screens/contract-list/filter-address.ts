import type { ContractFilters, ContractStatus, ExpiryRange } from '@/domain/types'
import { EXPIRY_RANGES } from '@/domain/contract-status'
import { CONTRACTS_ADDRESS } from '@/hooks/addresses'

const STATUS_IN_ADDRESS: Record<ContractStatus, string> = { active: 'ativo', overdue: 'vencido', closed: 'encerrado' }

function parsePositiveInteger(text: string | null): number | undefined {
  const value = Number(text)
  return Number.isSafeInteger(value) && value > 0 ? value : undefined
}

function parseStatus(text: string | null): ContractStatus | undefined {
  const statuses = Object.keys(STATUS_IN_ADDRESS) as ContractStatus[]
  return statuses.find((status) => STATUS_IN_ADDRESS[status] === text)
}

function parseRange(text: string | null): ExpiryRange | undefined {
  return EXPIRY_RANGES.find((range) => String(range) === text)
}

export function parseFilters(params: Pick<URLSearchParams, 'get'>): ContractFilters {
  return {
    query: params.get('q')?.trim() || undefined,
    supplierId: parsePositiveInteger(params.get('fornecedor')),
    inspectorId: parsePositiveInteger(params.get('fiscal')),
    status: parseStatus(params.get('situacao')),
    expiryRange: parseRange(params.get('faixa')),
    page: parsePositiveInteger(params.get('pagina')),
  }
}

export function buildListAddress(filters: ContractFilters): string {
  const entries = {
    q: filters.query,
    fornecedor: filters.supplierId,
    fiscal: filters.inspectorId,
    situacao: filters.status && STATUS_IN_ADDRESS[filters.status],
    faixa: filters.expiryRange,
    pagina: filters.page === 1 ? undefined : filters.page,
  }
  const filled = Object.entries(entries).filter(([, value]) => value !== undefined)
  const search = new URLSearchParams(filled.map(([name, value]) => [name, String(value)])).toString()
  return search ? `${CONTRACTS_ADDRESS}?${search}` : CONTRACTS_ADDRESS
}
