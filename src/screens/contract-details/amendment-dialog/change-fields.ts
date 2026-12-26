import type { ReactNode } from 'react'
import type { AmendmentChange, Contract } from '@/domain/types'

export type ChangeFieldsProps = {
  contract: Contract
  error: string | undefined
  onChange: (change: AmendmentChange) => void
}
export type ChangeFields = (props: ChangeFieldsProps) => ReactNode
