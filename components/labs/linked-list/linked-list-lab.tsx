'use client'

import { Maximize2, Play, Plus, Search, Trash2 } from 'lucide-react'
import dynamic from 'next/dynamic'
import { useState, type FormEvent } from 'react'

import type { Tone } from '@/components/labs/array/array-trace'
import {
  ComplexityCard,
  LabField,
  LabIntro,
  LabLegend,
  OpTabs,
  StepNarration,
} from '@/components/labs/lab-ui'
import {
  LL_MAX_NODES,
  LL_OP_META,
  LL_OP_ORDER,
  buildLLTrace,
  hexAddress,
  idleLLStep,
  initialLLState,
  llLength,
  type LLInput,
  type LLOp,
  type LLState,
  type LLStep,
  type LLTrace,
} from '@/components/labs/linked-list/linked-list-trace'
import { PlaybackBar } from '@/components/labs/playback-bar'
import { PseudocodePanel } from '@/components/labs/pseudocode-panel'
import { Stage3D, StageLoading } from '@/components/labs/stage-3d'
import { TONE_CLASS } from '@/components/labs/tones'
import { useTracePlayer } from '@/hooks/use-trace-player'
import { cn } from '@/lib/utils'

const LinkedListScene = dynamic(
  () =>
    import('@/components/labs/linked-list/linked-list-scene').then((mod) => mod.LinkedListScene),
  { ssr: false, loading: () => <StageLoading /> },
)

const INITIAL_STATE = initialLLState()

const DEFAULT_INPUTS: Record<LLOp, LLInput> = {
  insert: { value: '55', pos: '0' },
  delete: { value: '', pos: '0' },
  search: { value: '25', pos: '' },
}

const OP_ICONS = {
  insert: Plus,
  delete: Trash2,
  search: Search,
}

const LEGEND: { tone: Tone; label: string }[] = [
  { tone: 'compare', label: 'compare / badla link' },
  { tone: 'read', label: 'pointer yahan' },
  { tone: 'insert', label: 'naya node' },
  { tone: 'delete', label: 'delete' },
  { tone: 'found', label: 'mil gaya' },
]

function callLabel(op: LLOp, input: LLInput) {
  switch (op) {
    case 'insert':
      return `INSERT(${input.value.trim() || '?'}, ${input.pos.trim() || '?'})`
    case 'delete':
      return `DELETE(${input.pos.trim() || '?'})`
    case 'search':
      return `SEARCH(${input.value.trim() || '?'})`
  }
}

function LLFlatView({ step }: { step: LLStep }) {
  const { state, pointers, pending } = step
  const chain: string[] = []
  let cursor = state.head
  let guard = 0
  while (cursor && guard < LL_MAX_NODES + 2) {
    const node = state.nodes.find((candidate) => candidate.id === cursor)
    if (!node) break
    chain.push(String(node.value))
    cursor = state.next[cursor] ?? null
    guard += 1
  }

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-4">
      <p className="rounded-md border border-signal/40 bg-signal/10 px-2.5 py-1 font-mono text-[10px] tracking-wider text-signal uppercase">
        3D unavailable · 2D fallback
      </p>

      <div className="flex max-w-full flex-wrap items-center justify-center gap-2">
        {state.nodes.length === 0 && (
          <span className="rounded-lg border border-dashed border-line-strong px-3 py-2 font-mono text-[11px] text-faint">
            NULL
          </span>
        )}
        {state.nodes.map((node) => {
          const tone = step.marks[node.id] ?? 'idle'
          const tags = [
            state.head === node.id ? 'head' : null,
            pointers.prev === node.id ? 'prev' : null,
            pointers.curr === node.id ? 'curr' : null,
            pointers.temp === node.id ? 'temp' : null,
          ].filter(Boolean)
          return (
            <div key={node.id} className="flex w-14 flex-col items-center gap-1">
              <span className="h-3 font-mono text-[9px] text-primary">{tags.join(' ')}</span>
              <span
                className={cn(
                  'grid h-9 w-full place-items-center rounded-lg border font-mono text-[14px] font-semibold',
                  TONE_CLASS[tone],
                )}
              >
                {node.value}
              </span>
              <span className="font-mono text-[8px] text-faint">{hexAddress(node.address)}</span>
            </div>
          )
        })}
        {pending && (
          <div className="flex w-14 flex-col items-center gap-1">
            <span className="h-3 font-mono text-[9px] text-primary">naya</span>
            <span className="grid h-9 w-full place-items-center rounded-lg border border-dashed border-primary/60 bg-primary/10 font-mono text-[14px] font-semibold">
              {pending.value}
            </span>
            <span className="font-mono text-[8px] text-faint">pending</span>
          </div>
        )}
      </div>

      <p className="text-center font-mono text-[11px] text-muted-foreground">
        head → {chain.length > 0 ? `${chain.join(' → ')} → NULL` : 'NULL'}
      </p>
    </div>
  )
}

