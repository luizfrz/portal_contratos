import { chooseInMenu, enterAs, expect, openContract, test } from './support.ts'

test.beforeEach(({ page }) => enterAs(page, 'fiscal'))

test('does not see manager actions, not even by typing the address', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Contratos sob sua responsabilidade' })).toBeVisible()
  await expect(page.getByLabel('Fiscal', { exact: true })).toBeHidden()
  await page.getByRole('button', { name: 'Menu' }).click()
  await expect(page.getByRole('navigation', { name: 'Principal' }).getByRole('link')).toHaveText(['Painel', 'Meus contratos'])
  for (const address of ['/usuarios', '/empresas', '/contratos/novo']) {
    await page.goto(address)
    await expect(page.getByText('Página não encontrada')).toBeVisible()
  }
  await expect(page.getByLabel('Número do contrato')).toBeHidden()
})

test('cannot sign in under the wrong profile', async ({ page }) => {
  await chooseInMenu(page, 'Sair')
  await page.getByText('Gestor', { exact: true }).click()
  await page.getByLabel('E-mail').fill('fiscal@serraclara.test')
  await page.getByLabel('Senha', { exact: true }).fill('any password')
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

test('signs the PDF with the own password, only once', async ({ page }) => {
  await openContract(page, /merenda das 23 escolas/)
  await page.getByRole('button', { name: 'Assinar PDF' }).click()
  const dialog = page.getByRole('dialog', { name: 'Assinar PDF' })
  await expect(dialog.getByRole('link', { name: /\.pdf/ })).toHaveAttribute('href', /\/api\/contracts\/\d+\/document$/)
  const password = dialog.getByLabel('Sua senha do portal')
  await dialog.getByRole('button', { name: 'Assinar PDF' }).click()
  await expect(dialog.getByText('Escreva a sua assinatura no quadro.')).toBeVisible()
  const pad = (await dialog.getByRole('img', { name: 'Quadro para escrever a assinatura' }).boundingBox())!
  await page.mouse.move(pad.x + 40, pad.y + 90)
  await page.mouse.down()
  await page.mouse.move(pad.x + 120, pad.y + 30, { steps: 8 })
  await page.mouse.move(pad.x + 220, pad.y + 100, { steps: 8 })
  await page.mouse.up()
  await expect(dialog.getByText('Escreva a sua assinatura no quadro.')).toBeHidden()
  await password.fill('wrong password')
  await dialog.getByRole('button', { name: 'Assinar PDF' }).click()
  await expect(password).toHaveAccessibleDescription('Senha incorreta. Confira e tente de novo.')
  await password.fill('any password')
  await dialog.getByRole('button', { name: 'Assinar PDF' }).click()
  await expect(page.getByText('PDF assinado com sucesso.')).toBeVisible()
  await expect(page.getByText('Vale para o PDF atual')).toBeVisible()
  await expect(page.getByRole('img', { name: /^Assinatura escrita por/ })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Assinar PDF' })).toHaveCount(0)
})

test('signs only with the own name when typing', async ({ page }) => {
  await openContract(page, /merenda das 23 escolas/)
  await page.getByRole('button', { name: 'Assinar PDF' }).click()
  const dialog = page.getByRole('dialog', { name: 'Assinar PDF' })
  await dialog.getByText('Digitar', { exact: true }).click()
  await dialog.getByLabel('Seu nome').fill('Prefeito Municipal')
  await dialog.getByLabel('Sua senha do portal').fill('any password')
  await dialog.getByRole('button', { name: 'Assinar PDF' }).click()
  await expect(dialog.getByLabel('Seu nome')).toHaveAccessibleDescription(/^Digite o seu nome como está no cadastro: /)
})
