import { useCallback, useState } from 'react'
import { Field } from '@/components/field/field'
import { Loading } from '@/components/loading/loading'
import { RecordItem } from '@/components/record-item/record-item'
import { LoadFailure } from '@/components/status-message/load-failure'
import { formatCnpj } from '@/domain/cnpj'
import type { Supplier } from '@/domain/types'
import { useAsyncData } from '@/hooks/use-async-data'
import { useDebouncedValue } from '@/hooks/use-debounced-value'
import { portal } from '@/services/portal'
import { DeleteDialog } from '../delete-dialog'
import { EditSupplierDialog } from './edit-supplier-dialog'

const SEARCH_DELAY = 250

type OpenDialog = { action: 'edit' | 'delete'; supplier: Supplier }

type ResultsProps = { query: string; onOpen: (dialog: OpenDialog) => void }

function SupplierResults({ query, onOpen }: ResultsProps) {
  const { data: suppliers, error, reload } = useAsyncData(useCallback(() => portal.searchSuppliers(query), [query]))
  if (error) return <LoadFailure error={error} onRetry={reload} />
  if (!suppliers) return <Loading label="Carregando empresas…" />
  if (suppliers.length === 0) return <p className="mt-4 text-muted">Nenhuma empresa encontrada.</p>
  return (
    <ul className="mt-2">
      {suppliers.map((supplier) => (
        <RecordItem
          key={supplier.id}
          icon="building"
          name={supplier.name}
          detail={`CNPJ ${formatCnpj(supplier.cnpj)}`}
          onEdit={() => onOpen({ action: 'edit', supplier })}
          onDelete={() => onOpen({ action: 'delete', supplier })}
        />
      ))}
    </ul>
  )
}

export function SupplierList({ onChanged }: { onChanged: (notice: string) => void }) {
  const [text, setText] = useState('')
  const query = useDebouncedValue(text, SEARCH_DELAY)
  const [changeCount, setChangeCount] = useState(0)
  const [dialog, setDialog] = useState<OpenDialog | null>(null)
  const close = () => setDialog(null)

  function finish(notice: string) {
    close()
    setChangeCount((count) => count + 1)
    onChanged(notice)
  }

  return (
    <>
      <Field label="Pesquisar empresa" hint="Mostra até 20 empresas. Pesquise pelo nome ou CNPJ para achar as outras.">
        {(control) => <input {...control} type="search" autoComplete="off" value={text} onChange={(event) => setText(event.target.value)} />}
      </Field>
      <SupplierResults key={changeCount} query={query} onOpen={setDialog} />
      {dialog?.action === 'edit' && (
        <EditSupplierDialog supplier={dialog.supplier} onClose={close} onSaved={({ name }) => finish(`Empresa alterada: ${name}`)} />
      )}
      {dialog?.action === 'delete' && (
        <DeleteDialog
          title="Apagar empresa"
          send={() => portal.deleteSupplier(dialog.supplier.id)}
          onClose={close}
          onDeleted={() => finish(`Empresa apagada: ${dialog.supplier.name}`)}
        >
          {dialog.supplier.name} sai do cadastro, e isso não pode ser desfeito. Empresas com contratos não podem ser apagadas.
        </DeleteDialog>
      )}
    </>
  )
}
