export default function SurfaceStability() {
  return (
    <svg viewBox="0 0 420 210" className="w-full h-auto" role="img" aria-label="Comparison of a ladder on flat ground versus a ladder with independently adjustable legs on stairs">
      {/* Flat ground scene */}
      <g>
        <line x1="10" y1="170" x2="200" y2="170" stroke="#a8a29e" strokeWidth="3" />
        <g transform="translate(75,40)">
          <line x1="0" y1="130" x2="25" y2="10" stroke="#78716c" strokeWidth="5" strokeLinecap="round" />
          <line x1="50" y1="130" x2="25" y2="10" stroke="#78716c" strokeWidth="5" strokeLinecap="round" />
          <line x1="8" y1="100" x2="42" y2="100" stroke="#a8a29e" strokeWidth="4" />
          <line x1="12" y1="70" x2="38" y2="70" stroke="#a8a29e" strokeWidth="4" />
          <line x1="16" y1="40" x2="34" y2="40" stroke="#a8a29e" strokeWidth="4" />
        </g>
        <circle cx="180" cy="70" r="14" fill="#dcfce7" stroke="#22c55e" strokeWidth="3" />
        <path d="M173 70 l5 5 10 -11" fill="none" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <text x="100" y="188" textAnchor="middle" fontSize="12" fill="#44403c" fontWeight="600">
          <tspan x="100" dy="0">Flat ground -</tspan>
          <tspan x="100" dy="15">fixed legs are fine</tspan>
        </text>
      </g>

      <line x1="212" y1="10" x2="212" y2="180" stroke="#e7e5e4" strokeWidth="2" strokeDasharray="4 6" />

      {/* Stairs scene */}
      <g transform="translate(220,0)">
        <path d="M10 170 h30 v-20 h30 v-20 h30 v-20 h30 v-20 h70" stroke="#a8a29e" strokeWidth="3" fill="none" />
        <g transform="translate(85,20)">
          <line x1="0" y1="120" x2="30" y2="10" stroke="#78716c" strokeWidth="5" strokeLinecap="round" />
          <line x1="60" y1="150" x2="30" y2="10" stroke="#78716c" strokeWidth="5" strokeLinecap="round" />
          <line x1="6" y1="90" x2="48" y2="105" stroke="#a8a29e" strokeWidth="4" />
          <line x1="12" y1="60" x2="42" y2="72" stroke="#a8a29e" strokeWidth="4" />
          <line x1="18" y1="30" x2="36" y2="38" stroke="#a8a29e" strokeWidth="4" />
        </g>
        <circle cx="175" cy="70" r="14" fill="#dcfce7" stroke="#22c55e" strokeWidth="3" />
        <path d="M168 70 l5 5 10 -11" fill="none" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <text x="100" y="188" textAnchor="middle" fontSize="11" fill="#44403c" fontWeight="600">
          <tspan x="100" dy="0">Stairs - needs</tspan>
          <tspan x="100" dy="15">independent legs</tspan>
        </text>
      </g>
    </svg>
  )
}
