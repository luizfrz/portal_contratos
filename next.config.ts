import type { NextConfig } from 'next'

const apiUrl = process.env.API_URL
if (!apiUrl) throw new Error('Defina API_URL no arquivo .env. Veja o .env.example.')

const nextConfig: NextConfig = {
  turbopack: { rules: { '*.css': { loaders: ['@tailwindcss/turbopack'] } } },
  // O padrão de 10 MB cortaria o PDF, que pode ter 15 MB, antes de chegar à API.
  experimental: { proxyClientMaxBodySize: '16mb' },
  rewrites: async () => [{ source: '/api/:path*', destination: `${apiUrl}/api/:path*` }],
}

export default nextConfig
