import { createContext, useContext } from 'react'
import type { User } from '@/domain/types'

export const CurrentUserContext = createContext<User | null>(null)

export const ReloadCurrentUserContext = createContext<() => void>(() => {})

export const useReloadCurrentUser = () => useContext(ReloadCurrentUserContext)

export function useCurrentUser(): User {
  const user = useContext(CurrentUserContext)
  if (!user) throw new Error('useCurrentUser must be used inside SessionGate.')
  return user
}
