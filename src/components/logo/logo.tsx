import styles from './logo.module.css'

export function Logo() {
  return (
    <svg className={styles.logo} viewBox="0 0 34 34" width="34" height="34" aria-hidden="true">
      <path className={styles.background} d="M0 0h34v34H0z" />
      <path className={styles.accent} d="M0 0h17A17 17 0 0 1 0 17zM34 34H17a17 17 0 0 1 17-17z" />
    </svg>
  )
}
