import type { ReactNode } from 'react'
import { ButtonLink } from '@/components/button/button'
import { NotFoundMessage } from '@/components/status-message/not-found-message'
import { useCurrentUser } from '@/hooks/current-user'
import styles from './manager-page.module.css'
import page from './page.module.css'

type ManagerPageProps = { title: string; backAddress: string; backLabel: string; children: ReactNode }

export function ManagerPage({ title, backAddress, backLabel, children }: ManagerPageProps) {
  const { role } = useCurrentUser()
  if (role !== 'manager') {
    return (
      <div className={page.page}>
        <NotFoundMessage />
      </div>
    )
  }
  return (
    <div className={page.page}>
      <ButtonLink href={backAddress}>{backLabel}</ButtonLink>
      <h1 className={`${page.title} ${styles.title}`}>{title}</h1>
      {children}
    </div>
  )
}
