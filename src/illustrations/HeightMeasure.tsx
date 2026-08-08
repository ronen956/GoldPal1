export default function HeightMeasure() {
  return (
    <svg viewBox="0 0 420 240" className="w-full h-auto" role="img" aria-label="Explanation of how to calculate a safe ladder working height">
      {/* Step ladder */}
      <g transform="translate(30,20)">
        <line x1="10" y1="190" x2="55" y2="10" stroke="#78716c" strokeWidth="5" strokeLinecap="round" />
        <line x1="95" y1="190" x2="55" y2="10" stroke="#78716c" strokeWidth="5" strokeLinecap="round" />
        <line x1="18" y1="160" x2="87" y2="160" stroke="#a8a29e" strokeWidth="4" />
        <line x1="24" y1="130" x2="81" y2="130" stroke="#a8a29e" strokeWidth="4" />
        <line x1="30" y1="100" x2="76" y2="100" stroke="#a8a29e" strokeWidth="4" />
        <line x1="36" y1="70" x2="70" y2="70" stroke="#ef4444" strokeWidth="5" />
        <line x1="42" y1="40" x2="65" y2="40" stroke="#ef4444" strokeWidth="5" />

        {/* danger zone shading top 3 rungs */}
        <rect x="30" y="20" width="55" height="80" fill="#fee2e2" opacity="0.5" />
        <text x="55" y="14" textAnchor="middle" fontSize="10" fill="#dc2626" fontWeight="700">Do not stand here</text>

        {/* person standing on safe rung */}
        <circle cx="53" cy="90" r="8" fill="#44403c" />
        <line x1="53" y1="98" x2="53" y2="122" stroke="#44403c" strokeWidth="4" strokeLinecap="round" />
        <line x1="53" y1="102" x2="38" y2="118" stroke="#44403c" strokeWidth="4" strokeLinecap="round" />
        <line x1="53" y1="102" x2="68" y2="112" stroke="#44403c" strokeWidth="4" strokeLinecap="round" />

        <text x="55" y="215" textAnchor="middle" fontSize="13" fill="#44403c" fontWeight="600">Step Ladder</text>
        <text x="55" y="230" textAnchor="middle" fontSize="10" fill="#78716c">Top 3 rungs are off-limits</text>
      </g>

      {/* measuring tape */}
      <g transform="translate(180,20)">
        <line x1="10" y1="10" x2="10" y2="180" stroke="#f97316" strokeWidth="3" />
        <line x1="2" y1="10" x2="18" y2="10" stroke="#f97316" strokeWidth="3" />
        <line x1="2" y1="180" x2="18" y2="180" stroke="#f97316" strokeWidth="3" />
        {[10, 40, 70, 100, 130, 160].map((y) => (
          <line key={y} x1="6" y1={y} x2="14" y2={y} stroke="#f97316" strokeWidth="2" />
        ))}
        <text x="10" y="200" textAnchor="middle" fontSize="10" fill="#78716c">1.75 m (avg. height)</text>
      </g>

      {/* Extension ladder */}
      <g transform="translate(260,20)">
        <line x1="10" y1="190" x2="50" y2="10" stroke="#78716c" strokeWidth="5" strokeLinecap="round" />
        <line x1="90" y1="190" x2="50" y2="10" stroke="#78716c" strokeWidth="5" strokeLinecap="round" />
        {[170, 150, 130, 110, 90, 70, 50].map((y, i) => {
          const t = (190 - y) / 180
          const x1 = 10 + t * 40
          const x2 = 90 - t * 40
          const danger = i >= 5
          return <line key={y} x1={x1} y1={y} x2={x2} y2={y} stroke={danger ? '#ef4444' : '#a8a29e'} strokeWidth={danger ? 5 : 4} />
        })}
        <rect x="30" y="10" width="40" height="55" fill="#fee2e2" opacity="0.5" />
        <text x="50" y="7" textAnchor="middle" fontSize="9" fill="#dc2626" fontWeight="700">Top 4 rungs off-limits</text>

        <circle cx="48" cy="80" r="8" fill="#44403c" />
        <line x1="48" y1="88" x2="48" y2="112" stroke="#44403c" strokeWidth="4" strokeLinecap="round" />
        <line x1="48" y1="92" x2="34" y2="108" stroke="#44403c" strokeWidth="4" strokeLinecap="round" />
        <line x1="48" y1="92" x2="62" y2="100" stroke="#44403c" strokeWidth="4" strokeLinecap="round" />

        <text x="50" y="215" textAnchor="middle" fontSize="13" fill="#44403c" fontWeight="600">Extension Ladder</text>
        <text x="50" y="230" textAnchor="middle" fontSize="10" fill="#78716c">Top 4 rungs are off-limits</text>
      </g>
    </svg>
  )
}
