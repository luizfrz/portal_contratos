import { useState, type ReactNode } from 'react'
import { Button } from '@/components/button/button'
import { Field } from '@/components/field/field'
import { PasswordInput } from '@/components/password-input/password-input'
import { SubmitFailure } from '@/components/submit-failure/submit-failure'
import { findPasswordChangeErrors } from '@/domain/schemas'
import type { PasswordChange } from '@/domain/types'
import { useSubmit } from '@/hooks/use-submit'
import { portal } from '@/services/portal'

type PasswordFormProps = { currentLabel: string; onSaved: () => void; children?: ReactNode }

export function PasswordForm({ currentLabel, onSaved, children }: PasswordFormProps) {
  const [draft, setDraft] = useState<PasswordChange>({ currentPassword: '', password: '' })
  const { formRef, submit, isSubmitting, error, fieldErrors, clearFieldError } = useSubmit({
    validate: findPasswordChangeErrors,
    send: portal.changePassword,
    onSuccess: onSaved,
  })

  function change(field: keyof PasswordChange, value: string) {
    setDraft((current) => ({ ...current, [field]: value }))
    clearFieldError(field)
  }

  return (
    <form
      ref={formRef}
      className="flex flex-col gap-5"
      noValidate
      onSubmit={(event) => {
        event.preventDefault()
        submit(draft)
      }}
    >
      <Field label={currentLabel} error={fieldErrors.currentPassword}>
        {(control) => (
          <PasswordInput {...control} autoComplete="current-password" value={draft.currentPassword} onChange={(event) => change('currentPassword', event.target.value)} />
        )}
      </Field>
      <Field label="Sua nova senha" hint="Pelo menos 8 caracteres." error={fieldErrors.password}>
        {(control) => <PasswordInput {...control} autoComplete="new-password" value={draft.password} onChange={(event) => change('password', event.target.value)} />}
      </Field>
      <SubmitFailure error={error} />
      <div className="flex flex-wrap justify-end gap-3">
        {children}
        <Button type="submit" variant="primary" disabled={isSubmitting}>
          {isSubmitting ? 'Gravando…' : 'Salvar senha'}
        </Button>
      </div>
    </form>
  )
}
