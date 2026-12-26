import type { HamburgerMenuItem } from '@/components/hamburger-menu/hamburger-menu'
import type { Role } from '@/domain/types'
import { CONTRACTS_ADDRESS, CREATE_CONTRACT_ADDRESS, DASHBOARD_ADDRESS, PASSWORD_ADDRESS, SUPPLIERS_ADDRESS, USERS_ADDRESS } from '@/hooks/addresses'

const CHANGE_PASSWORD: HamburgerMenuItem = { label: 'Trocar senha', href: PASSWORD_ADDRESS, icon: 'key' }

export const MENUS: Record<Role, HamburgerMenuItem[]> = {
  manager: [
    { label: 'Painel', href: DASHBOARD_ADDRESS, icon: 'dashboard' },
    { label: 'Contratos', href: CONTRACTS_ADDRESS, icon: 'contracts' },
    { label: 'Cadastrar contrato', href: CREATE_CONTRACT_ADDRESS, icon: 'add' },
    { label: 'Empresas', href: SUPPLIERS_ADDRESS, icon: 'building' },
    { label: 'Realizar cadastro', href: USERS_ADDRESS, icon: 'person' },
    CHANGE_PASSWORD,
  ],
  inspector: [
    { label: 'Painel', href: DASHBOARD_ADDRESS, icon: 'dashboard' },
    { label: 'Meus contratos', href: CONTRACTS_ADDRESS, icon: 'contracts' },
    CHANGE_PASSWORD,
  ],
}

export function findCurrentHref(menu: HamburgerMenuItem[], pathname: string): string | undefined {
  const matches = menu.filter(({ href }) => pathname === href || pathname.startsWith(`${href}/`))
  return matches.toSorted((first, second) => second.href.length - first.href.length)[0]?.href
}
