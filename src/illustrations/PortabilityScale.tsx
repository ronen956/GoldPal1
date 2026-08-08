export default function PortabilityScale() {
  const items = [
    {
      emoji: '📍',
      label: 'Rarely moved',
      desc: ['A few meters,', '<1×/day'],
      priority: ['Stability', 'matters most'],
    },
    {
      emoji: '🚐',
      label: 'Vehicle-mounted',
      desc: ['Transported', 'between sites'],
      priority: ['Fits your', 'vehicle rack'],
    },
    {
      emoji: '🏃',
      label: 'Frequently moved',
      desc: ['25 m+, several', 'times a day'],
      priority: ['Light weight', 'matters most'],
    },
  ]
  return (
    <svg viewBox="0 0 420 185" className="w-full h-auto" role="img" aria-label="Comparison of how often the ladder needs to be moved and what to prioritize">
      {items.map((item, i) => (
        <g key={item.label} transform={`translate(${10 + i * 138},10)`}>
          <rect x="0" y="0" width="122" height="165" rx="10" fill="#fafaf9" stroke="#e7e5e4" strokeWidth="1.5" />
          <circle cx="61" cy="34" r="18" fill="#fff7ed" stroke="#f97316" strokeWidth="1.5" />
          <text x="61" y="41" textAnchor="middle" fontSize="17">{item.emoji}</text>
          <text x="61" y="68" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#292524">{item.label}</text>
          <text x="61" y="84" textAnchor="middle" fontSize="8.5" fill="#78716c">
            <tspan x="61" dy="0">{item.desc[0]}</tspan>
            <tspan x="61" dy="11">{item.desc[1]}</tspan>
          </text>
          <line x1="14" y1="110" x2="108" y2="110" stroke="#e7e5e4" strokeWidth="1" />
          <text x="61" y="130" textAnchor="middle" fontSize="9.5" fill="#ea580c" fontWeight="600">
            <tspan x="61" dy="0">{item.priority[0]}</tspan>
            <tspan x="61" dy="13">{item.priority[1]}</tspan>
          </text>
        </g>
      ))}
    </svg>
  )
}
