import type { ReactNode } from 'react'
import type {
  HeightRange,
  PortabilityNeed,
  QuestionOption,
  SurfaceType,
  UsageType,
  WeightClass,
  YesNo,
} from '../types'
import ElectricalSafety from '../illustrations/ElectricalSafety'
import HeightMeasure from '../illustrations/HeightMeasure'
import LoadCapacity from '../illustrations/LoadCapacity'
import UsageDutyRating from '../illustrations/UsageDutyRating'
import SurfaceStability from '../illustrations/SurfaceStability'
import PortabilityScale from '../illustrations/PortabilityScale'
import TwoClimbers from '../illustrations/TwoClimbers'
import MoveWithoutDescending from '../illustrations/MoveWithoutDescending'
import PodiumPreference from '../illustrations/PodiumPreference'
import ToolHangers from '../illustrations/ToolHangers'

export interface QuestionInfo {
  text: string
  illustration: ReactNode
}

export interface Question<T extends string> {
  id:
    | 'usageType'
    | 'maxHeight'
    | 'surface'
    | 'electricalWork'
    | 'portability'
    | 'maxWeight'
    | 'twoClimbers'
    | 'moveWithoutDescending'
    | 'preferPodium'
    | 'toolHangers'
  title: string
  subtitle: string
  options: QuestionOption<T>[]
  info: QuestionInfo
}

export const usageTypeQuestion: Question<UsageType> = {
  id: 'usageType',
  title: "What's the primary use for this ladder?",
  subtitle: 'This sets the baseline safety and duty rating',
  options: [
    { id: 'private', emoji: '🏠', title: 'Private', subtitle: 'Occasional home / DIY use' },
    { id: 'professional', emoji: '🧰', title: 'Professional', subtitle: 'Commercial or trade work' },
    { id: 'industrial', emoji: '🏭', title: 'Industrial', subtitle: 'Heavy daily industrial use' },
  ],
  info: {
    text: 'How often and how hard the ladder gets used sets the minimum safety margin it needs. Industrial and daily professional use call for a higher duty rating than occasional home tasks, even before factoring in weight.',
    illustration: <UsageDutyRating />,
  },
}

export const maxHeightQuestion: Question<HeightRange> = {
  id: 'maxHeight',
  title: "What's the maximum working height you need to reach?",
  subtitle: 'This determines the ladder size and type',
  options: [
    { id: 'low', emoji: '📏', title: 'Up to 2.5 m', subtitle: 'Low shelves, home ceilings' },
    { id: 'medium', emoji: '📐', title: '2.5-4 m', subtitle: 'Most exteriors, single-story roofs' },
    { id: 'high', emoji: '🏗️', title: '4-6 m', subtitle: 'Two-story work, gutters, rooftops' },
    { id: 'very_high', emoji: '🏢', title: 'Over 6 m', subtitle: 'Tall buildings, industrial structures' },
  ],
  info: {
    text: '"Working height" is the average person\'s height (about 1.75 m) plus the highest rung you are allowed to safely stand on. Standing higher than that risks a fall from overreaching - it is never worth stretching for the last bit of height.',
    illustration: <HeightMeasure />,
  },
}

export const surfaceQuestion: Question<SurfaceType> = {
  id: 'surface',
  title: 'What kind of surface will the ladder stand on?',
  subtitle: 'Uneven ground needs a different leg design',
  options: [
    { id: 'flat', emoji: '⬜', title: 'Flat & stable ground', subtitle: 'Level floors, driveways, pavement' },
    { id: 'uneven', emoji: '🪜', title: 'Stairs or uneven ground', subtitle: 'Staircases, slopes, uneven yards' },
  ],
  info: {
    text: 'On stairs or uneven ground, a ladder with fixed-length legs rocks on its shortest leg and can tip over. Independently adjustable legs let each foot find its own level, keeping the ladder stable.',
    illustration: <SurfaceStability />,
  },
}

export const electricalWorkQuestion: Question<YesNo> = {
  id: 'electricalWork',
  title: 'Will you be working near live electrical equipment?',
  subtitle: 'This decides the only safe material to use',
  options: [
    { id: 'yes', emoji: '⚡', title: 'Yes', subtitle: 'Near wiring or power lines' },
    { id: 'no', emoji: '✅', title: 'No', subtitle: 'No electrical exposure' },
  ],
  info: {
    text: 'Aluminum conducts electricity, so it must never be used near live wiring or power lines. Fibreglass does not conduct electricity, making it the only safe material for electrical work.',
    illustration: <ElectricalSafety />,
  },
}

