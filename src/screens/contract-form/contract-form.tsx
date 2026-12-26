import { useState } from 'react'
import { Button, ButtonLink } from '@/components/button/button'
import { Field } from '@/components/field/field'
import { PdfInput } from '@/components/pdf-input/pdf-input'
import { SubmitFailure } from '@/components/submit-failure/submit-failure'
import { findDocumentProblem } from '@/domain/documents'
import { findContractErrors, type FieldErrors } from '@/domain/schemas'
import type { Contract, ContractInput, Inspector } from '@/domain/types'
import { useDraft } from '@/hooks/use-draft'
import { useSubmit } from '@/hooks/use-submit'
import { useToday } from '@/hooks/use-today'
import { EMPTY_CONTRACT, EMPTY_DRAFT, mergeEdits, type SupplierSource } from './contract-draft'
import { SupplierFields, useKnownSupplier } from './supplier-fields'
import { TermAndValueFields } from './term-and-value-fields'

export type Submission = { data: ContractInput; document: File | null }
type ContractFormProps = {
  saved: ContractInput
  isAmended: boolean
  currentDocumentName?: string
  inspectors: Inspector[]
  submitLabel: string
  cancelAddress: string
  confirm?: (submission: Submission) => Promise<boolean>
  onSubmit: (submission: Submission) => Promise<Contract>
  onSaved: (contract: Contract) => void
  isReloading?: boolean
  onReload?: () => void
}

async function findDocumentError(document: File | null, isRequired: boolean): Promise<FieldErrors> {
  const problem = document ? await findDocumentProblem(document) : isRequired && 'Anexe o contrato em PDF.'
  return problem ? { document: problem } : {}
}

export function ContractForm({ saved, isAmended, currentDocumentName, inspectors, onReload, ...options }: ContractFormProps) {
  const [{ edits, supplierSource }, setDraft] = useDraft(EMPTY_DRAFT)
  const [document, setDocument] = useState<File | null>(null)
  const today = useToday()
  const draft = mergeEdits(saved, edits, isAmended)
  const knownSupplier = useKnownSupplier(draft.supplierCnpj)
  const data = knownSupplier ? { ...draft, supplierName: knownSupplier.name } : draft
  const { formRef, submit, isSubmitting, error, fieldErrors, clearError, clearFieldError } = useSubmit({
    validate: async (submission: Submission) => ({
      ...findContractErrors(submission.data, today, saved),
      ...(await findDocumentError(submission.document, !currentDocumentName)),
    }),
    confirm: options.confirm,
    send: options.onSubmit,
    onSuccess: options.onSaved,
  })

  function change(next: Partial<ContractInput>) {
    setDraft((current) => ({ ...current, edits: { ...current.edits, ...next } }))
    Object.keys(next).forEach(clearFieldError)
  }
  function changeSupplierSource(source: SupplierSource) {
    const { supplierCnpj, supplierName } = source === 'new' ? EMPTY_CONTRACT : saved
    setDraft((current) => ({ ...current, supplierSource: source }))
    change({ supplierCnpj, supplierName })
  }
  function changeDocument(file: File | null) {
    setDocument(file)
    clearFieldError('document')
  }

  return (
    <form
      ref={formRef}
      className="mt-6 grid max-w-215 items-start gap-5 tablet:grid-cols-2 tablet:gap-6"
      noValidate
      onSubmit={(event) => {
        event.preventDefault()
        submit({ data, document })
      }}
    >
      <Field label="Número do contrato" error={fieldErrors.number}>
        {(control) => <input {...control} autoComplete="off" value={data.number} onChange={(event) => change({ number: event.target.value })} />}
      </Field>
      <Field label="Fiscal responsável" error={fieldErrors.inspectorId}>
        {(control) => (
          <select {...control} value={data.inspectorId} onChange={(event) => change({ inspectorId: Number(event.target.value) })}>
            <option value={0}>Escolha o fiscal</option>
            {inspectors.map(({ id, name }) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>
        )}
      </Field>
      <div className="col-span-full">
        <Field label="Objeto" hint="O que está sendo contratado, como no texto do contrato." error={fieldErrors.subject}>
          {(control) => <textarea {...control} rows={2} value={data.subject} onChange={(event) => change({ subject: event.target.value })} />}
        </Field>
      </div>
      <SupplierFields
        data={data}
        source={supplierSource}
        isKnown={knownSupplier !== null}
        errors={fieldErrors}
        onChange={change}
        onChangeSource={changeSupplierSource}
      />
      <TermAndValueFields data={data} isLocked={isAmended} firstEndDate={today} errors={fieldErrors} onChange={change} />
      <div className="col-span-full">
        <Field label="Contrato em PDF" error={fieldErrors.document}>
          {(control) => <PdfInput control={control} file={document} currentName={currentDocumentName} onChange={changeDocument} />}
        </Field>
      </div>
      <div className="col-span-full has-[>[role=status]:empty]:hidden">
        <SubmitFailure
          error={error}
          onReload={() => {
            clearError()
            onReload?.()
          }}
        />
      </div>
      <div className="col-span-full flex flex-wrap justify-end gap-3">
        <ButtonLink href={options.cancelAddress}>Cancelar</ButtonLink>
        <Button type="submit" variant="primary" disabled={isSubmitting || options.isReloading}>
          {isSubmitting ? 'Gravando…' : options.submitLabel}
        </Button>
      </div>
    </form>
  )
}
