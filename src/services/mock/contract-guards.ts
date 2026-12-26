import type { Contract, ContractInput, User } from '@/domain/types'
import { normalizeCnpj } from '../../domain/cnpj.ts'
import type { ContractParties } from '../../domain/contract-changes.ts'
import type { FieldErrors } from '../../domain/schemas.ts'
import { createFieldsError, INSPECTOR_MISSING, NUMBER_TAKEN } from '../guards.ts'
import { nextId } from './context.ts'
import type { MockDatabase } from './storage.ts'

export function findNumberErrors(contracts: Contract[], number: string, ownId?: number): FieldErrors {
  const wanted = number.trim().toLowerCase()
  const isTaken = contracts.some((contract) => contract.id !== ownId && contract.number.toLowerCase() === wanted)
  return isTaken ? NUMBER_TAKEN : {}
}

export function findParties(database: MockDatabase, input: ContractInput): ContractParties {
  const cnpj = normalizeCnpj(input.supplierCnpj)
  const supplier = database.suppliers.find((candidate) => candidate.cnpj === cnpj)
  const inspector = database.users.find(({ id, role }: User) => id === input.inspectorId && role === 'inspector')
  if (!inspector) throw createFieldsError(INSPECTOR_MISSING)
  return { inspector, supplier: supplier ?? { id: nextId(database.suppliers), name: input.supplierName.trim(), cnpj } }
}
