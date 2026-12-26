import Link from 'next/link'
import styles from './metric.module.css'

export function Metric({ label, value, href }: { label: string; value: string; href?: string }) {
  return (
    <div className={styles.metric}>
      <dt className={styles.label}>{label}</dt>
      <dd className={styles.value}>
        {href ? (
          <Link className={styles.link} href={href} scroll={false} aria-label={`${value}, ver ${label.toLowerCase()}`}>
            {value}
          </Link>
        ) : (
          value
        )}
      </dd>
    </div>
  )
}
