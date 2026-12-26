import { useState } from 'react'
import { Button } from '@/components/button/button'
import { Field } from '@/components/field/field'
import form from '@/components/form/form.module.css'
import { SegmentedControl } from '@/components/segmented-control/segmented-control'
import { SubmitFailure } from '@/components/submit-failure/submit-failure'
import { findUserErrors } from '@/domain/schemas'
import type { Role, User, UserInput } from '@/domain/types'
import { useSubmit } from '@/hooks/use-submit'
import { portal } from '@/services/portal'

const ROLE_OPTIONS: { value: Role; label: string }[] = [
  { value: 'inspector', label: 'Fiscal' },
  { value: 'manager', label: 'Gestor' },
]

type UserFormProps = { shouldFocus: boolean; onSaved: (user: User) => void }

export function UserForm({ shouldFocus, onSaved }: UserFormProps) {
  const [draft, setDraft] = useState<UserInput>({ name: '', email: '', role: 'inspector' })
  const { formRef, submit, isSubmitting, error, fieldErrors, clearFieldError } = useSubmit({
    validate: findUserErrors,
    send: portal.createUser,
    onSuccess: onSaved,
  })

  function change(update: Partial<UserInput>) {
    setDraft((current) => ({ ...current, ...update }))
    Object.keys(update).forEach(clearFieldError)
  }

  return (
    <form
      ref={formRef}
      className={form.form}
      noValidate
      onSubmit={(event) => {
        event.preventDefault()
        submit(draft)
      }}
    >
      <SegmentedControl legend="Perfil" options={ROLE_OPTIONS} value={draft.role} onChange={(role) => change({ role })} />
      <Field label="Nome completo" error={fieldErrors.name}>
        {(control) => (
          <input {...control} autoFocus={shouldFocus} autoComplete="off" value={draft.name} onChange={(event) => change({ name: event.target.value })} />
        )}
      </Field>
      <Field label="E-mail" hint="A pessoa entra no portal com este e-mail." error={fieldErrors.email}>
        {(control) => <input {...control} type="email" autoComplete="off" value={draft.email} onChange={(event) => change({ email: event.target.value })} />}
      </Field>
      <SubmitFailure error={error} />
      <div className={form.actions}>
        <Button type="submit" variant="primary" disabled={isSubmitting}>
          {isSubmitting ? 'Gravando…' : `Cadastrar ${draft.role === 'manager' ? 'gestor' : 'fiscal'}`}
        </Button>
      </div>
    </form>
  )
}
