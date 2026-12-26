import type { Severity } from '@/domain/types'
import { SEVERITY_LABELS } from '../labels'
import styles from './severity-tag.module.css'

export function SeverityTag({ severity }: { severity: Severity }) {
  return <span className={`${styles.tag} ${styles[severity]}`}>{SEVERITY_LABELS[severity]}</span>
}
