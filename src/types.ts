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
 * - picture: guess what an image shows. With a `mask`, only part of it is visible
 *   (a cropped window or a few tiles), and the full image appears with the answer
 * - emoji: an emoji rebus; guess the title or phrase
 * - tune: a public-domain melody synthesized in the browser
 * - link: four items on cards; name what connects them
 * - clues: three first-person clues shown together; name the person
 * - order: put the items in the right order
 * - closest: estimate a number, nearest team wins
 * - act / draw / describe: a performer gets the secret on their phone (QR code)
 *   and gets their team to guess it
 * - video: your own media file (licensed or original)
 */
export type Kind = 'text' | 'picture' | 'emoji' | 'tune' | 'link' | 'clues' | 'order' | 'closest' | 'act' | 'draw' | 'describe' | 'video'

export const PERFORMER_KINDS: Kind[] = ['act', 'draw', 'describe']
export const isPerformer = (k: Kind) => PERFORMER_KINDS.includes(k)

/** What a picture question shows. */
export type Art =
  | { flag: string } // ISO code, artwork in src/art/flags.ts
  | { poster: string } // id in src/art/posters.tsx
  | { shape: string } // id in src/art/shapes.ts (country outline)
  | { map: string; hi?: string; dot?: [lon: number, lat: number] } // region in src/art/maps.ts; highlight a country (Natural Earth name) or drop a pin
  | { landmark: string } // id in src/art/landmarks.tsx (original silhouette)
  | { src: string; ratio?: number } // your own image file (imported or in public/); ratio = width / height; contain = whole image on a light card (logos)

/**
 * Which part of a picture is visible before the answer.
 * - crop: a window [x, y, size] in percent of the image (square in image proportions)
 * - tiles: a grid [cols, rows]; `show` lists the visible tile numbers, row by row from 0
 * - mono: black and white; the colour comes back with the answer
 */
export type Mask = { crop: [number, number, number] } | { tiles: [number, number]; show: number[] } | { mono: true }

export interface Question {
  id: string
  points: Points
  kind: Kind
  /** The question or prompt. For performer kinds this is optional extra context. */
  q?: L
  /** The answer. For performer kinds this is the secret the performer sees. */
  a: L
  /** order: items in the correct order. */
  options?: L[]
  /** picture */
  art?: Art
  mask?: Mask
  /** emoji: the rebus. */
  emoji?: string
  /** tune: id from src/tunes.ts. */
  tune?: string
  /** link: the four items. */
  items?: { emoji: string; text: L }[]
  /** clues: shown together. */
  clues?: L[]
  /** describe: words the performer may not say. */
  taboo?: L[]
  /** video: URL of your own media. */
  video?: string
}

export type GroupId = 'general' | 'play' | 'music' | 'screen' | 'sport' | 'world' | 'gulf' | 'egypt' | 'science' | 'puzzles'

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
  /** During the steal: whose go it is, as a position in stealQueue(). */
  stealIdx?: number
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
  /** Brian reads questions and answers aloud (English games). */
  announcer: boolean
  /** The host chips in with a quip now and then (a caption, and Brian's voice when he's on). */
  banter: boolean
}

/** One awarded question, kept for the end-of-game recap. */
export interface Play {
  cell: number
  /** Team whose turn it was. */
  turn: number
  /** Team that scored, -1 for nobody. */
  team: number
  pts: number
  steal: boolean
  /** Every team's score right after this question. */
  scores: number[]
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
  /** What happened on each question, in order (older saves may lack it). */
  log?: Play[]
}
