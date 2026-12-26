import { Button, ButtonLink } from '@/components/button/button'
import { DeadlineAlert } from '@/components/deadline-alert/deadline-alert'
import { describeDeadline } from '@/components/describe-deadline'
import { Icon } from '@/components/icon/icon'
import { getDeadlineTone } from '@/domain/contract-status'
import { formatDate } from '@/domain/dates'
import type { Contract } from '@/domain/types'
import { CONTRACTS_ADDRESS } from '@/hooks/addresses'
import { useCurrentUser } from '@/hooks/current-user'
import { useListAddress } from '@/hooks/use-list-address'
import { useToday } from '@/hooks/use-today'

export type DialogName = 'amendment' | 'occurrence' | 'closure'
type ContractOpeningProps = { contract: Contract; notice: string | null; onOpenDialog: (dialog: DialogName) => void }

function ManagerActions({ id, onOpenDialog }: { id: number; onOpenDialog: ContractOpeningProps['onOpenDialog'] }) {
  return (
    <div className="flex flex-wrap gap-3">
      <Button variant="primary" onClick={() => onOpenDialog('amendment')}>
        Registrar aditivo
      </Button>
      <ButtonLink href={`${CONTRACTS_ADDRESS}/${id}/editar`}>Alterar</ButtonLink>
      <Button onClick={() => onOpenDialog('closure')}>Encerrar</Button>
    </div>
  )
}

function DeadlineNotice({ contract }: { contract: Contract }) {
  const today = useToday()
  const tone = getDeadlineTone(contract, today)
  const deadline = describeDeadline(contract, today)
  if (tone === 'distant') return null
  if (tone === 'closed') {
    return (
      <>
        <DeadlineAlert tone={tone}>{deadline}</DeadlineAlert>
        <p className="mt-2 px-gutter">Motivo: {contract.closureReason}</p>
      </>
    )
  }
  return <DeadlineAlert tone={tone}>{tone === 'overdue' ? deadline : `${deadline}, em ${formatDate(contract.endDate)}`}</DeadlineAlert>
}

export function ContractOpening({ contract, notice, onOpenDialog }: ContractOpeningProps) {
  const { role } = useCurrentUser()
  const listAddress = useListAddress()
  return (
    <>
      <div className="flex flex-col items-start gap-4 px-gutter py-6">
        <ButtonLink href={listAddress}>Voltar para contratos</ButtonLink>
        <div className="flex w-full flex-col items-start gap-x-8 gap-y-6 desktop:flex-row desktop:items-end desktop:justify-between">
          <div className="min-w-0 desktop:flex-1">
            <p className="mb-1 text-muted">Contrato nº {contract.number}</p>
            <h1 className="max-w-150 text-page-title">{contract.subject}</h1>
          </div>
          {!contract.closedAt && role === 'manager' && <ManagerActions id={contract.id} onOpenDialog={onOpenDialog} />}
          {!contract.closedAt && role === 'inspector' && (
            <Button variant="primary" onClick={() => onOpenDialog('occurrence')}>
              Registrar ocorrência
            </Button>
          )}
        </div>
        <div role="status" className="empty:contents">
          {notice && (
            <p className="flex items-center gap-2 rounded-control bg-success px-4 py-3 font-semibold text-on-success">
              <Icon name="done" />
              {notice}
            </p>
          )}
        </div>
      </div>
      <DeadlineNotice contract={contract} />
    </>
  )
}
