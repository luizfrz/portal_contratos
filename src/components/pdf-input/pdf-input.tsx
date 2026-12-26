import type { ControlAttributes } from '../field/field'
import styles from './pdf-input.module.css'

type PdfInputProps = {
  control: ControlAttributes
  file: File | null
  currentName?: string
  onChange: (file: File | null) => void
}

export function PdfInput({ control, file, currentName, onChange }: PdfInputProps) {
  const name = file?.name ?? currentName ?? 'Escolha o PDF ou arraste até aqui'
  const support = file ? 'Pronto para enviar' : currentName ? 'Arquivo atual. Escolha outro só se quiser trocar.' : 'Até 15 MB'
  return (
    <div className={styles.area}>
      <p className={styles.name}>{name}</p>
      <p className={styles.support}>{support}</p>
      <input
        {...control}
        className={styles.input}
        type="file"
        accept="application/pdf,.pdf"
        onChange={(event) => onChange(event.target.files?.[0] ?? null)}
      />
    </div>
  )
}
