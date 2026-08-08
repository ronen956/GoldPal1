export default function UsageDutyRating() {
  const tiers = [
    {
      label: 'Private',
      desc: ['Occasional', 'home use'],
      rating: ['Light', 'Duty'],
      emoji: '🏠',
      color: '#22c55e',
      bg: '#dcfce7',
    },
    {
      label: 'Professional',
      desc: ['Daily', 'commercial use'],
      rating: ['Heavy', 'Duty'],
      emoji: '🧰',
      color: '#f59e0b',
      bg: '#fef3c7',
    },
    {
      label: 'Industrial',
      desc: ['Constant', 'heavy-duty use'],
      rating: ['Extra Heavy', 'Duty'],
      emoji: '🏭',
      color: '#ef4444',
      bg: '#fee2e2',
    },
  ]
  return (
    <svg viewBox="0 0 420 190" className="w-full h-auto" role="img" aria-label="Comparison of private, professional, and industrial ladder duty ratings">
      {tiers.map((tier, i) => (
        <g key={tier.label} transform={`translate(${10 + i * 138},10)`}>
          <rect x="0" y="0" width="122" height="170" rx="10" fill={tier.bg} stroke={tier.color} strokeWidth="1.5" />
          <circle cx="61" cy="34" r="18" fill="#fff" stroke={tier.color} strokeWidth="2" />
          <text x="61" y="40" textAnchor="middle" fontSize="16">{tier.emoji}</text>
          <text x="61" y="70" textAnchor="middle" fontSize="13" fontWeight="700" fill="#292524">{tier.label}</text>
          <text x="61" y="87" textAnchor="middle" fontSize="9" fill="#78716c">
            <tspan x="61" dy="0">{tier.desc[0]}</tspan>
            <tspan x="61" dy="12">{tier.desc[1]}</tspan>
          </text>
          <line x1="14" y1="114" x2="108" y2="114" stroke={tier.color} strokeWidth="1" opacity="0.5" />
          <text x="61" y="132" textAnchor="middle" fontSize="9.5" fill="#78716c">Duty rating</text>
          <text x="61" y="150" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={tier.color}>
            <tspan x="61" dy="0">{tier.rating[0]}</tspan>
            <tspan x="61" dy="14">{tier.rating[1]}</tspan>
          </text>
        </g>
      ))}
    </svg>
  )
}
