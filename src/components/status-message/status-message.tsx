import type { ReactNode } from 'react'
import styles from './status-message.module.css'

type StatusMessageProps = { title: string; description?: string; action?: ReactNode }

export function StatusMessage({ title, description, action }: StatusMessageProps) {
  return (
    <div className={styles.message} role="status">
      <p className={styles.title}>{title}</p>
      {description && <p className={styles.description}>{description}</p>}
      {action && <div className={styles.action}>{action}</div>}
    </div>
  )
}
