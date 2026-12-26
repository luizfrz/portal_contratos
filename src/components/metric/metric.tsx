import Link from 'next/link'

export function Metric({ label, value, href }: { label: string; value: string; href?: string }) {
  return (
    <div className="relative flex flex-wrap items-baseline justify-between gap-x-4 border-t border-on-panel-muted/40 py-3">
      <dt className="text-on-panel-muted">{label}</dt>
      <dd className="text-[1.375rem]/tight font-semibold">
        {href ? (
          <Link
            className="underline decoration-2 underline-offset-4 after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:outline-brand-accent"
            href={href}
            scroll={false}
            aria-label={`${value}, ver ${label.toLowerCase()}`}
          >
            {value}
          </Link>
        ) : (
          value
        )}
      </dd>
    </div>
  )
}
