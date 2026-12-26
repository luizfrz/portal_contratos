import assert from 'node:assert/strict'
import { test } from 'node:test'
import { generatePassword } from '../../src/domain/password.ts'
import { findUserErrors } from '../../src/domain/schemas.ts'

const person = { name: 'Lia Campos', email: 'lia@serraclara.test', role: 'inspector' } as const

test('a generated password is easy to dictate, accepted by the form and never the same', () => {
  const passwords = Array.from({ length: 200 }, generatePassword)
  for (const password of passwords) {
    assert.match(password, /^[a-km-np-z2-9]{4}(-[a-km-np-z2-9]{4}){2}$/)
    assert.deepEqual(findUserErrors({ ...person, password }), {})
  }
  assert.equal(new Set(passwords).size, passwords.length)
})

test('a typed password needs 8 to 128 characters', () => {
  for (const password of ['', '1234567', 'a'.repeat(129)]) assert.ok(findUserErrors({ ...person, password }).password)
  assert.deepEqual(findUserErrors({ ...person, password: '12345678' }), {})
})
