export default function PodiumPreference() {
  return (
    <svg viewBox="0 0 420 210" className="w-full h-auto" role="img" aria-label="Comparison of standing on ladder rungs versus a guard-railed podium platform">
      {/* standard ladder */}
      <g>
        <g transform="translate(75,30)">
          <line x1="0" y1="130" x2="25" y2="10" stroke="#a8a29e" strokeWidth="5" strokeLinecap="round" />
          <line x1="50" y1="130" x2="25" y2="10" stroke="#a8a29e" strokeWidth="5" strokeLinecap="round" />
          <line x1="8" y1="100" x2="42" y2="100" stroke="#a8a29e" strokeWidth="4" />
          <line x1="12" y1="70" x2="38" y2="70" stroke="#a8a29e" strokeWidth="4" />
          <line x1="16" y1="40" x2="34" y2="40" stroke="#a8a29e" strokeWidth="4" />

          <circle cx="25" cy="58" r="7" fill="#44403c" />
          <line x1="25" y1="65" x2="25" y2="82" stroke="#44403c" strokeWidth="4" strokeLinecap="round" />
          <line x1="25" y1="70" x2="12" y2="80" stroke="#44403c" strokeWidth="4" strokeLinecap="round" />
        </g>
        <text x="100" y="186" textAnchor="middle" fontSize="12" fill="#44403c" fontWeight="600">
          <tspan x="100" dy="0">Standard ladder -</tspan>
          <tspan x="100" dy="15">stand on rungs</tspan>
        </text>
      </g>

      <line x1="212" y1="10" x2="212" y2="180" stroke="#e7e5e4" strokeWidth="2" strokeDasharray="4 6" />

      {/* podium platform */}
      <g transform="translate(220,0)">
        <rect x="40" y="70" width="90" height="14" rx="2" fill="#f97316" />
        <line x1="40" y1="70" x2="20" y2="150" stroke="#78716c" strokeWidth="5" strokeLinecap="round" />
        <line x1="130" y1="70" x2="150" y2="150" stroke="#78716c" strokeWidth="5" strokeLinecap="round" />
        {/* guard rail */}
        <line x1="45" y1="70" x2="45" y2="45" stroke="#fdba74" strokeWidth="4" strokeLinecap="round" />
        <line x1="125" y1="70" x2="125" y2="45" stroke="#fdba74" strokeWidth="4" strokeLinecap="round" />
        <line x1="45" y1="45" x2="125" y2="45" stroke="#fdba74" strokeWidth="4" strokeLinecap="round" />

        <circle cx="85" cy="58" r="8" fill="#44403c" />
        <line x1="85" y1="66" x2="85" y2="70" stroke="#44403c" strokeWidth="4.5" strokeLinecap="round" />

        <text x="85" y="186" textAnchor="middle" fontSize="12" fill="#44403c" fontWeight="600">
          <tspan x="85" dy="0">Podium - guarded</tspan>
          <tspan x="85" dy="15">platform</tspan>
        </text>
      </g>
    </svg>
  )
}
