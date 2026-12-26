import { CompanyFields } from '@/components/company-fields/company-fields'
import type { Supplier } from '@/domain/types'
import { portal } from '@/services/portal'
import { DialogForm } from '../dialog-form'
import { useSupplierForm } from './use-supplier-form'

type EditSupplierDialogProps = { supplier: Supplier; onClose: () => void; onSaved: (supplier: Supplier) => void }

export function EditSupplierDialog({ supplier, onClose, onSaved }: EditSupplierDialogProps) {
  const send = (input: Parameters<typeof portal.createSupplier>[0]) => portal.updateSupplier(supplier.id, input)
  const { draft, change, submission, submit } = useSupplierForm({ saved: supplier, send, onSaved })
  return (
    <DialogForm title="Editar empresa" submitLabel="Salvar alterações" submission={submission} onSubmit={submit} onClose={onClose}>
      <CompanyFields company={draft} errors={submission.fieldErrors} onChange={change} />
      <p className="text-sm text-muted">O novo nome aparece em todos os contratos da empresa, e a mudança entra no histórico deles.</p>
    </DialogForm>
  )
}
