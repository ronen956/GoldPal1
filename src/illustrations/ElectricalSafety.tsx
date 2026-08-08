export default function ElectricalSafety() {
  return (
    <svg viewBox="0 0 420 220" className="w-full h-auto" role="img" aria-label="Comparison of a dangerous aluminum ladder near power lines versus a safe fibreglass ladder">
      {/* Power line - left scene */}
      <g>
        <line x1="10" y1="30" x2="150" y2="30" stroke="#78716c" strokeWidth="2" />
        <circle cx="10" cy="30" r="3" fill="#78716c" />
        <circle cx="150" cy="30" r="3" fill="#78716c" />
        <path d="M40 30 q10 15 0 30" stroke="#f59e0b" strokeWidth="2" fill="none" />
        <path d="M75 30 q10 15 0 30" stroke="#f59e0b" strokeWidth="2" fill="none" />
        <path d="M110 30 q10 15 0 30" stroke="#f59e0b" strokeWidth="2" fill="none" />

        {/* aluminum ladder */}
        <g transform="translate(55,70)">
          <line x1="0" y1="90" x2="20" y2="0" stroke="#a8a29e" strokeWidth="5" strokeLinecap="round" />
          <line x1="40" y1="90" x2="20" y2="0" stroke="#a8a29e" strokeWidth="5" strokeLinecap="round" />
          <line x1="4" y1="70" x2="34" y2="70" stroke="#a8a29e" strokeWidth="4" />
          <line x1="8" y1="50" x2="30" y2="50" stroke="#a8a29e" strokeWidth="4" />
          <line x1="12" y1="30" x2="26" y2="30" stroke="#a8a29e" strokeWidth="4" />
          {/* person */}
          <circle cx="20" cy="12" r="7" fill="#44403c" />
          <line x1="20" y1="19" x2="20" y2="40" stroke="#44403c" strokeWidth="4" strokeLinecap="round" />
          <line x1="20" y1="24" x2="35" y2="15" stroke="#44403c" strokeWidth="4" strokeLinecap="round" />
        </g>

        <circle cx="130" cy="60" r="16" fill="#fee2e2" stroke="#ef4444" strokeWidth="3" />
        <line x1="121" y1="51" x2="139" y2="69" stroke="#ef4444" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="139" y1="51" x2="121" y2="69" stroke="#ef4444" strokeWidth="3.5" strokeLinecap="round" />

        <text x="75" y="205" textAnchor="middle" fontSize="13" fill="#44403c" fontWeight="600">Aluminum conducts electricity</text>
      </g>

      {/* divider */}
      <line x1="210" y1="10" x2="210" y2="200" stroke="#e7e5e4" strokeWidth="2" strokeDasharray="4 6" />

      {/* Fibreglass ladder - right scene */}
      <g transform="translate(210,0)">
        <line x1="10" y1="30" x2="150" y2="30" stroke="#78716c" strokeWidth="2" />
        <circle cx="10" cy="30" r="3" fill="#78716c" />
        <circle cx="150" cy="30" r="3" fill="#78716c" />
        <path d="M40 30 q10 15 0 30" stroke="#f59e0b" strokeWidth="2" fill="none" />
        <path d="M75 30 q10 15 0 30" stroke="#f59e0b" strokeWidth="2" fill="none" />
        <path d="M110 30 q10 15 0 30" stroke="#f59e0b" strokeWidth="2" fill="none" />

        <g transform="translate(55,70)">
          <line x1="0" y1="90" x2="20" y2="0" stroke="#f97316" strokeWidth="5" strokeLinecap="round" />
          <line x1="40" y1="90" x2="20" y2="0" stroke="#f97316" strokeWidth="5" strokeLinecap="round" />
          <line x1="4" y1="70" x2="34" y2="70" stroke="#f97316" strokeWidth="4" />
          <line x1="8" y1="50" x2="30" y2="50" stroke="#f97316" strokeWidth="4" />
          <line x1="12" y1="30" x2="26" y2="30" stroke="#f97316" strokeWidth="4" />
          <circle cx="20" cy="12" r="7" fill="#44403c" />
          <line x1="20" y1="19" x2="20" y2="40" stroke="#44403c" strokeWidth="4" strokeLinecap="round" />
          <line x1="20" y1="24" x2="35" y2="15" stroke="#44403c" strokeWidth="4" strokeLinecap="round" />
        </g>

        <circle cx="130" cy="60" r="16" fill="#dcfce7" stroke="#22c55e" strokeWidth="3" />
        <path d="M122 60 l6 6 12 -13" fill="none" stroke="#16a34a" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />

        <text x="75" y="205" textAnchor="middle" fontSize="12" fill="#44403c" fontWeight="600">Fibreglass does not conduct</text>
      </g>
    </svg>
  )
}
