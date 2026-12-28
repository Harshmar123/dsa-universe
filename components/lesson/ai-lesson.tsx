'use client'

import { ArrowLeft, ArrowRight, Brain, CircleHelp, Lightbulb, ShieldAlert } from 'lucide-react'
import Link from 'next/link'
import type { ReactNode } from 'react'

import { LessonCompleteButton } from '@/components/lesson/lesson-complete-button'
import { TopicVisualLab } from '@/components/visualization/topic-visual-lab'
import { AI_MODULES, type AIModule, type AITopic } from '@/lib/ai-curriculum'
import { topicSlug } from '@/lib/curriculum'

function adjacentTopics(topicId: string) {
  const all = AI_MODULES.flatMap((module) => module.topics.map((topic) => ({ module, topic })))
  const index = all.findIndex(({ topic }) => topicSlug(topic.title) === topicId)
  return { previous: all[index - 1]?.topic, next: all[index + 1]?.topic }
}

function topicHref(topic: AITopic) {
  return `/ai/${topicSlug(topic.title)}`
}

function LessonCard({
  title,
  icon,
  children,
}: {
  title: string
  icon: 'idea' | 'pitfall' | 'challenge'
  children: ReactNode
}) {
  const Icon = icon === 'idea' ? Lightbulb : icon === 'pitfall' ? ShieldAlert : CircleHelp
  return (
    <section className="rounded-2xl border border-line bg-surface/80 p-5 sm:p-6">
      <h2 className="flex items-center gap-2.5 text-[15px] font-semibold text-foreground">
        <Icon className="size-4 text-primary" />
        {title}
      </h2>
      <div className="mt-3 text-[13.5px] leading-relaxed text-foreground/90">{children}</div>
    </section>
  )
}

export function AILesson({
  module,
  topic,
  topicIndex,
  topicId,
}: {
  module: AIModule
  topic: AITopic
  topicIndex: number
  topicId: string
}) {
  const { previous, next } = adjacentTopics(topicId)

  return (
    <div className="mx-auto w-full max-w-[1240px] px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
      <article className="mx-auto flex max-w-[1040px] flex-col gap-5">
        <header className="rounded-2xl border border-line bg-surface/85 p-5 sm:p-8">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] tracking-[0.16em] text-faint uppercase">
            <span>{module.code} · {module.title}</span>
            <span aria-hidden="true">/</span>
            <span>Topic {String(topicIndex + 1).padStart(2, '0')} of {module.topics.length}</span>
            <span aria-hidden="true">/</span>
            <span className="text-primary">FOUNDATIONS → ADVANCED</span>
          </div>
          <h1 className="mt-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-[42px] sm:leading-[1.08]">
            {topic.title}
          </h1>
          <p className="mt-3 max-w-3xl text-[14.5px] leading-relaxed text-muted-foreground">{topic.goal}</p>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {['Intuition', 'Formal definition', 'Advanced lens', 'Worked example'].map((label) => (
              <span key={label} className="rounded-lg border border-line bg-background/60 px-2.5 py-1.5 text-[11.5px] text-muted-foreground">{label}</span>
            ))}
            <LessonCompleteButton topicId={topicId} className="ml-0 sm:ml-auto" />
          </div>
        </header>

        <section className="grid gap-5 lg:grid-cols-2">
          <LessonCard title="Zero se samjho" icon="idea">
            <p>{topic.theory}</p>
            <p className="mt-3 rounded-xl border border-line bg-background/65 p-3.5">{topic.example}</p>
          </LessonCard>
          <LessonCard title="Formal definition" icon="idea">
            <p>{topic.definition}</p>
            <p className="mt-3 text-[12px] text-muted-foreground">
              Goal: {topic.goal}
            </p>
          </LessonCard>
        </section>

        <TopicVisualLab title={topic.title} steps={topic.steps} lab={topic.lab} />

        <section className="grid gap-5 lg:grid-cols-2">
          <section className="rounded-2xl border border-line bg-surface/80 p-5 sm:p-6">
            <h2 className="flex items-center gap-2.5 text-[15px] font-semibold text-foreground">
              <Brain className="size-4 text-primary" />
              Step-by-step model
            </h2>
            <ol className="mt-4 flex flex-col gap-3">
              {topic.steps.map((step, index) => (
                <li key={step} className="flex gap-3 rounded-xl border border-line bg-background/55 p-3.5">
                  <span className="font-mono text-[11px] text-primary">{String(index + 1).padStart(2, '0')}</span>
                  <span className="text-[13px] leading-relaxed text-foreground/90">{step}</span>
                </li>
              ))}
            </ol>
          </section>
          <div className="flex flex-col gap-5">
            <LessonCard title="Advanced lens" icon="idea">
              <p>{topic.advanced}</p>
              <p className="mt-3 text-[12px] text-muted-foreground">
                Time: {topic.complexity} · Space: {topic.space}
              </p>
              <p className="mt-2 text-[12px] text-muted-foreground">{topic.properties}</p>
            </LessonCard>
            <LessonCard title="Pitfalls and failure modes" icon="pitfall">
              <p>{topic.pitfalls}</p>
            </LessonCard>
          </div>
        </section>

        <section className="grid gap-5 md:grid-cols-2">
          <LessonCard title="Takeaway" icon="idea">
            <p>{topic.takeaway}</p>
          </LessonCard>
          <details className="group rounded-2xl border border-primary/25 bg-primary/5 p-5 sm:p-6">
            <summary className="flex cursor-pointer list-none items-center gap-2.5 text-[15px] font-semibold text-foreground outline-none focus-visible:ring-2 focus-visible:ring-primary/60">
              <CircleHelp className="size-4 text-primary" />
              Challenge · reveal prompt
            </summary>
            <p className="mt-4 border-t border-line pt-4 text-[13.5px] leading-relaxed text-foreground/90">
              {topic.challenge}
            </p>
          </details>
        </section>

        <nav aria-label="AI lesson navigation" className="flex flex-col gap-3 rounded-2xl border border-line bg-surface/80 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          {previous ? (
            <Link href={topicHref(previous)} className="inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-[13px] text-muted-foreground hover:text-primary">
              <ArrowLeft className="size-4" />
              <span><span className="block font-mono text-[9px] uppercase text-faint">Previous</span><span>{previous.title}</span></span>
            </Link>
          ) : <span />}
          <LessonCompleteButton topicId={topicId} />
          {next ? (
            <Link href={topicHref(next)} className="inline-flex min-h-11 items-center justify-end gap-2 rounded-lg px-2 text-right text-[13px] text-muted-foreground hover:text-primary">
              <span><span className="block font-mono text-[9px] uppercase text-faint">Next</span><span>{next.title}</span></span>
              <ArrowRight className="size-4" />
            </Link>
          ) : <span />}
        </nav>
      </article>
    </div>
  )
}
