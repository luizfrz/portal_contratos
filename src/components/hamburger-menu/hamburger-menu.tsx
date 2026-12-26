import Link from 'next/link'
import { useId } from 'react'
import { useTheme } from '@/hooks/use-theme'
import { Button } from '../button/button'
import { Icon, type IconName } from '../icon/icon'

export type HamburgerMenuItem = { label: string; href: string; icon: IconName }
type HamburgerMenuProps = { items: HamburgerMenuItem[]; currentHref: string | undefined; onSignOut: () => void }

const ROW =
  'flex min-h-12 w-full cursor-pointer items-center gap-3 px-4 hover:bg-preview focus-visible:-outline-offset-3 aria-[current=page]:bg-preview aria-[current=page]:font-semibold aria-[current=page]:text-action'

export function HamburgerMenu({ items, currentHref, onSignOut }: HamburgerMenuProps) {
  const id = useId()
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'
  return (
    <>
      <Button popoverTarget={id}>
        <Icon name="bars" />
        Menu
      </Button>
      <nav
        id={id}
        popover="auto"
        aria-label="Principal"
        className="absolute inset-auto top-15 right-gutter min-w-60 rounded-control border-[1.5px] border-action bg-surface text-ink"
        onClick={(event) => event.currentTarget.hidePopover()}
      >
        <ul>
          {items.map(({ label, href, icon }) => (
            <li key={label}>
              <Link className={ROW} href={href} aria-current={href === currentHref ? 'page' : undefined}>
                <Icon name={icon} />
                {label}
              </Link>
            </li>
          ))}
          <li className="border-t border-divider">
            <button type="button" className={ROW} onClick={toggleTheme}>
              <Icon name={isDark ? 'sun' : 'moon'} />
              {isDark ? 'Modo claro' : 'Modo escuro'}
            </button>
          </li>
          <li>
            <button type="button" className={ROW} onClick={onSignOut}>
              <Icon name="exit" />
              Sair
            </button>
          </li>
        </ul>
      </nav>
    </>
  )
}
