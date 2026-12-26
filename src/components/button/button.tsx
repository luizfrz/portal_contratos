import Link from 'next/link'
import type { ComponentProps } from 'react'

type Variant = 'primary' | 'secondary' | 'text' | 'icon'

const BOX =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-control border-[1.5px] border-action px-4.5 py-2 text-center font-semibold'
const CLICKABLE = 'cursor-pointer disabled:cursor-not-allowed disabled:opacity-50'

const VARIANT_CLASSES: Record<Variant, string> = {
  primary: `${BOX} ${CLICKABLE} bg-action text-on-action not-disabled:hover:underline`,
  secondary: `${BOX} ${CLICKABLE} text-action not-disabled:hover:bg-preview`,
  icon: `${CLICKABLE} inline-grid size-11 shrink-0 place-items-center rounded-control text-action not-disabled:hover:bg-preview`,
  text: `${CLICKABLE} relative text-start font-semibold text-action after:absolute after:inset-x-0 after:-inset-y-2.5 hover:underline`,
}

export function Button({ variant = 'secondary', type = 'button', ...attributes }: ComponentProps<'button'> & { variant?: Variant }) {
  return <button type={type} {...attributes} className={VARIANT_CLASSES[variant]} />
}

export function ButtonLink({ variant = 'secondary', ...attributes }: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link {...attributes} className={VARIANT_CLASSES[variant]} />
}
