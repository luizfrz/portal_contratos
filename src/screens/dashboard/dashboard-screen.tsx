'use client'

import { ButtonLink } from '@/components/button/button'
import { Loading } from '@/components/loading/loading'
import { LoadFailure } from '@/components/status-message/load-failure'
import { StatusMessage } from '@/components/status-message/status-message'
import type { ContractSummary } from '@/domain/types'
import { CONTRACTS_ADDRESS } from '@/hooks/addresses'
import { useAsyncData } from '@/hooks/use-async-data'
import { portal } from '@/services/portal'
import { ContractTable } from '../contract-list/contract-table'
import { DashboardPanel } from './dashboard-panel'

const NEXT_DEADLINE_COUNT = 5

async function loadDashboard() {
  const [dashboard, { items }] = await Promise.all([portal.getDashboard({}), portal.listContracts({})])
  return { dashboard, nextDeadlines: items.filter(({ closedAt }) => !closedAt).slice(0, NEXT_DEADLINE_COUNT) }
}

function NextDeadlines({ contracts }: { contracts: ContractSummary[] }) {
  return contracts.length > 0 ? <ContractTable contracts={contracts} /> : <StatusMessage title="Nenhum contrato aberto" />
}

export function DashboardScreen() {
  const { data, error, reload } = useAsyncData(loadDashboard)
  return (
    <>
      {!error && <DashboardPanel dashboard={data?.dashboard} />}
      <section className="flex flex-col gap-4 px-gutter py-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl/tight font-semibold">Prazos mais próximos</h2>
          <ButtonLink href={CONTRACTS_ADDRESS}>Ver todos os contratos</ButtonLink>
        </div>
        {error && <LoadFailure error={error} onRetry={reload} />}
        {!data && !error && <Loading label="Carregando prazos…" />}
        {data && !error && <NextDeadlines contracts={data.nextDeadlines} />}
      </section>
    </>
  )
}
