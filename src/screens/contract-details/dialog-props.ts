import type { Contract } from '@/domain/types'

export type ContractDialogProps = {
  contract: Contract
  isReloading: boolean
  onClose: () => void
  onReload: () => void
  onSaved: (contract: Contract) => void
}
