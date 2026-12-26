import { formatCnpj, normalizeCnpj } from '@/domain/cnpj'
import type { SupplierInput } from '@/domain/types'
import { Field } from '../field/field'

type CompanyFieldsProps = {
  company: SupplierInput
  errors: { cnpj?: string; name?: string }
  isKnown?: boolean
  onChange: (change: Partial<SupplierInput>) => void
}

export function CompanyFields({ company, errors, isKnown = false, onChange }: CompanyFieldsProps) {
  return (
    <>
      <Field label="CNPJ" hint="14 caracteres, com números ou letras." error={errors.cnpj}>
        {(control) => (
          <input
            {...control}
            autoCapitalize="characters"
            autoComplete="off"
            placeholder="00.000.000/0000-00"
            value={formatCnpj(company.cnpj)}
            onChange={(event) => onChange({ cnpj: normalizeCnpj(event.target.value) })}
          />
        )}
      </Field>
      <Field label="Razão social" hint={isKnown ? 'Empresa já cadastrada.' : undefined} error={errors.name} disabled={isKnown}>
        {(control) => <input {...control} autoComplete="off" value={company.name} onChange={(event) => onChange({ name: event.target.value })} />}
      </Field>
    </>
  )
}
