import type { Metadata } from 'next'
import { DashboardScreen } from '@/screens/dashboard/dashboard-screen'

export const metadata: Metadata = { title: 'Painel' }

export default function DashboardPage() {
  return <DashboardScreen />
}
