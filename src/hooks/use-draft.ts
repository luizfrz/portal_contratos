import { useEffect, useState } from 'react'
import { SESSION_ENDED_EVENT } from './use-leave-when-session-ends'

const STORAGE_KEY = 'portal-draft'

function readKeptDraft<Draft>(): Draft | null {
  const { address, draft } = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? '{}') as { address?: string; draft?: Draft }
  return address === window.location.pathname && draft ? draft : null
}

export function useDraft<Draft extends object>(empty: Draft) {
  const [draft, setDraft] = useState<Draft>(() => readKeptDraft<Draft>() ?? empty)

  useEffect(() => sessionStorage.removeItem(STORAGE_KEY), [])
  useEffect(() => {
    const keep = () => sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ address: window.location.pathname, draft }))
    window.addEventListener(SESSION_ENDED_EVENT, keep)
    return () => window.removeEventListener(SESSION_ENDED_EVENT, keep)
  }, [draft])

  return [draft, setDraft] as const
}
