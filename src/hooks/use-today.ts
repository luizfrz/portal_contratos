import { useSyncExternalStore } from 'react'
import { dateInBrasilia } from '@/domain/dates'

const ignoreChanges = () => () => {}

export function useToday(): string {
  return useSyncExternalStore(
    ignoreChanges,
    () => dateInBrasilia(new Date()),
    () => '',
  )
}
