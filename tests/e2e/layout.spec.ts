import type { Page } from '@playwright/test'
import { enterAs, expect, openContract, test } from './support.ts'

const LONG_NAME = 'Marcos Tavares da Conceição e Albuquerque Figueiredo'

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
    for (const address of ['/painel', '/empresas', '/usuarios', '/contratos', '/senha']) {
      await page.goto(address)
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
      await expect(page.getByText('Carregando')).toBeHidden()
      await expectNoSideScroll(page)
    }
    await page.goto('/usuarios')
    await page.getByRole('main').getByRole('listitem').filter({ hasText: 'gestor@serraclara.test' }).getByRole('button', { name: /^Editar/ }).click()
    await page.getByRole('dialog').getByLabel('Nome completo').fill(LONG_NAME)
    await page.getByRole('button', { name: 'Salvar alterações' }).click()
    await expect(page.getByText(`Cadastro alterado: ${LONG_NAME}`)).toBeVisible()
    await expectNoSideScroll(page)
    await page.goto('/contratos')
    await openContract(page, /merenda das 23 escolas/)
    await expectNoSideScroll(page)
    await page.getByRole('button', { name: 'Assinar PDF' }).click()
    await expectNoSideScroll(page)
    await page.getByRole('dialog').getByText('Digitar', { exact: true }).click()
    await page.getByLabel('Seu nome').fill(LONG_NAME)
    await page.getByLabel('Sua senha do portal').fill('any password')
    await page.getByRole('dialog').getByRole('button', { name: 'Assinar PDF' }).click()
    await expect(page.getByText('Vale para o PDF atual')).toBeVisible()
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
