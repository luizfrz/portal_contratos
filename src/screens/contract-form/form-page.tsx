import type { ReactNode } from 'react'
import { ButtonLink } from '@/components/button/button'
import { NotFoundMessage } from '@/components/status-message/not-found-message'
import { useCurrentUser } from '@/hooks/current-user'
import page from '@/screens/page.module.css'
import styles from './form-page.module.css'

type FormPageProps = { title: string; backAddress: string; backLabel: string; children: ReactNode }

export function ManagerFormPage({ title, backAddress, backLabel, children }: FormPageProps) {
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
      <ButtonLink variant="text" href={backAddress}>
        {backLabel}
      </ButtonLink>
      <h1 className={`${page.title} ${styles.title}`}>{title}</h1>
      {children}
    </div>
  )
}
