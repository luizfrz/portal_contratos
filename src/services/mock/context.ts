import type { Contract, User } from '@/domain/types'
import { ServiceError } from '../types.ts'
import { createSessionError, type Network } from './simulation.ts'
import type { DatabaseStore, MockDatabase } from './storage.ts'

export type MockContext = {
  store: DatabaseStore
  network: Network
  now(): Date
  documentUrls: Map<number, string>
}

export function requireUser(database: MockDatabase): User {
  const user = database.users.find(({ id }) => id === database.currentUserId)
  if (!user) throw createSessionError()
  return user
}

export function requireRole(database: MockDatabase, role: User['role']): User {
  const user = requireUser(database)
  if (user.role !== role) throw new ServiceError('notFound', 'Esta ação não está disponível para o seu perfil.')
  return user
}

export function listVisibleContracts({ contracts }: MockDatabase, user: User): Contract[] {
  return user.role === 'manager' ? contracts : contracts.filter(({ inspectorId }) => inspectorId === user.id)
}

export function requireContract(database: MockDatabase, user: User, id: number): Contract {
  const contract = listVisibleContracts(database, user).find((candidate) => candidate.id === id)
  if (!contract) throw new ServiceError('notFound', 'Contrato não encontrado.')
  return contract
}

export const nextId = (records: { id: number }[]) => Math.max(0, ...records.map(({ id }) => id)) + 1
