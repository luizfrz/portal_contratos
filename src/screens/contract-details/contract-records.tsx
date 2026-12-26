import { AmendmentItem } from '@/components/amendment-item/amendment-item'
import { OccurrenceItem } from '@/components/occurrence-item/occurrence-item'
import { formatDateTime } from '@/domain/dates'
import type { Contract } from '@/domain/types'
import styles from './contract-records.module.css'

export function ContractRecords({ amendments, occurrences, history }: Pick<Contract, 'amendments' | 'occurrences' | 'history'>) {
  return (
    <>
      <div className={styles.columns}>
        <section>
          <h2 className={styles.title}>Aditivos e reajustes</h2>
          {amendments.length === 0 && <p className={styles.empty}>Valor e prazo seguem como no contrato original.</p>}
          <ul>
            {amendments.map((amendment) => (
              <AmendmentItem key={amendment.id} amendment={amendment} />
            ))}
          </ul>
        </section>
        <section>
          <h2 className={styles.title}>Ocorrências</h2>
          {occurrences.length === 0 && <p className={styles.empty}>O fiscal ainda não registrou ocorrências.</p>}
          <ul>
            {occurrences.map((occurrence) => (
              <OccurrenceItem key={occurrence.id} occurrence={occurrence} />
            ))}
          </ul>
        </section>
      </div>
      <section className={styles.history}>
        <h2 className={styles.title}>Histórico de mudanças</h2>
        <ol>
          {history.map((entry) => (
            <li key={entry.id} className={styles.entry}>
              <span className={styles.moment}>{formatDateTime(entry.createdAt)}</span>
              <span>
                {entry.action} {entry.detail} <span className={styles.author}>{entry.authorName}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}
