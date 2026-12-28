'use client'

import { ArrowUpRight, Check } from 'lucide-react'
import Link from 'next/link'

import { useProgress } from '@/components/progress/progress-provider'
import { SectionHead } from '@/components/home/section-head'
import {
  MODULES,
  TOTAL_LECTURES,
  TOTAL_TOPICS,
  topicIdFromHref,
  type CourseModule,
  type Topic,
} from '@/lib/curriculum'
import { cn } from '@/lib/utils'

const PREVIEW_TOPICS = 4

function pickTopics(module: CourseModule): { shown: Topic[]; more: number } {
  const withPages = module.topics.filter((topic) => topic.href)
  const others = module.topics.filter((topic) => !topic.href)
  const shown = [...withPages, ...others].slice(0, PREVIEW_TOPICS)
  return { shown, more: module.topics.length - shown.length }
}

const STATUS_STYLES: Record<CourseModule['status'], string> = {
  lesson: 'border-primary/35 bg-primary/10 text-primary',
  labs: 'border-signal/35 bg-signal/10 text-signal',
  upcoming: 'border-line bg-background/60 text-faint',
}

export function ModuleGrid() {
  const { completed, hydrated } = useProgress()

  return (
    <section aria-labelledby="syllabus-title" className="flex flex-col gap-7">
      <SectionHead
        id="syllabus-title"
        eyebrow="Data Structures & Algorithms · Core to Advanced"
        title="Paanch modules. Ek hi jagah, zero se."
        aside={`${TOTAL_TOPICS} topics · ${TOTAL_LECTURES} lecture hours. Syllabus ke har topic ka lesson route, exam focus aur progress yahin se khol sakte ho.`}
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {MODULES.map((module) => {
          const { shown, more } = pickTopics(module)
          const total = module.topics.length
          const done = hydrated
            ? module.topics.filter((topic) => {
                const id = topicIdFromHref(topic.href)
                return id ? completed.includes(id) : false
              }).length
            : 0
          const percent = Math.round((done / total) * 100)

          return (
            <article
              key={module.id}
              className="flex h-full flex-col rounded-2xl border border-line bg-surface/80 p-5 transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-[0_26px_60px_-42px_rgba(41,226,255,0.55)]"
            >
              <header className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] tracking-[0.18em] text-primary">
                  MODULE {String(module.id).padStart(2, '0')}
                </span>
                <span className="flex items-center gap-2">
                  <span className="rounded-md border border-line bg-background/60 px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                    {module.lectures}L
                  </span>
                  <span
                    className={cn(
                      'rounded-full border px-2 py-0.5 font-mono text-[9.5px] tracking-[0.1em] uppercase',
                      STATUS_STYLES[module.status],
                    )}
                  >
                    {module.statusLabel}
                  </span>
                </span>
              </header>

              <h3 className="mt-4 text-balance text-[19px] leading-snug font-semibold tracking-tight text-foreground">
                {module.title}
              </h3>
              <p className="mt-1 text-[12.5px] text-muted-foreground">{module.subtitle}</p>
              <p className="mt-3 text-[13px] leading-relaxed text-foreground/80">
                {module.summary}
              </p>

              <div className="mt-4 border-t border-line pt-4">
                <ul className="flex flex-col gap-1.5">
                  {shown.map((topic) => {
                    const topicId = topicIdFromHref(topic.href)
                    const complete = topicId ? hydrated && completed.includes(topicId) : false
                    if (topic.href) {
                      return (
                        <li key={topic.title}>
                          <Link
                            href={topic.href}
                            className="flex items-center justify-between gap-2.5 rounded-lg border border-primary/25 bg-primary/8 px-2.5 py-2 text-[13px] font-medium text-foreground transition-colors outline-none hover:border-primary/50 hover:bg-primary/12 hover:text-primary focus-visible:ring-2 focus-visible:ring-primary/60"
                          >
                            <span className="flex min-w-0 items-center gap-2">
                              <span className="shrink-0 rounded border border-primary/30 px-1 py-px font-mono text-[9px] tracking-wider text-primary uppercase">
                                {topic.kind === 'lab' ? 'Lab' : 'Lesson'}
                              </span>
                              <span className="min-w-0 leading-snug">{topic.title}</span>
                            </span>
                            {complete ? (
                              <Check className="size-3.5 shrink-0 text-primary" aria-label="Completed" />
                            ) : (
                              <ArrowUpRight className="size-3.5 shrink-0 text-primary" />
                            )}
                          </Link>
                        </li>
                      )
                    }
                    return (
                      <li
                        key={topic.title}
                        className="flex items-center gap-2 px-1 text-[12.5px] leading-snug text-muted-foreground"
                      >
                        <span aria-hidden="true" className="size-1 shrink-0 rounded-full bg-line-strong" />
                        {topic.title}
                      </li>
                    )
                  })}
                </ul>
                {more > 0 && (
                  <p className="mt-2.5 px-1 font-mono text-[10.5px] tracking-wide text-faint">
                    + {more} more topic{more === 1 ? '' : 's'} in this module
                  </p>
                )}
              </div>

              <footer className="mt-auto pt-5">
                <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] text-muted-foreground">
                  <span>
                    {done}/{total} topics complete
                  </span>
                  <span className="text-faint">{percent}%</span>
                </div>
                <div
                  className="mt-2 h-1.5 overflow-hidden rounded-full bg-background/70"
                  role="progressbar"
                  aria-label={`${module.title} progress`}
                  aria-valuemin={0}
                  aria-valuemax={total}
                  aria-valuenow={done}
                >
                  <div
                    className="h-full rounded-full bg-signal transition-[width] duration-500"
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </footer>
            </article>
          )
        })}

        <aside className="flex h-full flex-col rounded-2xl border border-dashed border-line-strong bg-surface/50 p-5">
          <p className="font-mono text-[10px] tracking-[0.18em] text-faint uppercase">
            Course map · 5 modules
          </p>
          <h3 className="mt-4 text-[19px] font-semibold tracking-tight text-foreground">
            Abhi kya live hai?
          </h3>
          <ul className="mt-4 flex flex-col gap-2.5 text-[13px] leading-snug text-foreground/85">
            {[
              'Dashboard + module navigation',
              'Array 3D lab — insert, delete, update, search',
              'Singly Linked List 3D lab — insert, delete, search',
              'Lesson 01: Data & Information + MCQ quiz',
            ].map((item) => (
              <li key={item} className="flex gap-2.5">
                <Check className="mt-0.5 size-3.5 shrink-0 text-primary" />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-5 border-t border-line pt-4">
            <p className="font-mono text-[10px] tracking-[0.18em] text-faint uppercase">Next up</p>
            <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">
              Har syllabus topic ka guided lesson ab course navigation se available hai. Array aur
              Singly Linked List ke liye operation-by-operation 3D labs bhi hain.
            </p>
            <p className="mt-3 font-mono text-[11px] text-primary">
              {TOTAL_TOPICS} / {TOTAL_TOPICS} syllabus topics mapped
            </p>
          </div>
        </aside>
      </div>
    </section>
  )
}
