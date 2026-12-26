import { StatusMessage } from '@/components/status-message/status-message'
import page from '@/screens/page.module.css'

export default function Loading() {
  return (
    <div className={page.page}>
      <StatusMessage title="Carregando…" />
    </div>
  )
}
