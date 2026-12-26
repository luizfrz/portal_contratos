import type { ContractSummary } from '@/domain/types'
import { dateInBrasilia, daysBetween, formatDate } from '@/domain/dates'
import { countDays } from './labels'

export function describeDeadline({ endDate, closedAt }: Pick<ContractSummary, 'endDate' | 'closedAt'>, today: string): string {
  if (closedAt) return `Encerrado em ${formatDate(dateInBrasilia(new Date(closedAt)))}`
  const days = daysBetween(today, endDate)
  if (days < 0) return `Venceu há ${countDays(-days)}`
  return days === 0 ? 'Vence hoje' : `Vence em ${countDays(days)}`
}
