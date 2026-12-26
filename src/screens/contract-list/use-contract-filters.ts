import { useRouter, useSearchParams } from 'next/navigation'
import { useMemo } from 'react'
import type { ContractFilters } from '@/domain/types'
import { useRememberListAddress } from '@/hooks/use-list-address'
import { buildListAddress, parseFilters } from './filter-address'

export function useContractFilters() {
  const router = useRouter()
  const params = useSearchParams()
  const filters = useMemo(() => parseFilters(params), [params])
  const buildChangedAddress = (change: ContractFilters) => buildListAddress({ ...filters, page: undefined, ...change })
  useRememberListAddress(buildListAddress(filters))

  return {
    filters,
    applyFilters: (change: ContractFilters) => router.push(buildChangedAddress(change), { scroll: false }),
    applyTypedFilters: (change: ContractFilters) => router.replace(buildChangedAddress(change), { scroll: false }),
  }
}
