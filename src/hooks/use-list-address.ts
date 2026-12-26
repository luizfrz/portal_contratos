import { useEffect, useSyncExternalStore } from 'react'
import { CONTRACTS_ADDRESS } from './addresses'

const STORAGE_KEY = 'portal-list-address'
const ignoreChanges = () => () => {}

export function useListAddress(): string {
  return useSyncExternalStore(
    ignoreChanges,
    () => sessionStorage.getItem(STORAGE_KEY) ?? CONTRACTS_ADDRESS,
    () => CONTRACTS_ADDRESS,
  )
}

export function useRememberListAddress(address: string): void {
  useEffect(() => sessionStorage.setItem(STORAGE_KEY, address), [address])
}
