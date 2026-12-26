import { NextResponse, type NextRequest } from 'next/server'

// A API conta as senhas erradas por endereço IP e só acredita no que vem acompanhado do segredo.
export function proxy(request: NextRequest) {
  const headers = new Headers(request.headers)
  const secret = process.env.PORTAL_SECRET
  const clientIp = headers.get('x-real-ip')
  if (secret && clientIp) {
    headers.set('x-portal-client-ip', clientIp)
    headers.set('x-portal-secret', secret)
  }
  return NextResponse.next({ request: { headers } })
}

export const config = { matcher: '/api/:path*' }
