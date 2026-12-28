import { ArrowRight, BrainCircuit, Sparkles } from 'lucide-react'
import Link from 'next/link'

import { AI_MODULES, AI_TOPIC_COUNT } from '@/lib/ai-curriculum'

export function AITrackCard() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 via-surface to-surface p-5 sm:p-7">
      <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-24 size-64 rounded-full bg-primary/10 blur-3xl" />
      <div className="relative grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-primary uppercase">
            <Sparkles className="size-3.5" /> Additional learning track
          </div>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Artificial Intelligence
          </h2>
          <p className="mt-2 max-w-2xl text-[13px] leading-relaxed text-muted-foreground">
            Build understanding from first principles: search and logic, machine learning,
            neural networks and responsible AI. Each lesson combines intuition, formal concepts,
            a visual model and a challenge.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {AI_MODULES.map((module) => (
              <span key={module.id} className="rounded-lg border border-line bg-background/65 px-2.5 py-1.5 text-[10px] text-muted-foreground">
                {module.title}
              </span>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3 lg:min-w-[190px]">
          <div className="flex items-center gap-2 text-[12px] text-muted-foreground">
            <BrainCircuit className="size-4 text-primary" />
            {AI_MODULES.length} modules · {AI_TOPIC_COUNT} lessons
          </div>
          <Link href="/ai" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-[13px] font-semibold text-primary-foreground transition-opacity hover:opacity-90">
            Explore the AI course <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
