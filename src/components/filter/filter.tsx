import styles from './filter.module.css'

type SharedProps = { label: string; value: string; onChange: (value: string) => void }
type FilterProps = SharedProps &
  ({ kind: 'search' } | { kind: 'select'; options: { value: string; label: string }[] })

export function Filter(props: FilterProps) {
  const { label, value, onChange } = props
  if (props.kind === 'search') {
    return (
      <input
        className={styles.control}
        type="search"
        aria-label={label}
        placeholder={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    )
  }
  return (
    <span className={styles.select}>
      <select className={styles.control} aria-label={label} value={value} onChange={(event) => onChange(event.target.value)}>
        {props.options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </span>
  )
}
