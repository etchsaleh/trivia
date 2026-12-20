export type Lang = 'ar' | 'en'

/** Text in both languages. */
export interface L {
  ar: string
  en: string
}

export type Points = 200 | 400 | 600
export const TIERS: Points[] = [200, 400, 600]

export interface Question {
  id: string
  points: Points
  q: L
  a: L
  /** Optional image URL (relative to /public or absolute). */
  image?: string
}

export interface Pack {
  id: string
  name: L
  blurb: L
  /** A single short glyph (emoji or character) shown on the pack card. */
  glyph: string
  questions: Question[]
}

export type LifelineId = 'call' | 'twice' | 'pit'

export interface Team {
  name: string
  score: number
  /** true while the lifeline is still available. */
  lifelines: Record<LifelineId, boolean>
}

export interface Cell {
  packId: string
  questionId: string
  points: Points
  /** Index of the team that won it, -1 for nobody, null while open. */
  result: number | null
}

export type Stage = 'ask' | 'steal' | 'answer'

export interface ActiveQuestion {
  cell: number
  stage: Stage
  /** Lifelines the turn team switched on for this question. */
  call: boolean
  twice: boolean
  /** Index of the team targeted by The Pit, or null. */
  pitTarget: number | null
}

export interface Settings {
  askSeconds: number
  stealSeconds: number
  callSeconds: number
  sound: boolean
}

export type Phase = 'setup' | 'pick' | 'board' | 'over'

export interface GameState {
  phase: Phase
  teams: Team[]
  picks: string[]
  cells: Cell[]
  turn: number
  active: ActiveQuestion | null
  settings: Settings
}
