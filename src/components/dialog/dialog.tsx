import { useId, useLayoutEffect, useRef, type ReactNode } from 'react'

type DialogProps = { title: string; isWide?: boolean; onClose: () => void; children: ReactNode }

export function Dialog({ title, isWide = false, onClose, children }: DialogProps) {
  const titleId = useId()
  const dialogRef = useRef<HTMLDialogElement>(null)

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    dialog?.showModal()
    // Focusing the first control scrolls a long dialog past its title.
    dialog?.scrollTo(0, 0)
    return () => dialog?.close()
  }, [])

  return (
    <dialog
      ref={dialogRef}
      className={`m-auto max-h-[calc(100dvh-2rem)] ${isWide ? 'w-[min(70rem,calc(100%-2rem))]' : 'w-[min(35rem,calc(100%-2rem))]'} overflow-y-auto rounded-dialog bg-surface p-6 text-ink backdrop:bg-backdrop tablet:[@media(min-height:760px)]:mt-27.5 tablet:[@media(min-height:760px)]:max-h-[calc(100dvh-142px)]`}
      aria-labelledby={titleId}
      onClose={(event) => {
        if (!event.currentTarget.open) onClose()
      }}
    >
      <h2 id={titleId} className="mb-4 text-2xl/tight font-semibold">
        {title}
      </h2>
      {children}
    </dialog>
  )
}
