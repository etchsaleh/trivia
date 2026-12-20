import { PACKS, packById } from '../packs'
import { store } from '../storage'
import type { Cell, GameState, LifelineId, Settings, Team } from '../types'
import { TIERS } from '../types'

export const MIN_TEAMS = 2
export const MAX_TEAMS = 4
/** Questions per tier per category (two columns on the board). */
export const PER_TIER = 2

export const DEFAULT_SETTINGS: Settings = { askSeconds: 60, stealSeconds: 20, callSeconds: 30, sound: true }

/** Every game has 6 categories with 2 teams, otherwise 2 per team. */
export const categoriesPerTeam = (teams: number) => (teams === 2 ? 3 : 2)
export const categoriesNeeded = (teams: number) => teams * categoriesPerTeam(teams)

/** Team that picks the next category (round robin). */
export const pickingTeam = (s: GameState) => s.picks.length % s.teams.length

export const initialState = (settings: Settings = DEFAULT_SETTINGS): GameState => ({
  phase: 'setup',
  teams: [],
  picks: [],
  cells: [],
  turn: 0,
  active: null,
  settings,
})

export type Action =
  | { type: 'start'; names: string[] }
  | { type: 'pick'; packId: string }
  | { type: 'unpick' }
  | { type: 'randomFill' }
  | { type: 'buildBoard' }
  | { type: 'open'; cell: number }
  | { type: 'cancel' }
  | { type: 'lifeline'; id: LifelineId; target?: number }
  | { type: 'steal' }
  | { type: 'reveal' }
  | { type: 'award'; team: number }
  | { type: 'adjust'; team: number; delta: number }
  | { type: 'end' }
  | { type: 'settings'; patch: Partial<Settings> }
  | { type: 'reset' }
  | { type: 'restore'; state: GameState }

const freshTeam = (name: string): Team => ({
  name,
  score: 0,
  lifelines: { call: true, twice: true, pit: true },
})

/* ---------- question history: avoid repeats across games on this device ---------- */

const USED_KEY = 'majlis.used'
export const loadUsed = (): string[] => {
  try {
    return JSON.parse(store.get(USED_KEY) || '[]')
  } catch {
    return []
  }
}
const saveUsed = (ids: string[]) => store.set(USED_KEY, JSON.stringify(ids.slice(-2000)))
export const clearUsed = () => store.remove(USED_KEY)

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Two questions per tier per pack, preferring ones not played on this device. */
export function buildCells(picks: string[], used: string[]): Cell[] {
  const usedSet = new Set(used)
  const cells: Cell[] = []
  for (const packId of picks) {
    const pack = packById(packId)
    if (!pack) continue
    const columns: Cell[][] = Array.from({ length: PER_TIER }, () => [])
    for (const tier of TIERS) {
      const pool = pack.questions.filter((q) => q.points === tier)
      const fresh = shuffle(pool.filter((q) => !usedSet.has(q.id)))
      // Oldest-played first when we run out of fresh ones.
      const stale = pool.filter((q) => usedSet.has(q.id)).sort((a, b) => used.indexOf(a.id) - used.indexOf(b.id))
      const chosen = [...fresh, ...stale].slice(0, PER_TIER)
      chosen.forEach((q, col) => columns[col].push({ packId, questionId: q.id, points: tier, result: null }))
    }
    // Layout per category: column A (200,400,600) then column B (200,400,600).
    columns.forEach((col) => cells.push(...col))
  }
  return cells
}

/** How many unplayed questions remain on this device for a pack. */
export function freshCount(packId: string, used: string[]): number {
  const pack = packById(packId)
  if (!pack) return 0
  const usedSet = new Set(used)
  return pack.questions.filter((q) => !usedSet.has(q.id)).length
}

/* ---------- reducer ---------- */

