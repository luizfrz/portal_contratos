import assert from 'node:assert/strict'
import { test } from 'node:test'
import { calculateCheckDigits, formatCnpj, isValidCnpj } from '../../src/domain/cnpj.ts'

test('accepts numeric and alphanumeric numbers', () => {
  assert.ok(isValidCnpj('11.222.333/0001-81'))
  assert.equal(calculateCheckDigits('12ABC34501DE'), '35')
  assert.ok(isValidCnpj('12.abc.345/01de-35'))
})

test('rejects wrong digits, wrong size, letters in the check digits and repeated characters', () => {
  for (const invalid of ['11.222.333/0001-82', '1122233300018', '12ABC34501DEA5', '00000000000000', '']) {
    assert.equal(isValidCnpj(invalid), false, invalid)
  }
})

test('formats while it is being typed', () => {
  assert.equal(formatCnpj('112223'), '11.222.3')
  assert.equal(formatCnpj('11222333000181'), '11.222.333/0001-81')
})
