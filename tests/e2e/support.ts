import { expect, test as base, type Page } from '@playwright/test'
import { addDays, dateInBrasilia } from '../../src/domain/dates.ts'

export const TODAY = dateInBrasilia(new Date())
export const inDays = (days: number) => addDays(TODAY, days)
export const PDF = { name: 'contrato.pdf', mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.7 demo') }
const CONTROL_ADDRESS = 'http://127.0.0.1:3335'
const REFUSED_REQUEST = /^Failed to load resource: the server responded with a status of 4\d\d/

const control = (action: 'reset' | 'raise-versions' | 'end-sessions') => fetch(`${CONTROL_ADDRESS}/${action}`)

export const test = base.extend<{ consoleErrors: string[]; freshDatabase: void }>({
  freshDatabase: [
    async ({}, use) => {
      await control('reset')
      await use()
    },
    { auto: true },
  ],
  consoleErrors: [
    async ({ page }, use) => {
      const messages: string[] = []
      page.on('console', (message) => message.type() === 'error' && !REFUSED_REQUEST.test(message.text()) && messages.push(message.text()))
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

export const changeDatabase = (change: 'raiseVersions' | 'endSession') => control(change === 'endSession' ? 'end-sessions' : 'raise-versions')

export { expect }
