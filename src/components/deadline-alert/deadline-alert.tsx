import type { DeadlineTone } from '@/domain/contract-status'
import styles from './deadline-alert.module.css'

type DeadlineAlertProps = { tone: Exclude<DeadlineTone, 'distant'>; deadline: string; nextStep: string }

export function DeadlineAlert({ tone, deadline, nextStep }: DeadlineAlertProps) {
  return (
    <p className={`${styles.alert} ${styles[tone]}`}>
      <strong>{deadline}</strong> {nextStep}
    </p>
  )
}
