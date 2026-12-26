import { INCREASE_WARNING_PERCENTAGE } from '@/domain/amendments'
import styles from './contract-figures.module.css'

export function IncreaseWarning() {
  return (
    <p className={styles.warning}>
      <strong>Acréscimos acima de {INCREASE_WARNING_PERCENTAGE}% do valor inicial.</strong> O art. 125 da Lei 14.133/2021
      admite até 50% somente em reforma de edifício ou de equipamento. Confira se este contrato se enquadra.
    </p>
  )
}
