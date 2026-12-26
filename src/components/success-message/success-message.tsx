import type { ReactNode } from 'react'
import { Icon } from '../icon/icon'

export function SuccessMessage({ children }: { children: ReactNode }) {
  return (
    <div role="status" className="empty:contents">
      {children && (
        <p className="flex items-center gap-2 rounded-control bg-success px-4 py-3 font-semibold text-on-success">
          <Icon name="done" />
          {children}
        </p>
      )}
    </div>
  )
}
