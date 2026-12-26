import { useCallback } from 'react'
import { Field } from '@/components/field/field'
import { formatCnpj, isValidCnpj, keepCnpjDigits } from '@/domain/cnpj'
import type { FieldErrors } from '@/domain/schemas'
import type { ContractInput } from '@/domain/types'
import { useAsyncData } from '@/hooks/use-async-data'
import { portal } from '@/services/portal'

async function findSupplier(cnpj: string) {
  if (!isValidCnpj(cnpj)) return null
  const suppliers = await portal.searchSuppliers(cnpj)
  return suppliers.find((supplier) => supplier.cnpj === cnpj) ?? null
}

export function useKnownSupplier(cnpj: string) {
  const { data: supplier } = useAsyncData(useCallback(() => findSupplier(cnpj), [cnpj]))
  return supplier?.cnpj === cnpj ? supplier : null
}

type SupplierFieldsProps = {
  data: Pick<ContractInput, 'supplierCnpj' | 'supplierName'>
  isKnown: boolean
  errors: FieldErrors
  onChange: (edits: Partial<ContractInput>) => void
}

export function SupplierFields({ data, isKnown, errors, onChange }: SupplierFieldsProps) {
  return (
    <>
      <Field label="CNPJ do fornecedor" hint="Somente números." error={errors.supplierCnpj}>
        {(control) => (
          <input
            {...control}
            inputMode="numeric"
            autoComplete="off"
            placeholder="00.000.000/0000-00"
            value={formatCnpj(data.supplierCnpj)}
            onChange={(event) => onChange({ supplierCnpj: keepCnpjDigits(event.target.value) })}
          />
        )}
      </Field>
      <Field label="Razão social" hint={isKnown ? 'Fornecedor já cadastrado.' : undefined} error={errors.supplierName} disabled={isKnown}>
        {(control) => (
          <input {...control} autoComplete="off" value={data.supplierName} onChange={(event) => onChange({ supplierName: event.target.value })} />
        )}
      </Field>
    </>
  )
}
