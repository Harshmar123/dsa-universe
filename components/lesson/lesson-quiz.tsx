'use client'

import { Check, CircleCheck, RotateCcw, X } from 'lucide-react'
import { useEffect, useState } from 'react'

import { useProgress } from '@/components/progress/progress-provider'
import { cn } from '@/lib/utils'

const TOPIC_ID = 'data-and-information'

type Question = {
  id: string
  prompt: string
  options: string[]
  correct: number
  explanation: string
}

const QUESTIONS: Question[] = [
  {
    id: 'q1',
    prompt: 'Class register me likhe marks — 72, 81, 90. Yeh kya hain?',
    options: ['Data', 'Information', 'Database', 'Algorithm'],
    correct: 0,
    explanation:
      'Yeh raw, unprocessed facts hain — sirf numbers, koi processing ya context nahi. Isliye yeh data hain. Inko process karke average nikala jaaye tab information banti hai; database sirf data store karta hai, aur algorithm steps ka sequence hota hai.',
  },
  {
    id: 'q2',
    prompt: 'Teacher ne sum ÷ count karke class average 81 nikala. Ab yeh 81 kya hai?',
    options: ['Raw data', 'Information', 'Input', 'Program'],
    correct: 1,
    explanation:
      'Average nikalne ke liye data process hua (243 ÷ 3 = 81) aur result ka matlab ban gaya — "class average 81 hai". Processing ke baad mila meaningful output information hota hai.',
  },
  {
    id: 'q3',
    prompt: 'Data processing cycle me input kya hota hai?',
    options: ['Information', 'Raw data', 'Output report', 'Decision'],
    correct: 1,
    explanation:
      'Cycle hai: Input (raw data) → Processing (calculation, sorting, summarising) → Output (information). Information output hoti hai, input nahi.',
  },
  {
    id: 'q4',
    prompt: 'Inme se kaunsa statement sahi hai?',
    options: [
      'Information ko process karke data banaya jaata hai.',
      'Data aur information ek hi cheez ke do naam hain.',
      'Data ko process karne ke baad information milti hai.',
      'Information ka koi matlab nahi hota, data ka hota hai.',
    ],
    correct: 2,
    explanation:
      'Data raw input hai; usko process (sum, average, sort, summarise) karne par meaningful information milti hai. Ulta nahi hota, aur apne aap me data ka koi matlab nahi hota — matlab information ke saath aata hai.',
  },
]

function feedbackFor(score: number, total: number) {
  if (score === total) return 'Perfect score! Data aur information ka farak ab clear hai.'
  if (score === total - 1) return 'Almost there — jo galti hui uska explanation ek baar dobara padho.'
  return 'Explanations dhyan se padho, phir "Try again" dabao.'
}

