
const LINES = ['first', 'second', 'third', 'fourth']

export function LoadingLabel({ children }: { children: string }) {
  return (
    <p className="flex items-center gap-3 font-semibold" role="status">
      <span className="size-5 animate-spin rounded-full border-3 border-remaining border-t-action" aria-hidden="true" />
      {children}
    </p>
  )
}

export function Loading({ label }: { label: string }) {
  return (
    <div className="flex flex-col gap-4 py-8">
      <LoadingLabel>{label}</LoadingLabel>
      {LINES.map((line) => (
        <span key={line} className="h-12 animate-pulse rounded-control bg-disabled" aria-hidden="true" />
      ))}
    </div>
  )
}
