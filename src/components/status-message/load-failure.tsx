import type { ServiceError } from '@/services/types'
import { Button } from '../button/button'
import { NotFoundMessage } from './not-found-message'
import { StatusMessage } from './status-message'

export function LoadFailure({ error, onRetry }: { error: ServiceError; onRetry: () => void }) {
  if (error.kind === 'session') return null
  if (error.kind === 'notFound') return <NotFoundMessage />
  return (
    <StatusMessage
      title="Não foi possível carregar"
      description={error.message}
      action={<Button onClick={onRetry}>Tentar de novo</Button>}
    />
  )
}
