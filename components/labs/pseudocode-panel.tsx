import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

const TOKEN_SPLIT = /(\b(?:if|while|for|return|else|and|or|not|ERROR|OVERFLOW|UNDERFLOW|EMPTY|NULL)\b|→)/g
const TOKEN_TEST = /^(?:if|while|for|return|else|and|or|not|ERROR|OVERFLOW|UNDERFLOW|EMPTY|NULL|→)$/
const ERROR_TOKENS = new Set(['ERROR', 'OVERFLOW', 'UNDERFLOW'])

function CodeLine({ text }: { text: string }) {
  const parts = text.split(TOKEN_SPLIT)
  return (
    <>
      {parts.map((part, index) => {
        if (!TOKEN_TEST.test(part)) return part
        return (
          <span
            key={index}
            className={cn(
              ERROR_TOKENS.has(part) || part === 'EMPTY' || part === 'NULL'
                ? 'text-signal'
                : part === '→'
                  ? 'text-primary'
                  : 'text-violet',
            )}
          >
            {part}
          </span>
        )
      })}
    </>
  )
}

function splitComment(line: string) {
  const commentAt = line.indexOf('//')
  if (commentAt === -1) return { code: line, comment: null }
  return { code: line.slice(0, commentAt), comment: line.slice(commentAt + 2) }
}

type PseudocodePanelProps = {
  title: string
  lines: string[]
  activeLine: number | null
  className?: string
  footer?: ReactNode
}

export function PseudocodePanel({
  title,
  lines,
  activeLine,
  className,
  footer,
}: PseudocodePanelProps) {
  return (
    <section className={cn('rounded-2xl border border-line bg-surface/85 p-4 sm:p-5', className)}>
      <header className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <h2 className="font-mono text-[10px] tracking-[0.18em] text-faint uppercase">Pseudocode</h2>
        <code className="font-mono text-[11.5px] font-medium text-primary">{title}</code>
      </header>

      <ol
        className="mt-3.5 overflow-hidden rounded-xl border border-line bg-background/70 py-1.5 font-mono text-[12px] leading-[1.75]"
        aria-label={`${title} pseudocode`}
      >
        {lines.map((line, index) => {
          const active = activeLine === index
          const { code, comment } = splitComment(line)
          return (
            <li
              key={index}
              aria-current={active ? 'step' : undefined}
              className={cn(
                'flex gap-2.5 border-l-2 border-transparent px-2.5 py-[3px] transition-colors sm:gap-3 sm:px-3',
                active && 'border-primary bg-primary/12',
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  'w-4 shrink-0 text-right text-[10px] leading-[1.9] tabular-nums select-none',
                  active ? 'text-primary' : 'text-faint/70',
                )}
              >
                {index + 1}
              </span>
              <code className="min-w-0 whitespace-pre-wrap text-foreground/90">
                <CodeLine text={code} />
                {comment !== null && <span className="text-faint"> {`//${comment}`}</span>}
              </code>
            </li>
          )
        })}
      </ol>

      {footer && <div className="mt-3.5">{footer}</div>}
    </section>
  )
}
