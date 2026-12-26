import { useCallback } from 'react'
import { useAsyncData } from '@/hooks/use-async-data'
import { portal } from '@/services/portal'

type DocumentProps = { contractId: number; name: string; isSigned?: boolean }

const useDocumentUrl = (contractId: number, isSigned?: boolean) =>
  useAsyncData(useCallback(() => portal.getDocumentUrl(contractId, isSigned), [contractId, isSigned]))

export function DocumentLink({ contractId, name, isSigned }: DocumentProps) {
  const { data: url, isLoading } = useDocumentUrl(contractId, isSigned)
  if (url) {
    return (
      <a className="relative font-semibold wrap-anywhere text-action underline after:absolute after:inset-x-0 after:-inset-y-2.5" href={url} target="_blank" rel="noreferrer">
        {name}
        <span className="sr-only"> (abre em outra aba)</span>
      </a>
    )
  }
  return (
    <>
      <p className="font-semibold">{name}</p>
      {!isLoading && <p className="mt-1 text-sm text-muted">Arquivo indisponível.</p>}
    </>
  )
}

export function DocumentPreview({ contractId, name }: DocumentProps) {
  const { data: url } = useDocumentUrl(contractId)
  return (
    <div className="flex min-w-0 flex-col gap-3">
      <div>
        <DocumentLink contractId={contractId} name={name} />
      </div>
      {/* Celulares sem leitor de PDF na página baixariam o arquivo sozinhos. A barra some porque a caneta do Chrome não registra assinatura. */}
      {url && navigator.pdfViewerEnabled && (
        <iframe className="h-[50dvh] w-full rounded-control border-[1.5px] border-field-border desktop:h-[52dvh]" src={`${url}#toolbar=0&navpanes=0&view=FitH`} title={`Conteúdo do PDF ${name}`} />
      )}
    </div>
  )
}
