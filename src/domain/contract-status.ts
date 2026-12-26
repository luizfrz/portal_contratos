import type { ContractStatus, ContractSummary, ExpiryRange } from './types.ts'
import { daysBetween } from './dates.ts'

export const EXPIRY_RANGES = [30, 60, 90] as const satisfies readonly ExpiryRange[]
export const EXPIRY_HORIZON_DAYS = 90
export const RANGE_FIRST_DAY: Record<ExpiryRange, number> = { 30: 0, 60: 31, 90: 61 }

type Deadline = Pick<ContractSummary, 'endDate' | 'closedAt'>
export type DeadlineTone = 'due30' | 'due60' | 'due90' | 'overdue' | 'distant' | 'closed'

export function getContractStatus(contract: Deadline, today: string): ContractStatus {
  if (contract.closedAt) return 'closed'
  return contract.endDate < today ? 'overdue' : 'active'
}

export function findRangeOfDay(day: number): ExpiryRange | null {
  if (day < 0) return null
  return EXPIRY_RANGES.find((range) => day <= range) ?? null
}

export function getExpiryRange(contract: Deadline, today: string): ExpiryRange | null {
  if (contract.closedAt) return null
  return findRangeOfDay(daysBetween(today, contract.endDate))
}

export function getDeadlineTone(contract: Deadline, today: string): DeadlineTone {
  const status = getContractStatus(contract, today)
  if (status !== 'active') return status
  const range = getExpiryRange(contract, today)
  return range ? `due${range}` : 'distant'
}
