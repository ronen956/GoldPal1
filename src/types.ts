export type UsageType = 'private' | 'professional' | 'industrial'
export type HeightRange = 'low' | 'medium' | 'high' | 'very_high'
export type SurfaceType = 'flat' | 'uneven'
export type YesNo = 'yes' | 'no'
export type PortabilityNeed = 'rare' | 'vehicle' | 'frequent'
export type WeightClass = 'light' | 'standard' | 'heavy'

export interface Answers {
  usageType?: UsageType
  maxHeight?: HeightRange
  surface?: SurfaceType
  electricalWork?: YesNo
  portability?: PortabilityNeed
  maxWeight?: WeightClass
  twoClimbers?: YesNo
  moveWithoutDescending?: YesNo
  preferPodium?: YesNo
  toolHangers?: YesNo
}

export type QuestionId = keyof Answers

export interface QuestionOption<T extends string = string> {
  id: T
  title: string
  subtitle?: string
  emoji: string
}
