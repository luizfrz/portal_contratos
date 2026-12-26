import { useCallback, useState } from 'react'
import type { Supplier } from '@/domain/types'
import { useAsyncData } from '@/hooks/use-async-data'
import { useDebouncedValue } from '@/hooks/use-debounced-value'

export const ALL_SUPPLIERS = 'Todos os fornecedores'
const SEARCH_DELAY = 250

export type SearchSuppliers = (query: string) => Promise<Supplier[]>
type Option = { id: number | undefined; name: string }

export function useSupplierOptions(search: SearchSuppliers) {
  const [typedText, setTypedText] = useState<string | null>(null)
  const text = typedText ?? ''
  const query = useDebouncedValue(text, SEARCH_DELAY)
  const { data, isLoading } = useAsyncData(useCallback(() => search(query), [search, query]))
  const allSuppliers: Option[] = text ? [] : [{ id: undefined, name: ALL_SUPPLIERS }]
  const options: Option[] = [...allSuppliers, ...(data ?? [])]
  const isUpToDate = !isLoading && query === text
  return { typedText, setTypedText, options, isUpToDate, hasNoMatch: isUpToDate && options.length === 0 }
}
