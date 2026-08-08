export default function MoveWithoutDescending() {
  return (
    <svg viewBox="0 0 420 190" className="w-full h-auto" role="img" aria-label="A wheeled scaffold tower with locking castors that can be repositioned without climbing down">
      <g transform="translate(140,15)">
        <rect x="0" y="0" width="140" height="120" fill="none" stroke="#f97316" strokeWidth="4" />
        <line x1="0" y1="40" x2="140" y2="40" stroke="#f97316" strokeWidth="3" />
        <line x1="0" y1="80" x2="140" y2="80" stroke="#f97316" strokeWidth="3" />
        <line x1="0" y1="0" x2="140" y2="40" stroke="#fdba74" strokeWidth="2.5" />
        <line x1="140" y1="0" x2="0" y2="40" stroke="#fdba74" strokeWidth="2.5" />
        <line x1="0" y1="40" x2="140" y2="80" stroke="#fdba74" strokeWidth="2.5" />
        <line x1="140" y1="40" x2="0" y2="80" stroke="#fdba74" strokeWidth="2.5" />

        <circle cx="70" cy="60" r="9" fill="#44403c" />
        <line x1="70" y1="69" x2="70" y2="92" stroke="#44403c" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="70" y1="75" x2="55" y2="88" stroke="#44403c" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="70" y1="75" x2="85" y2="88" stroke="#44403c" strokeWidth="4.5" strokeLinecap="round" />

        {/* castors */}
        <circle cx="8" cy="128" r="9" fill="#78716c" />
        <circle cx="132" cy="128" r="9" fill="#78716c" />
        <path d="M2 138 h12 M126 138 h12" stroke="#292524" strokeWidth="2" />
        {/* lock icon */}
        <g transform="translate(-2,124)">
          <rect x="4" y="4" width="10" height="8" rx="1.5" fill="#16a34a" />
          <path d="M6 4 v-3 a3 3 0 0 1 6 0 v3" fill="none" stroke="#16a34a" strokeWidth="1.8" />
        </g>
      </g>

      <text x="210" y="160" textAnchor="middle" fontSize="12.5" fill="#44403c" fontWeight="600">
        <tspan x="210" dy="0">Locking castors let you reposition</tspan>
        <tspan x="210" dy="18">without climbing down</tspan>
      </text>
    </svg>
  )
}
