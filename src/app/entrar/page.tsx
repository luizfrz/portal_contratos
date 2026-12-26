import type { Metadata } from 'next'
import { resolveDestination, SESSION_ENDED_REASON } from '@/hooks/addresses'
import { SignInScreen } from '@/screens/sign-in/sign-in-screen'

export const metadata: Metadata = { title: 'Entrar' }

export default async function SignInPage({ searchParams }: PageProps<'/entrar'>) {
  const { destino, motivo } = await searchParams
  return <SignInScreen destination={resolveDestination(destino)} hasSessionEnded={motivo === SESSION_ENDED_REASON} />
}
