'use client'

import { useState } from 'react'
import { ButtonLink } from '@/components/button/button'
import { SuccessMessage } from '@/components/success-message/success-message'
import { useListAddress } from '@/hooks/use-list-address'
import { PasswordForm } from './password-form'

export function ChangePasswordScreen() {
  const [changeCount, setChangeCount] = useState(0)
  return (
    <div className="px-gutter pt-6 pb-12">
      <ButtonLink href={useListAddress()}>Voltar para contratos</ButtonLink>
      <h1 className="mt-6 text-page-title">Trocar senha</h1>
      <div className="max-w-140">
        <p className="mt-2 mb-6 text-muted">Ao salvar, o portal sai dos outros aparelhos em que você entrou. Neste, você continua.</p>
        <div className="mb-6">
          <SuccessMessage>{changeCount > 0 && 'Senha trocada.'}</SuccessMessage>
        </div>
        <PasswordForm key={changeCount} currentLabel="Senha atual" onSaved={() => setChangeCount(changeCount + 1)} />
      </div>
    </div>
  )
}
