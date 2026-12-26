import type { Metadata } from 'next'
import { UsersScreen } from '@/screens/users/users-screen'

export const metadata: Metadata = { title: 'Usuários' }

export default function UsersPage() {
  return <UsersScreen />
}
