import type { PortalService } from '../types.ts'
import type { MockContext } from './context.ts'
import { createContractReader } from './contract-reader.ts'
import { createContractWriter } from './contract-writer.ts'
import { createDirectoryService } from './directory.ts'
import { createSupplierWriter } from './suppliers.ts'
import { createSessionService } from './session.ts'
import { createBrowserNetwork } from './simulation.ts'
import { createDatabaseStore, type DatabaseStorage } from './storage.ts'
import { createUserService } from './users.ts'

type MockOptions = Pick<MockContext, 'network' | 'now'> & { getStorage: () => DatabaseStorage }

export function createMockPortal({ network, now, getStorage }: MockOptions): PortalService {
  const context: MockContext = { network, now, store: createDatabaseStore(getStorage, now), documentUrls: new Map() }
  return {
    ...createSessionService(context),
    ...createContractReader(context),
    ...createContractWriter(context),
    ...createDirectoryService(context),
    ...createSupplierWriter(context),
    ...createUserService(context),
  }
}

export const mockPortal = createMockPortal({
  network: createBrowserNetwork(),
  now: () => new Date(),
  getStorage: () => window.sessionStorage,
})
