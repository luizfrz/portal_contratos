import { useState } from 'react'
import { findSupplierErrors } from '@/domain/schemas'
import type { Supplier, SupplierInput } from '@/domain/types'
import { useSubmit } from '@/hooks/use-submit'

type SupplierFormOptions = { saved: SupplierInput; send: (input: SupplierInput) => Promise<Supplier>; onSaved: (supplier: Supplier) => void }

export function useSupplierForm({ saved, send, onSaved }: SupplierFormOptions) {
  const [draft, setDraft] = useState<SupplierInput>({ name: saved.name, cnpj: saved.cnpj })
  const submission = useSubmit({ validate: findSupplierErrors, send, onSuccess: onSaved })

  function change(update: Partial<SupplierInput>) {
    setDraft((current) => ({ ...current, ...update }))
    Object.keys(update).forEach(submission.clearFieldError)
  }
  return { draft, change, submission, submit: () => submission.submit(draft) }
}
