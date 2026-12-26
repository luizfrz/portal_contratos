'use client'

import { usePathname, useRouter } from 'next/navigation'
import { useEffect, type ReactNode } from 'react'
import { Header } from '@/components/header/header'
import { Loading } from '@/components/loading/loading'
import { LoadFailure } from '@/components/status-message/load-failure'
import { buildSignInAddress } from '@/hooks/addresses'
import { CurrentUserContext } from '@/hooks/current-user'
import { useAsyncData } from '@/hooks/use-async-data'
import { portal } from '@/services/portal'
import { findCurrentHref, MENUS } from './menus'

export function SessionGate({ children }: { children: ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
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
      <main className="px-gutter py-6">
        {error ? <LoadFailure error={error} onRetry={reload} /> : <Loading label="Abrindo o portal…" />}
      </main>
    )
  }
  const menu = MENUS[user.role]
  return (
    <CurrentUserContext value={user}>
      <div className="flex min-h-dvh flex-col">
        <Header userName={user.name} role={user.role} menu={menu} currentHref={findCurrentHref(menu, pathname)} onSignOut={signOut} />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-divider px-gutter py-4 text-sm text-muted">Demonstração com dados fictícios. Nada do que for digitado sai deste navegador.</footer>
      </div>
    </CurrentUserContext>
  )
}
