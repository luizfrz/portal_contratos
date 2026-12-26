import { RANGE_LABELS } from '@/components/labels'
import { Menu } from '@/components/menu/menu'
import { EXPIRY_RANGES } from '@/domain/contract-status'
import type { ContractFilters } from '@/domain/types'
import { buildListAddress } from './filter-address'

export function DeadlineMenu({ filters }: { filters: ContractFilters }) {
  const buildHref = ({ status, expiryRange }: Pick<ContractFilters, 'status' | 'expiryRange'>) =>
    buildListAddress({ ...filters, status, expiryRange, page: undefined })
  const items = [
    { label: 'Todos', href: buildHref({}) },
    { label: 'Vencidos', href: buildHref({ status: 'overdue' }) },
    ...EXPIRY_RANGES.map((expiryRange) => ({ label: RANGE_LABELS[expiryRange], href: buildHref({ expiryRange }) })),
  ]
  return <Menu label="Prazo" items={items} currentHref={buildHref(filters)} />
}
