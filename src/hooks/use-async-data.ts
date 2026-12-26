import { useEffect, useState } from 'react'
import { ServiceError } from '@/services/types'
import { useLeaveWhenSessionEnds } from './use-leave-when-session-ends'

type Settled<Data> = {
  load: (() => Promise<Data>) | null
  attempt: number
  data: Data | null
  error: unknown
}

export function useAsyncData<Data>(load: () => Promise<Data>) {
  const [attempt, setAttempt] = useState(0)
  const [settled, setSettled] = useState<Settled<Data>>({ load: null, attempt: 0, data: null, error: null })

  useEffect(() => {
    let isCurrent = true
    load().then(
      (data) => isCurrent && setSettled({ load, attempt, data, error: null }),
      (error: unknown) => isCurrent && setSettled((previous) => ({ load, attempt, data: previous.data, error })),
    )
    return () => {
      isCurrent = false
    }
  }, [load, attempt])

  const { data, error } = settled
  if (error && !(error instanceof ServiceError)) throw error
  useLeaveWhenSessionEnds(error as ServiceError | null)
  const isLoading = settled.load !== load || settled.attempt !== attempt

  return {
    data,
    error: isLoading ? null : (error as ServiceError | null),
    isLoading,
    reload: () => setAttempt((current) => current + 1),
    replaceData: (next: Data) => setSettled((previous) => ({ ...previous, data: next, error: null })),
  }
}
