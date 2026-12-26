import { redirect } from 'next/navigation'
import { DASHBOARD_ADDRESS } from '@/hooks/addresses'

export default function HomePage() {
  redirect(DASHBOARD_ADDRESS)
}
