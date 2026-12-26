import { Field } from '@/components/field/field'
import { SegmentedControl } from '@/components/segmented-control/segmented-control'
import type { FieldErrors } from '@/domain/schemas'
import type { Role, UserChanges } from '@/domain/types'

const ROLE_OPTIONS: { value: Role; label: string }[] = [
  { value: 'inspector', label: 'Fiscal' },
  { value: 'manager', label: 'Gestor' },
]

type UserFieldsProps = {
  draft: UserChanges
  errors: FieldErrors
  shouldFocus?: boolean
  isRoleLocked?: boolean
  onChange: (change: Partial<UserChanges>) => void
}

export function UserFields({ draft, errors, shouldFocus = false, isRoleLocked = false, onChange }: UserFieldsProps) {
  return (
    <>
      {!isRoleLocked && <SegmentedControl legend="Perfil" options={ROLE_OPTIONS} value={draft.role} onChange={(role) => onChange({ role })} />}
      <Field label="Nome completo" error={errors.name}>
        {(control) => (
          <input {...control} autoFocus={shouldFocus} autoComplete="off" value={draft.name} onChange={(event) => onChange({ name: event.target.value })} />
        )}
      </Field>
      <Field label="E-mail" hint="A pessoa entra no portal com este e-mail." error={errors.email}>
        {(control) => <input {...control} type="email" autoComplete="off" value={draft.email} onChange={(event) => onChange({ email: event.target.value })} />}
      </Field>
    </>
  )
}
