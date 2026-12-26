import type { Metadata } from 'next'
import { SuppliersScreen } from '@/screens/suppliers/suppliers-screen'

export const metadata: Metadata = { title: 'Empresas' }

export default function SuppliersPage() {
  return <SuppliersScreen />
}
