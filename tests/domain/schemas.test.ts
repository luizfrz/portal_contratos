import assert from 'node:assert/strict'
import { test } from 'node:test'
import { findDocumentProblem, MAX_PDF_BYTES } from '../../src/domain/documents.ts'
import { findClosureErrors, findContractErrors, findOccurrenceErrors } from '../../src/domain/schemas.ts'

const TODAY = '2026-12-26'
const input = {
  number: '045/2027',
  subject: 'Aquisição de ventiladores para escolas',
  supplierCnpj: '99902275000188',
  supplierName: 'Papelaria Três Marias Ltda.',
  valueInCents: 12_345_678,
  startDate: '2027-01-04',
  endDate: '2028-01-03',
  inspectorId: 2,
}

test('accepts a complete contract', () => {
  assert.deepEqual(findContractErrors(input, TODAY), {})
})

test('reports every empty field at once', () => {
  const empty = { number: '', subject: '', supplierCnpj: '', supplierName: '', valueInCents: 0, startDate: '', endDate: '', inspectorId: 0 }
  assert.deepEqual(Object.keys(findContractErrors(empty, TODAY)).toSorted(), Object.keys(empty).toSorted())
})

test('reports the end before the start together with other errors', () => {
  const errors = findContractErrors({ ...input, number: '', endDate: '2027-01-04' }, TODAY)
  assert.deepEqual(Object.keys(errors).toSorted(), ['endDate', 'number'])
})

test('accepts a contract that already started, but not one that ended, unless it was already saved', () => {
  assert.deepEqual(findContractErrors({ ...input, startDate: '2019-03-01' }, TODAY), {})
  assert.deepEqual(findContractErrors({ ...input, startDate: '2019-03-01', endDate: TODAY }, TODAY), {})
  const ended = { ...input, startDate: '2019-03-01', endDate: '2026-12-25' }
  assert.deepEqual(Object.keys(findContractErrors(ended, TODAY)), ['endDate'])
  assert.deepEqual(findContractErrors(ended, TODAY, ended), {})
  assert.ok(findContractErrors({ ...input, startDate: '0026-01-04' }, TODAY).startDate)
})

test('enforces text limits at their borders', () => {
  assert.deepEqual(findContractErrors({ ...input, number: 'x'.repeat(40), subject: 'x'.repeat(2_000) }, TODAY), {})
  assert.ok(findContractErrors({ ...input, number: 'x'.repeat(41) }, TODAY).number)
  assert.ok(findContractErrors({ ...input, subject: 'x'.repeat(9) }, TODAY).subject)
  assert.deepEqual(findClosureErrors({ reason: 'x'.repeat(5) }), {})
  assert.ok(findClosureErrors({ reason: 'x'.repeat(501) }).reason)
})

test('occurrence happens between the start and today', () => {
  const errorsOn = (occurredOn: string) =>
    findOccurrenceErrors({ startDate: '2026-01-04' }, { severity: 'info', occurredOn, description: 'Entrega conferida.' }, '2026-12-26')
  assert.deepEqual(errorsOn('2026-01-04'), {})
  assert.deepEqual(errorsOn('2026-12-26'), {})
  assert.ok(errorsOn('2026-01-03').occurredOn)
  assert.ok(errorsOn('2026-12-27').occurredOn)
})

test('checks the PDF by its first bytes and size', async () => {
  assert.equal(await findDocumentProblem(new File(['%PDF-1.7'], 'contrato.pdf')), null)
  assert.ok(await findDocumentProblem(new File(['PK'], 'planilha.pdf')))
  assert.ok(await findDocumentProblem(new File(['%PDF-', new Uint8Array(MAX_PDF_BYTES)], 'grande.pdf')))
})
