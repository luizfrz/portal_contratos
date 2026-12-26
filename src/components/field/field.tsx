import { useId, type ReactNode } from 'react'
import styles from './field.module.css'

export type ControlAttributes = {
  id: string
  disabled: boolean
  'aria-describedby': string | undefined
  'aria-invalid': boolean
}
type FieldProps = {
  label: string
  hint?: string
  error?: string
  disabled?: boolean
  children: (control: ControlAttributes) => ReactNode
}

export function Field({ label, hint, error, disabled = false, children }: FieldProps) {
  const id = useId()
  const message = error ?? hint
  const messageId = `${id}-message`
  const control = {
    id,
    disabled,
    'aria-describedby': message ? messageId : undefined,
    'aria-invalid': Boolean(error),
  }
  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>
      {children(control)}
      {message && (
        <p id={messageId} className={error ? styles.error : styles.hint}>
          {message}
        </p>
      )}
    </div>
  )
}
