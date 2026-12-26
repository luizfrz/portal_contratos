import Link from 'next/link'

export type MenuItem = { label: string; href: string }
type MenuProps = { label: string; items: MenuItem[]; currentHref: string | undefined }

export function Menu({ label, items, currentHref }: MenuProps) {
  return (
    <nav aria-label={label}>
      <ul className="flex flex-wrap gap-x-3 tablet:gap-x-6">
        {items.map((item) => (
          <li key={item.label}>
            <Link className="flex min-h-11 items-center border-y-3 border-transparent hover:border-b-divider aria-[current=page]:border-b-action aria-[current=page]:font-semibold aria-[current=page]:text-action" href={item.href} scroll={false} aria-current={item.href === currentHref ? 'page' : undefined}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
