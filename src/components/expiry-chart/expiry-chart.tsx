import Link from 'next/link'
import type { RangeTotal } from '@/domain/contract-status'
import { formatCompactMoney } from '@/domain/money'
import type { ExpiryRange } from '@/domain/types'
import { countContracts, RANGE_LABELS } from '../labels'

const RANGE_COLORS: Record<ExpiryRange, string> = { 30: 'bg-due-30', 60: 'bg-due-60', 90: 'bg-due-90' }
const COLUMNS = 'grid gap-x-6 gap-y-2 tablet:grid-cols-[7.5rem_minmax(0,1fr)_minmax(0,1fr)]'

type BarProps = { color: string; ratio: number; label: string }

function Bar({ color, ratio, label }: BarProps) {
  return (
    <span className="flex items-center gap-2.5">
      {ratio > 0 && <span className={`h-6 min-w-1 rounded-r-sm desktop:h-8 ${color}`} style={{ width: `calc((100% - 7rem) * ${ratio})` }} />}
      <span className="font-semibold whitespace-nowrap">{label}</span>
    </span>
  )
}

type ExpiryChartProps = { totals: RangeTotal[]; buildRangeHref: (range: ExpiryRange) => string }

export function ExpiryChart({ totals, buildRangeHref }: ExpiryChartProps) {
  const highestCount = Math.max(1, ...totals.map(({ contractCount }) => contractCount))
  const highestTotal = Math.max(1, ...totals.map(({ totalInCents }) => totalInCents))
  return (
    <section aria-label="Vencimentos nos próximos 90 dias">
      <h2 className="mb-3 text-xl/tight font-semibold">Vencem nos próximos 90 dias</h2>
      <div className={`${COLUMNS} pb-2 text-sm text-on-panel-muted max-tablet:hidden`} aria-hidden="true">
        <span>Prazo</span>
        <span>Quantidade</span>
        <span>Valor</span>
      </div>
      <ul>
        {totals.map(({ range, contractCount, totalInCents }) => (
          <li key={range}>
            <Link
              className={`${COLUMNS} group items-center border-t border-on-panel-muted/40 py-4 hover:bg-panel-selected focus-visible:outline-brand-accent tablet:py-5 desktop:py-6`}
              href={buildRangeHref(range)}
            >
              <span className="font-semibold underline underline-offset-4 group-hover:decoration-2">{RANGE_LABELS[range]}</span>
              <Bar color={RANGE_COLORS[range]} ratio={contractCount / highestCount} label={countContracts(contractCount)} />
              <Bar color={RANGE_COLORS[range]} ratio={totalInCents / highestTotal} label={formatCompactMoney(totalInCents)} />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
