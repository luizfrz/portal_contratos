import { useCallback, useState } from 'react'
import type { Supplier } from '@/domain/types'
import { useAsyncData } from '@/hooks/use-async-data'
import { useDebouncedValue } from '@/hooks/use-debounced-value'

export const ALL_SUPPLIERS = 'Todos os fornecedores'
const SEARCH_DELAY = 250

export type SearchSuppliers = (query: string) => Promise<Supplier[]>
type Option = { id: number | undefined; name: string }

const describeEmptyList = (hasFailed: boolean) =>
  hasFailed ? 'Não foi possível buscar os fornecedores. Digite de novo.' : 'Nenhum fornecedor encontrado.'

export function useSupplierOptions(search: SearchSuppliers) {
  const [typedText, setTypedText] = useState<string | null>(null)
  const text = typedText ?? ''
  const query = useDebouncedValue(text, SEARCH_DELAY)
  const { data, error, isLoading } = useAsyncData(useCallback(() => search(query), [search, query]))
  const allSuppliers: Option[] = text ? [] : [{ id: undefined, name: ALL_SUPPLIERS }]
  const options: Option[] = [...allSuppliers, ...(error ? [] : (data ?? []))]
  const isUpToDate = !isLoading && query === text
  return { typedText, setTypedText, options, isUpToDate, problem: isUpToDate && options.length === 0 ? describeEmptyList(error !== null) : null }
}
