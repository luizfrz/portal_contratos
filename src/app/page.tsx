import { redirect } from 'next/navigation'
import { CONTRACTS_ADDRESS } from '@/hooks/addresses'

export default function HomePage() {
  redirect(CONTRACTS_ADDRESS)
}
