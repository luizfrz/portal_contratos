import { Button } from '@/components/button/button'
import { PasswordForm } from '../password/password-form'

export function NewPasswordScreen({ onSaved, onSignOut }: { onSaved: () => void; onSignOut: () => void }) {
  return (
    <main className="mx-auto w-full max-w-140 px-4 py-12">
      <h1 className="text-page-title">Crie a sua senha</h1>
      <p className="mt-2 mb-8 text-muted">A senha que você recebeu é provisória. Crie uma que só você conheça para usar o portal.</p>
      <PasswordForm currentLabel="Senha que você recebeu" onSaved={onSaved}>
        <Button onClick={onSignOut}>Sair</Button>
      </PasswordForm>
    </main>
  )
}
