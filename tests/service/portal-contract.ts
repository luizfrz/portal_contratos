import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { ContractInput } from '../../src/domain/types.ts'
import { addDays } from '../../src/domain/dates.ts'
import type { PortalService, ServiceErrorKind } from '../../src/services/types.ts'

const PDF = new File(['%PDF-1.7 demo'], 'contrato.pdf', { type: 'application/pdf' })
const PASSWORD = 'any password'
const JUSTIFICATION = 'Continuidade do serviço até a nova licitação.'

const failsAs = (kind: ServiceErrorKind, field?: string) => (error: unknown) => {
  assert.ok(error && typeof error === 'object' && 'kind' in error && 'fields' in error)
  assert.equal(error.kind, kind)
  if (field) assert.ok(Object.hasOwn(error.fields as object, field), `missing error for ${field}`)
  return true
}

export function describePortalService(createPortal: () => PortalService) {
  async function enterAs(profile: 'gestor' | 'fiscal') {
    const portal = createPortal()
    const user = await portal.signIn(`${profile}@serraclara.test`, PASSWORD)
    const { today } = await portal.getDashboard({})
    return { portal, user, today }
  }

  async function buildInput(portal: PortalService, today: string): Promise<ContractInput> {
    const [inspector] = await portal.listInspectors()
    assert.ok(inspector)
    return {
      number: '900/2030',
      subject: 'Aquisição de ventiladores para escolas',
      supplierCnpj: '11.222.333/0001-81',
      supplierName: 'Ventos do Sul Ltda.',
      valueInCents: 12_345_678,
      startDate: today,
      endDate: addDays(today, 45),
      inspectorId: inspector.id,
    }
  }

  async function register() {
    const session = await enterAs('gestor')
    const input = await buildInput(session.portal, session.today)
    return { ...session, input, contract: await session.portal.createContract(input, PDF) }
  }

  test('session: remembers and forgets the user', async () => {
    const { portal, user } = await enterAs('gestor')
    assert.deepEqual(await portal.getCurrentUser(), user)
    await portal.signOut()
    assert.equal(await portal.getCurrentUser(), null)
    await assert.rejects(portal.getDashboard({}), failsAs('session'))
  })

  test('session: refuses an unknown e-mail', async () => {
    await assert.rejects(createPortal().signIn('ninguem@serraclara.test', PASSWORD), failsAs('validation'))
  })

  test('create: appears in the dashboard, in the list and in the supplier directory', async () => {
    const { portal, user, today } = await enterAs('gestor')
    const before = await portal.getDashboard({})
    const contract = await portal.createContract(await buildInput(portal, today), PDF)
    const after = await portal.getDashboard({})
    assert.equal(after.activeCount, before.activeCount + 1)
    assert.equal(after.activeTotalInCents, before.activeTotalInCents + 12_345_678)
    assert.ok(after.expirations.some(({ endDate }) => endDate === contract.endDate))
    assert.equal(contract.history[0]?.authorName, user.name)
    const page = await portal.listContracts({ query: '11222333', expiryRange: 60 })
    assert.deepEqual(page.items.map(({ id }) => id), [contract.id])
    const [supplier] = await portal.searchSuppliers('ventos do sul')
    assert.ok(supplier)
    assert.deepEqual(await portal.getSupplier(supplier.id), supplier)
    assert.ok(await portal.getDocumentUrl(contract.id))
  })

  test('create: reports repeated number, invalid fields and wrong document together', async () => {
    const { portal, input } = await register()
    const attempt = portal.createContract({ ...input, valueInCents: 0 }, new File(['text'], 'contrato.pdf'))
    await assert.rejects(attempt, (error) => {
      return ['number', 'valueInCents', 'document'].every((field) => failsAs('validation', field)(error))
    })
  })

  test('update: before any amendment it also resets the initial value', async () => {
    const { portal, input, contract } = await register()
    const updated = await portal.updateContract(contract.id, { version: contract.version, data: { ...input, valueInCents: 500 }, document: null })
    assert.equal(updated.initialValueInCents, 500)
    assert.deepEqual(updated.document, contract.document)
  })

  test('update: after an amendment, value and dates are locked', async () => {
    const { portal, input, contract } = await register()
    const amended = await portal.addAmendment(contract.id, { type: 'value', differenceInCents: 100, justification: JUSTIFICATION, version: contract.version })
    const update = { version: amended.version, data: input, document: null }
    await assert.rejects(portal.updateContract(contract.id, update), failsAs('validation', 'valueInCents'))
    const data = { ...input, valueInCents: amended.valueInCents, subject: 'Aquisição de ventiladores de teto' }
    const updated = await portal.updateContract(contract.id, { ...update, data })
    assert.equal(updated.subject, data.subject)
    assert.equal(updated.initialValueInCents, contract.initialValueInCents)
  })

  test('amend: numbers the records and keeps before and after', async () => {
    const { portal, contract, today } = await register()
    const newEndDate = addDays(today, 200)
    const extended = await portal.addAmendment(contract.id, { type: 'term', newEndDate, justification: JUSTIFICATION, version: contract.version })
    const adjusted = await portal.addAmendment(contract.id, { type: 'adjustment', percentage: 10, justification: JUSTIFICATION, version: extended.version })
    assert.deepEqual(adjusted.amendments.map(({ sequence }) => sequence), [2, 1])
    assert.equal(adjusted.amendments[1]?.previousEndDate, contract.endDate)
    assert.equal(adjusted.endDate, newEndDate)
    assert.equal(adjusted.initialEndDate, contract.endDate)
    assert.equal(adjusted.valueInCents, 13_580_246)
  })

  test('conflict: refuses a version that is no longer current', async () => {
    const { portal, contract, input } = await register()
    const amendment = { type: 'value', differenceInCents: 100, justification: JUSTIFICATION, version: contract.version } as const
    await portal.addAmendment(contract.id, amendment)
    await assert.rejects(portal.addAmendment(contract.id, amendment), failsAs('conflict'))
    await assert.rejects(portal.closeContract(contract.id, { version: contract.version, reason: 'Objeto entregue.' }), failsAs('conflict'))
    await assert.rejects(portal.updateContract(contract.id, { version: contract.version, data: input, document: null }), failsAs('conflict'))
  })

  test('close: refuses every later record', async () => {
    const { portal, contract } = await register()
    const closed = await portal.closeContract(contract.id, { version: contract.version, reason: 'Objeto entregue.' })
    assert.ok(closed.closedAt)
    const amendment = { type: 'value', differenceInCents: 100, justification: JUSTIFICATION, version: closed.version } as const
    await assert.rejects(portal.addAmendment(contract.id, amendment), failsAs('validation'))
    await assert.rejects(portal.closeContract(contract.id, { version: closed.version, reason: 'Outra vez.' }), failsAs('validation'))
  })

  test('inspector: sees only their own contracts and cannot manage them', async () => {
    const { portal, user, today } = await enterAs('fiscal')
    const { items } = await portal.listContracts({})
    assert.ok(items.length > 0)
    assert.ok(items.every(({ inspectorName }) => inspectorName === user.name))
    const [own] = items
    assert.ok(own)
    await assert.rejects(portal.closeContract(own.id, { version: 1, reason: 'Sem permissão.' }), failsAs('notFound'))
    await assert.rejects(portal.createContract(await buildInput(portal, today), PDF), failsAs('notFound'))
  })

  test('inspector: cannot open a contract of someone else', async () => {
    const { portal } = await enterAs('gestor')
    const { items } = await portal.listContracts({})
    const { user } = await enterAs('fiscal')
    const other = items.find(({ inspectorName }) => inspectorName !== user.name)
    assert.ok(other)
    await portal.signIn('fiscal@serraclara.test', PASSWORD)
    await assert.rejects(portal.getContract(other.id), failsAs('notFound'))
  })

  test('occurrence: only the inspector records it, without changing the version', async () => {
    const { portal, today } = await enterAs('fiscal')
    const own = (await portal.listContracts({})).items[0]
    assert.ok(own)
    const contract = await portal.getContract(own.id)
    const input = { severity: 'warning', occurredOn: today, description: 'Entrega conferida sem pendências.' } as const
    const updated = await portal.addOccurrence(own.id, input)
    assert.equal(updated.occurrences[0]?.description, input.description)
    assert.equal(updated.version, contract.version)
    await assert.rejects(portal.addOccurrence(own.id, { ...input, occurredOn: addDays(today, 1) }), failsAs('validation', 'occurredOn'))
    await portal.signIn('gestor@serraclara.test', PASSWORD)
    await assert.rejects(portal.addOccurrence(own.id, input), failsAs('notFound'))
  })

  test('list: pages of 20, open contracts first, then by end date', async () => {
    const { portal } = await enterAs('gestor')
    const first = await portal.listContracts({})
    const last = await portal.listContracts({ page: first.pageCount })
    assert.equal(first.items.length, 20)
    assert.ok(first.items.every(({ closedAt }) => closedAt === null))
    assert.deepEqual(first.items.map(({ endDate }) => endDate), first.items.map(({ endDate }) => endDate).toSorted())
    assert.ok(last.items.at(-1)?.closedAt)
  })
}
