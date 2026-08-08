export default function TwoClimbers() {
  return (
    <svg viewBox="0 0 420 210" className="w-full h-auto" role="img" aria-label="Comparison of two people on a standard ladder versus a twin-sided ladder rated for two users">
      {/* standard ladder, two people - unsafe */}
      <g>
        <g transform="translate(75,30)">
          <line x1="0" y1="130" x2="25" y2="10" stroke="#a8a29e" strokeWidth="5" strokeLinecap="round" />
          <line x1="50" y1="130" x2="25" y2="10" stroke="#a8a29e" strokeWidth="5" strokeLinecap="round" />
          <line x1="8" y1="100" x2="42" y2="100" stroke="#a8a29e" strokeWidth="4" />
          <line x1="12" y1="70" x2="38" y2="70" stroke="#a8a29e" strokeWidth="4" />
          <line x1="16" y1="40" x2="34" y2="40" stroke="#a8a29e" strokeWidth="4" />

          <circle cx="25" cy="88" r="7" fill="#44403c" />
          <line x1="25" y1="95" x2="25" y2="112" stroke="#44403c" strokeWidth="4" strokeLinecap="round" />
          <circle cx="25" cy="58" r="7" fill="#44403c" />
          <line x1="25" y1="65" x2="25" y2="82" stroke="#44403c" strokeWidth="4" strokeLinecap="round" />
        </g>
        <circle cx="180" cy="65" r="15" fill="#fee2e2" stroke="#ef4444" strokeWidth="3" />
        <line x1="172" y1="57" x2="188" y2="73" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
        <line x1="188" y1="57" x2="172" y2="73" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
        <text x="100" y="186" textAnchor="middle" fontSize="11.5" fill="#44403c" fontWeight="600">
          <tspan x="100" dy="0">Standard ladder -</tspan>
          <tspan x="100" dy="15">not rated for two</tspan>
        </text>
      </g>

      <line x1="212" y1="10" x2="212" y2="180" stroke="#e7e5e4" strokeWidth="2" strokeDasharray="4 6" />

      {/* twin-sided ladder - safe */}
      <g transform="translate(220,0)">
        <g transform="translate(60,30)">
          <line x1="0" y1="130" x2="45" y2="20" stroke="#f97316" strokeWidth="5" strokeLinecap="round" />
          <line x1="90" y1="130" x2="45" y2="20" stroke="#f97316" strokeWidth="5" strokeLinecap="round" />
          <line x1="10" y1="100" x2="80" y2="100" stroke="#f97316" strokeWidth="4" />
          <line x1="20" y1="70" x2="70" y2="70" stroke="#f97316" strokeWidth="4" />

          <circle cx="22" cy="88" r="7" fill="#44403c" />
          <line x1="22" y1="95" x2="22" y2="112" stroke="#44403c" strokeWidth="4" strokeLinecap="round" />
          <circle cx="68" cy="88" r="7" fill="#44403c" />
          <line x1="68" y1="95" x2="68" y2="112" stroke="#44403c" strokeWidth="4" strokeLinecap="round" />
        </g>
        <circle cx="175" cy="65" r="15" fill="#dcfce7" stroke="#22c55e" strokeWidth="3" />
        <path d="M167 65 l5 5 11 -12" fill="none" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <text x="100" y="186" textAnchor="middle" fontSize="11.5" fill="#44403c" fontWeight="600">
          <tspan x="100" dy="0">Twin-sided - built</tspan>
          <tspan x="100" dy="15">for two users</tspan>
        </text>
      </g>
    </svg>
  )
}
