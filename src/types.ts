export type Lang = 'ar' | 'en'

/** Text in both languages. */
export interface L {
  ar: string
  en: string
}

export type Points = 200 | 400 | 600
export const TIERS: Points[] = [200, 400, 600]

/**
 * How a question is asked.
 * - text: read the question, say the answer
 * - choice: four options on screen
 * - flag: a flag zooms out; name the country
 * - emoji: an emoji rebus; guess the title or phrase
 * - tune: a public-domain melody synthesized in the browser
 * - clues: clues revealed one at a time
 * - order: put the items in the right order
 * - closest: estimate a number, nearest team wins
 * - hum / act / draw / describe: a performer sees a secret and gets the team to guess it
 * - image / video: your own media file (licensed or original)
 */
export type Kind =
  | 'text'
  | 'choice'
  | 'flag'
  | 'emoji'
  | 'tune'
  | 'clues'
  | 'order'
  | 'closest'
  | 'hum'
  | 'act'
  | 'draw'
  | 'describe'
  | 'image'
  | 'video'

export const PERFORMER_KINDS: Kind[] = ['hum', 'act', 'draw', 'describe']
export const isPerformer = (k: Kind) => PERFORMER_KINDS.includes(k)

export interface Question {
  id: string
  points: Points
  kind: Kind
  /** The question. For performer kinds this is optional extra context. */
  q?: L
  /** The answer. For performer kinds this is the secret the performer sees. */
  a: L
  /** choice: options (the answer must be one of them). order: items in the correct order. */
  options?: L[]
  /** flag: ISO 3166 alpha-2 code. */
  flag?: string
  /** emoji: the rebus. */
  emoji?: string
  /** tune: id from src/tunes.ts. */
  tune?: string
  /** clues: shown one by one. */
  clues?: L[]
  /** describe: words the performer may not say. */
  taboo?: L[]
  /** image / video: URL of your own media. */
  image?: string
  video?: string
}

export type GroupId = 'general' | 'play' | 'music' | 'screen' | 'sport' | 'world' | 'gulf' | 'science' | 'puzzles'

export interface Pack {
  id: string
  group: GroupId
  name: L
  blurb: L
  glyph: string
  /** Default kind for the pack's questions; shown on its card. */
  kind: Kind
  /** Background hue for the category art. */
  hue: number
  questions: Question[]
}

export type PowerId = 'call' | 'twice' | 'pit' | 'double' | 'shield' | 'swap'
export const POWERS: PowerId[] = ['call', 'twice', 'pit', 'double', 'shield', 'swap']
export const POWERS_PER_TEAM = 3

export interface Team {
  name: string
  score: number
  /** Power-ups drafted for this game. */
  powers: PowerId[]
  /** Power-ups already used. */
  used: PowerId[]
}

export interface Cell {
  packId: string
  questionId: string
  points: Points
  golden: boolean
  /** Index of the team that won it, -1 for nobody, null while open. */
  result: number | null
}

export type Stage = 'brief' | 'ask' | 'steal' | 'answer'

export interface ActiveQuestion {
  cell: number
  stage: Stage
  /** Power-ups the turn team switched on for this question. */
  on: PowerId[]
  /** Index of the team targeted by The Pit, or null. */
  pitTarget: number | null
}

export interface FinalRound {
  questionId: string
  stage: 'wager' | 'ask' | 'answer' | 'done'
  bets: number[]
  results: (boolean | null)[]
}

export interface Settings {
  askSeconds: number
  stealSeconds: number
  callSeconds: number
  performSeconds: number
  sound: boolean
  finalRound: boolean
}

export type Phase = 'setup' | 'draft' | 'pick' | 'board' | 'final' | 'over'

export interface GameState {
  phase: Phase
  teams: Team[]
  picks: string[]
  cells: Cell[]
  turn: number
  active: ActiveQuestion | null
  final: FinalRound | null
  settings: Settings
  /** Set when a game credit was spent on this game. */
  paid: boolean
}
