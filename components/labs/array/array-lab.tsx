'use client'

import { Maximize2, Pencil, Play, Plus, Search, Trash2 } from 'lucide-react'
import dynamic from 'next/dynamic'
import { useState, type FormEvent } from 'react'

import {
  ARRAY_CAPACITY,
  ARRAY_OP_META,
  ARRAY_OP_ORDER,
  addressOf,
  arraySize,
  buildArrayTrace,
  idleArrayStep,
  initialArrayState,
  type ArrayInput,
  type ArrayOp,
  type ArrayStep,
  type ArrayTrace,
  type Tone,
} from '@/components/labs/array/array-trace'
import {
  ComplexityCard,
  LabField,
  LabIntro,
  LabLegend,
  OpTabs,
  StepNarration,
} from '@/components/labs/lab-ui'
import { PlaybackBar } from '@/components/labs/playback-bar'
import { PseudocodePanel } from '@/components/labs/pseudocode-panel'
import { Stage3D, StageLoading } from '@/components/labs/stage-3d'
import { TONE_CLASS } from '@/components/labs/tones'
import { useTracePlayer } from '@/hooks/use-trace-player'
import { cn } from '@/lib/utils'

const ArrayScene = dynamic(
  () => import('@/components/labs/array/array-scene').then((mod) => mod.ArrayScene),
  { ssr: false, loading: () => <StageLoading /> },
)

const INITIAL_STATE = initialArrayState()

const DEFAULT_INPUTS: Record<ArrayOp, ArrayInput> = {
  insert: { value: '41', pos: '2' },
  delete: { value: '', pos: '1' },
  update: { value: '99', pos: '2' },
  search: { value: '48', pos: '' },
}

const OP_ICONS = {
  insert: Plus,
  delete: Trash2,
  update: Pencil,
  search: Search,
}

const LEGEND: { tone: Tone; label: string }[] = [
  { tone: 'compare', label: 'check' },
  { tone: 'source', label: 'copy from' },
  { tone: 'target', label: 'copy to' },
  { tone: 'insert', label: 'new value' },
  { tone: 'found', label: 'found' },
  { tone: 'delete', label: 'delete' },
]

function callLabel(op: ArrayOp, input: ArrayInput) {
  switch (op) {
    case 'insert':
      return `INSERT(${input.value.trim() || '?'}, ${input.pos.trim() || '?'})`
    case 'delete':
      return `DELETE(${input.pos.trim() || '?'})`
    case 'update':
      return `UPDATE(${input.pos.trim() || '?'}, ${input.value.trim() || '?'})`
    case 'search':
      return `SEARCH(${input.value.trim() || '?'})`
  }
}

function ArrayFlatView({ step }: { step: ArrayStep }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-4">
      <p className="rounded-md border border-signal/40 bg-signal/10 px-2.5 py-1 font-mono text-[10px] tracking-wider text-signal uppercase">
        3D unavailable · 2D fallback
      </p>
      <div className="flex flex-wrap items-stretch justify-center gap-1.5">
        {step.state.slots.map((value, index) => {
          const tone = step.marks[index] ?? (value === null ? 'empty' : 'idle')
          return (
            <div
              key={index}
              className={cn(
                'flex w-11 flex-col items-center rounded-lg border px-1 py-1.5 sm:w-12',
                TONE_CLASS[tone],
              )}
            >
              <span className="font-mono text-[9px] text-faint">a[{index}]</span>
              <span className="font-mono text-[14px] font-semibold">{value ?? '·'}</span>
              <span className="font-mono text-[8px] text-faint">{addressOf(index)}</span>
            </div>
          )
        })}
      </div>
      <p className="text-center font-mono text-[11px] text-muted-foreground">
        {step.pointer ? `${step.pointer.label} → a[${step.pointer.index}] = ${step.state.slots[step.pointer.index] ?? 'empty'}` : 'koi active pointer nahi'}
      </p>
    </div>
  )
}

function MemoryMathCard({ pointerIndex }: { pointerIndex: number | null }) {
  const index = Math.min(pointerIndex ?? 0, ARRAY_CAPACITY - 1)
  return (
    <section className="rounded-2xl border border-line bg-surface/85 p-4 sm:p-5">
      <header className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <h2 className="font-mono text-[10px] tracking-[0.18em] text-faint uppercase">
          Memory math
        </h2>
        <span className="rounded-md border border-line bg-background/60 px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
          int = 4 bytes
        </span>
      </header>

      <p className="mt-3.5 rounded-xl border border-line bg-background/70 px-3.5 py-3 text-center font-mono text-[12.5px] text-foreground">
        addr(a[i]) = <span className="text-primary">0x1000</span> + 4 × i
      </p>

      <dl className="mt-3.5 flex flex-col gap-1.5 text-[12px]">
        <div className="flex items-baseline justify-between gap-3">
          <dt className="text-muted-foreground">a[{index}] ka address</dt>
          <dd className="font-mono text-primary">
            0x1000 + 4 × {index} = {addressOf(index)}
          </dd>
        </div>
        <div className="flex items-baseline justify-between gap-3">
          <dt className="text-muted-foreground">a[{ARRAY_CAPACITY - 1}] (last slot)</dt>
          <dd className="font-mono text-foreground">{addressOf(ARRAY_CAPACITY - 1)}</dd>
        </div>
      </dl>

      <p className="mt-3 border-t border-line pt-3 text-[12.5px] leading-relaxed text-muted-foreground">
        Isi liye index se access O(1) hota hai: base address me 4 × i jodte hi slot mil jaata
        hai — poora array traverse nahi karna padta.
      </p>
    </section>
  )
}

