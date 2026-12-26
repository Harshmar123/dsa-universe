'use client'

import { useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'

import { addressOf } from '@/components/labs/array/array-trace'
import { cn } from '@/lib/utils'

const TAPE: (number | null)[] = [12, 25, 37, 48, 59, null]
const FILLED = 5

/** Decorative, self-running preview of the array lab used in the dashboard hero. */
export function MemoryTape() {
  const reduceMotion = useReducedMotion()
  const [active, setActive] = useState(2)

  useEffect(() => {
    if (reduceMotion) return
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % FILLED)
    }, 1400)
    return () => window.clearInterval(timer)
  }, [reduceMotion])

  return (
    <div>
      <ol className="grid grid-cols-6 gap-1.5 sm:gap-2" aria-label="Sample array stored in contiguous memory">
        {TAPE.map((value, index) => {
          const isActive = index === active
          const empty = value === null
          return (
            <li
              key={index}
              className={cn(
                'relative flex flex-col items-center rounded-lg border px-1 pt-1.5 pb-1.5 transition-[border-color,background-color,box-shadow] duration-300',
                empty
                  ? 'border-dashed border-line bg-surface/30'
                  : isActive
                    ? 'border-primary/70 bg-primary/12 shadow-[0_0_26px_-8px_rgba(41,226,255,0.85)]'
                    : 'border-line bg-surface-2/80',
              )}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute -top-[5px] left-1/2 size-2 -translate-x-1/2 rotate-45 border-t border-l border-primary bg-background"
                />
              )}
              <span
                className={cn(
                  'font-mono text-[9px] leading-4 tracking-wide',
                  isActive ? 'text-primary' : 'text-faint',
                )}
              >
                a[{index}]
              </span>
              <span
                className={cn(
                  'font-mono text-[16px] leading-6 font-semibold sm:text-[18px]',
                  empty ? 'text-faint' : isActive ? 'text-primary' : 'text-foreground',
                )}
              >
                {empty ? '·' : value}
              </span>
              <span className="hidden font-mono text-[8px] text-faint/80 sm:block">
                {addressOf(index)}
              </span>
            </li>
          )
        })}
      </ol>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 rounded-lg border border-line bg-background/70 px-3 py-2 font-mono text-[11px]">
        <span className="text-muted-foreground">
          i = <span className="text-primary">{active}</span> → a[{active}] ={' '}
          <span className="text-foreground">{TAPE[active]}</span>
        </span>
        <span className="text-faint">
          0x1000 + 4×{active} = <span className="text-primary">{addressOf(active)}</span>
        </span>
      </div>
    </div>
  )
}
