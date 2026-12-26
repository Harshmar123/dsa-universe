'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

type QuizScore = {
  correct: number
  total: number
  attemptedAt: number
}

type ProgressState = {
  completed: string[]
  quiz: Record<string, QuizScore>
}

type ProgressContextValue = {
  hydrated: boolean
  completed: string[]
  quiz: Record<string, QuizScore>
  isComplete: (topicId: string) => boolean
  toggleComplete: (topicId: string) => void
  saveQuizScore: (topicId: string, correct: number, total: number) => void
  resetProgress: () => void
}

const STORAGE_KEY = 'dsa-universe.progress.v1'
const EMPTY_PROGRESS: ProgressState = { completed: [], quiz: {} }

const ProgressContext = createContext<ProgressContextValue | null>(null)

function readProgress(): ProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return EMPTY_PROGRESS
    const parsed = JSON.parse(raw) as Partial<ProgressState>
    const completed = Array.isArray(parsed.completed)
      ? parsed.completed.filter((id): id is string => typeof id === 'string')
      : []
    const quiz =
      parsed.quiz && typeof parsed.quiz === 'object'
        ? (parsed.quiz as Record<string, QuizScore>)
        : {}
    return { completed: Array.from(new Set(completed)), quiz }
  } catch {
    return EMPTY_PROGRESS
  }
}

function writeProgress(state: ProgressState) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Storage can be blocked (private mode, quota); progress then lives for this session only.
  }
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<ProgressState>(EMPTY_PROGRESS)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    setProgress(readProgress())
    setHydrated(true)

    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) setProgress(readProgress())
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  useEffect(() => {
    if (hydrated) writeProgress(progress)
  }, [progress, hydrated])

  const isComplete = useCallback(
    (topicId: string) => progress.completed.includes(topicId),
    [progress.completed],
  )

  const toggleComplete = useCallback((topicId: string) => {
    setProgress((current) => {
      const done = current.completed.includes(topicId)
      return {
        ...current,
        completed: done
          ? current.completed.filter((id) => id !== topicId)
          : [...current.completed, topicId],
      }
    })
  }, [])

  const saveQuizScore = useCallback((topicId: string, correct: number, total: number) => {
    setProgress((current) => {
      const previous = current.quiz[topicId]
      const best = previous && previous.correct > correct ? previous : { correct, total }
      return {
        ...current,
        quiz: {
          ...current.quiz,
          [topicId]: { ...best, attemptedAt: Date.now() },
        },
      }
    })
  }, [])

  const resetProgress = useCallback(() => {
    setProgress(EMPTY_PROGRESS)
  }, [])

  const value = useMemo<ProgressContextValue>(
    () => ({
      hydrated,
      completed: progress.completed,
      quiz: progress.quiz,
      isComplete,
      toggleComplete,
      saveQuizScore,
      resetProgress,
    }),
    [hydrated, progress, isComplete, toggleComplete, saveQuizScore, resetProgress],
  )

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgress() {
  const context = useContext(ProgressContext)
  if (!context) {
    throw new Error('useProgress must be used inside <ProgressProvider>')
  }
  return context
}
