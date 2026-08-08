import type { Answers } from '../types'

export interface Recommendation {
  title: string
  ladderType: string
  material: string
  materialReason: string
  typeReason: string
  standard: string
  standardLabel: string
  standardReason: string
  reasons: string[]
  accessories: string[]
  warning?: string
}

function getMaterial(a: Answers) {
  if (a.electricalWork === 'yes') {
    return {
      material: 'Fibreglass',
      reason:
        'Fibreglass does not conduct electricity, making it the only safe choice when working near live wiring or power lines.',
      warning: 'Never use an aluminum ladder near electrical equipment - risk of electrocution.',
    }
  }
  return {
    material: 'Aluminum',
    reason:
      'Aluminum is lightweight and easy to carry, move, and store, and there is no electrical hazard to guard against here.',
  }
}

function getBaseType(a: Answers) {
  const highish = a.maxHeight === 'high' || a.maxHeight === 'very_high'

  if (a.twoClimbers === 'yes') {
    if (highish || a.surface === 'uneven') {
      return {
        type: 'Mobile Scaffold Tower (dual-rated)',
        reason:
          'Two people working together at height or on uneven ground need a scaffold tower with a guarded platform rated for multiple users - a standard ladder is not built for that load or footprint.',
      }
    }
    return {
      type: 'Twin-Sided (Trestle) Stepladder',
      reason: 'A twin-sided stepladder lets two people work from opposite sides at the same time on flat, stable ground.',
    }
  }

  if (a.moveWithoutDescending === 'yes') {
    if (highish) {
      return {
        type: 'Mobile Scaffold Tower with locking castors',
        reason:
          'A wheeled scaffold tower lets you reposition at height without climbing down each time, while locking castors keep it stable while in use.',
      }
    }
    return {
      type: 'Rolling Platform Ladder with locking castors',
      reason:
        'A platform ladder on locking castors can be rolled to a new spot without climbing down, then locked securely in place before use.',
    }
  }

  if (a.preferPodium === 'yes') {
    if (highish) {
      return {
        type: 'Mobile Scaffold Tower',
        reason:
          'A working podium typically will not reach the height you need, so a scaffold tower is the safer way to get a guarded platform up there.',
      }
    }
    return {
      type: 'Podium Ladder / Mobile Work Platform',
      reason:
        'A podium ladder gives you a guard-railed platform to stand on, which is far more comfortable and stable than standing on rungs for extended tasks.',
    }
  }

  if (a.surface === 'uneven') {
    return {
      type: 'Combination / Multi-Position Ladder',
      reason:
        'Independently adjustable legs let this ladder sit level on stairs or uneven ground instead of rocking on the shortest leg.',
    }
  }

  switch (a.maxHeight) {
    case 'low':
      return {
        type: 'Step Stool',
        reason: 'A compact step stool is all you need for light tasks at low height, and it is easy to store.',
      }
    case 'medium':
      return {
        type: 'Step Ladder',
        reason: 'A standard step ladder comfortably covers this height range for general-purpose work.',
      }
    case 'high':
      return {
        type: 'Extension Ladder',
        reason: 'An extension ladder gives you the reach for this height while resting against a wall or structure for stability.',
      }
    case 'very_high':
    default:
      return {
        type: 'Telescopic / Multi-Section Extension Ladder',
        reason:
          'A telescopic or multi-section extension ladder reaches this height while still collapsing down for transport and storage.',
      }
  }
}

const DUTY_TIERS = [
  { standard: 'EN131 Non-Professional', label: 'ANSI Type III (~100 kg / 220 lb)' },
  { standard: 'EN131 Professional', label: 'ANSI Type II (~115 kg / 250 lb)' },
  { standard: 'EN131 Professional Heavy Duty', label: 'ANSI Type IA (~136 kg / 300 lb)' },
] as const

function getDutyRating(a: Answers) {
  let tier = a.maxWeight === 'heavy' ? 2 : a.maxWeight === 'standard' ? 1 : 0

  if (a.usageType === 'industrial') tier = Math.max(tier, 2)
  else if (a.usageType === 'professional') tier = Math.max(tier, 1)

  if (a.twoClimbers === 'yes') tier = Math.max(tier, 2)

  const chosen = DUTY_TIERS[tier]

  const reasonParts: string[] = []
  reasonParts.push(`Your estimated load and ${a.usageType} usage call for this duty class`)
  if (a.twoClimbers === 'yes') {
    reasonParts.push('raised to account for two simultaneous climbers')
  }

  return {
    standard: chosen.standard,
    label: chosen.label,
    reason: reasonParts.join(', ') + '.',
  }
}

function getAccessories(a: Answers): string[] {
  const notes: string[] = []
  if (a.toolHangers === 'yes') {
    notes.push('Look for a model with a built-in tool tray or attachable hangers so your hands stay free while climbing.')
  }
  if (a.portability === 'vehicle') {
    notes.push('Consider a model designed for vehicle mounting - lightweight and compatible with a roof rack.')
  }
  if (a.portability === 'frequent') {
    notes.push('Prioritize a lightweight, foldable model that is quick to carry and reposition throughout the day.')
  }
  if (a.portability === 'rare') {
    notes.push('Since it will rarely be moved, you can prioritize stability and duty rating over weight.')
  }
  if (a.moveWithoutDescending === 'yes') {
    notes.push('Make sure the model has lockable wheels or castors so it stays put once repositioned.')
  }
  if (a.twoClimbers === 'yes') {
    notes.push('Confirm the manufacturer explicitly rates the model for two simultaneous users - never assume a standard ladder can safely support two people.')
  }
  return notes
}

export function getRecommendation(answers: Answers): Recommendation | null {
  const required: (keyof Answers)[] = [
    'usageType',
    'maxHeight',
    'surface',
    'electricalWork',
    'portability',
    'maxWeight',
    'twoClimbers',
    'moveWithoutDescending',
    'preferPodium',
    'toolHangers',
  ]
  if (required.some((key) => answers[key] === undefined)) return null

  const material = getMaterial(answers)
  const base = getBaseType(answers)
  const duty = getDutyRating(answers)
  const accessories = getAccessories(answers)

  return {
    title: `${base.type} - ${material.material}`,
    ladderType: base.type,
    material: material.material,
    materialReason: material.reason,
    typeReason: base.reason,
    standard: duty.standard,
    standardLabel: duty.label,
    standardReason: duty.reason,
    reasons: [material.reason, base.reason, duty.reason],
    accessories,
    warning: material.warning,
  }
}
