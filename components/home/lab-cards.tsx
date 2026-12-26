import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { Fragment, type ReactNode } from 'react'

import { SectionHead } from '@/components/home/section-head'
import { cn } from '@/lib/utils'

function ArrayMini() {
  const cells: (number | null)[] = [12, 25, 37, 48, null]
  return (
    <div className="flex items-end gap-1.5" aria-hidden="true">
      {cells.map((value, index) => (
        <div
          key={index}
          className={cn(
            'grid h-12 w-11 place-items-center rounded-lg border font-mono text-[15px] font-semibold sm:w-12',
            value === null
              ? 'border-dashed border-line text-faint'
              : index === 1
                ? 'border-violet/60 bg-violet/15 text-violet'
                : index === 2
                  ? 'border-primary/65 bg-primary/15 text-primary shadow-[0_0_22px_-8px_rgba(41,226,255,0.9)]'
                  : 'border-line bg-surface-2 text-foreground',
          )}
        >
          {value ?? '·'}
        </div>
      ))}
    </div>
  )
}

function ListMini() {
  const nodes = [
    { value: 12, tone: 'idle' as const },
    { value: 25, tone: 'changed' as const },
    { value: 37, tone: 'idle' as const },
  ]
  return (
    <div className="flex items-center gap-1" aria-hidden="true">
      {nodes.map((node, index) => (
        <Fragment key={node.value}>
          <div className="flex overflow-hidden rounded-lg border border-line bg-surface-2">
            <span className="grid h-11 w-11 place-items-center font-mono text-[14px] font-semibold text-foreground">
              {node.value}
            </span>
            <span
              className={cn(
                'grid h-11 w-6 place-items-center border-l font-mono text-[11px]',
                node.tone === 'changed'
                  ? 'border-primary/40 bg-primary/15 text-primary'
                  : 'border-line text-faint',
              )}
            >
              •
            </span>
          </div>
          {index < nodes.length - 1 && (
            <ArrowRight
              className={cn('size-4 shrink-0', node.tone === 'changed' ? 'text-signal' : 'text-line-strong')}
            />
          )}
        </Fragment>
      ))}
      <ArrowRight className="size-4 shrink-0 text-line-strong" aria-hidden="true" />
      <span className="rounded-lg border border-dashed border-line-strong px-2 py-2.5 font-mono text-[10px] text-faint">
        NULL
      </span>
    </div>
  )
}

type LabCard = {
  index: string
  module: string
  title: string
  description: string
  ops: string[]
  stat: string
  href: string
  visual: ReactNode
}

const LABS: LabCard[] = [
  {
    index: '01',
    module: 'Module 2',
    title: 'Array 3D Lab',
    description:
      'Contiguous memory ke 8 slots. Insert aur delete par values ka shift step-by-step dekho, search me pointer ke saath chalo, aur address formula se O(1) access verify karo.',
    ops: ['insert(value, pos)', 'delete(pos)', 'update(pos, value)', 'linear search'],
    stat: 'access O(1) · insert/delete O(n)',
    href: '/labs/array',
    visual: <ArrayMini />,
  },
  {
    index: '02',
    module: 'Module 2',
    title: 'Singly Linked List 3D Lab',
    description:
      'Nodes, next pointers aur NULL terminal. Head, prev, curr, temp pointers ko live move karte dekho — head insert O(1), tail insert O(n), delete par link bypass.',
    ops: ['insert(value, pos)', 'delete(pos)', 'search(value)'],
    stat: 'head ops O(1) · tail/search O(n)',
    href: '/labs/linked-list',
    visual: <ListMini />,
  },
]

export function LabSection() {
  return (
    <section aria-labelledby="labs-title" className="flex flex-col gap-7">
      <SectionHead
        id="labs-title"
        eyebrow="3D Labs · Live"
        title="Dono labs abhi chalao — ek-ek step karke."
        aside="Play, pause, next, previous, speed aur reset — har control kaam karta hai. Har operation ka apna step trace, Hinglish narration aur pseudocode hai."
      />

      <div className="grid gap-4 lg:grid-cols-2">
        {LABS.map((lab) => (
          <Link
            key={lab.href}
            href={lab.href}
            className="group flex flex-col gap-5 rounded-2xl border border-line bg-surface/85 p-5 transition-[border-color,transform,box-shadow] duration-200 outline-none hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_28px_70px_-46px_rgba(41,226,255,0.65)] focus-visible:ring-2 focus-visible:ring-primary/60 sm:p-6"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[10px] tracking-[0.18em] text-faint uppercase">
                Lab {lab.index} · {lab.module}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/35 bg-primary/10 px-2 py-0.5 font-mono text-[9px] tracking-[0.14em] text-primary uppercase">
                <span aria-hidden="true" className="live-dot size-1.5 rounded-full bg-primary" />
                Live
              </span>
            </div>

            <div className="lab-grid flex min-h-[84px] items-center justify-center overflow-x-auto rounded-xl border border-line bg-background/65 px-3 py-4">
              {lab.visual}
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-[20px] font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary">
                {lab.title}
              </h3>
              <p className="text-[13.5px] leading-relaxed text-muted-foreground">{lab.description}</p>
            </div>

            <ul className="flex flex-wrap gap-1.5">
              {lab.ops.map((op) => (
                <li
                  key={op}
                  className="rounded-md border border-line bg-background/60 px-2 py-1 font-mono text-[10.5px] text-muted-foreground"
                >
                  {op}
                </li>
              ))}
            </ul>

            <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4">
              <span className="font-mono text-[10.5px] text-faint">{lab.stat}</span>
              <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-primary">
                Lab kholo
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
