import Link from 'next/link'
import styles from './menu.module.css'

export type MenuItem = { label: string; href: string }
type MenuProps = { label: string; items: MenuItem[]; currentHref: string | undefined }

export function Menu({ label, items, currentHref }: MenuProps) {
  return (
    <nav aria-label={label}>
      <ul className={styles.items}>
        {items.map((item) => (
          <li key={item.label}>
            <Link className={styles.item} href={item.href} scroll={false} aria-current={item.href === currentHref ? 'page' : undefined}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
