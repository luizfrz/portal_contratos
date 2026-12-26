import { ExpirationTimeline } from '@/components/expiration-timeline/expiration-timeline'
import { countContracts, STATUS_LABELS } from '@/components/labels'
import { Metric } from '@/components/metric/metric'
import { daysBetween } from '@/domain/dates'
import { formatMoney } from '@/domain/money'
import type { Dashboard, Expiration, ExpiryRange } from '@/domain/types'
import styles from './dashboard-panel.module.css'

type DashboardPanelProps = {
  dashboard: Dashboard | null
  selectedRange: ExpiryRange | undefined
  overdueAddress: string
  onToggleRange: (range: ExpiryRange) => void
}

const countExpirations = (expirations: Expiration[]) =>
  expirations.reduce((total, { contractCount }) => total + contractCount, 0)

function buildHeadline({ today, expirations }: Dashboard): string {
  const inThirtyDays = countExpirations(expirations.filter(({ endDate }) => daysBetween(today, endDate) <= 30))
  const count = inThirtyDays || countExpirations(expirations)
  if (count === 0) return 'Nenhum contrato vence nos próximos 90 dias'
  return `${countContracts(count)} ${count === 1 ? 'vence' : 'vencem'} em até ${inThirtyDays ? 30 : 90} dias`
}

export function DashboardPanel({ dashboard, selectedRange, overdueAddress, onToggleRange }: DashboardPanelProps) {
  if (!dashboard) {
    return (
      <section className={styles.panel}>
        <h1 className={styles.headline}>Calculando os prazos…</h1>
      </section>
    )
  }
  return (
    <section className={styles.panel}>
      <div className={styles.summary}>
        <h1 className={styles.headline}>{buildHeadline(dashboard)}</h1>
        <dl className={styles.metrics}>
          <Metric label="Contratos ativos" value={dashboard.activeCount.toLocaleString('pt-BR')} />
          <Metric label="Valor total" value={formatMoney(dashboard.activeTotalInCents)} />
          <Metric
            label={STATUS_LABELS.overdue}
            value={dashboard.overdueCount.toLocaleString('pt-BR')}
            href={dashboard.overdueCount > 0 ? overdueAddress : undefined}
          />
        </dl>
      </div>
      <ExpirationTimeline
        today={dashboard.today}
        expirations={dashboard.expirations}
        selectedRange={selectedRange}
        onToggleRange={onToggleRange}
      />
    </section>
  )
}
