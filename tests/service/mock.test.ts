import assert from 'node:assert/strict'
import { test } from 'node:test'
import { getExpiryRange } from '../../src/domain/contract-status.ts'
import { addDays } from '../../src/domain/dates.ts'
import { buildSeed } from '../../src/services/mock/build-seed.ts'
import { createMockPortal } from '../../src/services/mock/index.ts'
import { describePortalService } from './portal-contract.ts'

const TODAY = '2026-12-26'

function createMemoryStorage() {
  const entries = new Map<string, string>()
  return {
    getItem: (key: string) => entries.get(key) ?? null,
    setItem: (key: string, value: string) => void entries.set(key, value),
  }
}

describePortalService(() => {
  const storage = createMemoryStorage()
  return createMockPortal({
    network: { receive: async () => {} },
    now: () => new Date(`${TODAY}T12:00:00Z`),
    getStorage: () => storage,
  })
})

test('seed: covers every deadline border on any day', () => {
  for (const today of [TODAY, '2028-02-29', '2027-07-01']) {
    const { contracts } = buildSeed(today)
    const open = contracts.filter(({ closedAt }) => !closedAt)
    for (const days of [0, 30, 31, 60, 61, 90, 91]) {
      assert.ok(open.some(({ endDate }) => endDate === addDays(today, days)), `${days} days from ${today}`)
    }
    assert.ok(contracts.length >= 30)
    assert.equal(open.filter(({ endDate }) => endDate < today).length, 2)
    assert.equal(contracts.length - open.length, 4)
    assert.equal(new Set(contracts.map(({ number }) => number)).size, contracts.length)
    assert.ok(open.some((contract) => getExpiryRange(contract, today) === null))
  }
})

test('seed: records never happen before the contract starts', () => {
  for (const { number, startDate, history } of buildSeed(TODAY).contracts) {
    assert.ok(history.every(({ createdAt }) => createdAt.slice(0, 10) >= startDate), number)
  }
})
