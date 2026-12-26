import { Button } from '../button/button'

type PaginationProps = { page: number; pageCount: number; onChange: (page: number) => void }

export function Pagination({ page, pageCount, onChange }: PaginationProps) {
  if (pageCount === 1) return null
  return (
    <nav className="flex items-center justify-center gap-4" aria-label="Páginas da lista">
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
