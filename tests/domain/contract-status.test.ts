import assert from 'node:assert/strict'
import { test } from 'node:test'
import { getContractStatus, getDeadlineTone, getExpiryRange, sumByRange } from '../../src/domain/contract-status.ts'
import { addDays } from '../../src/domain/dates.ts'

const TODAY = '2026-12-26'
const endingIn = (days: number, closedAt: string | null = null) => ({ endDate: addDays(TODAY, days), closedAt })

test('stays active on the last day and becomes overdue on the next', () => {
  assert.equal(getContractStatus(endingIn(0), TODAY), 'active')
  assert.equal(getContractStatus(endingIn(-1), TODAY), 'overdue')
})

test('closed wins over any deadline', () => {
  const closedContract = endingIn(-10, '2026-12-01T13:00:00.000Z')
  assert.equal(getContractStatus(closedContract, TODAY), 'closed')
  assert.equal(getExpiryRange(closedContract, TODAY), null)
})

test('splits expiry ranges at their exact borders', () => {
  const expected = [[-1, null], [0, 30], [30, 30], [31, 60], [60, 60], [61, 90], [90, 90], [91, null]] as const
  for (const [days, range] of expected) assert.equal(getExpiryRange(endingIn(days), TODAY), range, `${days} days`)
})

test('names the tone of each deadline', () => {
  assert.equal(getDeadlineTone(endingIn(31), TODAY), 'due60')
  assert.equal(getDeadlineTone(endingIn(91), TODAY), 'distant')
  assert.equal(getDeadlineTone(endingIn(-1), TODAY), 'overdue')
})

test('adds up what expires in each range, including the empty ones', () => {
  const expiring = (days: number, contractCount: number, totalInCents: number) => ({ endDate: addDays(TODAY, days), contractCount, totalInCents })
  assert.deepEqual(sumByRange([expiring(0, 1, 100), expiring(30, 2, 50), expiring(90, 1, 7)], TODAY), [
    { range: 30, contractCount: 3, totalInCents: 150 },
    { range: 60, contractCount: 0, totalInCents: 0 },
    { range: 90, contractCount: 1, totalInCents: 7 },
  ])
})
