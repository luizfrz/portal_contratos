import { Button } from '@/components/button/button'
import { CompanyFields } from '@/components/company-fields/company-fields'
import { Icon } from '@/components/icon/icon'
import { SubmitFailure } from '@/components/submit-failure/submit-failure'
import type { Supplier } from '@/domain/types'
import { portal } from '@/services/portal'
import { useSupplierForm } from './use-supplier-form'

const EMPTY_SUPPLIER = { name: '', cnpj: '' }

export function SupplierForm({ onSaved }: { onSaved: (supplier: Supplier) => void }) {
  const { draft, change, submit, submission } = useSupplierForm({ saved: EMPTY_SUPPLIER, send: portal.createSupplier, onSaved })
  const { formRef, fieldErrors, error, isSubmitting } = submission
  return (
    <form
      ref={formRef}
      className="flex flex-col gap-4"
      noValidate
      onSubmit={(event) => {
        event.preventDefault()
        submit()
      }}
    >
      <CompanyFields company={draft} errors={fieldErrors} onChange={change} />
      <SubmitFailure error={error} />
      <div className="flex justify-end">
        <Button type="submit" variant="primary" disabled={isSubmitting}>
          <Icon name="add" />
          {isSubmitting ? 'Gravando…' : 'Cadastrar empresa'}
        </Button>
      </div>
    </form>
  )
}