export function ArrayLab() {
  const player = useTracePlayer<ReturnType<typeof initialArrayState>, ArrayStep, ArrayTrace>({
    initial: INITIAL_STATE,
    stepMs: 1400,
  })

  const [op, setOp] = useState<ArrayOp>('insert')
  const [inputs, setInputs] = useState<ArrayInput>(DEFAULT_INPUTS.insert)
  const [launchedCall, setLaunchedCall] = useState<string | null>(null)
  const [resetToken, setResetToken] = useState(0)

  const meta = ARRAY_OP_META[op]
  const size = arraySize(player.state)
  const step = player.currentStep ?? idleArrayStep(op, player.state)
  const pointerIndex = step.pointer ? step.pointer.index : null

  const chooseOp = (next: ArrayOp) => {
    if (next === op) return
    player.clearTrace()
    setLaunchedCall(null)
    setOp(next)
    setInputs(DEFAULT_INPUTS[next])
  }

  const runOperation = (event?: FormEvent) => {
    event?.preventDefault()
    const trace = buildArrayTrace(player.state, op, inputs)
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

  const hints: Record<ArrayOp, string> = {
    insert: `pos = size (${size}) daalne se element end me append hoga — koi shift nahi, O(1).`,
    delete: 'Jis slot ka element delete hoga, uske right wale sab ek-ek slot left shift honge.',
    update: 'Update me sirf ek memory write hota hai — array ka size aur order nahi badalta.',
    search: 'Array sorted ho ya na ho — linear search hamesha index 0 se ek-ek compare karti hai.',
  }

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <LabIntro
        eyebrow="3D Lab · Module 2 · Non-Restricted Linear Data Structure"
        title="Array 3D — contiguous memory, live"
        description="Array ek hi contiguous memory block hai jisme har slot ka fixed address hota hai. Yahan aap insert, delete, update aur search chala kar dekhenge ki values memory me kaise shift hoti hain, aur address formula se O(1) access kaise banta hai."
        chips={[
          { label: 'Access', value: 'O(1)' },
          { label: 'Search', value: 'O(n)' },
          { label: 'Insert', value: 'O(n)' },
          { label: 'Delete', value: 'O(n)' },
          { label: 'Capacity', value: `MAX ${ARRAY_CAPACITY}` },
        ]}
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Stage */}
        <section className="relative overflow-hidden rounded-2xl border border-line bg-surface/85 lg:col-span-8 lg:col-start-1 lg:row-start-1">
          <header className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-line px-4 py-3 sm:px-5">
            <span className="flex items-center gap-2">
              <span aria-hidden="true" className="live-dot size-1.5 rounded-full bg-primary" />
              <span className="font-mono text-[11px] tracking-[0.14em] text-muted-foreground">
                array.stage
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

          <div className="relative h-[340px] sm:h-[420px] lg:h-[440px]">
            <div className="lab-grid lab-glow absolute inset-0" />
            <div className="absolute inset-0 isolate">
              <Stage3D fallback={<ArrayFlatView step={step} />}>
                <ArrayScene step={step} resetToken={resetToken} />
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
            <LabLegend items={LEGEND} className="xl:max-w-[260px] xl:justify-end" />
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
              size {size} / {ARRAY_CAPACITY}
            </span>
          </header>

          <div className="mt-4">
            <OpTabs
              ariaLabel="Array operation"
              value={op}
              onChange={chooseOp}
              options={ARRAY_OP_ORDER.map((key) => ({
                value: key,
                label: ARRAY_OP_META[key].label,
                icon: OP_ICONS[key],
              }))}
            />
          </div>

          <form onSubmit={runOperation} className="mt-4 flex flex-col gap-3.5">
            <div className={cn('grid gap-3', needsValue && needsPos ? 'grid-cols-2' : 'grid-cols-1')}>
              {needsValue && (
                <LabField
                  id="array-value"
                  label="Value"
                  hint="pura integer, jaise 42"
                  value={inputs.value}
                  onChange={(value) => setInputs((current) => ({ ...current, value }))}
                  placeholder="41"
                />
              )}
              {needsPos && (
                <LabField
                  id="array-pos"
                  label="Position (pos)"
                  hint={
                    op === 'insert'
                      ? `valid: 0 se ${size} tak`
                      : `valid: 0 se ${Math.max(size - 1, 0)} tak`
                  }
                  value={inputs.pos}
                  onChange={(pos) => setInputs((current) => ({ ...current, pos }))}
                  placeholder={op === 'insert' ? '2' : '1'}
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
              Highlighted line = wahi statement jo current step me execute ho raha hai. Playback ke
              saath line badalti hai, isliye code aur animation ek hi algorithm se chalte hain.
            </p>
          }
        />

        {/* Side cards */}
        <div className="flex flex-col gap-4 lg:col-span-4 lg:col-start-9 lg:row-start-2">
          <ComplexityCard title={meta.codeTitle} meta={meta} />
          <MemoryMathCard pointerIndex={pointerIndex} />
        </div>
      </div>

      <p className="text-[12px] leading-relaxed text-faint">
        Note: yahan array ka capacity MAX {ARRAY_CAPACITY} rakha gaya hai taaki har cell clearly
        dikhe. Real C array me capacity compile time par fix hoti hai, aur usi ke hisaab se
        OVERFLOW / UNDERFLOW ke guards lagte hain.
      </p>
    </div>
  )
}
