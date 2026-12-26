import type { ReactNode } from 'react'

export function SectionHead({
  id,
  eyebrow,
  title,
  aside,
}: {
  id?: string
  eyebrow: string
  title: string
  aside?: ReactNode
}) {
  return (
    <header className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-10">
      <div className="flex max-w-2xl flex-col gap-2.5">
        <p className="font-mono text-[11px] tracking-[0.2em] text-primary uppercase">{eyebrow}</p>
        <h2
          id={id}
          className="text-balance text-2xl font-bold tracking-tight text-foreground sm:text-[30px] sm:leading-tight"
        >
          {title}
        </h2>
      </div>
      {aside && (
        <p className="max-w-sm text-pretty text-[13px] leading-relaxed text-muted-foreground md:text-right">
          {aside}
        </p>
      )}
    </header>
  )
}
