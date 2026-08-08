import { useState } from 'react'
import type { Question } from '../data/questions'
import InfoModal from './InfoModal'
import ProgressBar from './ProgressBar'

interface QuestionScreenProps<T extends string> {
  question: Question<T>
  step: number
  total: number
  value?: T
  onAnswer: (value: T) => void
  onBack?: () => void
}

export default function QuestionScreen<T extends string>({
  question,
  step,
  total,
  value,
  onAnswer,
  onBack,
}: QuestionScreenProps<T>) {
  const [infoOpen, setInfoOpen] = useState(false)

  return (
    <div className="flex min-h-svh flex-col px-4 py-8">
      <div className="mx-auto w-full max-w-xl">
        <ProgressBar step={step} total={total} />
      </div>

      <div key={question.id} className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center animate-fade-in">
        <div className="mb-6 flex items-start justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-ink-950 sm:text-[28px]">{question.title}</h2>
            <p className="mt-1 text-sm text-ink-500">{question.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => setInfoOpen(true)}
            aria-label="Help and illustration"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-brand-200 bg-brand-50 text-brand-600 transition hover:bg-brand-100"
          >
            <span className="text-lg font-bold">?</span>
          </button>
        </div>

        <div className="grid gap-3">
          {question.options.map((option) => {
            const selected = value === option.id
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => onAnswer(option.id)}
                className={`flex items-center gap-4 rounded-2xl border-2 px-5 py-4 text-left shadow-sm transition active:scale-[0.99] ${
                  selected
                    ? 'border-brand-500 bg-brand-50 ring-2 ring-brand-200'
                    : 'border-ink-200 bg-white hover:border-brand-300 hover:bg-brand-50/40'
                }`}
              >
                <span className="text-2xl">{option.emoji}</span>
                <span className="flex-1">
                  <span className="block font-semibold text-ink-900">{option.title}</span>
                  {option.subtitle && (
                    <span className="mt-0.5 block text-xs text-ink-500">{option.subtitle}</span>
                  )}
                </span>
                <span
                  className={`h-5 w-5 shrink-0 rounded-full border-2 ${
                    selected ? 'border-brand-500 bg-brand-500' : 'border-ink-300'
                  }`}
                >
                  {selected && (
                    <svg viewBox="0 0 20 20" fill="none" className="h-full w-full p-0.5">
                      <path d="M4 10l4 4 8-8" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </span>
              </button>
            )
          })}
        </div>

        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="mt-6 self-start text-sm font-medium text-ink-500 transition hover:text-ink-900"
          >
            ← Back
          </button>
        )}
      </div>

      <InfoModal
        open={infoOpen}
        onClose={() => setInfoOpen(false)}
        text={question.info.text}
        illustration={question.info.illustration}
      />
    </div>
  )
}
