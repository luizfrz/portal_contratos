import type { Metadata } from 'next'
import { Archivo } from 'next/font/google'
import { CITY_HALL_NAME, PORTAL_NAME } from '@/portal-identity'
import './globals.css'

const archivo = Archivo({ subsets: ['latin'], variable: '--font-archivo' })

export const metadata: Metadata = {
  title: { default: PORTAL_NAME, template: `%s | ${PORTAL_NAME}` },
  description: `Acompanhamento de contratos da ${CITY_HALL_NAME}, do cadastro ao encerramento.`,
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="pt-BR" className={archivo.variable}>
      <body>{children}</body>
    </html>
  )
}
