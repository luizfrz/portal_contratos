import { useCallback } from 'react'
import { CompanyFields } from '@/components/company-fields/company-fields'
import { Field } from '@/components/field/field'
import { SegmentedControl } from '@/components/segmented-control/segmented-control'
import { SupplierCombobox } from '@/components/supplier-combobox/supplier-combobox'
import { formatCnpj, isValidCnpj } from '@/domain/cnpj'
import type { FieldErrors } from '@/domain/schemas'
import type { ContractInput, SupplierInput } from '@/domain/types'
import { useAsyncData } from '@/hooks/use-async-data'
import { portal } from '@/services/portal'
import type { SupplierSource } from './contract-draft'

async function findSupplier(cnpj: string) {
  if (!isValidCnpj(cnpj)) return null
  const suppliers = await portal.searchSuppliers(cnpj)
  return suppliers.find((supplier) => supplier.cnpj === cnpj) ?? null
}

export function useKnownSupplier(cnpj: string) {
  const { data: supplier } = useAsyncData(useCallback(() => findSupplier(cnpj), [cnpj]))
  return supplier?.cnpj === cnpj ? supplier : null
}

const SOURCE_OPTIONS = [
  { value: 'registered', label: 'Pesquisar cadastrada', icon: 'search' },
  { value: 'new', label: 'Cadastrar nova', icon: 'add' },
] as const

const toContractEdits = ({ cnpj, name }: Partial<SupplierInput>): Partial<ContractInput> => ({
  ...(cnpj !== undefined && { supplierCnpj: cnpj }),
  ...(name !== undefined && { supplierName: name }),
})

type SupplierFieldsProps = {
  data: Pick<ContractInput, 'supplierCnpj' | 'supplierName'>
  source: SupplierSource
  isKnown: boolean
  errors: FieldErrors
  onChange: (edits: Partial<ContractInput>) => void
  onChangeSource: (source: SupplierSource) => void
}

export function SupplierFields({ data, source, isKnown, errors, onChange, onChangeSource }: SupplierFieldsProps) {
  const { supplierCnpj: cnpj, supplierName: name } = data
  const hasError = Boolean(errors.supplierCnpj || errors.supplierName)
  return (
    <>
      <div className="col-span-full">
        <SegmentedControl legend="Empresa contratada" options={[...SOURCE_OPTIONS]} value={source} onChange={onChangeSource} />
      </div>
      {source === 'new' ? (
        <CompanyFields
          company={{ cnpj, name }}
          errors={{ cnpj: errors.supplierCnpj, name: errors.supplierName }}
          isKnown={isKnown}
          onChange={(change) => onChange(toContractEdits(change))}
        />
      ) : (
        <div className="col-span-full">
          <Field
            label="Empresa cadastrada"
            hint={cnpj ? `CNPJ ${formatCnpj(cnpj)}` : 'Pesquise pelo nome ou pelo CNPJ.'}
            error={hasError ? 'Escolha uma empresa da lista.' : undefined}
          >
            {(control) => (
              <SupplierCombobox
                control={{ ...control, placeholder: 'Digite o nome ou o CNPJ' }}
                selectedName={name}
                onSelect={(supplier) => onChange(toContractEdits(supplier ?? { cnpj: '', name: '' }))}
                search={portal.searchSuppliers}
              />
            )}
          </Field>
        </div>
      )}
    </>
  )
}
