import { CONTROL_CLASS, DROPDOWN_ARROW_CLASS } from '../control-class'

type SharedProps = { label: string; value: string; onChange: (value: string) => void }
type FilterProps = SharedProps &
  ({ kind: 'search' } | { kind: 'select'; options: { value: string; label: string }[] })

export function Filter(props: FilterProps) {
  const { label, value, onChange } = props
  if (props.kind === 'search') {
    return (
      <input
        className={`${CONTROL_CLASS} appearance-none text-ellipsis`}
        type="search"
        aria-label={label}
        placeholder={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    )
  }
  return (
    <span className={`block ${DROPDOWN_ARROW_CLASS}`}>
      <select className={`${CONTROL_CLASS} appearance-none pr-9 text-ellipsis`} aria-label={label} value={value} onChange={(event) => onChange(event.target.value)}>
        {props.options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </span>
  )
}
