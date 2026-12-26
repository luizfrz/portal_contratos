import type { ReactNode, RefObject } from 'react'
import { Button } from '@/components/button/button'
import { Dialog } from '@/components/dialog/dialog'
import form from '@/components/form/form.module.css'
import { SubmitFailure } from '@/components/submit-failure/submit-failure'
import type { ServiceError } from '@/services/types'

type DialogFormProps = {
  title: string
  children: ReactNode
  submission: { formRef: RefObject<HTMLFormElement | null>; isSubmitting: boolean; error: ServiceError | null; clearError: () => void }
  isReloading: boolean
  onSubmit: () => void
  onClose: () => void
  onReload: () => void
}

export function DialogForm({ title, children, submission, isReloading, onSubmit, onClose, onReload }: DialogFormProps) {
  const { formRef, isSubmitting, error, clearError } = submission
  return (
    <Dialog title={title} onClose={onClose}>
      <form
        ref={formRef}
        className={form.form}
        noValidate
        onSubmit={(event) => {
          event.preventDefault()
          onSubmit()
        }}
      >
        {children}
        <SubmitFailure
          error={error}
          onReload={() => {
            clearError()
            onReload()
          }}
        />
        <div className={form.actions}>
          <Button onClick={onClose}>Cancelar</Button>
          <Button type="submit" variant="primary" disabled={isSubmitting || isReloading}>
            {isSubmitting ? 'Gravando…' : title}
          </Button>
        </div>
      </form>
    </Dialog>
  )
}
