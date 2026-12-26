import { AmendmentItem } from '@/components/amendment-item/amendment-item'
import { OccurrenceItem } from '@/components/occurrence-item/occurrence-item'
import { formatDateTime } from '@/domain/dates'
import type { Contract } from '@/domain/types'

export function ContractRecords({ amendments, occurrences, history }: Pick<Contract, 'amendments' | 'occurrences' | 'history'>) {
  return (
    <>
      <div className="grid gap-x-16 gap-y-8 desktop:grid-cols-2">
        <section>
          <h2 className="mb-2 text-xl/tight font-semibold">Aditivos e reajustes</h2>
          {amendments.length === 0 && <p className="text-muted">Valor e prazo seguem como no contrato original.</p>}
          <ul>
            {amendments.map((amendment) => (
              <AmendmentItem key={amendment.id} amendment={amendment} />
            ))}
          </ul>
        </section>
        <section>
          <h2 className="mb-2 text-xl/tight font-semibold">Ocorrências</h2>
          {occurrences.length === 0 && <p className="text-muted">O fiscal ainda não registrou ocorrências.</p>}
          <ul>
            {occurrences.map((occurrence) => (
              <OccurrenceItem key={occurrence.id} occurrence={occurrence} />
            ))}
          </ul>
        </section>
      </div>
      <section className="border-t-[1.5px] border-ink py-5">
        <h2 className="mb-2 text-xl/tight font-semibold">Histórico de mudanças</h2>
        <ol>
          {history.map((entry) => (
            <li key={entry.id} className="grid py-2 tablet:grid-cols-[150px_1fr] tablet:gap-6 tablet:py-1.5">
              <span className="text-muted">{formatDateTime(entry.createdAt)}</span>
              <span className="wrap-anywhere">
                {entry.action} {entry.detail} <span className="text-sm text-muted">{entry.authorName}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}