function NodeAnatomyCard() {
  return (
    <section className="rounded-2xl border border-line bg-surface/85 p-4 sm:p-5">
      <h2 className="font-mono text-[10px] tracking-[0.18em] text-faint uppercase">Node anatomy</h2>

      <div className="mt-3.5 flex items-center gap-1.5 font-mono text-[11px]">
        <span className="grid h-10 flex-1 place-items-center rounded-lg border border-primary/45 bg-primary/10 text-[12px] text-foreground">
          data
        </span>
        <span className="grid h-10 w-14 shrink-0 place-items-center rounded-lg border border-line-strong bg-surface-2 text-primary">
          next
        </span>
        <span aria-hidden="true" className="px-0.5 text-muted-foreground">
          →
        </span>
        <span className="grid h-10 w-14 shrink-0 place-items-center rounded-lg border border-dashed border-line-strong text-[10px] text-faint">
          NULL
        </span>
      </div>

      <p className="mt-3 text-[12.5px] leading-relaxed text-muted-foreground">
        Har node me do cheezein hoti hain: <span className="text-foreground">data</span> aur{' '}
        <span className="text-foreground">next</span> (agle node ka address). Last node ka next{' '}
        <span className="font-mono text-foreground">NULL</span> hota hai — yahin list khatam.
      </p>

      <ul className="mt-3 flex flex-col gap-2 border-t border-line pt-3 text-[12px] leading-relaxed text-muted-foreground">
        <li>
          <span className="font-mono text-primary">head</span> — pehla node; list ka entry point.
        </li>
        <li>
          <span className="font-mono text-violet">prev</span> — traversal me current se ek node
          peeche.
        </li>
        <li>
          <span className="font-mono text-blue">curr</span> — search me chalne wala pointer.
        </li>
        <li>
          <span className="font-mono text-destructive">temp</span> — delete hone wale node ko
          safe rakhne ke liye.
        </li>
      </ul>
    </section>
  )
}

