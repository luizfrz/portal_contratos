import { formatDateTime } from '@/domain/dates'
import type { DocumentSignature } from '@/domain/types'
import { Icon } from '../icon/icon'
import { ROLE_LABELS } from '../labels'
import { SignatureMark } from '../signature-mark/signature-mark'

export function SignatureItem({ signature, isCurrent }: { signature: DocumentSignature; isCurrent: boolean }) {
  return (
    <li className="flex flex-col gap-1 border-b border-divider py-3.5">
      <SignatureMark mark={signature.mark} authorName={signature.authorName} />
      <p className="font-semibold">{signature.authorName}</p>
      <p className="text-sm text-muted">
        {ROLE_LABELS[signature.authorRole]}, em {formatDateTime(signature.createdAt)}
      </p>
      <p className={`flex items-center gap-1.5 text-sm font-semibold ${isCurrent ? '' : 'text-error'}`}>
        <Icon name={isCurrent ? 'done' : 'warning'} />
        {isCurrent ? 'Vale para o PDF atual' : 'O PDF foi trocado depois desta assinatura'}
      </p>
    </li>
  )
}
