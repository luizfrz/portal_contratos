import assert from 'node:assert/strict'
import { test } from 'node:test'
import { adjustByPercentage, formatCompactMoney, formatMoney, isPercentageDraft, parseMoneyDigits, parsePercentage } from '../../src/domain/money.ts'

const withPlainSpaces = (text: string) => text.replace(/\s/g, ' ')

test('adjusts by percentage rounding once to the cent', () => {
  assert.equal(adjustByPercentage(184_260_000, 4.56), 192_662_256)
  assert.equal(adjustByPercentage(50, 1), 51)
  assert.equal(adjustByPercentage(49, 1), 49)
  assert.equal(adjustByPercentage(10_000, -1.5), 9_850)
})

test('keeps precision with the largest accepted value', () => {
  assert.equal(adjustByPercentage(9_999_999_999_999, 0.0001), 10_000_009_999_999)
})

test('reads digits as cents', () => {
  assert.equal(parseMoneyDigits('R$ 1.234,56'), 123_456)
  assert.equal(parseMoneyDigits(''), 0)
})

test('reads percentages written with comma or point', () => {
  assert.equal(parsePercentage('4,56'), 4.56)
  assert.equal(parsePercentage(' -1.2% '), -1.2)
  for (const invalid of ['', 'abc', '1,2,3', '1.000,5']) assert.ok(Number.isNaN(parsePercentage(invalid)))
})

test('accepts only a decimal number while a percentage is typed', () => {
  for (const draft of ['', '-', '4', '4,', '4,56', '4.5678', '-1,2']) assert.ok(isPercentageDraft(draft), draft)
  for (const draft of ['a', '4a', '4,5,6', '1.000,5', '4,56789', '4-']) assert.equal(isPercentageDraft(draft), false, draft)
})

test('formats money in Brazilian style', () => {
  assert.equal(withPlainSpaces(formatMoney(206_862_256)), 'R$ 2.068.622,56')
  assert.equal(withPlainSpaces(formatCompactMoney(322_582_256)), 'R$ 3,2 mi')
  assert.equal(withPlainSpaces(formatCompactMoney(68_990_000)), 'R$ 689,9 mil')
})
