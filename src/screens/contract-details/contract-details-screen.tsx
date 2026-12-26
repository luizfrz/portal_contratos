'use client'

import { useCallback, useState, type ReactNode } from 'react'
import { LoadFailure } from '@/components/status-message/load-failure'
import { StatusMessage } from '@/components/status-message/status-message'
import type { Contract } from '@/domain/types'
import { useAsyncData } from '@/hooks/use-async-data'
import page from '@/screens/page.module.css'
import { portal } from '@/services/portal'
import { AmendmentDialog } from './amendment-dialog/amendment-dialog'
import { ClosureDialog } from './closure-dialog'
import styles from './contract-details-screen.module.css'
import { ContractFacts } from './contract-facts'
import { ContractFigures } from './contract-figures'
import { ContractOpening, type DialogName } from './contract-opening'
import { ContractRecords } from './contract-records'
import type { ContractDialogProps } from './dialog-props'
import { OccurrenceDialog } from './occurrence-dialog'

const DIALOGS: Record<DialogName, { Dialog: (props: ContractDialogProps) => ReactNode; notice: string }> = {
  amendment: { Dialog: AmendmentDialog, notice: 'Aditivo registrado.' },
  occurrence: { Dialog: OccurrenceDialog, notice: 'Ocorrência registrada.' },
  closure: { Dialog: ClosureDialog, notice: 'Contrato encerrado.' },
}

type ContractDetailsScreenProps = { id: number; initialNotice: string | null }

export function ContractDetailsScreen({ id, initialNotice }: ContractDetailsScreenProps) {
  const { data: contract, error, isLoading, reload, replaceData } = useAsyncData(useCallback(() => portal.getContract(id), [id]))
  const [notice, setNotice] = useState(initialNotice)
  const [openDialog, setOpenDialog] = useState<DialogName | null>(null)

  if (!contract) {
    return (
      <div className={page.page}>
        {error ? <LoadFailure error={error} onRetry={reload} /> : <StatusMessage title="Carregando contrato…" />}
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
      <div className={styles.body}>
        {error && <LoadFailure error={error} onRetry={reload} />}
        <ContractFigures contract={contract} />
        <ContractFacts key={contract.version} contract={contract} />
        <ContractRecords amendments={contract.amendments} occurrences={contract.occurrences} history={contract.history} />
      </div>
      {Dialog && openDialog && (
        <Dialog contract={contract} isReloading={isLoading} onClose={() => setOpenDialog(null)} onReload={reload} onSaved={(updated) => finishDialog(openDialog, updated)} />
      )}
    </>
  )
}
