import type { ReactNode } from 'react'

type StatusMessageProps = { title: string; description?: string; action?: ReactNode }

export function StatusMessage({ title, description, action }: StatusMessageProps) {
  return (
    <div className="flex flex-col items-start gap-2 py-8" role="status">
      <p className="text-xl/tight font-semibold">{title}</p>
      {description && <p className="max-w-[60ch] text-muted">{description}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  )
}
