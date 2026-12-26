import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import type { ServiceError } from '@/services/types'
import { buildSignInAddress, SESSION_ENDED_REASON } from './addresses'

export const SESSION_ENDED_EVENT = 'portal-session-ended'

export function useLeaveWhenSessionEnds(error: ServiceError | null) {
  const router = useRouter()
  const hasSessionEnded = error?.kind === 'session'

  useEffect(() => {
    if (!hasSessionEnded) return
    window.dispatchEvent(new Event(SESSION_ENDED_EVENT))
    router.replace(buildSignInAddress(window.location, SESSION_ENDED_REASON))
  }, [hasSessionEnded, router])
}
