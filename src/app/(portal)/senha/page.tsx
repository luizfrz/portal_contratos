import type { Metadata } from 'next'
import { ChangePasswordScreen } from '@/screens/password/change-password-screen'

export const metadata: Metadata = { title: 'Trocar senha' }

export default function PasswordPage() {
  return <ChangePasswordScreen />
}
