import type { ReactNode } from 'react'
import type { DeadlineTone } from '@/domain/contract-status'
import styles from './deadline-tag.module.css'

export function DeadlineTag({ tone, children }: { tone: DeadlineTone; children: ReactNode }) {
  return <span className={`${styles.tag} ${styles[tone]}`}>{children}</span>
}
