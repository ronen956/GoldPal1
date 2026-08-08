export default function ProgressBar({ step, total }: { step: number; total: number }) {
  return (
    <div className="mx-auto w-full max-w-xl px-1">
      <div className="mb-2 flex items-center justify-between text-xs font-medium text-ink-500">
        <span>Question {step} of {total}</span>
        <span>{Math.round((step / total) * 100)}%</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-ink-200">
        <div
          className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-400 transition-all duration-500 ease-out"
          style={{ width: `${(step / total) * 100}%` }}
        />
      </div>
    </div>
  )
}
