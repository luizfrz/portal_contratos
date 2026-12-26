import assert from 'node:assert/strict'
import { test } from 'node:test'
import { applyAmendment, exceedsIncreaseLimit, findAmendmentProblem, sumIncreases } from '../../src/domain/amendments/index.ts'

const contract = { valueInCents: 184_260_000, startDate: '2026-01-04', endDate: '2027-01-04' }
const change = (type: 'term' | 'value' | 'adjustment', previousValueInCents: number, newValueInCents: number) => ({
  type,
  previousValueInCents,
  newValueInCents,
})

test('term amendment changes only the end date', () => {
  const outcome = applyAmendment(contract, { type: 'term', newEndDate: '2027-07-04' })
  assert.deepEqual(outcome, { valueInCents: 184_260_000, endDate: '2027-07-04', percentage: null })
})

test('term amendment needs a different date after the start', () => {
  for (const newEndDate of ['', '2027-01-04', '2026-01-04', '2025-12-31']) {
    assert.equal(findAmendmentProblem(contract, { type: 'term', newEndDate })?.field, 'newEndDate')
  }
  assert.equal(findAmendmentProblem(contract, { type: 'term', newEndDate: '2026-01-05' }), null)
})

test('value amendment adds or subtracts without reaching zero', () => {
  assert.equal(applyAmendment(contract, { type: 'value', differenceInCents: -260_000 }).valueInCents, 184_000_000)
  assert.ok(findAmendmentProblem(contract, { type: 'value', differenceInCents: -184_260_000 }))
  assert.equal(findAmendmentProblem(contract, { type: 'value', differenceInCents: -184_259_999 }), null)
  assert.ok(findAmendmentProblem(contract, { type: 'value', differenceInCents: 0 }))
})

test('adjustment applies the percentage to the current value', () => {
  const outcome = applyAmendment(contract, { type: 'adjustment', percentage: 4.56 })
  assert.deepEqual(outcome, { valueInCents: 192_662_256, endDate: '2027-01-04', percentage: 4.56 })
  for (const percentage of [NaN, 0, -100]) assert.ok(findAmendmentProblem(contract, { type: 'adjustment', percentage }))
})

test('warns only above 25 percent, ignoring adjustments and reductions', () => {
  assert.equal(exceedsIncreaseLimit(2_500, 10_000), false)
  assert.equal(exceedsIncreaseLimit(2_501, 10_000), true)
  const increases = sumIncreases([change('adjustment', 10_000, 20_000), change('value', 20_000, 22_000), change('value', 22_000, 21_000)])
  assert.equal(increases, 2_000)
})
