import type { Supplier, SupplierInput } from '@/domain/types'
import { normalizeCnpj } from '../../domain/cnpj.ts'
import { renameSupplier } from '../../domain/contract-changes.ts'
import { findSupplierErrors, type FieldErrors } from '../../domain/schemas.ts'
import { CNPJ_LOCKED, CNPJ_TAKEN, createSupplierInUseError, createSupplierNotFoundError, rejectInvalidFields } from '../guards.ts'
import type { SupplierWriter } from '../types.ts'
import { nextId, requireRole, type MockContext } from './context.ts'
import type { MockDatabase } from './storage.ts'

const toFields = ({ name, cnpj }: SupplierInput): SupplierInput => ({ name: name.trim(), cnpj: normalizeCnpj(cnpj) })

function findCnpjErrors({ suppliers }: MockDatabase, cnpj: string, ownId?: number): FieldErrors {
  return suppliers.some((supplier) => supplier.cnpj === cnpj && supplier.id !== ownId) ? CNPJ_TAKEN : {}
}

const hasContracts = ({ contracts }: MockDatabase, { cnpj }: Supplier) => contracts.some(({ supplierCnpj }) => supplierCnpj === cnpj)

function requireSupplier({ suppliers }: MockDatabase, id: number): Supplier {
  const supplier = suppliers.find((candidate) => candidate.id === id)
  if (!supplier) throw createSupplierNotFoundError()
  return supplier
}

export function createSupplierWriter({ store, network, now }: MockContext): SupplierWriter {
  async function readAsManager() {
    await network.receive('write')
    const database = store.read()
    return { database, manager: requireRole(database, 'manager') }
  }
  return {
    async createSupplier(input) {
      const { database } = await readAsManager()
      const fields = toFields(input)
      rejectInvalidFields({ ...findCnpjErrors(database, fields.cnpj), ...findSupplierErrors(input) })
      const supplier = { id: nextId(database.suppliers), ...fields }
      store.write({ ...database, suppliers: [...database.suppliers, supplier] })
      return supplier
    },
    async updateSupplier(id, input) {
      const { database, manager } = await readAsManager()
      const current = requireSupplier(database, id)
      const updated = { id, ...toFields(input) }
      const isLocked = updated.cnpj !== current.cnpj && hasContracts(database, current)
      rejectInvalidFields({ ...findCnpjErrors(database, updated.cnpj, id), ...(isLocked && CNPJ_LOCKED), ...findSupplierErrors(input) })
      const authorship = { authorName: manager.name, createdAt: now().toISOString() }
      const isRenamed = updated.name !== current.name
      store.write({
        ...database,
        suppliers: database.suppliers.map((supplier) => (supplier.id === id ? updated : supplier)),
        contracts: database.contracts.map((contract) =>
          isRenamed && contract.supplierCnpj === current.cnpj ? renameSupplier(contract, updated.name, authorship) : contract,
        ),
      })
      return updated
    },
    async deleteSupplier(id) {
      const { database } = await readAsManager()
      if (hasContracts(database, requireSupplier(database, id))) throw createSupplierInUseError()
      store.write({ ...database, suppliers: database.suppliers.filter((supplier) => supplier.id !== id) })
    },
  }
}
