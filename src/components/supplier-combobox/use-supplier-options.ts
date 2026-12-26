import { useCallback, useState } from 'react'
import type { Supplier } from '@/domain/types'
import { useAsyncData } from '@/hooks/use-async-data'
import { useDebouncedValue } from '@/hooks/use-debounced-value'

const SEARCH_DELAY = 250

export type SearchSuppliers = (query: string) => Promise<Supplier[]>
type Option = { name: string; supplier?: Supplier }

const describeEmptyList = (hasFailed: boolean) =>
  hasFailed ? 'Não foi possível buscar os fornecedores. Digite de novo.' : 'Nenhum fornecedor encontrado.'

const toOptions = (suppliers: Supplier[] | null): Option[] => (suppliers ?? []).map((supplier) => ({ name: supplier.name, supplier }))

export function useSupplierOptions(search: SearchSuppliers, emptyLabel?: string) {
  const [typedText, setTypedText] = useState<string | null>(null)
  const text = typedText ?? ''
  const query = useDebouncedValue(text, SEARCH_DELAY)
  const { data, error, isLoading } = useAsyncData(useCallback(() => search(query), [search, query]))
  const emptyOption: Option[] = emptyLabel && !text ? [{ name: emptyLabel }] : []
  const options: Option[] = [...emptyOption, ...(error ? [] : toOptions(data))]
  const isUpToDate = !isLoading && query === text
  return { typedText, setTypedText, options, isUpToDate, problem: isUpToDate && options.length === 0 ? describeEmptyList(error !== null) : null }
}
