import Link from 'next/link'
import type { ComponentProps } from 'react'
import styles from './button.module.css'

type Variant = 'primary' | 'secondary' | 'text'

export function Button({ variant = 'secondary', type = 'button', ...attributes }: ComponentProps<'button'> & { variant?: Variant }) {
  return <button type={type} {...attributes} className={styles[variant]} />
}

export function ButtonLink({ variant = 'secondary', ...attributes }: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link {...attributes} className={styles[variant]} />
}
