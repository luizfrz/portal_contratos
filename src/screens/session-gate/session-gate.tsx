'use client'

import { useRouter } from 'next/navigation'
import { useEffect, type ReactNode } from 'react'
import { Header } from '@/components/header/header'
import { LoadFailure } from '@/components/status-message/load-failure'
import { StatusMessage } from '@/components/status-message/status-message'
import { buildSignInAddress } from '@/hooks/addresses'
import { CurrentUserContext } from '@/hooks/current-user'
import { useAsyncData } from '@/hooks/use-async-data'
import { portal } from '@/services/portal'
import styles from './session-gate.module.css'

export function SessionGate({ children }: { children: ReactNode }) {
  const router = useRouter()
  const { data: user, error, isLoading, reload } = useAsyncData(portal.getCurrentUser)
  const isSignedOut = !user && !error && !isLoading

  useEffect(() => {
    if (isSignedOut) router.replace(buildSignInAddress(window.location))
  }, [isSignedOut, router])

  async function signOut() {
    await portal.signOut()
    router.replace('/entrar')
  }

  if (!user) {
    return (
      <main className={styles.waiting}>
        {error ? <LoadFailure error={error} onRetry={reload} /> : <StatusMessage title="Abrindo o portal…" />}
      </main>
    )
  }
  return (
    <CurrentUserContext value={user}>
      <div className={styles.portal}>
        <Header userName={user.name} role={user.role} onSignOut={signOut} />
        <main className={styles.content}>{children}</main>
        <footer className={styles.footer}>Demonstração com dados fictícios. Nada do que for digitado sai deste navegador.</footer>
      </div>
    </CurrentUserContext>
  )
}
