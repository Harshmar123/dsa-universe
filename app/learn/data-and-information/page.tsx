import type { Metadata } from 'next'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  CircleCheck,
  Lightbulb,
} from 'lucide-react'
import Link from 'next/link'
import type { ReactNode } from 'react'

import { LessonCompleteButton } from '@/components/lesson/lesson-complete-button'
import { LessonQuiz } from '@/components/lesson/lesson-quiz'
import { LessonToc } from '@/components/lesson/lesson-toc'
import { DataToInfoDemo } from '@/components/lesson/data-to-info-demo'
import { TOTAL_TOPICS } from '@/lib/curriculum'

export const metadata: Metadata = {
  title: 'Data and Information — Lesson 01',
  description:
    'Module 1, Topic 1 of the MAKAUT R25 DSA syllabus: data vs information, the data processing cycle, an interactive demo, exam-ready definitions and a self-check quiz — explained in Hinglish.',
}

const TOPIC_ID = 'data-and-information'

const DIFFERENCES = [
  {
    basis: 'Meaning',
    data: 'Raw facts aur figures jinna apne aap me koi matlab nahi hota.',
    info: 'Processed data jo meaning ke saath decision me help karta hai.',
  },
  {
    basis: 'State',
    data: 'Unprocessed — jaise likha hua input.',
    info: 'Processed aur organised — output ke roop me.',
  },
  {
    basis: 'Kaise banta hai',
    data: 'Observation, measurement ya recording se pehle ka stage.',
    info: 'Calculation, sorting ya summarising ke baad milta hai.',
  },
  {
    basis: 'Dependency',
    data: 'Akela number kuch nahi batata, jaise "81".',
    info: 'Context ke saath aata hai, jaise "class average = 81".',
  },
  {
    basis: 'Usefulness',
    data: 'Directly decision me use nahi hota.',
    info: 'Directly analysis aur decision me use hota hai.',
  },
  {
    basis: 'Example',
    data: '72, 81, 90',
    info: 'Class average = 81',
  },
]

const DRY_RUN = [
  { label: 'Input (data)', value: 'marks = 72, 81, 90', note: 'Teen raw observations — koi meaning nahi.' },
  { label: 'Sum', value: '72 + 81 + 90 = 243', note: 'Processing step 1: sab marks jod diye.' },
  { label: 'Count', value: 'n = 3', note: 'Kitne observations hain woh count kiya.' },
  { label: 'Average', value: '243 ÷ 3 = 81', note: 'Processing step 2: sum ÷ count.' },
  { label: 'Output (information)', value: 'Class average = 81', note: 'Ab yeh meaningful hai — teacher isse decide kar sakta hai.' },
]

function LessonSection({
  id,
  step,
  title,
  children,
}: {
  id: string
  step: string
  title: string
  children: ReactNode
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-24 rounded-2xl border border-line bg-surface/80 p-5 sm:p-6 lg:p-7"
    >
      <header className="flex items-baseline gap-3">
        <span className="shrink-0 font-mono text-[11px] tracking-[0.16em] text-primary">{step}</span>
        <h2
          id={`${id}-title`}
          className="text-balance text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
        >
          {title}
        </h2>
      </header>
      <div className="mt-4 flex flex-col gap-4 text-[14.5px] leading-relaxed text-foreground/90">
        {children}
      </div>
    </section>
  )
}

function ExamQuestion({
  marks,
  question,
  children,
}: {
  marks: string
  question: string
  children: ReactNode
}) {
  return (
    <details className="group rounded-xl border border-line bg-background/55 px-4 py-3 transition-colors open:bg-background/75">
      <summary className="flex cursor-pointer items-start gap-3 text-[13.5px] leading-snug font-medium text-foreground">
        <span className="mt-0.5 shrink-0 rounded-md border border-primary/35 bg-primary/10 px-1.5 py-0.5 font-mono text-[10px] text-primary">
          {marks}
        </span>
        <span className="flex-1">{question}</span>
        <ChevronDown
          aria-hidden="true"
          className="mt-0.5 size-4 shrink-0 text-faint transition-transform group-open:rotate-180"
        />
      </summary>
      <div className="mt-3 border-t border-line pt-3 text-[13.5px] leading-relaxed text-muted-foreground">
        {children}
      </div>
    </details>
  )
}

