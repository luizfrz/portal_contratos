import { useState } from 'react'
import { Button } from '@/components/button/button'
import { Field } from '@/components/field/field'
import { PasswordInput } from '@/components/password-input/password-input'
import { SegmentedControl } from '@/components/segmented-control/segmented-control'
import { SubmitFailure } from '@/components/submit-failure/submit-failure'
import { generatePassword } from '@/domain/password'
import { findUserErrors } from '@/domain/schemas'
import type { Role, User, UserInput } from '@/domain/types'
import { useSubmit } from '@/hooks/use-submit'
import { portal } from '@/services/portal'

const ROLE_OPTIONS: { value: Role; label: string }[] = [
  { value: 'inspector', label: 'Fiscal' },
  { value: 'manager', label: 'Gestor' },
]

export type Registration = { user: User; password: string }
type UserFormProps = { shouldFocus: boolean; onSaved: (registration: Registration) => void }

export function UserForm({ shouldFocus, onSaved }: UserFormProps) {
  const [draft, setDraft] = useState<UserInput>({ name: '', email: '', password: '', role: 'inspector' })
  const [generated, setGenerated] = useState('')
  const { formRef, submit, isSubmitting, error, fieldErrors, clearFieldError } = useSubmit({
    validate: findUserErrors,
    send: async (input: UserInput) => ({ user: await portal.createUser(input), password: input.password }),
    onSuccess: onSaved,
  })

  function change(update: Partial<UserInput>) {
    setDraft((current) => ({ ...current, ...update }))
    Object.keys(update).forEach(clearFieldError)
  }
  function fillGeneratedPassword() {
    const password = generatePassword()
    setGenerated(password)
    change({ password })
  }

  return (
    <form
      ref={formRef}
      className="flex flex-col gap-4"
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
      <Field label="Senha" hint="Pelo menos 8 caracteres. Digite uma ou gere uma automática." error={fieldErrors.password}>
        {(control) => (
          <div className="flex gap-3">
            <div className="min-w-0 flex-1">
              <PasswordInput
                {...control}
                key={generated}
                startsVisible={generated !== ''}
                autoComplete="new-password"
                value={draft.password}
                onChange={(event) => change({ password: event.target.value })}
              />
            </div>
            <Button onClick={fillGeneratedPassword}>Gerar senha</Button>
          </div>
        )}
      </Field>
      <p className="sr-only" role="status">
        {generated && `Senha gerada: ${generated}`}
      </p>
      <SubmitFailure error={error} />
      <div className="flex flex-wrap justify-end gap-3">
        <Button type="submit" variant="primary" disabled={isSubmitting}>
          {isSubmitting ? 'Gravando…' : `Cadastrar ${draft.role === 'manager' ? 'gestor' : 'fiscal'}`}
        </Button>
      </div>
    </form>
  )
}
