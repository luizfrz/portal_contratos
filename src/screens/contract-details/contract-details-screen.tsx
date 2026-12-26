'use client'

import { useCallback, useState, type ReactNode } from 'react'
import { Loading } from '@/components/loading/loading'
import { LoadFailure } from '@/components/status-message/load-failure'
import type { Contract } from '@/domain/types'
import { useAsyncData } from '@/hooks/use-async-data'
import { portal } from '@/services/portal'
import { AmendmentDialog } from './amendment-dialog/amendment-dialog'
import { ClosureDialog } from './closure-dialog'
import { ContractFacts } from './contract-facts'
import { ContractFigures } from './contract-figures'
import { ContractOpening, type DialogName } from './contract-opening'
import { ContractRecords } from './contract-records'
import { ContractSignatures } from './contract-signatures'
import type { ContractDialogProps } from './dialog-props'
import { OccurrenceDialog } from './occurrence-dialog'
import { SignatureDialog } from './signature-dialog'

const DIALOGS: Record<DialogName, { Dialog: (props: ContractDialogProps) => ReactNode; notice: string }> = {
  amendment: { Dialog: AmendmentDialog, notice: 'Aditivo registrado.' },
  occurrence: { Dialog: OccurrenceDialog, notice: 'Ocorrência registrada.' },
  signature: { Dialog: SignatureDialog, notice: 'PDF assinado com sucesso.' },
  closure: { Dialog: ClosureDialog, notice: 'Contrato encerrado.' },
}

type ContractDetailsScreenProps = { id: number; initialNotice: string | null }

export function ContractDetailsScreen({ id, initialNotice }: ContractDetailsScreenProps) {
  const { data: contract, error, isLoading, reload, replaceData } = useAsyncData(useCallback(() => portal.getContract(id), [id]))
  const [notice, setNotice] = useState(initialNotice)
  const [openDialog, setOpenDialog] = useState<DialogName | null>(null)

  if (!contract) {
    return (
      <div className="px-gutter pt-6 pb-12">
        {error ? <LoadFailure error={error} onRetry={reload} /> : <Loading label="Carregando contrato…" />}
      </div>
    )
  }

  function finishDialog(dialog: DialogName, updated: Contract) {
    replaceData(updated)
    setNotice(DIALOGS[dialog].notice)
    setOpenDialog(null)
  }

  const Dialog = openDialog && DIALOGS[openDialog].Dialog
  return (
    <>
      <ContractOpening contract={contract} notice={notice} onOpenDialog={setOpenDialog} />
      <div className="flex flex-col gap-8 px-gutter py-8">
        {error && <LoadFailure error={error} onRetry={reload} />}
        <ContractFigures contract={contract} />
        <ContractFacts key={contract.version} contract={contract} />
        <ContractSignatures contract={contract} onSign={() => setOpenDialog('signature')} />
        <ContractRecords amendments={contract.amendments} occurrences={contract.occurrences} history={contract.history} />
      </div>
      {Dialog && openDialog && (
        <Dialog contract={contract} isReloading={isLoading} onClose={() => setOpenDialog(null)} onReload={reload} onSaved={(updated) => finishDialog(openDialog, updated)} />
      )}
    </>
  )
}
