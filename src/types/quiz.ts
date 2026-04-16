import type { Persona } from './persona'

export interface QuizResult {
  mainPersona: Persona
  subPersona: Persona
  scores: Record<string, number>
  isEasterEgg: boolean
  timestamp: number
}

export interface QuizState {
  answers: Record<string, string>   // questionId -> optionId
  currentIndex: number
  completed: boolean
}
