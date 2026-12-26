'use client'

import { Cinzel } from 'next/font/google'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Button } from '@/components/button/button'
import { Field } from '@/components/field/field'
import { PasswordInput } from '@/components/password-input/password-input'
import { SegmentedControl } from '@/components/segmented-control/segmented-control'
import { SubmitFailure } from '@/components/submit-failure/submit-failure'
import { ThemeToggle } from '@/components/theme-toggle/theme-toggle'
import { DEMONSTRATION_EMAILS } from '@/demonstration'
import type { FieldErrors } from '@/domain/schemas'
import type { Role } from '@/domain/types'
import { useSubmit } from '@/hooks/use-submit'
import { CITY_HALL_NAME, PORTAL_NAME } from '@/portal-identity'
import { portal } from '@/services/portal'

const letteringFont = Cinzel({ subsets: ['latin'] })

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
    <main className="grid min-h-dvh grid-rows-[auto_1fr] desktop:grid-cols-2 desktop:grid-rows-none">
      <div className="flex items-center gap-3 border-b-4 border-brand-accent bg-panel p-4 text-on-panel desktop:sticky desktop:top-0 desktop:h-dvh desktop:flex-col desktop:justify-center desktop:gap-10 desktop:border-b-12 desktop:p-8 desktop:text-center">
        <Image
          className="aspect-4/3 w-14 object-cover brightness-0 invert desktop:w-1/2 desktop:max-w-80"
          src="/logo.png"
          alt=""
          width={768}
          height={768}
          unoptimized
        />
        <p className={`${letteringFont.className} text-xl font-bold uppercase desktop:text-headline desktop:tracking-wide desktop:text-balance`}>{CITY_HALL_NAME}</p>
      </div>
      <div className="flex min-w-0 flex-col">
        <div className="self-end px-4 pt-4">
          <ThemeToggle />
        </div>
        <div className="mx-auto w-full max-w-140 px-4 pt-4 pb-8 desktop:my-auto desktop:px-12 desktop:pt-8">
          <h1 className="text-page-title">{PORTAL_NAME}</h1>
          <p className="mt-2 mb-8 text-muted">Entre para acompanhar contratos, prazos e aditivos.</p>
          {hasSessionEnded && (
            <p className="mb-4 bg-preview px-4 py-3.5" role="status">
              Sua sessão terminou. Entre novamente para continuar de onde parou.
            </p>
          )}
          <form
            ref={formRef}
            className="flex flex-col gap-5"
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
          <p className="mt-8 border-t border-divider pt-4 text-sm text-muted">
            Demonstração com dados fictícios. Escolha o perfil e use a senha que você recebeu.
          </p>
        </div>
      </div>
    </main>
  )
}
