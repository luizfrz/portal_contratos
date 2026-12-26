import type { Contract, ContractInput, User } from '@/domain/types'
import { normalizeCnpj } from '../../domain/cnpj.ts'
import { findDocumentProblem } from '../../domain/documents.ts'
import type { FieldErrors } from '../../domain/schemas.ts'
import { ServiceError } from '../types.ts'
import { nextId } from './context.ts'
import type { ContractParties } from './contract-changes.ts'
import { createConflictError } from './simulation.ts'
import type { MockDatabase } from './storage.ts'

export function rejectInvalidFields(errors: FieldErrors): void {
  if (Object.keys(errors).length === 0) return
  throw new ServiceError('validation', 'Confira os campos destacados.', errors)
}

export function rejectOutdatedVersion(contract: Contract, version: number): void {
  if (contract.version !== version) throw createConflictError()
}

export function rejectClosedContract(contract: Contract): void {
  if (!contract.closedAt) return
  throw new ServiceError('validation', 'Este contrato foi encerrado e não aceita mais registros.')
}

export async function findDocumentErrors(document: File | null): Promise<FieldErrors> {
  const problem = document && (await findDocumentProblem(document))
  return problem ? { document: problem } : {}
}

export function findNumberErrors(contracts: Contract[], number: string, ownId?: number): FieldErrors {
  const wanted = number.trim().toLowerCase()
  const isTaken = contracts.some((contract) => contract.id !== ownId && contract.number.toLowerCase() === wanted)
  return isTaken ? { number: 'Já existe um contrato com este número.' } : {}
}

export function findLockedFieldErrors(contract: Contract, input: ContractInput): FieldErrors {
  if (contract.amendments.length === 0) return {}
  const lockedFields = ['valueInCents', 'startDate', 'endDate'] as const
  const changed = lockedFields.filter((field) => contract[field] !== input[field])
  return Object.fromEntries(changed.map((field) => [field, 'Muda somente por aditivo.']))
}

export function findParties(database: MockDatabase, input: ContractInput): ContractParties {
  const cnpj = normalizeCnpj(input.supplierCnpj)
  const supplier = database.suppliers.find((candidate) => candidate.cnpj === cnpj)
  const inspector = database.users.find(({ id, role }: User) => id === input.inspectorId && role === 'inspector')
  if (!inspector) throw new ServiceError('validation', 'Confira os campos destacados.', { inspectorId: 'Escolha o fiscal responsável.' })
  return { inspector, supplier: supplier ?? { id: nextId(database.suppliers), name: input.supplierName.trim(), cnpj } }
}
