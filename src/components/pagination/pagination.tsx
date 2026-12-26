import { Button } from '../button/button'
import styles from './pagination.module.css'

type PaginationProps = { page: number; pageCount: number; onChange: (page: number) => void }

export function Pagination({ page, pageCount, onChange }: PaginationProps) {
  if (pageCount === 1) return null
  return (
    <nav className={styles.pagination} aria-label="Páginas da lista">
      <Button disabled={page === 1} onClick={() => onChange(page - 1)}>
        Anterior
      </Button>
      <span>
        Página {page} de {pageCount}
      </span>
      <Button disabled={page === pageCount} onClick={() => onChange(page + 1)}>
        Próxima
      </Button>
    </nav>
  )
}
