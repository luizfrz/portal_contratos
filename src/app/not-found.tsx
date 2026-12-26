import { NotFoundMessage } from '@/components/status-message/not-found-message'
import page from '@/screens/page.module.css'

export default function NotFound() {
  return (
    <main className={page.page}>
      <NotFoundMessage />
    </main>
  )
}
