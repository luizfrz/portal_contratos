import type { ReactNode } from 'react'
import { ButtonLink } from '@/components/button/button'
import { NotFoundMessage } from '@/components/status-message/not-found-message'
import { SuccessMessage } from '@/components/success-message/success-message'
import { useCurrentUser } from '@/hooks/current-user'

type ManagerPageProps = { title: string; backAddress: string; backLabel: string; notice?: string; children: ReactNode }

export function ManagerPage({ title, backAddress, backLabel, notice, children }: ManagerPageProps) {
  const { role } = useCurrentUser()
  if (role !== 'manager') {
    return (
      <div className="px-gutter pt-6 pb-12">
        <NotFoundMessage />
      </div>
    )
  }
  return (
    <div className="px-gutter pt-6 pb-12">
      <ButtonLink href={backAddress}>{backLabel}</ButtonLink>
      <h1 className="mt-6 text-page-title">{title}</h1>
      <div className="sticky top-3 z-1 mt-6">
        <SuccessMessage>{notice}</SuccessMessage>
      </div>
      {children}
    </div>
  )
}
