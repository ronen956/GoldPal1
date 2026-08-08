import LadderMark from './LadderMark'

export default function WelcomeScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center px-4 py-12 animate-fade-in">
      <div className="w-full max-w-xl text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-brand-500 shadow-lg shadow-brand-500/30">
          <LadderMark className="h-12 w-12" />
        </div>

        <h1 className="mb-3 text-3xl font-extrabold text-ink-950 sm:text-4xl">
          Ladder Selector Wizard
        </h1>
        <p className="mx-auto mb-8 max-w-md text-[17px] leading-relaxed text-ink-700">
          Falls from height are one of the leading causes of accidents at work and at home.
          Answer a few quick questions and we&apos;ll help you choose the safest, best-fit ladder for the job.
        </p>

        <div className="mb-9 grid gap-3 text-left sm:grid-cols-1">
          {[
            { emoji: '⚡', text: 'Match a safe material to your worksite conditions' },
            { emoji: '📐', text: 'Get the right type, height, and duty rating' },
            { emoji: '🛡️', text: 'Recommendation based on recognized safety standards' },
          ].map((item) => (
            <div
              key={item.text}
              className="flex items-center gap-3 rounded-xl border border-ink-200 bg-white px-4 py-3 shadow-sm"
            >
              <span className="text-xl">{item.emoji}</span>
              <span className="text-sm font-medium text-ink-700">{item.text}</span>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onStart}
          className="w-full rounded-2xl bg-brand-500 px-8 py-4 text-lg font-bold text-white shadow-lg shadow-brand-500/30 transition hover:bg-brand-600 active:scale-[0.98] sm:w-auto"
        >
          Get Started →
        </button>
        <p className="mt-4 text-xs text-ink-500">Takes about two minutes</p>
      </div>
    </div>
  )
}
