import type { User } from '@/domain/types'
import { CITY_HALL_NAME, PORTAL_NAME } from '@/portal-identity'
import { HamburgerMenu, type HamburgerMenuItem } from '../hamburger-menu/hamburger-menu'
import { ROLE_LABELS } from '../labels'
import { Logo } from '../logo/logo'

type HeaderProps = {
  userName: string
  role: User['role']
  menu: HamburgerMenuItem[]
  currentHref: string | undefined
  onSignOut: () => void
}

export function Header({ userName, role, menu, currentHref, onSignOut }: HeaderProps) {
  return (
    <header className="flex items-center gap-3 border-b border-divider px-gutter py-2.5 tablet:gap-6">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <Logo />
        <div>
          <p className="font-semibold">{PORTAL_NAME}</p>
          <p className="hidden text-sm text-muted tablet:block">{CITY_HALL_NAME}</p>
        </div>
      </div>
      <div className="hidden text-end tablet:block">
        <p>{userName}</p>
        <p className="text-sm text-muted">{ROLE_LABELS[role]}</p>
      </div>
      <HamburgerMenu items={menu} currentHref={currentHref} onSignOut={onSignOut} />
    </header>
  )
}
