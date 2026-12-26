'use client'

import { ArrowRight, BookOpen, CircleCheck } from 'lucide-react'
import Link from 'next/link'

import { useProgress } from '@/components/progress/progress-provider'

const TOPIC_ID = 'data-and-information'

export function LessonStrip() {
  const { hydrated, isComplete, quiz } = useProgress()
  const complete = hydrated && isComplete(TOPIC_ID)
  const score = hydrated ? quiz[TOPIC_ID] : undefined

  return (
    <section
      aria-labelledby="lesson-01-title"
      className="overflow-hidden rounded-2xl border border-line bg-surface/85"
    >
      <div className="grid gap-8 p-5 sm:p-7 lg:grid-cols-12 lg:items-center lg:gap-10">
        <div className="flex flex-col gap-3.5 lg:col-span-7">
          <p className="font-mono text-[11px] tracking-[0.2em] text-primary uppercase">
            Lesson 01 · Module 1 · Introduction
          </p>
          <h2
            id="lesson-01-title"
            className="text-balance text-2xl font-bold tracking-tight text-foreground sm:text-[28px]"
          >
            Data aur Information — kya farak hai?
          </h2>
          <p className="text-pretty text-[14px] leading-relaxed text-muted-foreground">
            Register ke numbers (72, 81, 90) sirf data hain. Jab wahi numbers class average 81 bana
            dein, tab woh information ban jaate hain. Isi farak par poora Module 1 khada hai.
          </p>
          <ul className="flex flex-col gap-2 text-[13.5px] leading-relaxed text-foreground/85">
            <li className="flex gap-2.5">
              <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
              Data = raw facts, Information = processed aur meaningful output
            </li>
            <li className="flex gap-2.5">
              <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
              Data processing cycle: Input → Processing → Output (interactive demo ke saath)
            </li>
            <li className="flex gap-2.5">
              <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
              2-mark aur 5-mark model answers + 4 MCQ self-check
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-3.5 rounded-xl border border-line bg-background/60 p-4 sm:p-5 lg:col-span-5">
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-[10px] tracking-[0.16em] text-faint uppercase">
              Your status
            </span>
            {complete ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 px-2.5 py-1 text-[11.5px] font-medium text-primary">
                <CircleCheck className="size-3.5" />
                Complete
              </span>
            ) : (
              <span className="rounded-full border border-line bg-surface-2 px-2.5 py-1 text-[11.5px] text-muted-foreground">
                Not started
              </span>
            )}
          </div>
          <p className="text-[12.5px] leading-relaxed text-muted-foreground">
            {score
              ? `Quiz best score: ${score.correct}/${score.total} correct. Lesson complete mark hai — revise karna ho toh dobara padho.`
              : 'Interactive data-processing demo, exam corner aur MCQ quiz — sab ek hi page par.'}
          </p>
          <Link
            href="/learn/data-and-information"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-[14px] font-semibold text-primary-foreground transition-colors outline-none hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <BookOpen className="size-4" />
            {complete ? 'Lesson dobara padho' : 'Lesson padho'}
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
