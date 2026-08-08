export default function LadderMark({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#f97316" />
      <g stroke="#fff" strokeWidth="4" strokeLinecap="round">
        <line x1="20" y1="10" x2="14" y2="54" />
        <line x1="44" y1="10" x2="50" y2="54" />
        <line x1="16.5" y1="20" x2="47.5" y2="20" />
        <line x1="15.6" y1="30" x2="48.4" y2="30" />
        <line x1="14.8" y1="40" x2="49.2" y2="40" />
      </g>
    </svg>
  )
}
