import { enterAs, expect, openContract, test } from './support.ts'

test.beforeEach(({ page }) => enterAs(page, 'fiscal'))

test('does not see manager actions, not even by typing the address', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Contratos sob sua responsabilidade' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Cadastrar contrato' })).toBeHidden()
  await expect(page.getByLabel('Fiscal', { exact: true })).toBeHidden()
  await page.goto('/contratos/novo')
  await expect(page.getByText('Página não encontrada')).toBeVisible()
  await expect(page.getByLabel('Número do contrato')).toBeHidden()
})

test('registers an occurrence', async ({ page }) => {
  await openContract(page, /merenda das 23 escolas/)
  for (const action of ['Registrar aditivo', 'Encerrar']) await expect(page.getByRole('button', { name: action })).toBeHidden()
  await page.getByRole('button', { name: 'Registrar ocorrência' }).click()
  const dialog = page.getByRole('dialog', { name: 'Registrar ocorrência' })
  await dialog.getByText('Grave').click()
  await dialog.getByLabel('O que aconteceu').fill('Entrega conferida em duas escolas, com falta de itens.')
  await dialog.getByRole('button', { name: 'Registrar ocorrência' }).click()
  await expect(page.getByText('Ocorrência registrada.')).toBeVisible()
  await expect(page.getByText('Entrega conferida em duas escolas, com falta de itens.')).toBeVisible()
})
