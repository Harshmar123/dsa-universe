'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, Play, RotateCcw } from 'lucide-react'
import { useEffect, useState } from 'react'

import { cn } from '@/lib/utils'

const MARKS = [72, 81, 90]

type ProcessId = 'average' | 'max' | 'sorted'

const PROCESSES: { id: ProcessId; label: string; method: string }[] = [
  { id: 'average', label: 'Average', method: 'sum ÷ count' },
  { id: 'max', label: 'Highest', method: 'compare all' },
  { id: 'sorted', label: 'Sort', method: 'ascending' },
]

const RESULTS: Record<ProcessId, { math: string; headline: string; detail: string }> = {
  average: {
    math: '(72 + 81 + 90) ÷ 3 = 81',
    headline: 'Class average = 81',
    detail:
      'Teen raw numbers se ek meaningful summary nikla. Ab teacher decide kar sakta hai ki revision chahiye ya nahi — isliye yeh information hai.',
  },
  max: {
    math: 'max(72, 81, 90) = 90',
    headline: 'Highest mark = 90',
    detail:
      'Teeno marks compare karke highest nikala. Result ek naya insight hai jo kisi ek number me pehle se nahi tha — yeh bhi information hai.',
  },
  sorted: {
    math: 'sort(72, 81, 90) = 72, 81, 90',
    headline: 'Sorted marks = 72, 81, 90',
    detail:
      'Wahi numbers, par ab organised. Ordering se pattern samajhna easy ho gaya — processing ke baad data information ban jaata hai.',
  },
}

type Phase = 'idle' | 'running' | 'done'

export function DataToInfoDemo() {
  const reduceMotion = useReducedMotion()
  const [processId, setProcessId] = useState<ProcessId>('average')
  const [phase, setPhase] = useState<Phase>('idle')

  useEffect(() => {
    if (phase !== 'running') return
    const timer = window.setTimeout(() => setPhase('done'), reduceMotion ? 120 : 650)
    return () => window.clearTimeout(timer)
  }, [phase, reduceMotion])

  const choose = (next: ProcessId) => {
    setProcessId(next)
    setPhase('idle')
  }

  const result = RESULTS[processId]
  const selected = PROCESSES.find((process) => process.id === processId)

  return (
    <div className="rounded-2xl border border-line bg-background/60 p-4 sm:p-5">
      <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] md:items-stretch md:gap-2.5">
        {/* 01 — DATA */}
        <div className="flex flex-col rounded-xl border border-line bg-surface/80 p-4">
          <p className="font-mono text-[10px] tracking-[0.14em] text-faint uppercase">
            01 · Input — data
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {MARKS.map((mark) => (
              <span
                key={mark}
                className="rounded-lg border border-line bg-surface-2 px-3 py-1.5 font-mono text-[18px] font-semibold text-foreground"
              >
                {mark}
              </span>
            ))}
          </div>
          <p className="mt-3 text-[12.5px] leading-relaxed text-muted-foreground">
            Teeno numbers raw marks hain — koi context nahi, koi matlab nahi. Yeh sirf{' '}
            <span className="text-foreground">data</span> hain.
          </p>
        </div>

        <div aria-hidden="true" className="flex items-center justify-center text-line-strong">
          <ArrowRight className="hidden size-5 md:block" />
          <ArrowDown className="size-5 md:hidden" />
        </div>

        {/* 02 — PROCESS */}
        <div className="flex flex-col rounded-xl border border-line bg-surface/80 p-4">
          <p className="font-mono text-[10px] tracking-[0.14em] text-faint uppercase">
            02 · Process — tum chuno
          </p>
          <div
            role="group"
            aria-label="Processing method"
            className="mt-3 grid grid-cols-3 gap-1.5"
          >
            {PROCESSES.map((process) => {
              const active = process.id === processId
              return (
                <button
                  key={process.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => choose(process.id)}
                  className={cn(
                    'flex flex-col items-center gap-0.5 rounded-lg border px-1.5 py-2 text-[12.5px] font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary/60',
                    active
                      ? 'border-primary/55 bg-primary/12 text-primary'
                      : 'border-line bg-background/60 text-muted-foreground hover:border-line-strong hover:text-foreground',
                  )}
                >
                  {process.label}
                  <span className="hidden font-mono text-[9px] tracking-wide text-faint uppercase sm:block">
                    {process.method}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="mt-4 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPhase('running')}
              disabled={phase === 'running'}
              className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-primary px-3 text-[13.5px] font-semibold text-primary-foreground transition-colors outline-none hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-primary/60 disabled:opacity-60"
            >
              <Play className="size-3.5 fill-current" />
              {phase === 'running' ? 'Processing…' : phase === 'done' ? 'Dobara chalao' : 'Process karo'}
            </button>
            <button
              type="button"
              onClick={() => setPhase('idle')}
              aria-label="Reset the processing demo"
              title="Reset"
              className="grid size-10 shrink-0 place-items-center rounded-lg border border-line bg-background/60 text-muted-foreground transition-colors outline-none hover:border-primary/40 hover:text-primary focus-visible:ring-2 focus-visible:ring-primary/60"
            >
              <RotateCcw className="size-4" />
            </button>
          </div>
        </div>

        <div aria-hidden="true" className="flex items-center justify-center text-line-strong">
          <ArrowRight className="hidden size-5 md:block" />
          <ArrowDown className="size-5 md:hidden" />
        </div>

        {/* 03 — INFORMATION */}
        <div
          aria-live="polite"
          className={cn(
            'flex flex-col rounded-xl border p-4 transition-colors',
            phase === 'done'
              ? 'border-primary/45 bg-primary/8'
              : 'border-line bg-surface/80',
          )}
        >
          <p className="font-mono text-[10px] tracking-[0.14em] text-faint uppercase">
            03 · Output — information
          </p>

          <AnimatePresence mode="wait" initial={false}>
            {phase === 'idle' && (
              <motion.p
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mt-3 text-[12.5px] leading-relaxed text-muted-foreground"
              >
                Abhi output khaali hai. Koi process chuno aur{' '}
                <span className="text-foreground">Process karo</span> dabao — dekho raw data
                kaise meaningful information banta hai.
              </motion.p>
            )}
            {phase === 'running' && (
              <motion.div
                key="running"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mt-3 flex items-center gap-2.5 font-mono text-[12px] text-primary"
              >
                <span aria-hidden="true" className="live-dot size-1.5 rounded-full bg-primary" />
                processing: {selected?.method}…
              </motion.div>
            )}
            {phase === 'done' && (
              <motion.div
                key={`done-${processId}`}
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="mt-3 flex flex-col gap-2"
              >
                <code className="w-fit rounded-md border border-line bg-background/70 px-2 py-1 font-mono text-[11px] text-primary">
                  {result.math}
                </code>
                <p className="text-[15px] font-semibold text-foreground">{result.headline}</p>
                <p className="text-[12.5px] leading-relaxed text-muted-foreground">
                  {result.detail}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <p className="mt-4 text-center font-mono text-[11px] tracking-wide text-faint">
        data → processing → information · input → process → output
      </p>
    </div>
  )
}
