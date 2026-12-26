import { useCallback, type ReactNode } from 'react'
import { formatCnpj } from '@/domain/cnpj'
import type { Contract } from '@/domain/types'
import { useAsyncData } from '@/hooks/use-async-data'
import { portal } from '@/services/portal'
import styles from './contract-facts.module.css'

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className={styles.fact}>
      <dt className={styles.label}>{label}</dt>
      <dd>{children}</dd>
    </div>
  )
}

function DocumentLink({ contractId, name }: { contractId: number; name: string }) {
  const { data: url, isLoading } = useAsyncData(useCallback(() => portal.getDocumentUrl(contractId), [contractId]))
  if (url) {
    return (
      <a className={styles.link} href={url} target="_blank" rel="noreferrer">
        {name}
        <span className="visually-hidden"> (abre em outra aba)</span>
      </a>
    )
  }
  return (
    <>
      <p className={styles.value}>{name}</p>
      {!isLoading && <p className={styles.support}>Arquivo indisponível. A demonstração guarda o PDF enviado só até a página ser recarregada.</p>}
    </>
  )
}

export function ContractFacts({ contract }: { contract: Contract }) {
  return (
    <dl className={styles.facts}>
      <Fact label="Fornecedor">
        <p className={styles.value}>{contract.supplierName}</p>
        <p className={styles.support}>CNPJ {formatCnpj(contract.supplierCnpj)}</p>
      </Fact>
      <Fact label="Fiscal responsável">
        <p className={styles.value}>{contract.inspectorName}</p>
      </Fact>
      <Fact label="Contrato em PDF">
        {contract.document ? (
          <DocumentLink contractId={contract.id} name={contract.document.name} />
        ) : (
          <p className={styles.support}>Nenhum arquivo.</p>
        )}
      </Fact>
    </dl>
  )
}
