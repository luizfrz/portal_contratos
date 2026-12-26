import styles from './tile.module.css'

export const TILE_SIZE = 80

export type TileTone = 'blue' | 'white' | 'yellow'
type TileProps = { tone: TileTone; quarterTurns: number; column: number; row: number }

export function Tile({ tone, quarterTurns, column, row }: TileProps) {
  const center = TILE_SIZE / 2
  const position = `translate(${column * TILE_SIZE} ${row * TILE_SIZE})`
  return (
    <g className={styles[tone]} transform={`${position} rotate(${quarterTurns * 90} ${center} ${center})`}>
      <path className={styles.background} d="M0 0h80v80H0z" />
      <path className={styles.ring} d="M0 0h80A80 80 0 0 1 0 80z" />
      <path className={styles.disc} d="M0 0h36A36 36 0 0 1 0 36z" />
    </g>
  )
}
