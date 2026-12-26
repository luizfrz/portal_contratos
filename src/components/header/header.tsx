import type { User } from '@/domain/types'
import { CITY_HALL_NAME, PORTAL_NAME } from '@/portal-identity'
import { Button } from '../button/button'
import { ROLE_LABELS } from '../labels'
import { Logo } from '../logo/logo'
import { Menu, type MenuItem } from '../menu/menu'
import { ThemeToggle } from '../theme-toggle/theme-toggle'
import styles from './header.module.css'

type HeaderProps = { userName: string; role: User['role']; menu: MenuItem[]; currentHref: string | undefined; onSignOut: () => void }

export function Header({ userName, role, menu, currentHref, onSignOut }: HeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.identity}>
        <Logo />
        <div>
          <p className={styles.name}>{PORTAL_NAME}</p>
          <p className={styles.support}>{CITY_HALL_NAME}</p>
        </div>
      </div>
      <div className={styles.menu}>
        <Menu label="Principal" items={menu} currentHref={currentHref} />
      </div>
      <div className={styles.person}>
        <p>{userName}</p>
        <p className={styles.support}>{ROLE_LABELS[role]}</p>
      </div>
      <div className={styles.actions}>
        <ThemeToggle />
        <Button onClick={onSignOut}>Sair</Button>
      </div>
    </header>
  )
}
