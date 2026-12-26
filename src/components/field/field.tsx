import { useId, type ReactNode } from 'react'
import { CONTROL_CLASS } from '../control-class'

const FIELD_CONTROL_CLASS = `${CONTROL_CLASS} aria-invalid:border-error disabled:bg-disabled disabled:opacity-100 [&:is(select)]:px-2 [&:is(textarea)]:min-h-18 [&:is(textarea)]:py-2.5`

export type ControlAttributes = {
  id: string
  className: string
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
    className: FIELD_CONTROL_CLASS,
    disabled,
    'aria-describedby': message ? messageId : undefined,
    'aria-invalid': Boolean(error),
  }
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <label className="self-start font-semibold" htmlFor={id}>
        {label}
      </label>
      {children(control)}
      {message && (
        <p id={messageId} className={`text-sm ${error ? 'font-semibold text-error' : 'text-muted'}`}>
          {message}
        </p>
      )}
    </div>
  )
}
