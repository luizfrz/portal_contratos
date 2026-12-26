import { useState } from 'react'
import { Button } from '@/components/button/button'
import { Dialog } from '@/components/dialog/dialog'
import { generatePassword } from '@/domain/password'
import type { User } from '@/domain/types'
import { useSubmit } from '@/hooks/use-submit'
import { portal } from '@/services/portal'
import { DialogForm } from '../dialog-form'

async function resetPassword(id: number): Promise<string> {
  const password = generatePassword()
  await portal.resetPassword(id, password)
  return password
}

export function ResetPasswordDialog({ user, onClose }: { user: User; onClose: () => void }) {
  const [password, setPassword] = useState('')
  const submission = useSubmit({ validate: () => ({}), send: resetPassword, onSuccess: setPassword })
  if (password) {
    return (
      <Dialog title="Nova senha criada" onClose={onClose}>
        <p>
          Senha provisória para entregar a {user.name}: <strong className="wrap-anywhere select-all">{password}</strong>
        </p>
        <p className="mt-2 text-sm text-muted">Anote ou copie agora, porque ela não será mostrada de novo. A pessoa cria a própria senha ao entrar.</p>
        <div className="mt-4 flex justify-end">
          <Button variant="primary" onClick={onClose}>
            Já anotei
          </Button>
        </div>
      </Dialog>
    )
  }
  return (
    <DialogForm title="Criar nova senha" submission={submission} onSubmit={() => submission.submit(user.id)} onClose={onClose}>
      <p>A senha atual de {user.name} deixa de valer, e a pessoa sai do portal na hora. Você recebe uma senha provisória para entregar a ela.</p>
    </DialogForm>
  )
}
