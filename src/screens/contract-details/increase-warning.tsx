import { INCREASE_WARNING_PERCENTAGE } from '@/domain/amendments'

export function IncreaseWarning() {
  return (
    <p className="mt-2 border-l-4 border-due-60 bg-preview px-4 py-3.5">
      <strong className="font-semibold">Acréscimos acima de {INCREASE_WARNING_PERCENTAGE}% do valor inicial.</strong> O art. 125 da Lei 14.133/2021
      admite até 50% somente em reforma de edifício ou de equipamento. Confira se este contrato se enquadra.
    </p>
  )
}
