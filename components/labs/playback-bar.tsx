'use client'

import { Pause, Play, RotateCcw, StepBack, StepForward } from 'lucide-react'

import { PLAYBACK_SPEEDS, type PlaybackSpeed } from '@/hooks/use-trace-player'
import { cn } from '@/lib/utils'

type PlaybackBarProps = {
  playing: boolean
  hasTrace: boolean
  index: number
  totalSteps: number
  atEnd: boolean
  speed: PlaybackSpeed
  onTogglePlay: () => void
  onPrev: () => void
  onNext: () => void
  onReset: () => void
  onJump: (index: number) => void
  onSpeedChange: (speed: PlaybackSpeed) => void
}

const iconButton =
  'grid size-9 place-items-center rounded-lg border border-line bg-surface-2/80 text-muted-foreground transition-colors outline-none hover:border-primary/45 hover:text-primary focus-visible:ring-2 focus-visible:ring-primary/60 disabled:pointer-events-none disabled:opacity-40'

export function PlaybackBar({
  playing,
  hasTrace,
  index,
  totalSteps,
  atEnd,
  speed,
  onTogglePlay,
  onPrev,
  onNext,
  onReset,
  onJump,
  onSpeedChange,
}: PlaybackBarProps) {
  const busy = hasTrace && totalSteps > 0
  const playLabel = playing ? 'Pause animation' : atEnd && busy ? 'Replay from start' : 'Play animation'

  return (
    <div className="flex flex-wrap items-center gap-2.5 rounded-xl border border-line bg-background/80 px-2.5 py-2 backdrop-blur-md">
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={onReset}
          aria-label="Reset visualization to the initial example"
          title="Reset"
          className={iconButton}
        >
          <RotateCcw className="size-4" />
        </button>
        <button
          type="button"
          onClick={onPrev}
          disabled={!busy || index === 0}
          aria-label="Previous step"
          title="Previous step"
          className={iconButton}
        >
          <StepBack className="size-4" />
        </button>
        <button
          type="button"
          onClick={onTogglePlay}
          disabled={!busy || totalSteps < 2}
          aria-label={playLabel}
          title={playLabel}
          className="grid size-10 place-items-center rounded-lg bg-primary text-primary-foreground shadow-[0_0_24px_-6px_rgba(41,226,255,0.8)] transition-transform outline-none hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-primary/60 active:scale-95 disabled:pointer-events-none disabled:opacity-40 disabled:shadow-none"
        >
          {playing ? (
            <Pause className="size-[18px] fill-current" />
          ) : (
            <Play className="size-[18px] translate-x-px fill-current" />
          )}
        </button>
        <button
          type="button"
          onClick={onNext}
          disabled={!busy || index >= totalSteps - 1}
          aria-label="Next step"
          title="Next step"
          className={iconButton}
        >
          <StepForward className="size-4" />
        </button>
      </div>

      <div className="min-w-0 flex-1 basis-40">
        {busy ? (
          <>
            <div className="flex items-center gap-1" role="group" aria-label="Trace steps">
              {Array.from({ length: totalSteps }, (_, stepIndex) => {
                const passed = stepIndex <= index
                const current = stepIndex === index
                return (
                  <button
                    key={stepIndex}
                    type="button"
                    onClick={() => onJump(stepIndex)}
                    aria-label={`Go to step ${stepIndex + 1} of ${totalSteps}`}
                    aria-current={current ? 'step' : undefined}
                    title={`Step ${stepIndex + 1}`}
                    className={cn(
                      'h-2 flex-1 rounded-full transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary/70',
                      passed ? 'bg-primary' : 'bg-line-strong/70 hover:bg-line-strong',
                      current && 'bg-primary shadow-[0_0_12px_rgba(41,226,255,0.85)]',
                    )}
                  />
                )
              })}
            </div>
            <p className="mt-1.5 font-mono text-[10.5px] tracking-[0.08em] text-muted-foreground">
              STEP {index + 1} / {totalSteps}
              <span className="ml-2 text-faint">
                {playing ? '· playing' : atEnd ? '· trace complete' : '· paused'}
              </span>
            </p>
          </>
        ) : (
          <p className="font-mono text-[10.5px] tracking-[0.08em] text-faint">
            KOI TRACE NAHI — OPERATION RUN KARO
          </p>
        )}
      </div>

      <div
        className="flex items-center gap-0.5 rounded-lg border border-line bg-surface-2/70 p-0.5"
        role="group"
        aria-label="Playback speed"
      >
        {PLAYBACK_SPEEDS.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onSpeedChange(option)}
            aria-pressed={speed === option}
            className={cn(
              'rounded-md px-2 py-1 font-mono text-[10.5px] text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary/60',
              speed === option && 'bg-primary/15 text-primary',
            )}
          >
            {option}×
          </button>
        ))}
      </div>
    </div>
  )
}
