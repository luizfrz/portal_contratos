import { ServiceError, type SessionService } from '../types.ts'
import type { MockContext } from './context.ts'

export function createSessionService({ store, network }: MockContext): SessionService {
  return {
    async signIn(email, password) {
      await network.receive('signIn')
      const database = store.read()
      const user = database.users.find((candidate) => candidate.email === email.trim().toLowerCase())
      if (!user || !password) throw new ServiceError('validation', 'E-mail ou senha incorretos. Confira e tente de novo.')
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
