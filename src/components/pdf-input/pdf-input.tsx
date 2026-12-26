import { MAX_PDF_MEGABYTES } from '@/domain/documents'
import type { ControlAttributes } from '../field/field'

type PdfInputProps = {
  control: ControlAttributes
  file: File | null
  currentName?: string
  onChange: (file: File | null) => void
}

export function PdfInput({ control, file, currentName, onChange }: PdfInputProps) {
  const name = file?.name ?? currentName ?? 'Escolha o PDF ou arraste até aqui'
  const support = file ? 'Pronto para enviar' : currentName ? 'Arquivo atual. Escolha outro só se quiser trocar.' : `Até ${MAX_PDF_MEGABYTES} MB`
  return (
    <div className="relative rounded-control border-[1.5px] border-dashed border-action px-4 py-6 text-center hover:bg-preview has-aria-invalid:border-error has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus">
      <p className="font-semibold">{name}</p>
      <p className="text-sm text-muted">{support}</p>
      <input
        {...control}
        className="absolute inset-0 size-full cursor-pointer opacity-0"
        type="file"
        accept="application/pdf,.pdf"
        onChange={(event) => onChange(event.target.files?.[0] ?? null)}
      />
    </div>
  )
}
