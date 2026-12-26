import type { ServiceError } from '@/services/types'
import { Button } from '../button/button'
import styles from './submit-failure.module.css'

export function SubmitFailure({ error, onReload }: { error: ServiceError | null; onReload?: () => void }) {
  const isVisible = error !== null && error.kind !== 'session'
  return (
    <div role="status">
      {isVisible && (
        <div className={styles.failure}>
          <p>{error.message}</p>
          {error.kind === 'connection' && (
            <Button type="submit" variant="text">
              Tentar de novo
            </Button>
          )}
          {error.kind === 'conflict' && onReload && (
            <>
              <p className={styles.support}>O que você digitou continua aqui. Recarregue para usar a versão atual e confira antes de gravar.</p>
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
