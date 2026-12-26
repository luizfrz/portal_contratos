import { NotFoundMessage } from '@/components/status-message/not-found-message'
import page from '@/screens/page.module.css'

export default function ContractNotFound() {
  return (
    <div className={page.page}>
      <NotFoundMessage />
    </div>
  )
}