export const portabilityQuestion: Question<PortabilityNeed> = {
  id: 'portability',
  title: 'How often will you need to move the ladder around?',
  subtitle: 'This affects how much weight matters',
  options: [
    { id: 'rare', emoji: '📍', title: 'Rarely', subtitle: 'A few meters, less than once a day' },
    { id: 'vehicle', emoji: '🚐', title: 'Vehicle-mounted', subtitle: 'Transported between job sites' },
    { id: 'frequent', emoji: '🏃', title: 'Frequently', subtitle: 'Over 25 m, several times a day' },
  ],
  info: {
    text: 'A ladder that rarely moves can prioritize stability and duty rating over weight. One that gets carried across a site all day needs to be light and quick to fold, and a vehicle-mounted ladder needs to fit your rack.',
    illustration: <PortabilityScale />,
  },
}

export const maxWeightQuestion: Question<WeightClass> = {
  id: 'maxWeight',
  title: "What's the estimated maximum weight the ladder must hold?",
  subtitle: 'Include your own body weight plus tools and materials',
  options: [
    { id: 'light', emoji: '🪶', title: 'Up to 100 kg', subtitle: '(~220 lb) body weight plus light tools' },
    { id: 'standard', emoji: '🧱', title: '100-150 kg', subtitle: '(~220-330 lb) body weight plus tools and materials' },
    { id: 'heavy', emoji: '🏋️', title: 'Over 150 kg', subtitle: '(~330 lb+) heavy tools or extra load' },
  ],
  info: {
    text: "A ladder's duty rating must cover your body weight plus everything you carry up with you - tools, paint, materials. Underestimating this total is one of the most common causes of ladder failure.",
    illustration: <LoadCapacity />,
  },
}

export const twoClimbersQuestion: Question<YesNo> = {
  id: 'twoClimbers',
  title: 'Will two people ever need to climb at the same time?',
  subtitle: 'Standard ladders are built for one user only',
  options: [
    { id: 'yes', emoji: '👥', title: 'Yes', subtitle: 'Two people working together' },
    { id: 'no', emoji: '🧍', title: 'No', subtitle: 'One person at a time' },
  ],
  info: {
    text: 'Most ladders are rated for a single climber - putting two people on one exceeds its duty rating and footprint, and can cause it to buckle or tip. Twin-sided ladders and scaffold towers are built and rated for two.',
    illustration: <TwoClimbers />,
  },
}

export const moveWithoutDescendingQuestion: Question<YesNo> = {
  id: 'moveWithoutDescending',
  title: 'Do you need to reposition the ladder without climbing down each time?',
  subtitle: 'Frequent up-and-down trips are a common fall risk',
  options: [
    { id: 'yes', emoji: '🛞', title: 'Yes', subtitle: 'Reposition while staying up' },
    { id: 'no', emoji: '🚶', title: 'No', subtitle: "I'll climb down first" },
  ],
  info: {
    text: 'Climbing down and back up every time you need to shift position is a common moment for slips. Locking castors on a platform or scaffold tower let you roll to a new spot and lock it in place instead.',
    illustration: <MoveWithoutDescending />,
  },
}

export const preferPodiumQuestion: Question<YesNo> = {
  id: 'preferPodium',
  title: 'Would you prefer a working podium over a standard ladder?',
  subtitle: 'A platform with guard-rails instead of rungs',
  options: [
    { id: 'yes', emoji: '🛡️', title: 'Yes', subtitle: 'Guarded platform to stand on' },
    { id: 'no', emoji: '🪜', title: 'No', subtitle: 'A standard ladder is fine' },
  ],
  info: {
    text: 'A podium ladder gives you a guard-railed platform to stand on rather than a narrow rung, which is far more comfortable and stable for tasks that keep you in one spot for a while.',
    illustration: <PodiumPreference />,
  },
}

export const toolHangersQuestion: Question<YesNo> = {
  id: 'toolHangers',
  title: 'Do you need tool trays or hangers on the ladder?',
  subtitle: 'Keeps your hands free while climbing',
  options: [
    { id: 'yes', emoji: '🧰', title: 'Yes', subtitle: 'Tray or hooks for tools' },
    { id: 'no', emoji: '🙌', title: 'No', subtitle: "I won't carry tools up" },
  ],
  info: {
    text: 'Carrying tools in your hands while climbing means you cannot maintain three points of contact. A built-in tray or hangers keep tools secured and your hands free for the ladder.',
    illustration: <ToolHangers />,
  },
}

export const questions = [
  usageTypeQuestion,
  maxHeightQuestion,
  surfaceQuestion,
  electricalWorkQuestion,
  portabilityQuestion,
  maxWeightQuestion,
  twoClimbersQuestion,
  moveWithoutDescendingQuestion,
  preferPodiumQuestion,
  toolHangersQuestion,
] as const