function CycleStep({ label, title, body }: { label: string; title: string; body: string }) {
  return (
    <div className="flex flex-1 flex-col rounded-xl border border-line bg-background/60 p-4">
      <span className="font-mono text-[10px] tracking-[0.14em] text-faint uppercase">{label}</span>
      <span className="mt-1.5 text-[15px] font-semibold text-foreground">{title}</span>
      <span className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">{body}</span>
    </div>
  )
}

export default function DataAndInformationLessonPage() {
  return (
    <div className="mx-auto w-full max-w-[1240px] px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <LessonToc />

        <article className="flex min-w-0 flex-col gap-5 lg:col-span-9">
          {/* Lesson header */}
          <header className="flex flex-col gap-5 rounded-2xl border border-line bg-surface/85 p-5 sm:p-7">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10.5px] tracking-[0.16em] text-faint uppercase">
              <span>Module 1 · Introduction</span>
              <span aria-hidden="true">/</span>
              <span>Topic 01 of {TOTAL_TOPICS}</span>
              <span aria-hidden="true">/</span>
              <span className="text-primary">4 lecture hours</span>
            </div>

            <div className="flex flex-col gap-3">
              <h1 className="text-balance font-sans text-3xl font-bold tracking-tight text-foreground sm:text-[40px] sm:leading-[1.05]">
                Data and Information
              </h1>
              <p className="max-w-2xl text-pretty text-[14.5px] leading-relaxed text-muted-foreground">
                DSA ki pehli seedhi: kaunsi cheez raw data hai aur kaunsi processed information.
                Yeh farak clear ho gaya, toh aage ADT, data structures aur algorithm analysis sab
                aasan lagenge.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {['Interactive demo', '2-mark × 3', '5-mark × 1', '4 MCQ self-check'].map((chip) => (
                <span
                  key={chip}
                  className="rounded-lg border border-line bg-background/60 px-2.5 py-1.5 text-[11.5px] text-muted-foreground"
                >
                  {chip}
                </span>
              ))}
              <LessonCompleteButton topicId={TOPIC_ID} className="ml-0 sm:ml-auto" />
            </div>
          </header>

          {/* 01 Prerequisites */}
          <LessonSection id="prerequisites" step="01" title="Prerequisites">
            <p>Isse pehle sirf itna pata hona chahiye — koi coding ya DSA background zaroori nahi:</p>
            <ul className="flex flex-col gap-2.5">
              {[
                'Input, processing aur output ka basic idea (calculator me number daalna → calculate → answer aana).',
                'Average nikalna aata ho: sum ÷ count.',
                'Bas itna: "fact" aur "meaningful insight" me farak samajhna.',
              ].map((item) => (
                <li key={item} className="flex gap-2.5 text-[14px]">
                  <Check className="mt-1 size-4 shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </LessonSection>

          {/* 02 Zero se samjho */}
          <LessonSection id="basics" step="02" title="Zero se samjho">
            <p>
              Socho tumhare paas school ka ek attendance register hai. Usme likha hai:{' '}
              <span className="font-mono text-foreground">72, 81, 90</span>. Bas teen numbers —
              abhi inka koi matlab nahi ban raha. Kiske marks hain? Kis exam ke? Maximum kitne
              the? Inhi raw facts ko <span className="font-semibold text-foreground">data</span>{' '}
              kehte hain.
            </p>
            <p>
              Ab teacher in teeno ko jodkar 3 se divide karta hai:{' '}
              <span className="font-mono text-foreground">72 + 81 + 90 = 243</span>, aur{' '}
              <span className="font-mono text-foreground">243 ÷ 3 = 81</span>. Ab baat ban gayi —{' '}
              <em>&ldquo;class average 81 hai&rdquo;</em>. Yeh ek meaningful statement hai jisse
              teacher decide kar sakta hai ki revision class lagni chahiye ya nahi. Yahi processed
              form <span className="font-semibold text-foreground">information</span> hai.
            </p>

            <div className="flex gap-3 rounded-xl border border-line bg-background/60 p-4">
              <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg border border-signal/40 bg-signal/10 text-signal">
                <Lightbulb className="size-4" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[10px] tracking-[0.14em] text-faint uppercase">
                  Yaad rakhne ka trick
                </p>
                <p className="mt-1.5 text-[14px] leading-relaxed text-foreground/90">
                  <span className="text-foreground">Data = atta</span> (raw material),{' '}
                  <span className="text-foreground">Processing = chakki</span>, aur{' '}
                  <span className="text-foreground">Information = roti</span> (finished product).
                  Atta khud kha nahi sakte — pehle process karna padta hai.
                </p>
              </div>
            </div>

            <p>
              Ek aur asli example: kisi city ke 7 din ke temperature —{' '}
              <span className="font-mono text-foreground">31, 33, 30, 29, 32, 34, 31</span> — yeh
              data hai. Jab weather report bole{' '}
              <em>&ldquo;is hafte average temperature 31.4°C raha&rdquo;</em>, toh woh information
              hai.
            </p>
          </LessonSection>

          {/* 03 Interactive demo */}
          <LessonSection id="demo" step="03" title="Interactive: data se information banao">
            <p>
              Neeche teen raw marks diye hain. Koi ek process chuno aur{' '}
              <span className="font-medium text-foreground">Process karo</span> dabao — output
              panel me information banegi. Process badlo aur phir chalao: wahi data, alag
              processing, alag information.
            </p>
            <DataToInfoDemo />
          </LessonSection>

          {/* 04 Formal definitions */}
          <LessonSection id="definitions" step="04" title="Formal definition (exam-ready)">
            <div className="grid gap-3.5 sm:grid-cols-2">
              <div className="rounded-xl border border-line bg-background/60 p-4 sm:p-5">
                <p className="font-mono text-[10px] tracking-[0.16em] text-primary uppercase">
                  Data
                </p>
                <p className="mt-2 text-[14.5px] leading-relaxed text-foreground/95">
                  Data are raw, unprocessed facts and figures that have no meaning on their own.
                  They are collected through observation, measurement or recording and act as the
                  input to a processing system.
                </p>
                <p className="mt-3 border-t border-line pt-3 text-[13px] text-muted-foreground">
                  Example: <span className="font-mono text-foreground">72, 81, 90</span> (three
                  marks, without any context).
                </p>
              </div>

              <div className="rounded-xl border border-line bg-background/60 p-4 sm:p-5">
                <p className="font-mono text-[10px] tracking-[0.16em] text-primary uppercase">
                  Information
                </p>
                <p className="mt-2 text-[14.5px] leading-relaxed text-foreground/95">
                  Information is data that has been processed, organised and given meaning so that
                  it becomes useful for analysis and decision making. It is the output of a
                  processing system.
                </p>
                <p className="mt-3 border-t border-line pt-3 text-[13px] text-muted-foreground">
                  Example: <span className="text-foreground">The class average is 81</span>{' '}
                  (processed from 72, 81, 90).
                </p>
              </div>
            </div>

            <p className="text-[13.5px] leading-relaxed text-muted-foreground">
              <span className="font-medium text-foreground">Exam me extra point (supplementary):</span>{' '}
              Information se ek kadam aage <em>knowledge</em> hoti hai — information + experience
              aur samajh. Jaise &ldquo;average 81 hai&rdquo; (information) se teacher ka conclusion
              &ldquo;is batch ko revision ki zaroorat hai&rdquo; (knowledge/decision) nikalta hai.
            </p>
          </LessonSection>

          {/* 05 Data vs Information */}
          <LessonSection id="difference" step="05" title="Data vs Information — difference">
            <p>
              Yeh table 2-mark aur 5-mark dono me kaam aata hai. Farak yaad rakhne ka simple
              rule: <span className="text-foreground">raw vs processed</span> aur{' '}
              <span className="text-foreground">no meaning vs meaningful</span>.
            </p>
            <div className="overflow-x-auto rounded-xl border border-line">
              <table className="w-full min-w-[600px] border-collapse text-left text-[13.5px]">
                <caption className="sr-only">
                  Differences between data and information
                </caption>
                <thead>
                  <tr className="bg-background/70 text-[11px] tracking-wider text-muted-foreground uppercase">
                    <th scope="col" className="px-4 py-3 font-mono font-medium">
                      Basis
                    </th>
                    <th scope="col" className="px-4 py-3 font-mono font-medium text-foreground">
                      Data
                    </th>
                    <th scope="col" className="px-4 py-3 font-mono font-medium text-primary">
                      Information
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {DIFFERENCES.map((row) => (
                    <tr key={row.basis} className="border-t border-line align-top">
                      <th
                        scope="row"
                        className="w-[140px] px-4 py-3 text-[12.5px] font-medium whitespace-nowrap text-muted-foreground"
                      >
                        {row.basis}
                      </th>
                      <td className="px-4 py-3 leading-relaxed text-foreground/85">{row.data}</td>
                      <td className="px-4 py-3 leading-relaxed text-foreground/85">{row.info}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </LessonSection>

          {/* 06 Processing cycle */}
          <LessonSection id="cycle" step="06" title="Data processing cycle">
            <p>
              Data aur information ek doosre se ek cycle ke through jude hote hain. Yahi cycle
              &ldquo;input → process → output&rdquo; model kehlata hai.
            </p>

            <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:gap-2">
              <CycleStep
                label="Input"
                title="Raw data"
                body="Observations, marks, readings — bina kisi processing ke."
              />
              <div aria-hidden="true" className="flex items-center justify-center text-line-strong">
                <ArrowRight className="hidden size-5 sm:block" />
                <ArrowDown className="size-5 sm:hidden" />
              </div>
              <CycleStep
                label="Processing"
                title="Calculation"
                body="Sum, average, sorting, summarising — rules ke hisaab se data transform hota hai."
              />
              <div aria-hidden="true" className="flex items-center justify-center text-line-strong">
                <ArrowRight className="hidden size-5 sm:block" />
                <ArrowDown className="size-5 sm:hidden" />
              </div>
              <CycleStep
                label="Output"
                title="Information"
                body="Meaningful result — jaise class average = 81 — jo decision me use hota hai."
              />
            </div>

            <p className="text-[13.5px] leading-relaxed text-muted-foreground">
              Output information ko decision ke roop me use karte hain, aur naye observations se
              naya data phir se input me aata hai — isliye ise <em>cycle</em> kehte hain. Poora
              DSA isi baat ka study hai: data ko kaise store karein aur kaise efficiently process
              karein.
            </p>
          </LessonSection>

          {/* 07 Dry run */}
          <LessonSection id="dry-run" step="07" title="Dry run — ek poora example">
            <ol className="flex flex-col overflow-hidden rounded-xl border border-line bg-background/60">
              {DRY_RUN.map((row, index) => (
                <li
                  key={row.label}
                  className="flex flex-col gap-1 border-b border-line px-4 py-3 last:border-b-0 sm:flex-row sm:items-baseline sm:gap-4"
                >
                  <span className="flex shrink-0 items-baseline gap-2 sm:w-[190px]">
                    <span className="font-mono text-[10.5px] text-faint">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[13px] font-medium text-foreground">{row.label}</span>
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <code className="font-mono text-[12.5px] text-primary">{row.value}</code>
                    <span className="text-[12.5px] leading-snug text-muted-foreground">
                      {row.note}
                    </span>
                  </span>
                </li>
              ))}
            </ol>

            <div className="grid gap-2.5 rounded-xl border border-line bg-background/60 p-4">
              <p className="font-mono text-[10px] tracking-[0.16em] text-faint uppercase">
                Key takeaways
              </p>
              <ul className="flex flex-col gap-2 text-[13.5px]">
                {[
                  'Data = raw facts; Information = processed, meaningful output.',
                  'Information bina process ke nahi banti — context aur calculation dono chahiye.',
                  'Input → Processing → Output hi data processing cycle hai.',
                  'DSA me hum data ko store karte hain aur processing ko fast banate hain.',
                ].map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <CircleCheck className="mt-0.5 size-4 shrink-0 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </LessonSection>

          {/* 08 Exam corner */}
          <LessonSection id="exam-corner" step="08" title="MAKAUT exam corner">
            <p className="rounded-lg border border-line bg-background/60 px-3.5 py-2.5 text-[12.5px] leading-relaxed text-muted-foreground">
              Neeche diye questions syllabus aur university pattern ke hisaab se banaye gaye
              practice questions hain — ye actual MAKAUT previous-year paper nahi hain. Answers
              par click karke model answer dekho.
            </p>

            <div className="flex flex-col gap-2.5">
              <p className="font-mono text-[10px] tracking-[0.16em] text-faint uppercase">
                2-mark questions
              </p>
              <ExamQuestion marks="2 marks" question="Q1. Data kya hai? Ek example do.">
                <p>
                  <span className="font-medium text-foreground">Answer:</span> Data raw,
                  unprocessed facts aur figures hote hain jinna apne aap me koi matlab nahi hota.
                  Example: <span className="font-mono text-foreground">72, 81, 90</span> — teen
                  marks, bina kisi context ke.
                </p>
              </ExamQuestion>
              <ExamQuestion marks="2 marks" question="Q2. Information kya hai?">
                <p>
                  <span className="font-medium text-foreground">Answer:</span> Jab data ko
                  process, organise aur meaningful banaya jaata hai, toh woh information ban
                  jaati hai jo analysis aur decision me help karti hai. Example: &ldquo;class
                  average = 81&rdquo;.
                </p>
              </ExamQuestion>
              <ExamQuestion
                marks="2 marks"
                question="Q3. Data aur information me koi do farak likho."
              >
                <ol className="flex list-decimal flex-col gap-1.5 pl-5">
                  <li>
                    Data raw aur unprocessed hota hai; information processed aur meaningful
                    output hoti hai.
                  </li>
                  <li>
                    Data processing ka input hota hai; information uska output hoti hai.
                  </li>
                </ol>
              </ExamQuestion>
            </div>

            <div className="flex flex-col gap-2.5">
              <p className="font-mono text-[10px] tracking-[0.16em] text-faint uppercase">
                5-mark question
              </p>
              <ExamQuestion
                marks="5 marks"
                question="Q4. Data aur information ke beech farak clearly karo aur data processing cycle ka diagram samjhao."
              >
                <p>
                  <span className="font-medium text-foreground">Model answer:</span>
                </p>
                <ol className="mt-2 flex list-decimal flex-col gap-2 pl-5">
                  <li>
                    <span className="font-medium text-foreground">Definition:</span> Data raw
                    facts hote hain (jaise 72, 81, 90); information processed data hai jo meaning
                    ke saath decision me kaam aati hai (jaise class average = 81).
                  </li>
                  <li>
                    <span className="font-medium text-foreground">Difference table:</span> upar
                    di gayi table ki 4–5 rows likho — basis, data, information ke saath.
                  </li>
                  <li>
                    <span className="font-medium text-foreground">Cycle:</span> Input (raw data)
                    → Processing (calculation, sorting, summarising) → Output (information).
                  </li>
                  <li>
                    <span className="font-medium text-foreground">Diagram:</span> teen boxes
                    banao — Input, Processing, Output — aur arrows se connect karo. Output se ek
                    arrow wapas decision/user tak dikhao.
                  </li>
                  <li>
                    <span className="font-medium text-foreground">Example:</span> 72, 81, 90
                    ka average 243 ÷ 3 = 81 nikal kar dikhao.
                  </li>
                </ol>
              </ExamQuestion>
            </div>
          </LessonSection>

          {/* 09 Quiz */}
          <LessonSection id="quiz" step="09" title="Self-check quiz">
            <p>
              Chaar MCQs — har question ka answer check karne par explanation milega, aur aapka
              best score aapki progress me save hoga. Try again ke saath dobara attempt kar
              sakte ho.
            </p>
            <LessonQuiz />
          </LessonSection>

          {/* Next steps */}
          <footer className="flex flex-col gap-4 rounded-2xl border border-line bg-surface/80 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex flex-col gap-1.5">
              <p className="font-mono text-[10px] tracking-[0.16em] text-faint uppercase">
                Next topic
              </p>
              <p className="text-[15px] font-semibold text-foreground">
                Data Type, Abstract Data Type and Data Structure
              </p>
              <p className="text-[12.5px] leading-relaxed text-muted-foreground">
                Iska full lesson Phase 2 me aayega. Tab tak Array aur Linked List ke 3D labs
                chala lo.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <LessonCompleteButton topicId={TOPIC_ID} />
              <Link
                href="/labs/array"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-[13.5px] font-semibold text-primary-foreground transition-colors outline-none hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-primary/60"
              >
                Array 3D Lab kholo
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </footer>
        </article>
      </div>
    </div>
  )
}
