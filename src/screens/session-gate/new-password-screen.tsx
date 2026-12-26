import { useState } from 'react'
import { Button } from '@/components/button/button'
import { Field } from '@/components/field/field'
import { PasswordInput } from '@/components/password-input/password-input'
import { SubmitFailure } from '@/components/submit-failure/submit-failure'
import { findPasswordChangeErrors } from '@/domain/schemas'
import type { PasswordChange } from '@/domain/types'
import { useSubmit } from '@/hooks/use-submit'
import { portal } from '@/services/portal'

export function NewPasswordScreen({ onSaved, onSignOut }: { onSaved: () => void; onSignOut: () => void }) {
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
    <main className="mx-auto w-full max-w-140 px-4 py-12">
      <h1 className="text-page-title">Crie a sua senha</h1>
      <p className="mt-2 mb-8 text-muted">A senha que você recebeu é provisória. Crie uma que só você conheça para usar o portal.</p>
      <form
        ref={formRef}
        className="flex flex-col gap-5"
        noValidate
        onSubmit={(event) => {
          event.preventDefault()
          submit(draft)
        }}
      >
        <Field label="Senha que você recebeu" error={fieldErrors.currentPassword}>
          {(control) => (
            <PasswordInput {...control} autoComplete="current-password" value={draft.currentPassword} onChange={(event) => change('currentPassword', event.target.value)} />
          )}
        </Field>
        <Field label="Sua nova senha" hint="Pelo menos 8 caracteres." error={fieldErrors.password}>
          {(control) => <PasswordInput {...control} autoComplete="new-password" value={draft.password} onChange={(event) => change('password', event.target.value)} />}
        </Field>
        <SubmitFailure error={error} />
        <div className="flex flex-wrap justify-end gap-3">
          <Button onClick={onSignOut}>Sair</Button>
          <Button type="submit" variant="primary" disabled={isSubmitting}>
            {isSubmitting ? 'Gravando…' : 'Salvar senha'}
          </Button>
        </div>
      </form>
    </main>
  )
}
