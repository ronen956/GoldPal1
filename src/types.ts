export type EnvironmentAnswer =
  | 'electrical'
  | 'heights_roof'
  | 'uneven_stairs'
  | 'attic_access'
  | 'light_home'

export type HeightAnswer = 'low' | 'medium' | 'high'

export type UsageAnswer = 'home' | 'commercial'

export interface Answers {
  environment?: EnvironmentAnswer
  height?: HeightAnswer
  usage?: UsageAnswer
}

export type QuestionId = keyof Answers

export interface QuestionOption<T extends string = string> {
  id: T
  title: string
  subtitle?: string
  emoji: string
}
