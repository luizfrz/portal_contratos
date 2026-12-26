import { useId } from 'react'
import { Icon, type IconName } from '../icon/icon'

type SegmentedControlProps<Value extends string> = {
  legend: string
  options: { value: Value; label: string; icon?: IconName }[]
  value: Value
  onChange: (value: Value) => void
}

export function SegmentedControl<Value extends string>({ legend, options, value, onChange }: SegmentedControlProps<Value>) {
  const name = useId()
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 font-semibold">{legend}</legend>
      <div className="flex">
        {options.map((option) => (
          <label key={option.value} className="relative flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 border-[1.5px] border-action bg-surface p-1.5 font-semibold text-action not-first:ml-[-1.5px] has-checked:bg-action has-checked:text-on-action has-focus-visible:z-1 has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus">
            <input
              className="sr-only"
              type="radio"
              name={name}
              checked={option.value === value}
              onChange={() => onChange(option.value)}
            />
            {option.icon && <Icon name={option.icon} />}
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
