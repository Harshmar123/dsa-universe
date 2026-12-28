import { ArrowRight, BookOpen, Brain, GitBranch, Play } from 'lucide-react'
import Link from 'next/link'

import { MemoryTape } from '@/components/home/memory-tape'
import { LIVE_LAB_COUNT, MODULES, TOTAL_TOPICS } from '@/lib/curriculum'
import { AI_TOPIC_COUNT } from '@/lib/ai-curriculum'

const STATS = [
  { value: String(MODULES.length).padStart(2, '0'), label: 'DSA modules' },
  { value: String(TOTAL_TOPICS), label: 'DSA topics' },
  { value: String(AI_TOPIC_COUNT), label: 'AI topics' },
  { value: String(LIVE_LAB_COUNT).padStart(2, '0'), label: 'Live 3D labs' },
]

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div
        aria-hidden="true"
        className="lab-grid absolute inset-0 opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent_92%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_60%_60%_at_70%_0%,rgba(37,99,235,0.12),transparent_70%)]"
      />

      <div className="relative mx-auto grid w-full max-w-[1240px] gap-11 px-4 pt-10 pb-12 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-10 lg:pt-16 lg:pb-16">
        <div className="flex flex-col justify-center gap-6 lg:col-span-7">
          <p className="inline-flex w-fit flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full border border-line bg-surface/80 px-3 py-1.5 font-mono text-[10.5px] tracking-[0.14em] text-muted-foreground uppercase">
            <span aria-hidden="true" className="live-dot size-1.5 rounded-full bg-signal" />
            COMPUTER SCIENCE · DSA + AI
            <span aria-hidden="true" className="text-faint">
              /
            </span>
            {TOTAL_TOPICS + AI_TOPIC_COUNT} guided topics
          </p>

          <div className="flex flex-col gap-4">
            <h1 className="font-sans text-[46px] leading-[0.92] font-bold tracking-[-0.03em] text-foreground sm:text-6xl lg:text-[72px]">
              DSA
              <span className="text-glow block text-primary">UNIVERSE</span>
            </h1>
            <p className="text-balance text-lg font-medium text-foreground/95 sm:text-xl">
              Data structures ko ratna nahi — chalte hue dekhna hai.
            </p>
            <p className="max-w-xl text-pretty text-[14.5px] leading-relaxed text-muted-foreground sm:text-[15px]">
              DSA aur Artificial Intelligence ko intuition se formal reasoning tak padho. Har
              topic me 3D concept lab, worked examples, complexity aur deeper proof notes hain.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/labs/array"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-[14.5px] font-semibold text-primary-foreground shadow-[0_0_34px_-10px_rgba(37,99,235,0.45)] transition-[transform,background-color] outline-none hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.99]"
            >
              <Play className="size-4 fill-current" />
              Array 3D Lab kholo
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/learn/data-and-information"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-line-strong bg-surface/70 px-5 text-[14.5px] font-medium text-foreground transition-colors outline-none hover:border-primary/45 hover:text-primary focus-visible:ring-2 focus-visible:ring-primary/60"
            >
              <BookOpen className="size-4" />
              Lesson 01 padho
            </Link>
            <Link
              href="/ai"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-signal/40 bg-signal/10 px-5 text-[14.5px] font-medium text-foreground transition-colors outline-none hover:border-signal/70 hover:text-signal focus-visible:ring-2 focus-visible:ring-primary/60"
            >
              <Brain className="size-4" />
              AI Foundations
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <dl className="grid max-w-xl grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6 sm:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <dt className="order-2 font-mono text-[10px] tracking-[0.14em] text-faint uppercase">
                  {stat.label}
                </dt>
                <dd className="order-1 font-mono text-[26px] leading-none font-semibold text-foreground">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex flex-col justify-center gap-3.5 lg:col-span-5">
          <div className="rounded-2xl border border-line bg-surface/90 p-1.5 shadow-[0_34px_90px_-46px_rgba(0,0,0,0.9)]">
            <div className="overflow-hidden rounded-[calc(var(--radius-xl)-2px)] border border-line/80 bg-background/85">
              <header className="flex items-center gap-2.5 border-b border-line px-4 py-3">
                <span aria-hidden="true" className="flex gap-1.5">
                  <span className="size-2 rounded-full bg-line-strong" />
                  <span className="size-2 rounded-full bg-line-strong" />
                  <span className="size-2 rounded-full bg-primary/70" />
                </span>
                <span className="font-mono text-[11px] text-muted-foreground">
                  dsa-universe / array.stage
                </span>
                <span className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-primary/35 bg-primary/10 px-2 py-0.5 font-mono text-[9px] tracking-[0.14em] text-primary uppercase">
                  <span aria-hidden="true" className="live-dot size-1.5 rounded-full bg-signal" />
                  Live
                </span>
              </header>

              <div className="lab-grid lab-glow px-4 py-6 sm:px-5">
                <MemoryTape />
              </div>

              <footer className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-line px-4 py-3 font-mono text-[10.5px] tracking-wide text-faint">
                <span>n = 5 · MAX = 8 · int = 4 bytes</span>
                <span className="text-primary">linear search · O(n)</span>
              </footer>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/labs/array"
              className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface/70 px-3 py-2 text-[12.5px] text-muted-foreground transition-colors outline-none hover:border-primary/40 hover:text-primary focus-visible:ring-2 focus-visible:ring-primary/60"
            >
              Array 3D Lab
              <ArrowRight className="size-3.5" />
            </Link>
            <Link
              href="/labs/linked-list"
              className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface/70 px-3 py-2 text-[12.5px] text-muted-foreground transition-colors outline-none hover:border-primary/40 hover:text-primary focus-visible:ring-2 focus-visible:ring-primary/60"
            >
              <GitBranch className="size-3.5" />
              Singly Linked List 3D Lab
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
