import { Button, ButtonLink } from '@/components/button/button'
import { DeadlineAlert } from '@/components/deadline-alert/deadline-alert'
import { getDeadlineTone } from '@/domain/contract-status'
import type { Contract } from '@/domain/types'
import { CONTRACTS_ADDRESS } from '@/hooks/addresses'
import { useCurrentUser } from '@/hooks/current-user'
import { useListAddress } from '@/hooks/use-list-address'
import { useToday } from '@/hooks/use-today'
import styles from './contract-opening.module.css'
import { describeAlert } from './describe-next-step'

export type DialogName = 'amendment' | 'occurrence' | 'closure'
type ContractOpeningProps = { contract: Contract; notice: string | null; onOpenDialog: (dialog: DialogName) => void }

function ManagerActions({ id, onOpenDialog }: { id: number; onOpenDialog: ContractOpeningProps['onOpenDialog'] }) {
  return (
    <div className={styles.actions}>
      <Button variant="primary" onClick={() => onOpenDialog('amendment')}>
        Registrar aditivo
      </Button>
      <ButtonLink href={`${CONTRACTS_ADDRESS}/${id}/editar`}>Alterar</ButtonLink>
      <Button onClick={() => onOpenDialog('closure')}>Encerrar</Button>
    </div>
  )
}

export function ContractOpening({ contract, notice, onOpenDialog }: ContractOpeningProps) {
  const { role } = useCurrentUser()
  const today = useToday()
  const listAddress = useListAddress()
  const tone = getDeadlineTone(contract, today)
  return (
    <>
      <div className={styles.opening}>
        <ButtonLink variant="text" href={listAddress}>
          Voltar para contratos
        </ButtonLink>
        <div className={styles.heading}>
          <div>
            <p className={styles.number}>Contrato nº {contract.number}</p>
            <h1 className={styles.title}>{contract.subject}</h1>
          </div>
          {!contract.closedAt && role === 'manager' && <ManagerActions id={contract.id} onOpenDialog={onOpenDialog} />}
          {!contract.closedAt && role === 'inspector' && (
            <Button variant="primary" onClick={() => onOpenDialog('occurrence')}>
              Registrar ocorrência
            </Button>
          )}
        </div>
        <div role="status">{notice && <p className={styles.notice}>{notice}</p>}</div>
      </div>
      {tone !== 'distant' && <DeadlineAlert tone={tone} {...describeAlert(contract, { tone, today, role })} />}
    </>
  )
}
