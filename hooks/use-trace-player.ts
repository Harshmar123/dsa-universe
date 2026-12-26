'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

export const PLAYBACK_SPEEDS = [0.5, 1, 1.5, 2] as const
export type PlaybackSpeed = (typeof PLAYBACK_SPEEDS)[number]

type TraceWithSteps<S, T extends { state: S }> = {
  steps: T[]
}

/**
 * Drives a step-by-step visualization trace.
 *
 * - `base` is the last committed data state.
 * - A trace is a list of snapshots; the visible snapshot is `state`.
 * - Auto-play advances one snapshot at a time until the trace ends, then the
 *   final snapshot is committed to `base` so the next operation starts from it.
 */
export function useTracePlayer<S, T extends { state: S }, R extends TraceWithSteps<S, T>>(options: {
  initial: S
  stepMs?: number
}) {
  const { initial, stepMs = 1250 } = options

  const [base, setBase] = useState<S>(initial)
  const [trace, setTrace] = useState<R | null>(null)
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [speed, setSpeed] = useState<PlaybackSpeed>(1)

  const lastIndex = trace ? trace.steps.length - 1 : 0
  const currentStep = trace ? trace.steps[Math.min(index, lastIndex)] : null
  const state = currentStep ? currentStep.state : base

  // `run` needs the freshest visible state without re-creating its callback.
  const stateRef = useRef(state)
  stateRef.current = state

  useEffect(() => {
    if (!trace || !playing) return
    if (index >= lastIndex) {
      setPlaying(false)
      setBase(trace.steps[lastIndex].state)
      return
    }
    const timer = window.setTimeout(() => {
      setIndex((current) => Math.min(current + 1, lastIndex))
    }, stepMs / speed)
    return () => window.clearTimeout(timer)
  }, [trace, playing, index, lastIndex, speed, stepMs])

  /** Commit the visible snapshot as the new base and start a fresh trace. */
  const run = useCallback((next: R, autoplay = true) => {
    setBase(stateRef.current)
    setTrace(next)
    setIndex(0)
    setPlaying(autoplay && next.steps.length > 1)
  }, [])

  const play = useCallback(() => {
    if (!trace || lastIndex < 1) return
    if (index >= lastIndex) setIndex(0)
    setPlaying(true)
  }, [trace, lastIndex, index])

  const pause = useCallback(() => setPlaying(false), [])

  const togglePlay = useCallback(() => {
    if (playing) pause()
    else play()
  }, [playing, pause, play])

  const next = useCallback(() => {
    if (!trace) return
    setPlaying(false)
    setIndex((current) => Math.min(current + 1, lastIndex))
  }, [trace, lastIndex])

  const prev = useCallback(() => {
    if (!trace) return
    setPlaying(false)
    setIndex((current) => Math.max(current - 1, 0))
  }, [trace])

  const jumpTo = useCallback(
    (target: number) => {
      if (!trace) return
      setPlaying(false)
      setIndex(Math.min(Math.max(target, 0), lastIndex))
    },
    [trace, lastIndex],
  )

  const reset = useCallback(() => {
    setPlaying(false)
    setTrace(null)
    setIndex(0)
    setBase(initial)
  }, [initial])

  /** Stop the current trace but keep whatever is visible as the new base state. */
  const clearTrace = useCallback(() => {
    setPlaying(false)
    setBase(stateRef.current)
    setTrace(null)
    setIndex(0)
  }, [])

  return {
    state,
    trace,
    currentStep,
    index,
    lastIndex,
    totalSteps: trace ? trace.steps.length : 0,
    hasTrace: trace !== null,
    playing,
    speed,
    atEnd: !trace || index >= lastIndex,
    setSpeed,
    run,
    play,
    pause,
    togglePlay,
    next,
    prev,
    jumpTo,
    reset,
    clearTrace,
  }
}

export type TracePlayer<S, T extends { state: S }, R extends TraceWithSteps<S, T>> = ReturnType<
  typeof useTracePlayer<S, T, R>
>
