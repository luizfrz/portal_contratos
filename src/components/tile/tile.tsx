export const TILE_SIZE = 80

export type TileTone = 'blue' | 'white' | 'yellow'
type TileProps = { tone: TileTone; quarterTurns: number; column: number; row: number }

const TONE_CLASSES: Record<TileTone, { background: string; ring: string; disc: string }> = {
  blue: { background: 'fill-on-panel', ring: 'fill-panel stroke-panel', disc: 'fill-due-90 stroke-due-90' },
  white: { background: 'fill-panel', ring: 'fill-on-panel stroke-on-panel', disc: 'fill-panel stroke-panel' },
  yellow: { background: 'fill-panel', ring: 'fill-brand-accent stroke-brand-accent', disc: 'fill-panel stroke-panel' },
}

export function Tile({ tone, quarterTurns, column, row }: TileProps) {
  const center = TILE_SIZE / 2
  const position = `translate(${column * TILE_SIZE} ${row * TILE_SIZE})`
  const classes = TONE_CLASSES[tone]
  return (
    <g strokeWidth={0.8} transform={`${position} rotate(${quarterTurns * 90} ${center} ${center})`}>
      <path className={classes.background} d="M0 0h80v80H0z" />
      <path className={classes.ring} d="M0 0h80A80 80 0 0 1 0 80z" />
      <path className={classes.disc} d="M0 0h36A36 36 0 0 1 0 36z" />
    </g>
  )
}
