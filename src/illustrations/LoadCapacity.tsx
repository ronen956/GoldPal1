export default function LoadCapacity() {
  return (
    <svg viewBox="0 0 420 220" className="w-full h-auto" role="img" aria-label="Explanation of load capacity - body weight plus tools and materials">
      {/* person on ladder */}
      <g transform="translate(20,20)">
        <line x1="10" y1="150" x2="35" y2="10" stroke="#a8a29e" strokeWidth="5" strokeLinecap="round" />
        <line x1="65" y1="150" x2="35" y2="10" stroke="#a8a29e" strokeWidth="5" strokeLinecap="round" />
        <line x1="16" y1="120" x2="55" y2="120" stroke="#a8a29e" strokeWidth="4" />
        <line x1="21" y1="90" x2="49" y2="90" stroke="#a8a29e" strokeWidth="4" />
        <line x1="26" y1="60" x2="44" y2="60" stroke="#f97316" strokeWidth="4" />

        <circle cx="35" cy="45" r="9" fill="#44403c" />
        <line x1="35" y1="54" x2="35" y2="82" stroke="#44403c" strokeWidth="5" strokeLinecap="round" />
        <line x1="35" y1="60" x2="18" y2="78" stroke="#44403c" strokeWidth="5" strokeLinecap="round" />
        <line x1="35" y1="60" x2="52" y2="72" stroke="#44403c" strokeWidth="5" strokeLinecap="round" />
        {/* toolbox in hand */}
        <rect x="46" y="68" width="16" height="11" rx="1.5" fill="#f59e0b" />
      </g>

      {/* equation */}
      <g fontSize="14" fill="#292524" fontWeight="600">
        <text x="105" y="70">Body</text>
        <text x="150" y="70" fill="#f97316">+</text>
        <text x="162" y="70">Tools</text>
        <text x="210" y="70" fill="#f97316">+</text>
        <text x="222" y="70">Materials</text>
      </g>
      <g fontSize="12" fill="#78716c">
        <text x="105" y="88">? kg</text>
        <text x="162" y="88">~16 kg</text>
        <text x="222" y="88">~27 kg</text>
      </g>
      <line x1="105" y1="98" x2="330" y2="98" stroke="#e7e5e4" strokeWidth="2" />
      <text x="105" y="118" fontSize="14" fontWeight="700" fill="#ea580c">= total load the ladder must support</text>

      {/* EN131 table */}
      <g transform="translate(105,140)">
        <rect x="0" y="0" width="225" height="66" rx="8" fill="#fff7ed" stroke="#fed7aa" />
        <text x="112" y="18" textAnchor="middle" fontSize="12" fontWeight="700" fill="#9a3412">EN131 Standard</text>
        <line x1="0" y1="26" x2="225" y2="26" stroke="#fed7aa" />
        <text x="10" y="42" fontSize="11" fill="#44403c">Professional</text>
        <text x="215" y="42" textAnchor="end" fontSize="11" fill="#44403c" fontWeight="700">Intensive load</text>
        <text x="10" y="58" fontSize="11" fill="#44403c">Non-Professional</text>
        <text x="215" y="58" textAnchor="end" fontSize="11" fill="#44403c" fontWeight="700">Light load</text>
      </g>
    </svg>
  )
}
