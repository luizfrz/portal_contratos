import { ExpiryChart } from '@/components/expiry-chart/expiry-chart'
import { countContracts, STATUS_LABELS } from '@/components/labels'
import { Metric } from '@/components/metric/metric'
import { sumByRange, type RangeTotal } from '@/domain/contract-status'
import { formatMoney } from '@/domain/money'
import type { Dashboard } from '@/domain/types'
import { buildListAddress } from '../contract-list/filter-address'

const PANEL = 'bg-panel px-gutter py-8 text-on-panel wide:min-h-94 wide:py-10'
const HEADLINE = 'text-headline text-balance'

function buildHeadline(totals: RangeTotal[]): string {
  const inThirtyDays = totals[0].contractCount
  const count = inThirtyDays || totals.reduce((total, { contractCount }) => total + contractCount, 0)
  if (count === 0) return 'Nenhum contrato vence nos próximos 90 dias'
  return `${countContracts(count)} ${count === 1 ? 'vence' : 'vencem'} em até ${inThirtyDays ? 30 : 90} dias`
}

export function DashboardPanel({ dashboard }: { dashboard: Dashboard | undefined }) {
  if (!dashboard) {
    return (
      <section className={PANEL}>
        <h1 className={HEADLINE}>Calculando os prazos…</h1>
      </section>
    )
  }
  const totals = sumByRange(dashboard.expirations, dashboard.today)
  return (
    <div className={`${PANEL} grid gap-x-16 gap-y-8 wide:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]`}>
      <section className="flex flex-col justify-between gap-6" aria-label="Resumo">
        <h1 className={HEADLINE}>{buildHeadline(totals)}</h1>
        <dl>
          <Metric label="Contratos ativos" value={dashboard.activeCount.toLocaleString('pt-BR')} />
          <Metric label="Valor total" value={formatMoney(dashboard.activeTotalInCents)} />
          <Metric
            label={STATUS_LABELS.overdue}
            value={dashboard.overdueCount.toLocaleString('pt-BR')}
            href={dashboard.overdueCount > 0 ? buildListAddress({ status: 'overdue' }) : undefined}
          />
        </dl>
      </section>
      <ExpiryChart totals={totals} buildRangeHref={(expiryRange) => buildListAddress({ expiryRange })} />
    </div>
  )
}
