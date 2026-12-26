import type { Contract, ContractInput } from '@/domain/types'

export type SupplierSource = 'registered' | 'new'
export type ContractDraft = { edits: Partial<ContractInput>; supplierSource: SupplierSource }

export const EMPTY_DRAFT: ContractDraft = { edits: {}, supplierSource: 'registered' }

export const EMPTY_CONTRACT: ContractInput = {
  number: '',
  subject: '',
  supplierCnpj: '',
  supplierName: '',
  valueInCents: 0,
  startDate: '',
  endDate: '',
  inspectorId: 0,
}

export function toContractInput(contract: Contract): ContractInput {
  const { number, subject, supplierCnpj, supplierName, valueInCents, startDate, endDate, inspectorId } = contract
  return { number, subject, supplierCnpj, supplierName, valueInCents, startDate, endDate, inspectorId }
}

export function mergeEdits(saved: ContractInput, edits: Partial<ContractInput>, isAmended: boolean): ContractInput {
  const merged = { ...saved, ...edits }
  if (!isAmended) return merged
  return { ...merged, valueInCents: saved.valueInCents, startDate: saved.startDate, endDate: saved.endDate }
}
