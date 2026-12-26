import type { Page } from '@playwright/test'
import { enterAs, expect, openContract, test } from './support.ts'

const expectNoSideScroll = async (page: Page) => {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  expect(overflow, page.url()).toBeLessThanOrEqual(0)
}

for (const width of [360, 900, 1920]) {
  test(`no screen scrolls sideways at ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 })
    await page.goto('/entrar')
    await expectNoSideScroll(page)
    await enterAs(page, 'gestor')
    await expectNoSideScroll(page)
    for (const address of ['/painel', '/empresas', '/usuarios', '/contratos']) {
      await page.goto(address)
      await expect(page.getByRole('list').last()).toBeVisible()
      await expect(page.getByText('Carregando')).toBeHidden()
      await expectNoSideScroll(page)
    }
    await openContract(page, /merenda das 23 escolas/)
    await expectNoSideScroll(page)
    for (const type of ['Prazo', 'Valor', 'Reajuste']) {
      await page.getByRole('button', { name: 'Registrar aditivo' }).click()
      await page.getByRole('dialog').getByText(type, { exact: true }).click()
      await expectNoSideScroll(page)
      await page.keyboard.press('Escape')
    }
    await page.getByRole('link', { name: 'Alterar' }).click()
    await expect(page.getByLabel('Número do contrato')).toBeVisible()
    await expectNoSideScroll(page)
    await page.goto('/contratos/novo')
    await page.getByText('Cadastrar nova').click()
    await page.getByRole('button', { name: 'Cadastrar contrato' }).click()
    await expectNoSideScroll(page)
    await page.goto('/contratos/9999')
    await expect(page.getByText('Página não encontrada')).toBeVisible()
    await expectNoSideScroll(page)
  })
}
