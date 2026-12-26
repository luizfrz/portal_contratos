import { matchesQuery } from '../../domain/search.ts'
import { createSupplierNotFoundError } from '../guards.ts'
import type { DirectoryService } from '../types.ts'
import { requireUser, type MockContext } from './context.ts'

const MAX_SUGGESTIONS = 20

export function createDirectoryService({ store, network }: MockContext): DirectoryService {
  async function readAsUser() {
    await network.receive('read')
    const database = store.read()
    requireUser(database)
    return database
  }
  return {
    async searchSuppliers(query) {
      const { suppliers } = await readAsUser()
      return suppliers
        .filter(({ name, cnpj }) => matchesQuery({ number: '', subject: '', supplierName: name, supplierCnpj: cnpj }, query))
        .toSorted((first, second) => first.name.localeCompare(second.name, 'pt-BR'))
        .slice(0, MAX_SUGGESTIONS)
    },
    async getSupplier(id) {
      const supplier = (await readAsUser()).suppliers.find((candidate) => candidate.id === id)
      if (!supplier) throw createSupplierNotFoundError()
      return supplier
    },
    async listInspectors() {
      const { users } = await readAsUser()
      return users
        .filter(({ role }) => role === 'inspector')
        .map(({ id, name }) => ({ id, name }))
        .toSorted((first, second) => first.name.localeCompare(second.name, 'pt-BR'))
    },
  }
}