export function LessonQuiz() {
  const { saveQuizScore } = useProgress()
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [checked, setChecked] = useState<Record<string, boolean>>({})

  const total = QUESTIONS.length
  const allChecked = QUESTIONS.every((question) => checked[question.id])
  const correctCount = QUESTIONS.filter(
    (question) => checked[question.id] && answers[question.id] === question.correct,
  ).length

  useEffect(() => {
    if (!allChecked) return
    saveQuizScore(TOPIC_ID, correctCount, total)
  }, [allChecked, correctCount, total, saveQuizScore])

  const reset = () => {
    setAnswers({})
    setChecked({})
  }

  return (
    <div className="flex flex-col gap-4">
      {allChecked && (
        <div
          aria-live="polite"
          className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-primary/40 bg-primary/8 p-4 sm:p-5"
        >
          <div className="flex items-start gap-3">
            <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg border border-primary/45 bg-primary/12 text-primary">
              <CircleCheck className="size-4" />
            </span>
            <div>
              <p className="font-mono text-[10px] tracking-[0.16em] text-primary uppercase">
                Quiz complete
              </p>
              <p className="mt-1 text-[17px] font-semibold text-foreground">
                Score: {correctCount} / {total}
              </p>
              <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                {feedbackFor(correctCount, total)}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={reset}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-line-strong bg-surface-2 px-3.5 text-[13px] font-medium text-foreground transition-colors outline-none hover:border-primary/45 hover:text-primary focus-visible:ring-2 focus-visible:ring-primary/60"
          >
            <RotateCcw className="size-3.5" />
            Try again
          </button>
        </div>
      )}

      <ol className="flex flex-col gap-4">
        {QUESTIONS.map((question, questionIndex) => {
          const chosen = answers[question.id]
          const locked = Boolean(checked[question.id])
          const isRight = locked && chosen === question.correct

          return (
            <li
              key={question.id}
              className="rounded-xl border border-line bg-background/55 p-4 sm:p-5"
            >
              <fieldset disabled={locked}>
                <legend className="flex w-full gap-2.5">
                  <span className="mt-0.5 shrink-0 font-mono text-[11px] tracking-[0.12em] text-primary">
                    Q{questionIndex + 1}
                  </span>
                  <span className="text-[14.5px] leading-snug font-medium text-foreground">
                    {question.prompt}
                  </span>
                </legend>

                <div className="mt-4 flex flex-col gap-2">
                  {question.options.map((option, optionIndex) => {
                    const isChosen = chosen === optionIndex
                    const isCorrectOption = optionIndex === question.correct
                    return (
                      <label
                        key={option}
                        className={cn(
                          'flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-2.5 text-[13.5px] leading-snug transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary/60',
                          locked
                            ? isCorrectOption
                              ? 'border-primary/60 bg-primary/12 text-foreground'
                              : isChosen
                                ? 'border-destructive/60 bg-destructive/12 text-foreground'
                                : 'border-line bg-background/40 text-muted-foreground opacity-70'
                            : isChosen
                              ? 'border-primary/55 bg-primary/10 text-foreground'
                              : 'border-line bg-background/50 text-foreground/85 hover:border-line-strong',
                          locked && 'cursor-default',
                        )}
                      >
                        <input
                          type="radio"
                          name={question.id}
                          value={optionIndex}
                          checked={isChosen}
                          onChange={() =>
                            setAnswers((current) => ({ ...current, [question.id]: optionIndex }))
                          }
                          className="peer sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={cn(
                            'grid size-4 shrink-0 place-items-center rounded-full border',
                            isChosen || (locked && isCorrectOption)
                              ? 'border-primary'
                              : 'border-line-strong',
                          )}
                        >
                          {(isChosen || (locked && isCorrectOption)) && (
                            <span className="size-2 rounded-full bg-primary" />
                          )}
                        </span>
                        <span className="min-w-0 flex-1">{option}</span>
                        {locked && isCorrectOption && (
                          <Check className="size-4 shrink-0 text-primary" aria-label="Correct answer" />
                        )}
                        {locked && isChosen && !isCorrectOption && (
                          <X className="size-4 shrink-0 text-destructive" aria-label="Your answer, incorrect" />
                        )}
                      </label>
                    )
                  })}
                </div>
              </fieldset>

              <div className="mt-3.5 flex flex-col gap-3">
                {!locked ? (
                  <button
                    type="button"
                    disabled={chosen === undefined}
                    onClick={() =>
                      setChecked((current) => ({ ...current, [question.id]: true }))
                    }
                    className="inline-flex h-10 w-fit items-center justify-center gap-2 rounded-lg border border-line-strong bg-surface-2 px-4 text-[13px] font-medium text-foreground transition-colors outline-none hover:border-primary/45 hover:text-primary focus-visible:ring-2 focus-visible:ring-primary/60 disabled:pointer-events-none disabled:opacity-40"
                  >
                    Check answer
                  </button>
                ) : (
                  <div
                    aria-live="polite"
                    className={cn(
                      'rounded-lg border px-3.5 py-3 text-[13px] leading-relaxed',
                      isRight
                        ? 'border-primary/35 bg-primary/8 text-foreground/90'
                        : 'border-destructive/35 bg-destructive/8 text-foreground/90',
                    )}
                  >
                    <p
                      className={cn(
                        'font-mono text-[10px] tracking-[0.14em] uppercase',
                        isRight ? 'text-primary' : 'text-destructive',
                      )}
                    >
                      {isRight
                        ? 'Sahi jawab'
                        : `Nahi — sahi jawab: ${question.options[question.correct]}`}
                    </p>
                    <p className="mt-1.5">{question.explanation}</p>
                  </div>
                )}
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
