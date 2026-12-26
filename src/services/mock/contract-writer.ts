import type { Contract, ContractDocument, ContractInput, User } from '@/domain/types'
import { dateInBrasilia } from '../../domain/dates.ts'
import { describeDocument } from '../../domain/documents.ts'
import { findAmendmentErrors, findClosureErrors, findContractErrors, findOccurrenceErrors, findSignatureErrors } from '../../domain/schemas.ts'
import type { ContractWriter } from '../types.ts'
import { nextId, requireContract, requireRole, requireUser, type MockContext } from './context.ts'
import { amendContract, buildContract, registerOccurrence, reviseContract, signDocument, terminateContract, toContractFields, type Authorship, type ContractParties } from '../../domain/contract-changes.ts'
import { createFieldsError, findDocumentErrors, findLockedFieldErrors, rejectClosedContract, rejectInvalidFields, rejectOutdatedVersion, rejectUnsignableDocument, WRONG_PASSWORD } from '../guards.ts'
import { findNumberErrors, findParties } from './contract-guards.ts'
import { isPasswordRight } from './session.ts'
import type { MockDatabase } from './storage.ts'

type ContractChange = { id: number; role?: User['role']; version?: number }

function saveContract(database: MockDatabase, contract: Contract, { supplier }: ContractParties): MockDatabase {
  const others = database.contracts.filter(({ id }) => id !== contract.id)
  const isKnownSupplier = database.suppliers.some(({ id }) => id === supplier.id)
  return {
    ...database,
    contracts: [...others, contract],
    suppliers: isKnownSupplier ? database.suppliers : [...database.suppliers, supplier],
  }
}

function createContractChanger({ store, network, now }: MockContext) {
  const signAs = (user: User): Authorship => ({ authorName: user.name, createdAt: now().toISOString() })

  return async ({ id, role, version }: ContractChange, change: (contract: Contract, authorship: Authorship, user: User) => Contract) => {
    await network.receive('write')
    const database = store.read()
    const user = role ? requireRole(database, role) : requireUser(database)
    const contract = requireContract(database, user, id)
    rejectClosedContract(contract)
    if (version !== undefined) rejectOutdatedVersion(contract, version)
    const changed = change(contract, signAs(user), user)
    store.write({ ...database, contracts: database.contracts.map((other) => (other.id === id ? changed : other)) })
    return changed
  }
}

function createRegistration({ store, network, now, documentUrls }: MockContext): ContractWriter['createContract'] {
  return async (data, document) => {
    await network.receive('write')
    const documentErrors = await findDocumentErrors(document)
    const documentDetails = await describeDocument(document)
    const database = store.read()
    const user = requireRole(database, 'manager')
    const contractErrors = findContractErrors(data, dateInBrasilia(now()))
    rejectInvalidFields({ ...contractErrors, ...findNumberErrors(database.contracts, data.number), ...documentErrors })
    const parties = findParties(database, data)
    const authorship = { authorName: user.name, createdAt: now().toISOString() }
    const registered = buildContract(nextId(database.contracts), toContractFields(data, parties), authorship)
    const contract = { ...registered, document: documentDetails }
    store.write(saveContract(database, contract, parties))
    documentUrls.set(contract.id, URL.createObjectURL(document))
    return contract
  }
}

function findRevisionErrors({ contracts }: MockDatabase, contract: Contract, data: ContractInput) {
  return {
    ...findNumberErrors(contracts, data.number, contract.id),
    ...findLockedFieldErrors(contract, data),
  }
}

function createRevision({ store, network, now, documentUrls }: MockContext): ContractWriter['updateContract'] {
  return async (id, { version, data, document }) => {
    await network.receive('write')
    const documentErrors = await findDocumentErrors(document)
    const newDocument: ContractDocument | null = document && (await describeDocument(document))
    const database = store.read()
    const user = requireRole(database, 'manager')
    const contract = requireContract(database, user, id)
    rejectClosedContract(contract)
    rejectOutdatedVersion(contract, version)
    const contractErrors = findContractErrors(data, dateInBrasilia(now()), contract)
    rejectInvalidFields({ ...contractErrors, ...findRevisionErrors(database, contract, data), ...documentErrors })
    const parties = findParties(database, data)
    const revision = {
      ...toContractFields(data, parties),
      document: newDocument ?? contract.document,
    }
    const revised = reviseContract(contract, revision, { authorName: user.name, createdAt: now().toISOString() })
    store.write(saveContract(database, revised, parties))
    if (document) documentUrls.set(id, URL.createObjectURL(document))
    return revised
  }
}

export function createContractWriter(context: MockContext): ContractWriter {
  const changeContract = createContractChanger(context)
  return {
    createContract: createRegistration(context),
    updateContract: createRevision(context),
    addAmendment: (id, input) =>
      changeContract({ id, role: 'manager', version: input.version }, (contract, authorship) => {
        rejectInvalidFields(findAmendmentErrors(contract, input))
        return amendContract(contract, input, authorship)
      }),
    addOccurrence: (id, input) =>
      changeContract({ id, role: 'inspector' }, (contract, authorship) => {
        rejectInvalidFields(findOccurrenceErrors(contract, input, dateInBrasilia(context.now())))
        return registerOccurrence(contract, input, authorship)
      }),
    signDocument: (id, input) =>
      changeContract({ id, version: input.version }, (contract, authorship, user) => {
        rejectInvalidFields(findSignatureErrors(input, user.name))
        if (!isPasswordRight(context.store.read(), user.id, input.password)) throw createFieldsError(WRONG_PASSWORD)
        rejectUnsignableDocument(contract, user.id)
        return signDocument(contract, { user, mark: input.mark }, authorship)
      }),
    closeContract: (id, input) =>
      changeContract({ id, role: 'manager', version: input.version }, (contract, authorship) => {
        rejectInvalidFields(findClosureErrors(input))
        return terminateContract(contract, input.reason, authorship)
      }),
  }
}
