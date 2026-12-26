import type { ReactNode } from 'react'
import { Button } from '@/components/button/button'
import { Dialog } from '@/components/dialog/dialog'
import { Icon, type IconName } from '@/components/icon/icon'
import { formatCnpj } from '@/domain/cnpj'
import { formatDate } from '@/domain/dates'
import { formatMoney } from '@/domain/money'
import type { Inspector } from '@/domain/types'
import type { Submission } from './contract-form'

type ContractConfirmationProps = { submission: Submission; inspectors: Inspector[]; onAnswer: (isConfirmed: boolean) => void }

type FactProps = { icon: IconName; label: string; isHighlighted?: boolean; children: ReactNode }

function Fact({ icon, label, isHighlighted = false, children }: FactProps) {
  return (
    <div className="relative min-h-10 min-w-0 pl-13">
      <dt className={`text-sm ${isHighlighted ? 'text-on-panel-muted' : 'text-muted'}`}>
        <span className={`absolute top-0.5 left-0 grid size-10 place-items-center rounded-control ${isHighlighted ? 'bg-panel-selected text-brand-accent' : 'bg-preview text-action'}`}>
          <Icon name={icon} />
        </span>
        {label}
      </dt>
      <dd className="font-semibold">{children}</dd>
    </div>
  )
}

export function ContractConfirmation({ submission: { data, document }, inspectors, onAnswer }: ContractConfirmationProps) {
  return (
    <Dialog title="Confirma o cadastro?" onClose={() => onAnswer(false)}>
      <p className="-mt-2 text-muted">Confira os dados antes de gravar.</p>
      <dl className="my-5 grid gap-5 rounded-control border-b-4 border-brand-accent bg-panel p-5 text-on-panel tablet:grid-cols-2 tablet:*:last:col-span-2">
        <Fact isHighlighted icon="contracts" label="Contrato">
          nº {data.number}
        </Fact>
        <Fact isHighlighted icon="money" label="Valor">
          {formatMoney(data.valueInCents)}
        </Fact>
        <Fact isHighlighted icon="calendar" label="Vigência">
          {formatDate(data.startDate)} a {formatDate(data.endDate)}
        </Fact>
      </dl>
      <dl className="mb-6 grid gap-5">
        <Fact icon="package" label="Objeto">
          {data.subject}
        </Fact>
        <Fact icon="building" label="Fornecedor">
          {data.supplierName}
          <span className="block text-sm font-normal text-muted">CNPJ {formatCnpj(data.supplierCnpj)}</span>
        </Fact>
        <Fact icon="person" label="Fiscal responsável">
          {inspectors.find(({ id }) => id === data.inspectorId)?.name}
        </Fact>
        <Fact icon="clip" label="Contrato em PDF">
          {document?.name}
        </Fact>
      </dl>
      <div className="flex flex-col-reverse gap-3 border-t border-divider pt-5 tablet:flex-row tablet:justify-end">
        <Button onClick={() => onAnswer(false)}>Voltar e corrigir</Button>
        <Button variant="primary" onClick={() => onAnswer(true)}>
          Confirmar cadastro
        </Button>
      </div>
    </Dialog>
  )
}
