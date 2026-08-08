export default function ToolHangers() {
  return (
    <svg viewBox="0 0 420 190" className="w-full h-auto" role="img" aria-label="A ladder with an integrated tool tray and hooks keeping hands free while climbing">
      <g transform="translate(150,20)">
        <line x1="0" y1="140" x2="30" y2="10" stroke="#78716c" strokeWidth="5" strokeLinecap="round" />
        <line x1="60" y1="140" x2="30" y2="10" stroke="#78716c" strokeWidth="5" strokeLinecap="round" />
        <line x1="10" y1="105" x2="50" y2="105" stroke="#a8a29e" strokeWidth="4" />
        <line x1="15" y1="70" x2="45" y2="70" stroke="#a8a29e" strokeWidth="4" />
        <line x1="20" y1="35" x2="40" y2="35" stroke="#a8a29e" strokeWidth="4" />

        {/* tool tray */}
        <rect x="-15" y="98" width="30" height="14" rx="2" fill="#f97316" />
        <rect x="-10" y="86" width="8" height="14" rx="1.5" fill="#9a3412" />
        <line x1="0" y1="86" x2="0" y2="98" stroke="#9a3412" strokeWidth="4" strokeLinecap="round" />

        {/* hanging hooks with tools */}
        <path d="M55 60 q10 0 10 10 v10" fill="none" stroke="#a8a29e" strokeWidth="2.5" />
        <rect x="60" y="78" width="6" height="16" rx="1.5" fill="#f59e0b" />

        <circle cx="30" cy="18" r="8" fill="#44403c" />
        <line x1="30" y1="26" x2="30" y2="45" stroke="#44403c" strokeWidth="4" strokeLinecap="round" />
      </g>

      <text x="210" y="170" textAnchor="middle" fontSize="12.5" fill="#44403c" fontWeight="600">
        Trays and hooks keep your hands free to climb
      </text>
    </svg>
  )
}
