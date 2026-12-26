import type { NextConfig } from 'next'

const apiUrl = process.env.API_URL
if (!apiUrl) throw new Error('Defina API_URL no arquivo .env. Veja o .env.example.')

const SECURITY_HEADERS = [
  { key: 'Content-Security-Policy', value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'" },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'same-origin' },
]

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // A API manda os próprios cabeçalhos, e `object-src` pode impedir o navegador de abrir o PDF.
  headers: async () => [{ source: '/((?!api/).*)', headers: SECURITY_HEADERS }],
  turbopack: { rules: { '*.css': { loaders: ['@tailwindcss/turbopack'] } } },
  rewrites: async () => [{ source: '/api/:path*', destination: `${new URL(apiUrl).origin}/api/:path*` }],
}

export default nextConfig
