import type { Metadata } from 'next'
import { Archivo } from 'next/font/google'
import { cookies } from 'next/headers'
import { CITY_HALL_NAME, PORTAL_NAME } from '@/portal-identity'
import { parseTheme, THEME_COOKIE } from '@/theme'
import './globals.css'

const archivo = Archivo({ subsets: ['latin'], variable: '--font-archivo' })

export const metadata: Metadata = {
  title: { default: PORTAL_NAME, template: `%s | ${PORTAL_NAME}` },
  description: `Acompanhamento de contratos da ${CITY_HALL_NAME}, do cadastro ao encerramento.`,
  icons: '/logo.png',
}

export default async function RootLayout({ children }: LayoutProps<'/'>) {
  const theme = parseTheme((await cookies()).get(THEME_COOKIE)?.value)
  return (
    <html lang="pt-BR" className={archivo.variable} data-theme={theme}>
      <body>{children}</body>
    </html>
  )
}
