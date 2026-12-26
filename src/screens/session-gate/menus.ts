import type { MenuItem } from '@/components/menu/menu'
import type { Role } from '@/domain/types'
import { CONTRACTS_ADDRESS, CREATE_CONTRACT_ADDRESS, DASHBOARD_ADDRESS, USERS_ADDRESS } from '@/hooks/addresses'

export const MENUS: Record<Role, MenuItem[]> = {
  manager: [
    { label: 'Painel', href: DASHBOARD_ADDRESS },
    { label: 'Contratos', href: CONTRACTS_ADDRESS },
    { label: 'Cadastrar contrato', href: CREATE_CONTRACT_ADDRESS },
    { label: 'Usuários', href: USERS_ADDRESS },
  ],
  inspector: [
    { label: 'Painel', href: DASHBOARD_ADDRESS },
    { label: 'Meus contratos', href: CONTRACTS_ADDRESS },
  ],
}

export function findCurrentHref(menu: MenuItem[], pathname: string): string | undefined {
  const matches = menu.filter(({ href }) => pathname === href || pathname.startsWith(`${href}/`))
  return matches.toSorted((first, second) => second.href.length - first.href.length)[0]?.href
}
