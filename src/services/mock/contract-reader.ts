import { dateInBrasilia } from '../../domain/dates.ts'
import type { ContractReader } from '../types.ts'
import { listVisibleContracts, requireContract, requireUser, type MockContext } from './context.ts'
import { buildDashboard, buildPage, filterForDashboard } from './contract-queries.ts'

export function createContractReader({ store, network, now, documentUrls }: MockContext): ContractReader {
  async function readAsUser() {
    await network.receive('read')
    const database = store.read()
    return { database, user: requireUser(database) }
  }
  return {
    async getDashboard(filters) {
      const { database, user } = await readAsUser()
      const contracts = filterForDashboard(listVisibleContracts(database, user), filters, database.suppliers)
      return buildDashboard(contracts, dateInBrasilia(now()))
    },
    async listContracts(filters) {
      const { database, user } = await readAsUser()
      const contracts = filterForDashboard(listVisibleContracts(database, user), filters, database.suppliers)
      return buildPage(contracts, filters, dateInBrasilia(now()))
    },
    async getContract(id) {
      const { database, user } = await readAsUser()
      return requireContract(database, user, id)
    },
    async getDocumentUrl(id, isSigned = false) {
      const { database, user } = await readAsUser()
      requireContract(database, user, id)
      return (!isSigned && documentUrls.get(id)) || null
    },
  }
}
