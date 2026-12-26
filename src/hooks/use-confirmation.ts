import { useState } from 'react'

type Pending<Input> = { input: Input; resolve: (isConfirmed: boolean) => void }

export function useConfirmation<Input>() {
  const [pending, setPending] = useState<Pending<Input> | null>(null)
  return {
    pendingInput: pending?.input ?? null,
    confirm: (input: Input) => new Promise<boolean>((resolve) => setPending({ input, resolve })),
    answer: (isConfirmed: boolean) => {
      pending?.resolve(isConfirmed)
      setPending(null)
    },
  }
}
