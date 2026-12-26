'use client'

import { Check, CircleCheck } from 'lucide-react'

import { useProgress } from '@/components/progress/progress-provider'
import { cn } from '@/lib/utils'

export function LessonCompleteButton({
  topicId,
  className,
}: {
  topicId: string
  className?: string
}) {
  const { hydrated, isComplete, toggleComplete } = useProgress()
  const complete = hydrated && isComplete(topicId)

  return (
    <button
      type="button"
      onClick={() => toggleComplete(topicId)}
      aria-pressed={complete}
      title={complete ? 'Click to mark this lesson as not complete' : undefined}
      className={cn(
        'inline-flex h-11 items-center justify-center gap-2 rounded-xl border px-4 text-[13.5px] font-semibold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary/60',
        complete
          ? 'border-primary/50 bg-primary/12 text-primary'
          : 'border-line-strong bg-surface-2 text-foreground hover:border-primary/45 hover:text-primary',
        className,
      )}
    >
      {complete ? <CircleCheck className="size-4" /> : <Check className="size-4" />}
      {complete ? 'Completed' : 'Mark as complete'}
    </button>
  )
}
