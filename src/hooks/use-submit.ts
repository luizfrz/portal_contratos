import { useEffect, useRef, useState } from 'react'
import type { FieldErrors } from '@/domain/schemas'
import { ServiceError } from '@/services/types'
import { useLeaveWhenSessionEnds } from './use-leave-when-session-ends'

type SubmitOptions<Input, Result> = {
  validate: (input: Input) => FieldErrors | Promise<FieldErrors>
  confirm?: (input: Input) => Promise<boolean>
  send: (input: Input) => Promise<Result>
  onSuccess: (result: Result) => void
}

function rejectInvalidFields(errors: FieldErrors) {
  if (Object.keys(errors).length > 0) throw new ServiceError('validation', 'Confira os campos destacados.', errors)
}

const removeField = (error: unknown, field: string) => {
  if (!(error instanceof ServiceError) || !(field in error.fields)) return error
  const remaining = Object.fromEntries(Object.entries(error.fields).filter(([name]) => name !== field))
  return Object.keys(remaining).length > 0 ? new ServiceError(error.kind, error.message, remaining) : null
}

export function useSubmit<Input, Result>(options: SubmitOptions<Input, Result>) {
  const formRef = useRef<HTMLFormElement>(null)
  const isInFlight = useRef(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<unknown>(null)
  const [failureCount, setFailureCount] = useState(0)

  useEffect(() => {
    if (failureCount > 0) formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
  }, [failureCount])

  if (error && !(error instanceof ServiceError)) throw error
  useLeaveWhenSessionEnds(error as ServiceError | null)

  async function submit(input: Input) {
    if (isInFlight.current) return
    isInFlight.current = true
    try {
      rejectInvalidFields(await options.validate(input))
      if (options.confirm && !(await options.confirm(input))) {
        isInFlight.current = false
        return
      }
      setIsSubmitting(true)
      options.onSuccess(await options.send(input))
    } catch (reason) {
      isInFlight.current = false
      setIsSubmitting(false)
      setError(reason)
      setFailureCount((count) => count + 1)
    }
  }

  return {
    formRef,
    submit,
    isSubmitting,
    error: error as ServiceError | null,
    fieldErrors: (error as ServiceError | null)?.fields ?? {},
    clearError: () => setError(null),
    clearFieldError: (field: string) => setError((current: unknown) => removeField(current, field)),
  }
}
