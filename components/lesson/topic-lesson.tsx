'use client'

import { ArrowLeft, ArrowRight, BookOpenCheck, CircleHelp, Code2, RotateCcw } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

import { LessonCompleteButton } from '@/components/lesson/lesson-complete-button'
import { TopicVisualLab } from '@/components/visualization/topic-visual-lab'
import { getCppExample } from '@/lib/cpp-examples'
import type { TopicGuide } from '@/lib/topic-guides'
import { topicSlug } from '@/lib/curriculum'

function topicHref(title: string, href?: string) {
  return href ?? `/learn/${topicSlug(title)}`
}

export function TopicLesson({ guide }: { guide: TopicGuide }) {
  const [step, setStep] = useState(0)
  const previousHref = guide.previous ? topicHref(guide.previous.title, guide.previous.href) : null
  const nextHref = guide.next ? topicHref(guide.next.title, guide.next.href) : null
  const title = guide.topic.title
  const cppExample = getCppExample(guide.topicId)

  return (
    <div className="mx-auto w-full max-w-[1240px] px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
      <article className="mx-auto flex max-w-[980px] flex-col gap-5">
        <header className="rounded-2xl border border-line bg-surface/85 p-5 sm:p-8">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] tracking-[0.16em] text-faint uppercase">
            <span>{guide.module.code} · {guide.module.title}</span>
            <span aria-hidden="true">/</span>
            <span>Topic {String(guide.topicIndex + 1).padStart(2, '0')} of {guide.module.topics.length}</span>
            <span aria-hidden="true">/</span>
            <span className="text-primary">FOUNDATIONS → ADVANCED</span>
          </div>
          <h1 className="mt-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-[42px] sm:leading-[1.08]">
            {title}
          </h1>
          <p className="mt-3 max-w-3xl text-[14.5px] leading-relaxed text-muted-foreground">
            {guide.concept}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="rounded-lg border border-line bg-background/60 px-2.5 py-1.5 text-[11.5px] text-muted-foreground">
              Hinglish explanation
            </span>
            <span className="rounded-lg border border-line bg-background/60 px-2.5 py-1.5 text-[11.5px] text-muted-foreground">
              Worked example
            </span>
            <span className="rounded-lg border border-line bg-background/60 px-2.5 py-1.5 text-[11.5px] text-muted-foreground">
              Exam focus
            </span>
            <LessonCompleteButton topicId={guide.topicId} className="ml-0 sm:ml-auto" />
          </div>
        </header>

        <TopicVisualLab title={title} steps={guide.steps} />

        {cppExample && (
          <section
            aria-labelledby="cpp-example-title"
            className="overflow-hidden rounded-2xl border border-primary/25 bg-surface/80"
          >
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line p-5 sm:p-6">
              <div>
                <h2 id="cpp-example-title" className="flex items-center gap-2.5 text-[15px] font-semibold text-foreground">
                  <Code2 className="size-4 text-signal" />
                  C++17 implementation
                </h2>
                <p className="mt-1 text-[12px] text-muted-foreground">{cppExample.title}</p>
              </div>
              <span className="rounded-full border border-signal/30 bg-signal/10 px-2.5 py-1 font-mono text-[9px] tracking-[0.12em] text-signal uppercase">
                Algorithm code
              </span>
            </div>
            <div className="grid gap-4 p-4 sm:p-5 lg:grid-cols-[minmax(0,0.65fr)_minmax(0,1.35fr)]">
              <div className="min-w-0">
                <p className="font-mono text-[10px] tracking-[0.12em] text-faint uppercase">
                  Required headers
                </p>
                <pre className="mt-2 overflow-x-auto rounded-xl border border-line bg-[#050914] p-3 text-[11px] leading-relaxed text-blue-200">
                  <code>{cppExample.headers}</code>
                </pre>
                <p className="mt-3 text-[12px] leading-relaxed text-muted-foreground">
                  {cppExample.note}
                </p>
                <p className="mt-3 rounded-lg border border-signal/20 bg-signal/5 px-3 py-2 font-mono text-[10px] leading-relaxed text-signal">
                  {cppExample.complexity}
                </p>
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[10px] tracking-[0.12em] text-faint uppercase">
                  Implementation
                </p>
                <pre className="mt-2 max-h-[560px] overflow-auto rounded-xl border border-line bg-[#050914] p-4 text-[11px] leading-relaxed text-slate-100 sm:text-[12px]">
                  <code>{cppExample.code}</code>
                </pre>
              </div>
            </div>
          </section>
        )}

        <section
          aria-labelledby="walkthrough-title"
          className="overflow-hidden rounded-2xl border border-line bg-surface/80"
        >
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line p-5 sm:p-6">
            <div>
              <p className="font-mono text-[10px] tracking-[0.16em] text-primary uppercase">
                Guided walkthrough · {String(step + 1).padStart(2, '0')} / 03
              </p>
              <h2 id="walkthrough-title" className="mt-2 text-xl font-semibold text-foreground">
                {['Understand the idea', 'Follow the example', 'Prepare the exam answer'][step]}
              </h2>
            </div>
            <div className="flex items-center gap-1.5" aria-label="Walkthrough progress">
              {guide.steps.map((_, index) => (
                <span
                  key={index}
                  className={`h-1.5 w-8 rounded-full ${index <= step ? 'bg-primary' : 'bg-line-strong'}`}
                />
              ))}
            </div>
          </div>

          <div className="lab-grid lab-glow min-h-[250px] p-5 sm:p-8">
            <div className="mx-auto flex min-h-[215px] max-w-3xl flex-col justify-center">
              {step === 0 ? (
                <div className="rounded-2xl border border-primary/30 bg-background/85 p-5 sm:p-7">
                  <span className="font-mono text-[10px] tracking-[0.16em] text-primary uppercase">
                    Core idea
                  </span>
                  <p className="mt-3 text-pretty text-lg leading-relaxed text-foreground sm:text-xl">
                    {guide.concept}
                  </p>
                </div>
              ) : step === 1 ? (
                <div className="flex flex-col items-center gap-3 sm:flex-row">
                  {guide.example.split(' → ').map((part, index, parts) => (
                    <div key={`${index}-${part}`} className="flex items-center gap-3">
                      <div className="max-w-[300px] rounded-xl border border-line-strong bg-background/90 px-4 py-3 text-center font-mono text-[13px] leading-relaxed text-foreground shadow-lg">
                        {part}
                      </div>
                      {index < parts.length - 1 && (
                        <ArrowRight className="hidden size-4 shrink-0 text-primary sm:block" aria-hidden="true" />
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-line bg-background/85 p-4">
                    <p className="font-mono text-[10px] tracking-[0.14em] text-primary uppercase">
                      Exam focus
                    </p>
                    <p className="mt-2 text-[14px] leading-relaxed text-foreground/90">{guide.examFocus}</p>
                  </div>
                  <div className="rounded-xl border border-line bg-background/85 p-4">
                    <p className="font-mono text-[10px] tracking-[0.14em] text-primary uppercase">
                      Complexity / property
                    </p>
                    <p className="mt-2 text-[14px] leading-relaxed text-foreground/90">{guide.complexity}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-line p-4 sm:px-6">
            <button
              type="button"
              onClick={() => setStep((current) => Math.max(0, current - 1))}
              disabled={step === 0}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-line-strong bg-background/60 px-3.5 text-[13px] font-medium text-foreground transition-colors hover:border-primary/45 hover:text-primary focus-visible:ring-2 focus-visible:ring-primary/60 disabled:pointer-events-none disabled:opacity-40"
            >
              <ArrowLeft className="size-4" />
              Previous step
            </button>
            <button
              type="button"
              onClick={() => setStep((current) => (current + 1) % guide.steps.length)}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-[13px] font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-primary/60"
            >
              {step === guide.steps.length - 1 ? 'Start again' : 'Next step'}
              {step === guide.steps.length - 1 ? (
                <RotateCcw className="size-3.5" />
              ) : (
                <ArrowRight className="size-4" />
              )}
            </button>
          </div>
        </section>

        <section className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-line bg-surface/75 p-5 sm:p-6">
            <div className="flex items-center gap-2.5">
              <BookOpenCheck className="size-4 text-primary" />
              <h2 className="text-[15px] font-semibold text-foreground">Exam-ready notes</h2>
            </div>
            <p className="mt-3 text-[13.5px] leading-relaxed text-muted-foreground">{guide.examFocus}</p>
            <div className="mt-4 rounded-xl border border-line bg-background/55 p-3.5">
              <p className="font-mono text-[10px] tracking-[0.14em] text-faint uppercase">Key example</p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-foreground/90">{guide.example}</p>
            </div>
          </div>

          <details className="group rounded-2xl border border-line bg-surface/75 p-5 sm:p-6">
            <summary className="flex cursor-pointer list-none items-center gap-2.5 text-[15px] font-semibold text-foreground outline-none focus-visible:ring-2 focus-visible:ring-primary/60">
              <CircleHelp className="size-4 text-primary" />
              Self-check · model answer
              <span className="ml-auto font-mono text-[10px] text-faint group-open:hidden">REVEAL</span>
              <span className="ml-auto hidden font-mono text-[10px] text-faint group-open:inline">HIDE</span>
            </summary>
            <div className="mt-4 border-t border-line pt-4">
              <p className="text-[12px] leading-relaxed text-muted-foreground">
                In your own words, define <span className="font-medium text-foreground">{title}</span>,
                describe its key property, and use a small example. Compare its time/space trade-off
                where applicable.
              </p>
              <p className="mt-3 rounded-xl border border-primary/25 bg-primary/5 p-3.5 text-[13px] leading-relaxed text-foreground/90">
                <span className="font-semibold text-primary">Model points: </span>
                {guide.concept} {guide.examFocus} Example: {guide.example}
              </p>
            </div>
          </details>
        </section>

        <section className="rounded-2xl border border-primary/25 bg-primary/5 p-5 sm:p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-[16px] font-semibold text-foreground">Correctness proof lens</h2>
            <span className="font-mono text-[10px] tracking-[0.14em] text-primary uppercase">
              Precondition · invariant · termination · postcondition
            </span>
          </div>
          <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">
            Proof sketch ke liye Hoare-style contract {`{P} program {Q}`} likho. Example dena
            intuition deta hai; correctness ke liye har legal execution ka argument chahiye.
          </p>
          <ol className="mt-4 grid gap-2 sm:grid-cols-2">
            {[
              ['P · Precondition', guide.precondition],
              ['I · Loop / structure invariant', guide.invariant],
              ['V · Termination variant', guide.variant],
              ['Q · Postcondition', guide.postcondition],
            ].map(([label, content]) => (
              <li key={label} className="rounded-xl border border-line bg-background/80 p-3.5">
                <p className="font-mono text-[10px] tracking-[0.12em] text-primary uppercase">{label}</p>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-foreground/90">{content}</p>
              </li>
            ))}
          </ol>
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-t border-line pt-3 text-[11.5px]">
            <a href="https://www.cse.iitb.ac.in/~akg/invgen/index.html" target="_blank" rel="noreferrer" className="text-primary underline-offset-4 hover:underline">
              InvGen · invariant generation
            </a>
            <a href="https://github.com/divyeshunadkat/VAJRA" target="_blank" rel="noreferrer" className="text-primary underline-offset-4 hover:underline">
              VAJRA · program verification
            </a>
            <a href="https://iiit-notebook.github.io/courses/cs1.201.html" target="_blank" rel="noreferrer" className="text-primary underline-offset-4 hover:underline">
              IIIT Hyderabad · DSA notes
            </a>
          </div>
        </section>

        <nav
          aria-label="Topic navigation"
          className="flex flex-col gap-3 rounded-2xl border border-line bg-surface/80 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
        >
          {previousHref ? (
            <Link
              href={previousHref}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-[13px] text-muted-foreground outline-none transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-primary/60"
            >
              <ArrowLeft className="size-4 shrink-0" />
              <span className="min-w-0">
                <span className="block font-mono text-[9px] tracking-wider text-faint uppercase">Previous</span>
                <span className="block truncate">{guide.previous?.title}</span>
              </span>
            </Link>
          ) : <span />}
          <LessonCompleteButton topicId={guide.topicId} />
          {nextHref ? (
            <Link
              href={nextHref}
              className="inline-flex min-h-11 items-center justify-end gap-2 rounded-lg px-2 text-right text-[13px] text-muted-foreground outline-none transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-primary/60"
            >
              <span className="min-w-0">
                <span className="block font-mono text-[9px] tracking-wider text-faint uppercase">Next</span>
                <span className="block truncate">{guide.next?.title}</span>
              </span>
              <ArrowRight className="size-4 shrink-0" />
            </Link>
          ) : <span />}
        </nav>
      </article>
    </div>
  )
}
