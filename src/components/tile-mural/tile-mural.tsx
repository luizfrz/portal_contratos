import { Tile, TILE_SIZE, type TileTone } from '../tile/tile'

const ROWS = [
  'y0 w2 b3 w1 b2 w3 b1 w2',
  'y1 b2 w3 b1 w2 b0 w1 w2',
  'b1 y2 b0 w1 w2 w0 w1 b2',
  'w1 w2 w0 w1 w3 w0 b1 w3',
  'w1 w3 y0 b1 w3 b0 w1 b3',
  'w2 w3 b0 w2 b3 w0 b2 w3',
  'w2 b3 w0 y2 w3 b1 w2 w3',
  'b2 w3 b1 w2 y3 w1 w2 b3',
  'w2 b0 w1 w2 y0 w1 b2 w0',
  'w2 w0 w1 b2 w0 y1 w3 b0',
].map((row) => row.split(' '))

const TONES: Record<string, TileTone> = { b: 'blue', w: 'white', y: 'yellow' }

export function TileMural({ className }: { className?: string }) {
  const width = ROWS[0].length * TILE_SIZE
  const height = ROWS.length * TILE_SIZE
  return (
    <svg className={className} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {ROWS.flatMap((tiles, row) =>
        tiles.map(([tone, quarterTurns], column) => (
          <Tile key={`${row}-${column}`} tone={TONES[tone]} quarterTurns={Number(quarterTurns)} column={column} row={row} />
        )),
      )}
    </svg>
  )
}
