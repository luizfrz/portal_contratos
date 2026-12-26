import type { Metadata } from 'next'
import { Suspense } from 'react'
import { ContractListScreen } from '@/screens/contract-list/contract-list-screen'
import Loading from './loading'

export const metadata: Metadata = { title: 'Contratos' }

export default function ContractsPage() {
  return (
    <Suspense fallback={<Loading />}>
      <ContractListScreen />
    </Suspense>
  )
}
