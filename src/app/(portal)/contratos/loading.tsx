import { Loading } from '@/components/loading/loading'

export default function ContractsLoading() {
  return (
    <div className="px-gutter pt-6 pb-12">
      <Loading label="Carregando…" />
    </div>
  )
}
