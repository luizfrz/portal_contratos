import { useEffect, useSyncExternalStore } from 'react'
import { CONTRACTS_ADDRESS, resolveDestination } from './addresses'

const STORAGE_KEY = 'portal-list-address'
const ignoreChanges = () => () => {}

export function useListAddress(): string {
  return useSyncExternalStore(
    ignoreChanges,
    () => resolveDestination(sessionStorage.getItem(STORAGE_KEY)),
    () => CONTRACTS_ADDRESS,
  )
}

export function useRememberListAddress(address: string): void {
  useEffect(() => sessionStorage.setItem(STORAGE_KEY, address), [address])
}
