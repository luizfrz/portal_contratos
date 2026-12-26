import type { User } from '@/domain/types'
import { CITY_HALL_NAME, PORTAL_NAME } from '@/portal-identity'
import { Button } from '../button/button'
import { ROLE_LABELS } from '../labels'
import { Logo } from '../logo/logo'
import { Menu, type MenuItem } from '../menu/menu'
import { ThemeToggle } from '../theme-toggle/theme-toggle'

type HeaderProps = { userName: string; role: User['role']; menu: MenuItem[]; currentHref: string | undefined; onSignOut: () => void }

export function Header({ userName, role, menu, currentHref, onSignOut }: HeaderProps) {
  return (
    <header className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-divider px-gutter pt-2.5 tablet:gap-x-6 wide:flex-nowrap wide:pb-2.5">
      <div className="flex min-w-0 flex-1 items-center gap-3 wide:flex-none">
        <Logo />
        <div>
          <p className="font-semibold">{PORTAL_NAME}</p>
          <p className="hidden text-sm text-muted tablet:block">{CITY_HALL_NAME}</p>
        </div>
      </div>
      <div className="order-1 w-full wide:order-none wide:w-auto wide:flex-1">
        <Menu label="Principal" items={menu} currentHref={currentHref} />
      </div>
      <div className="hidden text-end tablet:block">
        <p>{userName}</p>
        <p className="text-sm text-muted">{ROLE_LABELS[role]}</p>
      </div>
      <div className="flex gap-2">
        <ThemeToggle />
        <Button onClick={onSignOut}>Sair</Button>
      </div>
    </header>
  )
}
