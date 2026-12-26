import { Button } from '@/components/button/button'
import { Icon } from '@/components/icon/icon'
import { SignatureItem } from '@/components/signature-item/signature-item'
import { hasSignedDocument, isSignatureCurrent } from '@/domain/signatures'
import type { Contract } from '@/domain/types'
import { useCurrentUser } from '@/hooks/current-user'
import { DocumentLink } from './document-link'

export function ContractSignatures({ contract, onSign }: { contract: Contract; onSign: () => void }) {
  const { id } = useCurrentUser()
  const canSign = !contract.closedAt && contract.document !== null && !hasSignedDocument(contract, id)
  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl/tight font-semibold">Assinaturas do PDF</h2>
        {canSign && (
          <Button onClick={onSign}>
            <Icon name="sign" />
            Assinar PDF
          </Button>
        )}
      </div>
      {contract.signatures.length === 0 && <p className="mt-2 text-muted">Ninguém assinou ainda.</p>}
      <ul>
        {contract.signatures.map((signature) => (
          <SignatureItem key={signature.id} signature={signature} isCurrent={isSignatureCurrent(contract, signature)} />
        ))}
      </ul>
      {contract.signatures.some((signature) => isSignatureCurrent(contract, signature)) && (
        <div className="mt-4">
          <DocumentLink contractId={contract.id} name="PDF com as assinaturas" isSigned />
        </div>
      )}
      <p className="mt-3 text-sm text-muted">Assinatura eletrônica interna, confirmada com a senha do portal. Não usa certificado ICP-Brasil.</p>
    </section>
  )
}
