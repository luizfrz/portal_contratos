import { enterAs, expect, openContract, test } from './support.ts'

test.beforeEach(({ page }) => enterAs(page, 'fiscal'))

test('does not see manager actions, not even by typing the address', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Contratos sob sua responsabilidade' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Cadastrar contrato' })).toBeHidden()
  await expect(page.getByLabel('Fiscal', { exact: true })).toBeHidden()
  await expect(page.getByRole('link', { name: 'Usuários' })).toBeHidden()
  for (const address of ['/usuarios', '/contratos/novo']) {
    await page.goto(address)
    await expect(page.getByText('Página não encontrada')).toBeVisible()
  }
  await expect(page.getByLabel('Número do contrato')).toBeHidden()
})

test('cannot sign in under the wrong profile', async ({ page }) => {
  await page.getByRole('button', { name: 'Sair' }).click()
  await page.getByText('Gestor', { exact: true }).click()
  await page.getByLabel('E-mail').fill('fiscal@serraclara.test')
  await page.getByLabel('Senha').fill('any password')
  await page.getByRole('button', { name: 'Entrar' }).click()
  await expect(page.getByText('E-mail, senha ou perfil incorretos.')).toBeVisible()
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
