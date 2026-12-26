export const DASHBOARD_ADDRESS = '/painel'
export const CONTRACTS_ADDRESS = '/contratos'
export const CREATE_CONTRACT_ADDRESS = `${CONTRACTS_ADDRESS}/novo`
export const SUPPLIERS_ADDRESS = '/empresas'
export const USERS_ADDRESS = '/usuarios'
export const PASSWORD_ADDRESS = '/senha'
export const SESSION_ENDED_REASON = 'sessao'

export function buildSignInAddress({ pathname, search }: Pick<Location, 'pathname' | 'search'>, reason?: string): string {
  const params = new URLSearchParams({ destino: `${pathname}${search}` })
  if (reason) params.set('motivo', reason)
  return `/entrar?${params}`
}

export function resolveDestination(requested: unknown): string {
  const isPortalAddress = typeof requested === 'string' && /^\/(painel|contratos|empresas|usuarios|senha)($|[/?])/.test(requested)
  return isPortalAddress ? requested : DASHBOARD_ADDRESS
}
