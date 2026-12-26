import { expect, test as base, type Page } from '@playwright/test'
import { addDays, dateInBrasilia } from '../../src/domain/dates.ts'

export const TODAY = dateInBrasilia(new Date())
export const inDays = (days: number) => addDays(TODAY, days)
export const PDF = { name: 'contrato.pdf', mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.7 demo') }
const DATABASE_KEY = 'portal-demo'

export const test = base.extend<{ consoleErrors: string[] }>({
  consoleErrors: [
    async ({ page }, use) => {
      const messages: string[] = []
      page.on('console', (message) => message.type() === 'error' && messages.push(message.text()))
      page.on('pageerror', (error) => messages.push(error.message))
      await use(messages)
      expect(messages).toEqual([])
    },
    { auto: true },
  ],
})

export async function enterAs(page: Page, profile: 'gestor' | 'fiscal') {
  await page.goto('/entrar?destino=%2Fcontratos')
  await page.getByText(profile === 'gestor' ? 'Gestor' : 'Fiscal', { exact: true }).click()
  await page.getByLabel('E-mail').fill(`${profile}@serraclara.test`)
  await page.getByLabel('Senha', { exact: true }).fill('any password')
  await page.getByRole('button', { name: 'Entrar' }).click()
  await expect(page.getByRole('table', { name: 'Contratos' })).toBeVisible()
}

export async function chooseInMenu(page: Page, option: string) {
  await page.getByRole('button', { name: 'Menu' }).click()
  await page.getByRole('navigation', { name: 'Principal' }).getByText(option, { exact: true }).click()
}

export async function openContract(page: Page, subject: string | RegExp) {
  await page.getByRole('link', { name: subject }).click()
  await expect(page.getByRole('heading', { level: 1, name: subject })).toBeVisible()
}

type StoredDatabase = { currentUserId: number | null; contracts: { version: number }[] }

export async function changeDatabase(page: Page, change: 'raiseVersions' | 'endSession') {
  await page.evaluate(
    ([key, kind]) => {
      const database = JSON.parse(sessionStorage.getItem(key) ?? '') as StoredDatabase
      const contracts = database.contracts.map((contract) => ({ ...contract, version: contract.version + 1 }))
      const changed = kind === 'endSession' ? { ...database, currentUserId: null } : { ...database, contracts }
      sessionStorage.setItem(key, JSON.stringify(changed))
    },
    [DATABASE_KEY, change],
  )
}

export { expect }
