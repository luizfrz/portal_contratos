import type { ServiceError } from '@/services/types'
import { Button } from '../button/button'

export function SubmitFailure({ error, onReload }: { error: ServiceError | null; onReload?: () => void }) {
  const isVisible = error !== null && error.kind !== 'session'
  return (
    <div role="status">
      {isVisible && (
        <div className="flex flex-col items-start gap-2 rounded-control border-[1.5px] border-error px-4 py-3.5">
          <p className="font-semibold text-error">{error.message}</p>
          {error.kind === 'connection' && (
            <Button type="submit" variant="text">
              Tentar de novo
            </Button>
          )}
          {error.kind === 'conflict' && onReload && (
            <>
              <p className="text-sm">O que você digitou continua aqui. Recarregue para usar a versão atual e confira antes de gravar.</p>
              <Button variant="text" onClick={onReload}>
                Recarregar contrato
              </Button>
            </>
          )}
        </div>
      )}
    </div>
  )
}
