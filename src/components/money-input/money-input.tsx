import { formatMoney, parseMoneyDigits } from '@/domain/money'
import type { ControlAttributes } from '../field/field'

type MoneyInputProps = { control: ControlAttributes; valueInCents: number; onChange: (valueInCents: number) => void }

export function MoneyInput({ control, valueInCents, onChange }: MoneyInputProps) {
  return (
    <input
      {...control}
      inputMode="numeric"
      autoComplete="off"
      placeholder="R$ 0,00"
      value={valueInCents === 0 ? '' : formatMoney(valueInCents)}
      onChange={(event) => onChange(parseMoneyDigits(event.target.value))}
    />
  )
}