export function reducer(s: GameState, a: Action): GameState {
  switch (a.type) {
    case 'start':
      return { ...initialState(s.settings), phase: 'pick', teams: a.names.map(freshTeam) }

    case 'pick': {
      if (s.picks.includes(a.packId) || s.picks.length >= categoriesNeeded(s.teams.length)) return s
      return { ...s, picks: [...s.picks, a.packId] }
    }

    case 'unpick':
      return { ...s, picks: s.picks.slice(0, -1) }

    case 'randomFill': {
      const need = categoriesNeeded(s.teams.length) - s.picks.length
      const rest = shuffle(PACKS.map((p) => p.id).filter((id) => !s.picks.includes(id)))
      return { ...s, picks: [...s.picks, ...rest.slice(0, need)] }
    }

    case 'buildBoard': {
      if (s.picks.length < categoriesNeeded(s.teams.length)) return s
      return { ...s, phase: 'board', cells: buildCells(s.picks, loadUsed()), turn: 0, active: null }
    }

    case 'open': {
      const cell = s.cells[a.cell]
      if (!cell || cell.result !== null || s.active) return s
      return { ...s, active: { cell: a.cell, stage: 'ask', call: false, twice: false, pitTarget: null } }
    }

    case 'cancel': {
      if (!s.active) return s
      // Give back any lifelines switched on for this question.
      const { call, twice, pitTarget } = s.active
      const teams = s.teams.map((t, i) =>
        i === s.turn
          ? {
              ...t,
              lifelines: {
                call: t.lifelines.call || call,
                twice: t.lifelines.twice || twice,
                pit: t.lifelines.pit || pitTarget !== null,
              },
            }
          : t,
      )
      return { ...s, teams, active: null }
    }

    case 'lifeline': {
      if (!s.active || s.active.stage !== 'ask') return s
      const team = s.teams[s.turn]
      if (!team.lifelines[a.id]) return s
      let active = s.active
      if (a.id === 'call') active = { ...active, call: true }
      if (a.id === 'twice') active = { ...active, twice: true }
      if (a.id === 'pit') {
        const target = a.target ?? (s.teams.length === 2 ? 1 - s.turn : undefined)
        if (target === undefined || target === s.turn) return s
        active = { ...active, pitTarget: target }
      }
      const teams = s.teams.map((t, i) => (i === s.turn ? { ...t, lifelines: { ...t.lifelines, [a.id]: false } } : t))
      return { ...s, teams, active }
    }

    case 'steal':
      return s.active ? { ...s, active: { ...s.active, stage: 'steal' } } : s

    case 'reveal':
      return s.active ? { ...s, active: { ...s.active, stage: 'answer' } } : s

    case 'award': {
      if (!s.active) return s
      const cell = s.cells[s.active.cell]
      const pts = cell.points
      const { pitTarget } = s.active
      const teams = s.teams.map((t, i) => {
        let score = t.score
        if (i === a.team) score += pts
        // The Pit: only bites if the team that used it answers correctly.
        if (pitTarget !== null && a.team === s.turn && i === pitTarget) score -= pts
        return { ...t, score }
      })
      const cells = s.cells.map((c, i) => (i === s.active!.cell ? { ...c, result: a.team } : c))
      saveUsed([...loadUsed().filter((id) => id !== cell.questionId), cell.questionId])
      const done = cells.every((c) => c.result !== null)
      return {
        ...s,
        teams,
        cells,
        active: null,
        turn: (s.turn + 1) % s.teams.length,
        phase: done ? 'over' : s.phase,
      }
    }

    case 'adjust':
      return {
        ...s,
        teams: s.teams.map((t, i) => (i === a.team ? { ...t, score: t.score + a.delta } : t)),
      }

    case 'end':
      return { ...s, active: null, phase: 'over' }

    case 'settings':
      return { ...s, settings: { ...s.settings, ...a.patch } }

    case 'reset':
      return initialState(s.settings)

    case 'restore':
      return a.state
  }
}

/** Points the Pit would take for the active question, for display. */
export const activePoints = (s: GameState) => (s.active ? s.cells[s.active.cell].points : 0)

/** Ranking: indices of teams sorted by score, best first. */
export const ranking = (s: GameState) =>
  s.teams.map((_, i) => i).sort((a, b) => s.teams[b].score - s.teams[a].score)
