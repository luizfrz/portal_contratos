import type { Metadata } from 'next'
import { EditContractScreen } from '@/screens/contract-form/edit-contract-screen'
import { parseContractId } from '../parse-contract-id'

export const metadata: Metadata = { title: 'Alterar contrato' }

export default async function EditContractPage({ params }: PageProps<'/contratos/[id]/editar'>) {
  const id = parseContractId((await params).id)
  return <EditContractScreen key={id} id={id} />
}
