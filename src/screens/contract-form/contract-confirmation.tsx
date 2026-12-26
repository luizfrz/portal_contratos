import { Button } from '@/components/button/button'
import { Dialog } from '@/components/dialog/dialog'
import form from '@/components/form/form.module.css'
import { formatCnpj } from '@/domain/cnpj'
import { formatDate } from '@/domain/dates'
import { formatMoney } from '@/domain/money'
import type { Inspector } from '@/domain/types'
import styles from './contract-confirmation.module.css'
import type { Submission } from './contract-form'

type ContractConfirmationProps = { submission: Submission; inspectors: Inspector[]; onAnswer: (isConfirmed: boolean) => void }

export function ContractConfirmation({ submission: { data, document }, inspectors, onAnswer }: ContractConfirmationProps) {
  const facts = [
    ['Contrato', `nº ${data.number}`],
    ['Objeto', data.subject],
    ['Fornecedor', `${data.supplierName}, CNPJ ${formatCnpj(data.supplierCnpj)}`],
    ['Fiscal responsável', inspectors.find(({ id }) => id === data.inspectorId)?.name],
    ['Valor', formatMoney(data.valueInCents)],
    ['Vigência', `${formatDate(data.startDate)} a ${formatDate(data.endDate)}`],
    ['PDF', document?.name],
  ]
  return (
    <Dialog title="Confirma o cadastro?" onClose={() => onAnswer(false)}>
      <p>Confira os dados antes de gravar.</p>
      <dl className={styles.facts}>
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt className={styles.label}>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className={form.actions}>
        <Button onClick={() => onAnswer(false)}>Voltar e corrigir</Button>
        <Button variant="primary" onClick={() => onAnswer(true)}>
          Confirmar cadastro
        </Button>
      </div>
    </Dialog>
  )
}
