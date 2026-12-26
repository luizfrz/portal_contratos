import type { PointerEvent } from 'react'
import { Button } from '../button/button'
import { DRAWING_SIZE, DRAWING_VIEW_BOX, DrawnPath } from '../signature-mark/signature-mark'

type SignaturePadProps = { content: string; error?: string; onDraw: (segment: string) => void; onClear: () => void }

const scale = (position: number, length: number, limit: number) => Math.min(limit, Math.max(0, Math.round((position / length) * limit)))

function readPoint({ currentTarget, clientX, clientY }: PointerEvent<SVGSVGElement>): string {
  const { left, top, width, height } = currentTarget.getBoundingClientRect()
  return `${scale(clientX - left, width, DRAWING_SIZE.width)} ${scale(clientY - top, height, DRAWING_SIZE.height)}`
}

export function SignaturePad({ content, error, onDraw, onClear }: SignaturePadProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between gap-3">
        <p className="font-semibold">Escreva no quadro</p>
        <Button variant="text" onClick={onClear}>
          Limpar
        </Button>
      </div>
      <div className={`rounded-control border-[1.5px] ${error ? 'border-error' : 'border-field-border'}`}>
        <svg
          className="block w-full cursor-crosshair touch-none"
          viewBox={DRAWING_VIEW_BOX}
          role="img"
          aria-label="Quadro para escrever a assinatura"
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId)
            const point = readPoint(event)
            onDraw(`M${point}L${point}`)
          }}
          onPointerMove={(event) => {
            if (event.currentTarget.hasPointerCapture(event.pointerId)) onDraw(`L${readPoint(event)}`)
          }}
        >
          <DrawnPath content={content} />
        </svg>
      </div>
      <p role="status" className={`text-sm ${error ? 'font-semibold text-error' : 'text-muted'}`}>
        {error ?? 'Use o dedo, a caneta ou o mouse. Pelo teclado, escolha "Digitar".'}
      </p>
    </div>
  )
}
