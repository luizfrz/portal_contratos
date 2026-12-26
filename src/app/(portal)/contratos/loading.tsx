import { Loading } from '@/components/loading/loading'
import page from '@/screens/page.module.css'

export default function ContractsLoading() {
  return (
    <div className={page.page}>
      <Loading label="Carregando…" />
    </div>
  )
}
