import type { NextConfig } from 'next'

const apiUrl = process.env.API_URL
if (!apiUrl) throw new Error('Defina API_URL no arquivo .env. Veja o .env.example.')

const nextConfig: NextConfig = {
  turbopack: { rules: { '*.css': { loaders: ['@tailwindcss/turbopack'] } } },
  rewrites: async () => [{ source: '/api/:path*', destination: `${apiUrl}/api/:path*` }],
}

export default nextConfig
