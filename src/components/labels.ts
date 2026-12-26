import type { ContractStatus, ExpiryRange, Role, Severity } from '@/domain/types'

export const STATUS_LABELS: Record<ContractStatus, string> = {
  active: 'Ativos',
  overdue: 'Vencidos sem encerrar',
  closed: 'Encerrados',
}
export const RANGE_LABELS: Record<ExpiryRange, string> = {
  30: 'Até 30 dias',
  60: '31 a 60 dias',
  90: '61 a 90 dias',
}
export const SEVERITY_LABELS: Record<Severity, string> = {
  info: 'Informativa',
  warning: 'Atenção',
  critical: 'Grave',
}
export const ROLE_LABELS: Record<Role, string> = {
  manager: 'Gestor de contratos',
  inspector: 'Fiscal de contratos',
}

export const countDays = (days: number) => (days === 1 ? '1 dia' : `${days.toLocaleString('pt-BR')} dias`)
export const countContracts = (count: number) =>
  count === 1 ? '1 contrato' : `${count.toLocaleString('pt-BR')} contratos`
