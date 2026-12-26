import type { PortalService } from './types.ts'
import { createHttpPortal } from './http/index.ts'

export const portal: PortalService = createHttpPortal()
