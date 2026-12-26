import type { Metadata } from 'next'
import { CreateContractScreen } from '@/screens/contract-form/create-contract-screen'

export const metadata: Metadata = { title: 'Cadastrar contrato' }

export default function CreateContractPage() {
  return <CreateContractScreen />
}
