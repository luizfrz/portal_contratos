import assert from 'node:assert/strict'
import { test } from 'node:test'
import { addDays, dateInBrasilia, daysBetween, firstDaysOfMonth, formatDate, isValidDate } from '../../src/domain/dates.ts'

test('today follows Brasilia even when UTC is already on the next day', () => {
  assert.equal(dateInBrasilia(new Date('2026-12-27T02:59:59Z')), '2026-12-26')
  assert.equal(dateInBrasilia(new Date('2026-12-27T03:00:00Z')), '2026-12-27')
})

test('counts calendar days across years and leap days', () => {
  assert.equal(daysBetween('2027-01-04', '2027-07-04'), 181)
  assert.equal(daysBetween('2028-02-28', '2028-03-01'), 2)
  assert.equal(addDays('2026-12-26', 9), '2027-01-04')
})

test('rejects dates that do not exist', () => {
  assert.equal(isValidDate('2028-02-29'), true)
  for (const invalid of ['', '2027-02-29', '2027-13-01', '04/01/2027']) assert.equal(isValidDate(invalid), false)
})

test('formats without changing the day', () => {
  assert.equal(formatDate('2027-01-01'), '01/01/2027')
})

test('lists the first day of each month in the interval', () => {
  assert.deepEqual(firstDaysOfMonth('2026-12-26', '2027-03-26'), ['2027-01-01', '2027-02-01', '2027-03-01'])
})
