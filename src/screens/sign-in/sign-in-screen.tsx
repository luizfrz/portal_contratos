'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Button } from '@/components/button/button'
import { Field } from '@/components/field/field'
import form from '@/components/form/form.module.css'
import { SubmitFailure } from '@/components/submit-failure/submit-failure'
import { TileMural } from '@/components/tile-mural/tile-mural'
import type { FieldErrors } from '@/domain/schemas'
import { useSubmit } from '@/hooks/use-submit'
import { CITY_HALL_NAME, PORTAL_NAME } from '@/portal-identity'
import { portal } from '@/services/portal'
import styles from './sign-in-screen.module.css'

type Credentials = { email: string; password: string }
type SignInScreenProps = { destination: string; hasSessionEnded: boolean }

function findCredentialErrors({ email, password }: Credentials): FieldErrors {
  return {
    ...(!email.trim() && { email: 'Informe o seu e-mail.' }),
    ...(!password && { password: 'Informe a sua senha.' }),
  }
}

export function SignInScreen({ destination, hasSessionEnded }: SignInScreenProps) {
  const router = useRouter()
  const [credentials, setCredentials] = useState<Credentials>({ email: '', password: '' })
  const { formRef, submit, isSubmitting, error, fieldErrors, clearFieldError } = useSubmit({
    validate: findCredentialErrors,
    send: ({ email, password }: Credentials) => portal.signIn(email, password),
    onSuccess: () => router.replace(destination),
  })

  function change(field: keyof Credentials, value: string) {
    setCredentials((current) => ({ ...current, [field]: value }))
    clearFieldError(field)
  }

  return (
    <div className={styles.screen}>
      <TileMural className={styles.mural} />
      <main className={styles.content}>
        <p className={styles.cityHall}>{CITY_HALL_NAME}</p>
        <h1 className={styles.title}>{PORTAL_NAME}</h1>
        {hasSessionEnded && (
          <p className={styles.notice} role="status">
            Sua sessão terminou. Entre novamente para continuar de onde parou.
          </p>
        )}
        <form
          ref={formRef}
          className={form.form}
          noValidate
          onSubmit={(event) => {
            event.preventDefault()
            submit(credentials)
          }}
        >
          <Field label="E-mail" error={fieldErrors.email}>
            {(control) => (
              <input {...control} type="email" name="email" autoComplete="username" value={credentials.email} onChange={(event) => change('email', event.target.value)} />
            )}
          </Field>
          <Field label="Senha" error={fieldErrors.password}>
            {(control) => (
              <input {...control} type="password" name="password" autoComplete="current-password" value={credentials.password} onChange={(event) => change('password', event.target.value)} />
            )}
          </Field>
          <SubmitFailure error={error} />
          <Button type="submit" variant="primary" disabled={isSubmitting}>
            {isSubmitting ? 'Entrando…' : 'Entrar'}
          </Button>
        </form>
        <p className={styles.demonstration}>
          Demonstração com dados fictícios. Entre com gestor@serraclara.test ou fiscal@serraclara.test e qualquer senha.
        </p>
      </main>
    </div>
  )
}
