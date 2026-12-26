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

function Highlight({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <dt className="text-sm text-on-panel-muted">{label}</dt>
      <dd className="mt-0.5 text-xl/tight font-semibold">{children}</dd>
    </div>
  )
}

function Detail({ icon, label, children }: { icon: IconName; label: string; children: ReactNode }) {
  return (
    <div className="relative border-b border-divider py-3 pl-9">
      <dt className="text-sm text-muted">
        <span className="absolute top-4 left-0 text-action">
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
      <div className="mt-5 rounded-control border-b-4 border-brand-accent bg-panel p-5 text-on-panel">
        <p className="text-sm text-on-panel-muted">Contrato nº {data.number}</p>
        <p className="mt-1 text-lg/snug font-semibold">{data.subject}</p>
        <dl className="mt-4 grid gap-4 border-t border-on-panel-muted/40 pt-4 tablet:grid-cols-[2fr_3fr]">
          <Highlight label="Valor">{formatMoney(data.valueInCents)}</Highlight>
          <Highlight label="Vigência">
            {formatDate(data.startDate)} a {formatDate(data.endDate)}
          </Highlight>
        </dl>
      </div>
      <dl className="mt-2 mb-6">
        <Detail icon="building" label="Fornecedor">
          {data.supplierName}
          <span className="block text-sm font-normal text-muted">CNPJ {formatCnpj(data.supplierCnpj)}</span>
        </Detail>
        <Detail icon="person" label="Fiscal responsável">
          {inspectors.find(({ id }) => id === data.inspectorId)?.name}
        </Detail>
        <Detail icon="contracts" label="Contrato em PDF">
          {document?.name}
        </Detail>
      </dl>
      <div className="flex flex-col-reverse gap-3 tablet:flex-row tablet:justify-end">
        <Button onClick={() => onAnswer(false)}>Voltar e corrigir</Button>
        <Button variant="primary" onClick={() => onAnswer(true)}>
          Confirmar cadastro
        </Button>
      </div>
    </Dialog>
  )
}
