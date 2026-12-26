'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Button } from '@/components/button/button'
import { Field } from '@/components/field/field'
import { Logo } from '@/components/logo/logo'
import { PasswordInput } from '@/components/password-input/password-input'
import { SegmentedControl } from '@/components/segmented-control/segmented-control'
import { SubmitFailure } from '@/components/submit-failure/submit-failure'
import { ThemeToggle } from '@/components/theme-toggle/theme-toggle'
import { TileMural } from '@/components/tile-mural/tile-mural'
import { DEMONSTRATION_EMAILS } from '@/demonstration'
import type { FieldErrors } from '@/domain/schemas'
import type { Role } from '@/domain/types'
import { useSubmit } from '@/hooks/use-submit'
import { CITY_HALL_NAME, PORTAL_NAME } from '@/portal-identity'
import { portal } from '@/services/portal'

type Credentials = { role: Role; email: string; password: string }
type SignInScreenProps = { destination: string; hasSessionEnded: boolean }

const ROLE_OPTIONS: { value: Role; label: string }[] = [
  { value: 'manager', label: 'Gestor' },
  { value: 'inspector', label: 'Fiscal' },
]

function findCredentialErrors({ email, password }: Credentials): FieldErrors {
  return {
    ...(!email.trim() && { email: 'Informe o seu e-mail.' }),
    ...(!password && { password: 'Informe a sua senha.' }),
  }
}

export function SignInScreen({ destination, hasSessionEnded }: SignInScreenProps) {
  const router = useRouter()
  const [credentials, setCredentials] = useState<Credentials>({ role: 'manager', email: DEMONSTRATION_EMAILS.manager, password: '' })
  const { formRef, submit, isSubmitting, error, fieldErrors, clearError, clearFieldError } = useSubmit({
    validate: findCredentialErrors,
    send: ({ email, password, role }: Credentials) => portal.signIn(email, password, role),
    onSuccess: () => router.replace(destination),
  })

  function changeRole(role: Role) {
    const isDemonstration = credentials.email === DEMONSTRATION_EMAILS[credentials.role]
    setCredentials({ ...credentials, role, ...(isDemonstration && { email: DEMONSTRATION_EMAILS[role] }) })
    clearError()
  }
  function change(field: 'email' | 'password', value: string) {
    setCredentials((current) => ({ ...current, [field]: value }))
    clearFieldError(field)
  }

  return (
    <div className="grid min-h-dvh grid-rows-[9rem_1fr] desktop:grid-cols-2 desktop:grid-rows-none">
      <TileMural className="block size-full desktop:sticky desktop:top-0 desktop:h-dvh" />
      <main className="flex min-w-0 flex-col">
        <div className="self-end px-4 pt-4">
          <ThemeToggle />
        </div>
        <div className="mx-auto w-full max-w-140 px-4 pt-4 pb-8 desktop:my-auto desktop:px-12 desktop:pt-8">
          <div className="flex items-center gap-3">
            <Logo />
            <p className="text-muted">{CITY_HALL_NAME}</p>
          </div>
          <h1 className="my-3 text-page-title">{PORTAL_NAME}</h1>
          {hasSessionEnded && (
            <p className="mb-4 bg-preview px-4 py-3.5" role="status">
              Sua sessão terminou. Entre novamente para continuar de onde parou.
            </p>
          )}
          <form
            ref={formRef}
            className="flex flex-col gap-4"
            noValidate
            onSubmit={(event) => {
              event.preventDefault()
              submit(credentials)
            }}
          >
            <SegmentedControl legend="Entrar como" options={ROLE_OPTIONS} value={credentials.role} onChange={changeRole} />
            <Field label="E-mail" error={fieldErrors.email}>
              {(control) => (
                <input {...control} type="email" name="email" autoComplete="username" value={credentials.email} onChange={(event) => change('email', event.target.value)} />
              )}
            </Field>
            <Field label="Senha" error={fieldErrors.password}>
              {(control) => (
                <PasswordInput {...control} name="password" autoComplete="current-password" value={credentials.password} onChange={(event) => change('password', event.target.value)} />
              )}
            </Field>
            <SubmitFailure error={error} />
            <Button type="submit" variant="primary" disabled={isSubmitting}>
              {isSubmitting ? 'Entrando…' : 'Entrar'}
            </Button>
          </form>
          <p className="mt-6 text-sm text-muted">
            Demonstração com dados fictícios. Escolha o perfil e use qualquer senha. Quem foi cadastrado no portal usa a senha
            que recebeu.
          </p>
        </div>
      </main>
    </div>
  )
}
