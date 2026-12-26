import { findPasswordChangeErrors } from '../../domain/schemas.ts'
import { createFieldsError, createSessionError, createSignInError, rejectInvalidFields, WRONG_CURRENT_PASSWORD } from '../guards.ts'
import type { SessionService } from '../types.ts'
import { findCurrentUser, toCurrentUser, type MockContext } from './context.ts'
import type { MockDatabase } from './storage.ts'

// Demonstration accounts have no saved password and accept any.
export function isPasswordRight({ passwords }: MockDatabase, userId: number, password: string): boolean {
  return password !== '' && password === (passwords?.[userId] ?? password)
}

export function createSessionService({ store, network }: MockContext): SessionService {
  return {
    async signIn(email, password, role) {
      await network.receive('signIn')
      const database = store.read()
      const user = database.users.find((candidate) => candidate.email === email.trim().toLowerCase() && candidate.role === role)
      if (!user || !isPasswordRight(database, user.id, password)) throw createSignInError()
      store.write({ ...database, currentUserId: user.id })
      return toCurrentUser(database, user)
    },
    async getCurrentUser() {
      await network.receive('read')
      return findCurrentUser(store.read())
    },
    async changePassword(input) {
      await network.receive('write')
      const database = store.read()
      const user = findCurrentUser(database)
      if (!user) throw createSessionError()
      rejectInvalidFields(findPasswordChangeErrors(input))
      if (!isPasswordRight(database, user.id, input.currentPassword)) throw createFieldsError(WRONG_CURRENT_PASSWORD)
      store.write({
        ...database,
        passwords: { ...database.passwords, [user.id]: input.password },
        provisionalUserIds: database.provisionalUserIds?.filter((id) => id !== user.id),
      })
    },
    async signOut() {
      store.write({ ...store.read(), currentUserId: null })
    },
  }
}