export function LinkedListLab() {
  const player = useTracePlayer<LLState, LLStep, LLTrace>({
    initial: INITIAL_STATE,
    stepMs: 1500,
  })

  const [op, setOp] = useState<LLOp>('insert')
  const [inputs, setInputs] = useState<LLInput>(DEFAULT_INPUTS.insert)
  const [launchedCall, setLaunchedCall] = useState<string | null>(null)
  const [resetToken, setResetToken] = useState(0)

  const meta = LL_OP_META[op]
  const length = llLength(player.state)
  const step = player.currentStep ?? idleLLStep(op, player.state)

  const chooseOp = (next: LLOp) => {
    if (next === op) return
    player.clearTrace()
    setLaunchedCall(null)
    setOp(next)
    setInputs(DEFAULT_INPUTS[next])
  }

  const runOperation = (event?: FormEvent) => {
    event?.preventDefault()
    const trace = buildLLTrace(player.state, op, inputs)
    setLaunchedCall(callLabel(op, inputs))
    player.run(trace)
  }

  const handleReset = () => {
    player.reset()
    setLaunchedCall(null)
  }

  const needsValue = op !== 'delete'
  const needsPos = op !== 'search'
  const stageLabel = player.hasTrace ? (launchedCall ?? meta.codeTitle) : meta.codeTitle

  const hints: Record<LLOp, string> = {
    insert: `pos 0 = head par insert (sirf 2 pointer updates, O(1)). pos ${length} = tail par insert (pehle traverse karna padega, O(n)).`,
    delete: 'Head delete O(1) hai; beech ya tail ka node delete karne ke liye pehle us tak pahunchna padta hai.',
    search: 'Linked list me indexing nahi hoti — search head se shuru hoti hai aur curr pointer ek-ek node par aage badhta hai.',
  }

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <LabIntro
        eyebrow="3D Lab · Module 2 · Linked Representation"
        title="Singly Linked List 3D — pointer by pointer"
        description="Linked list me nodes memory me bikhre hote hain aur sirf pointers se jude hote hain. Yahan head, prev, curr aur temp pointers ko 3D me chalte dekho: node allocate hota hai, link judta hai, aur delete par link bypass ho jata hai."
        chips={[
          { label: 'Insert at head', value: 'O(1)' },
          { label: 'Insert at tail', value: 'O(n)' },
          { label: 'Delete at head', value: 'O(1)' },
          { label: 'Search', value: 'O(n)' },
          { label: 'Max nodes', value: `${LL_MAX_NODES}` },
        ]}
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Stage */}
        <section className="relative overflow-hidden rounded-2xl border border-line bg-surface/85 lg:col-span-8 lg:col-start-1 lg:row-start-1">
          <header className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-line px-4 py-3 sm:px-5">
            <span className="flex items-center gap-2">
              <span aria-hidden="true" className="live-dot size-1.5 rounded-full bg-primary" />
              <span className="font-mono text-[11px] tracking-[0.14em] text-muted-foreground">
                linkedlist.stage
              </span>
            </span>
            <span className="max-w-full truncate rounded-md border border-line-strong bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-primary">
              {stageLabel}
            </span>
            <span className="ml-auto flex items-center gap-3">
              <span className="hidden font-mono text-[10px] tracking-[0.12em] text-faint uppercase xl:inline">
                drag = rotate · scroll = zoom
              </span>
              <button
                type="button"
                onClick={() => setResetToken((token) => token + 1)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-background/60 px-2.5 py-1.5 font-mono text-[10px] tracking-wider text-muted-foreground uppercase transition-colors outline-none hover:border-primary/40 hover:text-primary focus-visible:ring-2 focus-visible:ring-primary/60"
              >
                <Maximize2 className="size-3.5" />
                Reset view
              </button>
            </span>
          </header>

          <div className="relative h-[360px] sm:h-[430px] lg:h-[450px]">
            <div className="lab-grid lab-glow absolute inset-0" />
            <div className="absolute inset-0 isolate">
              <Stage3D fallback={<LLFlatView step={step} />}>
                <LinkedListScene step={step} resetToken={resetToken} />
              </Stage3D>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-line p-3 sm:p-4 xl:flex-row xl:items-center xl:justify-between">
            <PlaybackBar
              playing={player.playing}
              hasTrace={player.hasTrace}
              index={player.index}
              totalSteps={player.totalSteps}
              atEnd={player.atEnd}
              speed={player.speed}
              onTogglePlay={player.togglePlay}
              onPrev={player.prev}
              onNext={player.next}
              onReset={handleReset}
              onJump={player.jumpTo}
              onSpeedChange={player.setSpeed}
            />
            <LabLegend items={LEGEND} className="xl:max-w-[280px] xl:justify-end" />
          </div>

          <StepNarration message={step.message} status={step.status} />
        </section>

        {/* Operation console */}
        <section className="rounded-2xl border border-line bg-surface/85 p-4 sm:p-5 lg:col-span-4 lg:col-start-9 lg:row-start-1 lg:self-start">
          <header className="flex items-center justify-between gap-3">
            <h2 className="font-mono text-[10px] tracking-[0.18em] text-faint uppercase">
              Run an operation
            </h2>
            <span className="rounded-md border border-line bg-background/60 px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
              nodes {length} / {LL_MAX_NODES}
            </span>
          </header>

          <div className="mt-4">
            <OpTabs
              ariaLabel="Linked list operation"
              value={op}
              onChange={chooseOp}
              options={LL_OP_ORDER.map((key) => ({
                value: key,
                label: LL_OP_META[key].label,
                icon: OP_ICONS[key],
              }))}
            />
          </div>

          <form onSubmit={runOperation} className="mt-4 flex flex-col gap-3.5">
            <div className={cn('grid gap-3', needsValue && needsPos ? 'grid-cols-2' : 'grid-cols-1')}>
              {needsValue && (
                <LabField
                  id="list-value"
                  label={op === 'search' ? 'Target value' : 'Value'}
                  hint={op === 'search' ? 'jise dhoondhna hai' : 'naye node ka data'}
                  value={inputs.value}
                  onChange={(value) => setInputs((current) => ({ ...current, value }))}
                  placeholder={op === 'search' ? '25' : '55'}
                />
              )}
              {needsPos && (
                <LabField
                  id="list-pos"
                  label="Position (pos)"
                  hint={
                    op === 'insert'
                      ? `valid: 0 se ${length} tak`
                      : `valid: 0 se ${Math.max(length - 1, 0)} tak`
                  }
                  value={inputs.pos}
                  onChange={(pos) => setInputs((current) => ({ ...current, pos }))}
                  placeholder="0"
                />
              )}
            </div>

            <p className="rounded-lg border border-line bg-background/50 px-3 py-2 text-[12px] leading-relaxed text-muted-foreground">
              {hints[op]}
            </p>

            <button
              type="submit"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 text-[14px] font-semibold text-primary-foreground shadow-[0_0_28px_-8px_rgba(41,226,255,0.85)] transition-[transform,background-color] outline-none hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-surface active:scale-[0.99]"
            >
              <Play className="size-4 fill-current" />
              {meta.runLabel}
            </button>
          </form>
        </section>

        {/* Pseudocode */}
        <PseudocodePanel
          title={meta.codeTitle}
          lines={meta.code}
          activeLine={player.hasTrace ? step.codeLine : null}
          className="lg:col-span-8 lg:col-start-1 lg:row-start-2"
          footer={
            <p className="text-[12px] leading-relaxed text-muted-foreground">
              Highlighted line = wahi statement jo current step me chal raha hai. Pointer arrows
              (head, prev, curr, temp) bilkul isi pseudocode ke variables hain.
            </p>
          }
        />

        {/* Side cards */}
        <div className="flex flex-col gap-4 lg:col-span-4 lg:col-start-9 lg:row-start-2">
          <ComplexityCard title={meta.codeTitle} meta={meta} />
          <NodeAnatomyCard />
        </div>
      </div>

      <p className="text-[12px] leading-relaxed text-faint">
        Note: demo me list ko MAX {LL_MAX_NODES} nodes tak rakha gaya hai taaki har pointer clearly
        dikhe. Real linked list me nodes heap memory se allocate hote hain (C me{' '}
        <code className="font-mono text-muted-foreground">malloc</code>, C++ me{' '}
        <code className="font-mono text-muted-foreground">new</code>) aur size dynamic hota hai.
      </p>
    </div>
  )
}
