import { ServiceError } from '../types.ts'

const MINIMUM_DELAY = 150
const MAXIMUM_DELAY = 400
const SLOW_DELAY = 4_000

export type RequestKind = 'read' | 'write' | 'signIn'
export type Situation = 'slow' | 'offline' | 'conflict' | 'sessionExpired'
export type Network = { receive(kind: RequestKind): Promise<void> }

declare global {
  interface Window {
    simulate?: (situation: Situation | null) => void
  }
}

const pause = (milliseconds: number) => new Promise<void>((resolve) => setTimeout(resolve, milliseconds))
const randomDelay = () => MINIMUM_DELAY + Math.random() * (MAXIMUM_DELAY - MINIMUM_DELAY)

export const createConflictError = () => new ServiceError('conflict', 'O contrato foi alterado por outra pessoa.')
export const createSessionError = () => new ServiceError('session', 'Sua sessão terminou. Entre novamente.')
const createConnectionError = () =>
  new ServiceError('connection', 'Não foi possível conectar ao portal. Verifique sua internet.')

export function createBrowserNetwork(): Network {
  let situation: Situation | null = null
  if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
    window.simulate = (next) => {
      situation = next
    }
  }
  return {
    async receive(kind) {
      await pause(situation === 'slow' ? SLOW_DELAY : randomDelay())
      if (situation === 'offline') throw createConnectionError()
      if (situation === 'conflict' && kind === 'write') throw createConflictError()
      if (situation === 'sessionExpired' && kind !== 'signIn') throw createSessionError()
      if (kind === 'signIn') situation = null
    },
  }
}
