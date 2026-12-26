import { ServiceError, type SessionService } from '../types.ts'
import type { MockContext } from './context.ts'
import type { MockDatabase } from './storage.ts'

// Demonstration accounts have no saved password and accept any.
function isPasswordRight({ passwords }: MockDatabase, userId: number, password: string): boolean {
  return password !== '' && password === (passwords?.[userId] ?? password)
}

export function createSessionService({ store, network }: MockContext): SessionService {
  return {
    async signIn(email, password, role) {
      await network.receive('signIn')
      const database = store.read()
      const user = database.users.find((candidate) => candidate.email === email.trim().toLowerCase() && candidate.role === role)
      if (!user || !isPasswordRight(database, user.id, password)) throw new ServiceError('validation', 'E-mail, senha ou perfil incorretos. Confira e tente de novo.')
      store.write({ ...database, currentUserId: user.id })
      return user
    },
    async getCurrentUser() {
      await network.receive('read')
      const { users, currentUserId } = store.read()
      return users.find(({ id }) => id === currentUserId) ?? null
    },
    async signOut() {
      store.write({ ...store.read(), currentUserId: null })
    },
  }
}
