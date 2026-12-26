import Link from 'next/link'
import { getDeadlineTone } from '@/domain/contract-status'
import { formatDate } from '@/domain/dates'
import { formatMoney } from '@/domain/money'
import type { ContractSummary } from '@/domain/types'
import { DeadlineTag } from '../deadline-tag/deadline-tag'
import { describeDeadline } from '../describe-deadline'
import styles from './contract-row.module.css'

type ContractRowProps = { contract: ContractSummary; today: string; href: string }

export function ContractRow({ contract, today, href }: ContractRowProps) {
  return (
    <tr role="row" className={styles.row}>
      <td role="cell">
        <Link className={styles.subject} href={href}>
          {contract.subject}
        </Link>
        <p className={styles.support}>
          {contract.number}, {contract.supplierName}
        </p>
      </td>
      <td role="cell">{contract.inspectorName}</td>
      <td role="cell" className={styles.value}>
        {formatMoney(contract.valueInCents)}
      </td>
      <td role="cell">{formatDate(contract.endDate)}</td>
      <td role="cell">
        <DeadlineTag tone={getDeadlineTone(contract, today)}>{describeDeadline(contract, today)}</DeadlineTag>
      </td>
    </tr>
  )
}
