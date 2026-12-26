import Link from 'next/link'
import { getDeadlineTone } from '@/domain/contract-status'
import { formatDate } from '@/domain/dates'
import { formatMoney } from '@/domain/money'
import type { ContractSummary } from '@/domain/types'
import { DeadlineTag } from '../deadline-tag/deadline-tag'
import { describeDeadline } from '../describe-deadline'

const CELL = 'align-top desktop:py-3.25 desktop:pr-4 desktop:last:pr-0'

type ContractRowProps = { contract: ContractSummary; today: string; href: string }

export function ContractRow({ contract, today, href }: ContractRowProps) {
  return (
    <tr role="row" className="group relative flex flex-col gap-1 border-b border-divider py-3.25 desktop:table-row">
      <td role="cell" className={CELL}>
        <Link className="font-semibold group-hover:underline after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:-outline-offset-1 focus-visible:after:outline-focus" href={href}>
          {contract.subject}
        </Link>
        <p className="text-sm text-muted">
          {contract.number}, {contract.supplierName}
        </p>
      </td>
      <td role="cell" className={CELL}>{contract.inspectorName}</td>
      <td role="cell" className={`${CELL} desktop:text-end`}>
        {formatMoney(contract.valueInCents)}
      </td>
      <td role="cell" className={CELL}>{formatDate(contract.endDate)}</td>
      <td role="cell" className={CELL}>
        <DeadlineTag tone={getDeadlineTone(contract, today)}>{describeDeadline(contract, today)}</DeadlineTag>
      </td>
    </tr>
  )
}
