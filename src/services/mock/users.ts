import type { User, UserChanges } from '@/domain/types'
import { findProvisionalPasswordErrors, findUserChangesErrors, findUserErrors, type FieldErrors } from '../../domain/schemas.ts'
import type { UserService } from '../types.ts'
import {
  createInspectorInUseError, createOwnAccountError, createOwnPasswordError, createOwnRoleError, createUserNotFoundError, EMAIL_TAKEN, rejectInvalidFields,
} from '../guards.ts'
import { nextId, requireRole, type MockContext } from './context.ts'
import type { MockDatabase } from './storage.ts'

function findEmailErrors(users: User[], email: string, ownId?: number): FieldErrors {
  const isTaken = users.some((user) => user.email === email && user.id !== ownId)
  return isTaken ? EMAIL_TAKEN : {}
}

function requireAccount({ users }: MockDatabase, id: number): User {
  const account = users.find((candidate) => candidate.id === id)
  if (!account) throw createUserNotFoundError()
  return account
}

function rejectInspectorInUse({ contracts }: MockDatabase, id: number): void {
  if (contracts.some(({ inspectorId, closedAt }) => inspectorId === id && !closedAt)) throw createInspectorInUseError()
}

function changeUser(database: MockDatabase, actor: User, [account, changes]: [User, UserChanges]): MockDatabase {
  if (changes.role !== account.role) {
    if (account.id === actor.id) throw createOwnRoleError()
    rejectInspectorInUse(database, account.id)
  }
  return {
    ...database,
    users: database.users.map((user) => (user.id === account.id ? { ...account, ...changes } : user)),
    contracts: database.contracts.map((contract) => (contract.inspectorId === account.id ? { ...contract, inspectorName: changes.name } : contract)),
  }
}

const giveProvisionalPassword = (database: MockDatabase, id: number, password: string): MockDatabase => ({
  ...database,
  passwords: { ...database.passwords, [id]: password },
  provisionalUserIds: [...(database.provisionalUserIds ?? []), id],
})

function changePasswordOf(database: MockDatabase, actor: User, [id, password]: [number, string]): MockDatabase {
  requireAccount(database, id)
  if (id === actor.id) throw createOwnPasswordError()
  rejectInvalidFields(findProvisionalPasswordErrors({ password }))
  return giveProvisionalPassword(database, id, password)
}

const toFields = ({ name, email, role }: UserChanges): UserChanges => ({ name: name.trim(), email: email.trim().toLowerCase(), role })

export function createUserService({ store, network }: MockContext): UserService {
  async function readAsManager(operation: 'read' | 'write') {
    await network.receive(operation)
    const database = store.read()
    return { database, manager: requireRole(database, 'manager') }
  }
  return {
    async listUsers() {
      const { database } = await readAsManager('read')
      return database.users.toSorted((first, second) => first.name.localeCompare(second.name, 'pt-BR'))
    },
    async createUser(input) {
      const { database } = await readAsManager('write')
      const fields = toFields(input)
      rejectInvalidFields({ ...findEmailErrors(database.users, fields.email), ...findUserErrors(input) })
      const user: User = { id: nextId(database.users), ...fields }
      store.write(giveProvisionalPassword({ ...database, users: [...database.users, user] }, user.id, input.password))
      return user
    },
    async updateUser(id, input) {
      const { database, manager } = await readAsManager('write')
      const account = requireAccount(database, id)
      const changes = toFields(input)
      rejectInvalidFields({ ...findEmailErrors(database.users, changes.email, id), ...findUserChangesErrors(input) })
      store.write(changeUser(database, manager, [account, changes]))
      return { id, ...changes }
    },
    async resetPassword(id, password) {
      const { database, manager } = await readAsManager('write')
      store.write(changePasswordOf(database, manager, [id, password]))
    },
    async deleteUser(id) {
      const { database, manager } = await readAsManager('write')
      requireAccount(database, id)
      if (id === manager.id) throw createOwnAccountError()
      rejectInspectorInUse(database, id)
      store.write({ ...database, users: database.users.filter((user) => user.id !== id) })
    },
  }
}
