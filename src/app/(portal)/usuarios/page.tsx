import type { Metadata } from 'next'
import { UsersScreen } from '@/screens/users/users-screen'

export const metadata: Metadata = { title: 'Realizar cadastro' }

export default function UsersPage() {
  return <UsersScreen />
}
