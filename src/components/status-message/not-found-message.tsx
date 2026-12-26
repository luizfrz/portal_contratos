import { CONTRACTS_ADDRESS } from '@/hooks/addresses'
import { ButtonLink } from '../button/button'
import { StatusMessage } from './status-message'

export function NotFoundMessage() {
  return (
    <StatusMessage
      title="Página não encontrada"
      description="O endereço não existe ou não está disponível para o seu perfil."
      action={<ButtonLink href={CONTRACTS_ADDRESS}>Voltar para contratos</ButtonLink>}
    />
  )
}
