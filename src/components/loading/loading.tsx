import styles from './loading.module.css'

const LINES = ['first', 'second', 'third', 'fourth']

export function LoadingLabel({ children }: { children: string }) {
  return (
    <p className={styles.label} role="status">
      <span className={styles.spinner} aria-hidden="true" />
      {children}
    </p>
  )
}

export function Loading({ label }: { label: string }) {
  return (
    <div className={styles.loading}>
      <LoadingLabel>{label}</LoadingLabel>
      {LINES.map((line) => (
        <span key={line} className={styles.line} aria-hidden="true" />
      ))}
    </div>
  )
}
