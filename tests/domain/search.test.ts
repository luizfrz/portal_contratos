import assert from 'node:assert/strict'
import { test } from 'node:test'
import { matchesQuery } from '../../src/domain/search.ts'

const contract = {
  number: '003/2026',
  subject: 'Gêneros alimentícios para a merenda',
  supplierName: 'Pedra Azul Alimentação Ltda.',
  supplierCnpj: '99901042000160',
}

test('finds by number, subject, supplier and CNPJ ignoring accents and case', () => {
  for (const query of ['', '003/2026', 'GENEROS', 'alimentação', 'pedra azul', '99.901.042/0001-60', '99901042', 'merenda azul']) {
    assert.ok(matchesQuery(contract, query), query)
  }
})

test('does not match what is not there', () => {
  for (const query of ['004/2026', 'asfalto', '11.222.333', 'merenda asfalto']) assert.equal(matchesQuery(contract, query), false, query)
})
