'use client'

import { useEffect } from 'react'
import { Button } from '@/components/button/button'
import { StatusMessage } from '@/components/status-message/status-message'
import page from '@/screens/page.module.css'

export default function ContractsError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => console.error(error), [error])
  return (
    <div className={page.page}>
      <StatusMessage
        title="Algo deu errado nesta tela"
        description="Tente de novo. Se continuar, avise o suporte e diga o que você estava fazendo."
        action={<Button onClick={retry}>Tentar de novo</Button>}
      />
    </div>
  )
}
