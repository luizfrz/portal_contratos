export const CONTRACTS_ADDRESS = '/contratos'
export const SESSION_ENDED_REASON = 'sessao'

export function buildSignInAddress({ pathname, search }: Pick<Location, 'pathname' | 'search'>, reason?: string): string {
  const params = new URLSearchParams({ destino: `${pathname}${search}` })
  if (reason) params.set('motivo', reason)
  return `/entrar?${params}`
}

export function resolveDestination(requested: unknown): string {
  const isPortalAddress = typeof requested === 'string' && /^\/contratos($|[/?])/.test(requested)
  return isPortalAddress ? requested : CONTRACTS_ADDRESS
}
