import type { Metadata } from 'next'
import { ContractDetailsScreen } from '@/screens/contract-details/contract-details-screen'
import { parseContractId } from './parse-contract-id'

const NOTICES = new Map<unknown, string>([
  ['cadastrado', 'Contrato criado com sucesso'],
  ['alterado', 'Alterações salvas.'],
])

export const metadata: Metadata = { title: 'Contrato' }

export default async function ContractPage({ params, searchParams }: PageProps<'/contratos/[id]'>) {
  const id = parseContractId((await params).id)
  const { aviso } = await searchParams
  return <ContractDetailsScreen key={id} id={id} initialNotice={NOTICES.get(aviso) ?? null} />
}
