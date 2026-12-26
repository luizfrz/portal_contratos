import type { DeadlineTone } from '@/domain/contract-status'
import { formatDate } from '@/domain/dates'
import type { Contract, Role } from '@/domain/types'
import { describeDeadline } from '@/components/describe-deadline'

const MANAGER_STEP = 'Decida a tempo entre prorrogar por aditivo e encerrar.'
const NEXT_STEPS: Record<Exclude<DeadlineTone, 'distant' | 'closed'>, string> = {
  due30: MANAGER_STEP,
  due60: MANAGER_STEP,
  due90: MANAGER_STEP,
  overdue: 'Encerre o contrato ou regularize o prazo.',
}
const INSPECTOR_STEP = 'O gestor vê este mesmo aviso.'

type AlertContext = { tone: Exclude<DeadlineTone, 'distant'>; today: string; role: Role }

export function describeAlert(contract: Contract, { tone, today, role }: AlertContext) {
  const deadline = describeDeadline(contract, today)
  if (tone === 'closed') return { deadline: `${deadline}.`, nextStep: `Motivo: ${contract.closureReason}` }
  return {
    deadline: tone === 'overdue' ? `${deadline}.` : `${deadline}, em ${formatDate(contract.endDate)}.`,
    nextStep: role === 'manager' ? NEXT_STEPS[tone] : INSPECTOR_STEP,
  }
}
