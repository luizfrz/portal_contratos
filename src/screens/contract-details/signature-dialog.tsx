import { useState } from 'react'
import { Field } from '@/components/field/field'
import { PasswordInput } from '@/components/password-input/password-input'
import { SegmentedControl } from '@/components/segmented-control/segmented-control'
import { SignatureMark } from '@/components/signature-mark/signature-mark'
import { SignaturePad } from '@/components/signature-pad/signature-pad'
import { findSignatureErrors } from '@/domain/schemas'
import type { SignatureInput, SignatureMark as Mark } from '@/domain/types'
import { useCurrentUser } from '@/hooks/current-user'
import { useSubmit } from '@/hooks/use-submit'
import { portal } from '@/services/portal'
import { DialogForm } from '../dialog-form'
import type { ContractDialogProps } from './dialog-props'
import { DocumentPreview } from './document-link'

const KIND_OPTIONS: { value: Mark['kind']; label: string; icon: 'sign' | 'edit' }[] = [
  { value: 'drawn', label: 'Escrever', icon: 'sign' },
  { value: 'typed', label: 'Digitar', icon: 'edit' },
]

export function SignatureDialog({ contract, isReloading, onClose, onReload, onSaved }: ContractDialogProps) {
  const { name } = useCurrentUser()
  const [kind, setKind] = useState<Mark['kind']>('drawn')
  const [contents, setContents] = useState({ drawn: '', typed: '' })
  const [password, setPassword] = useState('')
  const mark = { kind, content: contents[kind] }
  const submission = useSubmit({
    validate: (input: Omit<SignatureInput, 'version'>) => findSignatureErrors(input, name),
    send: (input: Omit<SignatureInput, 'version'>) => portal.signDocument(contract.id, { ...input, version: contract.version }),
    onSuccess: onSaved,
  })
  const { fieldErrors, clearFieldError } = submission

  function change(update: (content: string) => string) {
    setContents((current) => ({ ...current, [kind]: update(current[kind]) }))
    clearFieldError('mark')
  }
  function changeKind(next: Mark['kind']) {
    setKind(next)
    clearFieldError('mark')
  }
  return (
    <DialogForm title="Assinar PDF" isWide submission={submission} isReloading={isReloading} onSubmit={() => submission.submit({ mark, password })} onClose={onClose} onReload={onReload}>
      <div className="grid gap-6 desktop:grid-cols-[3fr_2fr]">
        {contract.document && <DocumentPreview contractId={contract.id} name={contract.document.name} />}
        <div className="flex min-w-0 flex-col gap-4">
          <p>Confira o PDF antes de assinar, porque a assinatura não pode ser desfeita.</p>
          <SegmentedControl legend="Como quer assinar?" options={KIND_OPTIONS} value={kind} onChange={changeKind} />
          {kind === 'drawn' ? (
            <SignaturePad content={mark.content} error={fieldErrors.mark} onDraw={(segment) => change((content) => content + segment)} onClear={() => change(() => '')} />
          ) : (
            <>
              <Field label="Seu nome" error={fieldErrors.mark}>
                {(control) => <input {...control} autoComplete="name" value={mark.content} onChange={(event) => change(() => event.target.value)} />}
              </Field>
              {mark.content.trim() && <SignatureMark mark={mark} authorName={name} />}
            </>
          )}
          <Field label="Sua senha do portal" error={fieldErrors.password}>
            {(control) => (
              <PasswordInput
                {...control}
                autoComplete="current-password"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value)
                  clearFieldError('password')
                }}
              />
            )}
          </Field>
        </div>
      </div>
    </DialogForm>
  )
}
