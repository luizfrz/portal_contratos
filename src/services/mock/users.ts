import type { User } from '@/domain/types'
import { findUserErrors, type FieldErrors } from '../../domain/schemas.ts'
import type { UserService } from '../types.ts'
import { nextId, requireRole, type MockContext } from './context.ts'
import { rejectInvalidFields } from './contract-guards.ts'

function findEmailErrors(users: User[], email: string): FieldErrors {
  const isTaken = users.some((user) => user.email === email)
  return isTaken ? { email: 'Já existe um usuário com este e-mail.' } : {}
}

export function createUserService({ store, network }: MockContext): UserService {
  return {
    async listUsers() {
      await network.receive('read')
      const database = store.read()
      requireRole(database, 'manager')
      return database.users.toSorted((first, second) => first.name.localeCompare(second.name, 'pt-BR'))
    },
    async createUser(input) {
      await network.receive('write')
      const database = store.read()
      requireRole(database, 'manager')
      const email = input.email.trim().toLowerCase()
      rejectInvalidFields({ ...findEmailErrors(database.users, email), ...findUserErrors(input) })
      const user: User = { id: nextId(database.users), name: input.name.trim(), email, role: input.role }
      store.write({
        ...database,
        users: [...database.users, user],
        passwords: { ...database.passwords, [user.id]: input.password },
      })
      return user
    },
  }
}
