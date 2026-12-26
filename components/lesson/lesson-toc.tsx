'use client'

import { CircleCheck } from 'lucide-react'

import { useProgress } from '@/components/progress/progress-provider'

export const LESSON_SECTIONS = [
  { id: 'prerequisites', step: '01', label: 'Prerequisites' },
  { id: 'basics', step: '02', label: 'Zero se samjho' },
  { id: 'demo', step: '03', label: 'Interactive demo' },
  { id: 'definitions', step: '04', label: 'Formal definitions' },
  { id: 'difference', step: '05', label: 'Data vs Information' },
  { id: 'cycle', step: '06', label: 'Processing cycle' },
  { id: 'dry-run', step: '07', label: 'Dry run' },
  { id: 'exam-corner', step: '08', label: 'Exam corner' },
  { id: 'quiz', step: '09', label: 'Self-check quiz' },
] as const

const TOPIC_ID = 'data-and-information'

export function LessonToc() {
  const { hydrated, isComplete, quiz } = useProgress()
  const complete = hydrated && isComplete(TOPIC_ID)
  const score = hydrated ? quiz[TOPIC_ID] : undefined

  return (
    <aside className="hidden lg:col-span-3 lg:block">
      <div className="sticky top-[84px] flex flex-col gap-5 rounded-2xl border border-line bg-surface/70 p-5">
        <div className="flex flex-col gap-1">
          <p className="font-mono text-[10px] tracking-[0.18em] text-faint uppercase">
            Lesson 01 · Contents
          </p>
          <p className="text-[13px] text-muted-foreground">9 sections · 4 MCQs</p>
        </div>

        <nav aria-label="Lesson sections">
          <ol className="flex flex-col gap-0.5">
            {LESSON_SECTIONS.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="flex items-baseline gap-2.5 rounded-lg px-2 py-1.5 text-[13px] text-muted-foreground transition-colors outline-none hover:bg-surface-2 hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary/60"
                >
                  <span className="font-mono text-[10.5px] text-faint">{section.step}</span>
                  {section.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="flex flex-col gap-2 border-t border-line pt-4 text-[12.5px]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-muted-foreground">Lesson status</span>
            {complete ? (
              <span className="inline-flex items-center gap-1 font-medium text-primary">
                <CircleCheck className="size-3.5" />
                Complete
              </span>
            ) : (
              <span className="text-faint">Not started</span>
            )}
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-muted-foreground">Quiz best score</span>
            <span className="font-mono text-foreground">
              {score ? `${score.correct} / ${score.total}` : '—'}
            </span>
          </div>
        </div>
      </div>
    </aside>
  )
}
