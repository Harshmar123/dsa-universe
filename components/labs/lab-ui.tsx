import { CircleCheck, Info, TriangleAlert, type LucideIcon } from 'lucide-react'

import type { ArrayStepStatus, OpMeta, Tone } from '@/components/labs/array/array-trace'
import { TONE_MATERIAL } from '@/components/labs/tones'
import { cn } from '@/lib/utils'

export function LabIntro({
  eyebrow,
  title,
  description,
  chips,
}: {
  eyebrow: string
  title: string
  description: string
  chips: { label: string; value: string }[]
}) {
  return (
    <header className="flex flex-col gap-4">
      <p className="font-mono text-[11px] tracking-[0.2em] text-primary uppercase">{eyebrow}</p>
      <div className="flex flex-col gap-3">
        <h1 className="text-balance font-sans text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {title}
        </h1>
        <p className="max-w-2xl text-pretty text-[14.5px] leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>
      <ul className="flex flex-wrap items-center gap-2">
        {chips.map((chip) => (
          <li
            key={chip.label}
            className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface/80 px-2.5 py-1.5 text-[11.5px] text-muted-foreground"
          >
            {chip.label}
            <span className="font-mono text-[11.5px] font-medium text-primary">{chip.value}</span>
          </li>
        ))}
      </ul>
    </header>
  )
}

export function LabLegend({
  items,
  className,
}: {
  items: { tone: Tone; label: string }[]
  className?: string
}) {
  return (
    <ul
      aria-label="Highlight colour legend"
      className={cn('flex flex-wrap items-center gap-x-3.5 gap-y-1.5', className)}
    >
      {items.map((item) => (
        <li
          key={item.label}
          className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-wide text-muted-foreground"
        >
          <span
            aria-hidden="true"
            className="size-2 rounded-full"
            style={{ backgroundColor: TONE_MATERIAL[item.tone].emissive }}
          />
          {item.label}
        </li>
      ))}
    </ul>
  )
}

export function StepNarration({
  message,
  status,
  eyebrow = 'Ab kya ho raha hai',
}: {
  message: string
  status: ArrayStepStatus
  eyebrow?: string
}) {
  const Icon = status === 'error' ? TriangleAlert : status === 'running' ? Info : CircleCheck
  return (
    <div
      className="flex gap-3 border-t border-line bg-background/45 px-4 py-4 sm:px-5"
      aria-live="polite"
    >
      <span
        className={cn(
          'mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg border',
          status === 'error'
            ? 'border-destructive/50 bg-destructive/10 text-destructive'
            : 'border-primary/40 bg-primary/10 text-primary',
        )}
      >
        <Icon className="size-4" />
      </span>
      <div className="min-w-0">
        <p className="font-mono text-[10px] tracking-[0.16em] text-faint uppercase">{eyebrow}</p>
        <p className="mt-1 text-[13.5px] leading-relaxed text-foreground/95 sm:text-[14px]">
          {message}
        </p>
      </div>
    </div>
  )
}

export function ComplexityCard({
  title,
  meta,
  className,
}: {
  title: string
  meta: OpMeta
  className?: string
}) {
  const rows = [
    { label: 'Best case', value: meta.complexity.best },
    { label: 'Average case', value: meta.complexity.average },
    { label: 'Worst case', value: meta.complexity.worst },
    { label: 'Auxiliary space', value: meta.complexity.space },
  ]
  return (
    <section className={cn('rounded-2xl border border-line bg-surface/85 p-4 sm:p-5', className)}>
      <header className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <h2 className="font-mono text-[10px] tracking-[0.18em] text-faint uppercase">
          Complexity
        </h2>
        <code className="font-mono text-[11.5px] font-medium text-primary">{title}</code>
      </header>
      <dl className="mt-3">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-baseline justify-between gap-4 border-b border-line/70 py-2 last:border-b-0"
          >
            <dt className="shrink-0 text-[12.5px] text-muted-foreground">{row.label}</dt>
            <dd className="text-right font-mono text-[12px] leading-snug text-foreground">
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-2 border-t border-line pt-3 text-[12.5px] leading-relaxed text-muted-foreground">
        {meta.complexity.note}
      </p>
    </section>
  )
}

export function OpTabs<T extends string>({
  value,
  options,
  onChange,
  ariaLabel,
}: {
  value: T
  options: { value: T; label: string; icon: LucideIcon }[]
  onChange: (value: T) => void
  ariaLabel: string
}) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="grid gap-1 rounded-xl border border-line bg-background/60 p-1"
      style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
    >
      {options.map((option) => {
        const Icon = option.icon
        const active = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={cn(
              'inline-flex flex-col items-center justify-center gap-1 rounded-lg px-1 py-2 text-[12px] leading-none font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary/60',
              active
                ? 'bg-primary/15 text-primary shadow-[inset_0_0_0_1px_rgba(41,226,255,0.3)]'
                : 'text-muted-foreground hover:bg-surface-2/80 hover:text-foreground',
            )}
          >
            <Icon className="size-4 shrink-0" />
            <span className="whitespace-nowrap">{option.label}</span>
          </button>
        )
      })}
    </div>
  )
}

export function LabField({
  id,
  label,
  hint,
  value,
  onChange,
  placeholder,
}: {
  id: string
  label: string
  hint?: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
}) {
  const hintId = hint ? `${id}-hint` : undefined
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <label
        htmlFor={id}
        className="font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase"
      >
        {label}
      </label>
      <input
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-describedby={hintId}
        inputMode="numeric"
        autoComplete="off"
        spellCheck={false}
        placeholder={placeholder}
        className="h-10 w-full rounded-lg border border-line bg-background/70 px-3 font-mono text-[14px] text-foreground transition-colors outline-none placeholder:text-faint/70 focus:border-primary/60 focus:ring-2 focus:ring-primary/25"
      />
      {hint && (
        <span id={hintId} className="text-[11px] leading-snug text-faint">
          {hint}
        </span>
      )}
    </div>
  )
}
