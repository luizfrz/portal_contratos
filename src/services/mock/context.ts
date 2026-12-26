import type { Contract, CurrentUser, User } from '@/domain/types'
import { createContractNotFoundError, createProvisionalPasswordError, createRoleError, createSessionError } from '../guards.ts'
import type { Network } from './simulation.ts'
import type { DatabaseStore, MockDatabase } from './storage.ts'

export type MockContext = {
  store: DatabaseStore
  network: Network
  now(): Date
  documentUrls: Map<number, string>
}

export const toCurrentUser = ({ provisionalUserIds = [] }: MockDatabase, user: User): CurrentUser => ({
  ...user,
  mustChangePassword: provisionalUserIds.includes(user.id),
})

export function findCurrentUser(database: MockDatabase): CurrentUser | null {
  const user = database.users.find(({ id }) => id === database.currentUserId)
  return user ? toCurrentUser(database, user) : null
}

export function requireUser(database: MockDatabase): User {
  const user = findCurrentUser(database)
  if (!user) throw createSessionError()
  if (user.mustChangePassword) throw createProvisionalPasswordError()
  return user
}

export function requireRole(database: MockDatabase, role: User['role']): User {
  const user = requireUser(database)
  if (user.role !== role) throw createRoleError()
  return user
}

export function listVisibleContracts({ contracts }: MockDatabase, user: User): Contract[] {
  return user.role === 'manager' ? contracts : contracts.filter(({ inspectorId }) => inspectorId === user.id)
}

export function requireContract(database: MockDatabase, user: User, id: number): Contract {
  const contract = listVisibleContracts(database, user).find((candidate) => candidate.id === id)
  if (!contract) throw createContractNotFoundError()
  return contract
}

export const nextId = (records: { id: number }[]) => Math.max(0, ...records.map(({ id }) => id)) + 1
