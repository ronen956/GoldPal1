import type { Recommendation } from '../lib/recommend'
import LadderMark from './LadderMark'

const CHECKLIST = [
  'Maintain 3 points of contact at all times (two feet and one hand, or two hands and one foot)',
  'Set the ladder up on level, stable ground only',
  "Inspect the ladder for cracks or loose rungs before every use",
  'Never stand on the top rungs marked as off-limits',
]

export default function ResultScreen({
  recommendation,
  onRestart,
}: {
  recommendation: Recommendation
  onRestart: () => void
}) {
  return (
    <div className="flex min-h-svh flex-col items-center px-4 py-10 animate-fade-in">
      <div className="w-full max-w-xl">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-safe-500 shadow-lg shadow-safe-500/30">
            <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none" stroke="white" strokeWidth="2.5">
              <path d="M5 13l4 4 10-10" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <p className="text-sm font-semibold uppercase tracking-wide text-safe-600">Our recommendation for you</p>
          <h1 className="mt-1 text-2xl font-extrabold text-ink-950 sm:text-3xl">{recommendation.title}</h1>
        </div>

        {recommendation.warning && (
          <div className="mb-5 flex items-start gap-3 rounded-xl border-2 border-danger-500 bg-danger-50 px-4 py-3">
            <span className="text-xl">⚠️</span>
            <p className="text-sm font-semibold text-danger-600">{recommendation.warning}</p>
          </div>
        )}

        <div className="mb-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-ink-200 bg-white p-4 shadow-sm">
            <p className="mb-1 text-xs font-semibold text-ink-500">Recommended material</p>
            <p className="text-base font-bold text-ink-900">{recommendation.material}</p>
          </div>
          <div className="rounded-2xl border border-ink-200 bg-white p-4 shadow-sm">
            <p className="mb-1 text-xs font-semibold text-ink-500">Safety & load rating</p>
            <p className="text-base font-bold text-ink-900">
              {recommendation.standard} · {recommendation.standardLabel}
            </p>
          </div>
        </div>

        <div className="mb-5 rounded-2xl border border-ink-200 bg-white p-5 shadow-sm">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-ink-900">
            <span>📋</span> Why we chose this ladder for you
          </h3>
          <ul className="space-y-2.5">
            {recommendation.reasons.map((reason) => (
              <li key={reason} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-700">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                {reason}
              </li>
            ))}
          </ul>
        </div>

        {recommendation.accessories.length > 0 && (
          <div className="mb-5 rounded-2xl border border-ink-200 bg-white p-5 shadow-sm">
            <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-ink-900">
              <span>🧰</span> Extra features to look for
            </h3>
            <ul className="space-y-2.5">
              {recommendation.accessories.map((note) => (
                <li key={note} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-700">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                  {note}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mb-5 rounded-2xl border border-brand-200 bg-brand-50 p-5">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-brand-800">
            <span>✅</span> Pre-climb safety checklist
          </h3>
          <ul className="space-y-2.5">
            {CHECKLIST.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-700">
                <span className="mt-0.5 shrink-0 text-brand-600">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <a
          href="https://www.ladderassociation.org.uk/"
          target="_blank"
          rel="noopener noreferrer"
          className="mb-5 flex items-center justify-between gap-3 rounded-2xl border border-ink-200 bg-white p-4 shadow-sm transition hover:border-brand-300"
        >
          <span className="flex items-center gap-3">
            <LadderMark className="h-8 w-8 shrink-0" />
            <span>
              <span className="block text-sm font-bold text-ink-900">Certified safety training</span>
              <span className="block text-xs text-ink-500">Ladder Association</span>
            </span>
          </span>
          <span className="text-ink-400">→</span>
        </a>

        <button
          type="button"
          onClick={onRestart}
          className="w-full rounded-2xl border-2 border-ink-200 bg-white px-6 py-3.5 text-sm font-bold text-ink-700 transition hover:bg-ink-100"
        >
          Start Over
        </button>
      </div>
    </div>
  )
}
