import { PACKS, packById, questionById } from '../packs'
import { store } from '../storage'
import type { ActiveQuestion, Cell, GameState, PowerId, Question, Settings, Team } from '../types'
import { isPerformer, POWERS, POWERS_PER_TEAM, TIERS } from '../types'

export const MIN_TEAMS = 2
export const MAX_TEAMS = 4
/** Questions per tier per category (two columns on the board). */
export const PER_TIER = 2

export const DEFAULT_SETTINGS: Settings = {
  askSeconds: 60,
  stealSeconds: 20,
  callSeconds: 30,
  performSeconds: 60,
  sound: true,
  finalRound: true,
  announcer: false,
  banter: true,
}

export const DEFAULT_POWERS: PowerId[] = ['call', 'twice', 'pit']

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
  final: null,
  settings,
  paid: false,
  log: [],
})

export type Action =
  | { type: 'start'; names: string[] }
  | { type: 'setPowers'; team: number; powers: PowerId[] }
  | { type: 'confirmDraft' }
  | { type: 'pick'; packId: string }
  | { type: 'unpick' }
  | { type: 'randomFill' }
  | { type: 'buildBoard' }
  | { type: 'open'; cell: number }
  | { type: 'begin' }
  | { type: 'power'; id: PowerId; target?: number }
  | { type: 'steal' }
  | { type: 'stealNext' }
  | { type: 'reveal' }
  | { type: 'award'; team: number }
  | { type: 'adjust'; team: number; delta: number }
  | { type: 'end' }
  | { type: 'finalBet'; team: number; bet: number }
  | { type: 'finalStart' }
  | { type: 'finalReveal' }
  | { type: 'finalMark'; team: number; right: boolean }
  | { type: 'finalFinish' }
  | { type: 'settings'; patch: Partial<Settings> }
  | { type: 'reset' }
  | { type: 'restore'; state: GameState }

const freshTeam = (name: string): Team => ({ name, score: 0, powers: [...DEFAULT_POWERS], used: [] })

/* ---------- question history: avoid repeats across games on this device ---------- */

const USED_KEY = 'used'
export const loadUsed = (): string[] => {
  try {
    return JSON.parse(store.get(USED_KEY) || '[]')
  } catch {
    return []
  }
}
const markUsed = (id: string) => store.set(USED_KEY, JSON.stringify([...loadUsed().filter((x) => x !== id), id].slice(-3000)))
export const clearUsed = () => store.remove(USED_KEY)

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Fresh questions first (shuffled), then the ones played longest ago. */
function rankQuestions(pool: Question[], used: string[]) {
  const usedSet = new Set(used)
  const fresh = shuffle(pool.filter((q) => !usedSet.has(q.id)))
  const stale = pool.filter((q) => usedSet.has(q.id)).sort((a, b) => used.indexOf(a.id) - used.indexOf(b.id))
  return [...fresh, ...stale]
}

/** Two questions per tier per pack, preferring ones not played on this device. One golden tile. */
export function buildCells(picks: string[], used: string[]): Cell[] {
  const cells: Cell[] = []
  for (const packId of picks) {
    const pack = packById(packId)
    if (!pack) continue
    const columns: Cell[][] = Array.from({ length: PER_TIER }, () => [])
    for (const tier of TIERS) {
      const chosen = rankQuestions(
        pack.questions.filter((q) => q.points === tier),
        used,
      ).slice(0, PER_TIER)
      chosen.forEach((q, col) => columns[col].push({ packId, questionId: q.id, points: tier, golden: false, result: null }))
    }
    // Layout per category: column A (200,400,600) then column B (200,400,600).
    columns.forEach((col) => cells.push(...col))
  }
  const candidates = cells.map((c, i) => (c.points >= 400 ? i : -1)).filter((i) => i >= 0)
  if (candidates.length) cells[candidates[Math.floor(Math.random() * candidates.length)]].golden = true
  return cells
}

/** How many unplayed questions remain on this device for a pack. */
export function freshCount(packId: string, used: string[]): number {
  const pack = packById(packId)
  if (!pack) return 0
  const usedSet = new Set(used)
  return pack.questions.filter((q) => !usedSet.has(q.id)).length
}

/** A replacement question for Swap: same category and tier, not on the board. */
export function swapCandidate(s: GameState, cellIdx: number): string | undefined {
  const cell = s.cells[cellIdx]
  const pack = packById(cell.packId)
  if (!pack) return undefined
  const onBoard = new Set(s.cells.map((c) => c.questionId))
  return rankQuestions(
    pack.questions.filter((q) => q.points === cell.points && !onBoard.has(q.id)),
    loadUsed(),
  )[0]?.id
}

function pickFinalQuestion(s: GameState): string | undefined {
  const onBoard = new Set(s.cells.map((c) => c.questionId))
  const ok = (q: Question) => q.points === 600 && q.kind === 'text' && !onBoard.has(q.id)
  const fromPicks = s.picks.flatMap((id) => packById(id)?.questions ?? []).filter(ok)
  const pool = fromPicks.length ? fromPicks : PACKS.flatMap((p) => p.questions).filter(ok)
  return rankQuestions(pool, loadUsed())[0]?.id
}

/** Highest a team may wager in the final round. */
export const maxBet = (t: Team) => Math.max(t.score, 600)

/** Points a team would get for the active question. */
export function awardValue(s: GameState, team: number): number {
  if (!s.active) return 0
  const cell = s.cells[s.active.cell]
  let pts = cell.points * (cell.golden ? 2 : 1)
  if (team === s.turn && s.active.on.includes('double')) pts *= 2
  return pts
}

/** Power-ups that still make sense once the steal is open. */
export const STEAL_OK: PowerId[] = ['twice', 'pit', 'double']

/** The teams that steal, one guess each, in play order after the team whose turn it is. */
export const stealQueue = (s: GameState) => s.teams.map((_, i) => (s.turn + 1 + i) % s.teams.length).slice(0, s.teams.length - 1)

/** The team guessing now during the steal, or null outside it. */
export const stealer = (s: GameState) => (s.active?.stage === 'steal' ? (stealQueue(s)[s.active.stealIdx ?? 0] ?? null) : null)

/** Whether the other teams get a steal on the active question. */
export function stealAllowed(s: GameState): boolean {
  if (!s.active || s.active.on.includes('shield')) return false
  const q = questionById(s.cells[s.active.cell].questionId)
  return q?.kind !== 'closest'
}

export const powerAvailable = (t: Team, id: PowerId) => t.powers.includes(id) && !t.used.includes(id)

/* ---------- reducer ---------- */

export function reducer(s: GameState, a: Action): GameState {
  switch (a.type) {
    case 'start':
      return { ...initialState(s.settings), phase: 'draft', teams: a.names.map(freshTeam) }

    case 'setPowers': {
      const powers = a.powers.filter((p) => POWERS.includes(p)).slice(0, POWERS_PER_TEAM)
      return { ...s, teams: s.teams.map((t, i) => (i === a.team ? { ...t, powers } : t)) }
    }

    case 'confirmDraft':
      if (s.teams.some((t) => t.powers.length !== POWERS_PER_TEAM)) return s
      return { ...s, phase: 'pick' }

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
      return { ...s, phase: 'board', cells: buildCells(s.picks, loadUsed()), turn: 0, active: null, paid: true }
    }

    case 'open': {
      const cell = s.cells[a.cell]
      if (!cell || cell.result !== null || s.active) return s
      const q = questionById(cell.questionId)
      return { ...s, active: { cell: a.cell, stage: q && isPerformer(q.kind) ? 'brief' : 'ask', on: [], pitTarget: null } }
    }

    case 'begin':
      return s.active?.stage === 'brief' ? { ...s, active: { ...s.active, stage: 'ask' } } : s

    case 'power': {
      // One power-up per question. Tap another to switch, tap the same one to drop it.
      // The choice stays open until the answer is shown; Swap locks it (the question changed).
      const act = s.active
      if (!act || act.stage === 'answer') return s
      const current = act.on[0]
      if (current === 'swap') return s
      const refund = (t: Team) => (current ? { ...t, used: t.used.filter((p) => p !== current) } : t)
      let teams = s.teams.map((t, i) => (i === s.turn ? refund(t) : t))
      let active: ActiveQuestion = { ...act, on: [], pitTarget: null }
      if (current === a.id) return { ...s, teams, active }
      if (act.stage === 'steal' && !STEAL_OK.includes(a.id)) return s
      if (!powerAvailable(teams[s.turn], a.id)) return s
      let cells = s.cells
      active = { ...active, on: [a.id] }
      if (a.id === 'pit') {
        const target = a.target ?? (s.teams.length === 2 ? 1 - s.turn : undefined)
        if (target === undefined || target === s.turn) return s
        active = { ...active, pitTarget: target }
      }
      if (a.id === 'swap') {
        const next = swapCandidate(s, act.cell)
        if (!next) return s
        cells = s.cells.map((c, i) => (i === act.cell ? { ...c, questionId: next } : c))
        const q = questionById(next)
        active = { ...active, stage: q && isPerformer(q.kind) ? 'brief' : 'ask' }
      }
      teams = teams.map((t, i) => (i === s.turn ? { ...t, used: [...t.used, a.id] } : t))
      return { ...s, teams, cells, active }
    }

    case 'steal':
      // Once the turn team has answered (or run out of time), the others get their go.
      if (!s.active || s.active.stage !== 'ask' || !stealAllowed(s)) return s
      return { ...s, active: { ...s.active, stage: 'steal', stealIdx: 0 } }

    case 'stealNext': {
      // Over to the next team in the queue; the last one's guess leads to the reveal.
      const i = s.active?.stealIdx ?? 0
      if (s.active?.stage !== 'steal' || i >= stealQueue(s).length - 1) return s
      return { ...s, active: { ...s.active, stealIdx: i + 1 } }
    }

    case 'reveal':
      return s.active ? { ...s, active: { ...s.active, stage: 'answer' } } : s

    case 'award': {
      if (!s.active) return s
      const act = s.active
      const cell = s.cells[act.cell]
      const pts = a.team >= 0 ? awardValue(s, a.team) : 0
      const teams = s.teams.map((t, i) => {
        let score = t.score
        if (i === a.team) score += pts
        // The Pit: only bites if the team that used it answers correctly.
        if (act.pitTarget !== null && a.team === s.turn && i === act.pitTarget) score -= pts
        return { ...t, score }
      })
      const cells = s.cells.map((c, i) => (i === act.cell ? { ...c, result: a.team } : c))
      markUsed(cell.questionId)
      const done = cells.every((c) => c.result !== null)
      const q = questionById(cell.questionId)
      const steal = a.team >= 0 && a.team !== s.turn && q?.kind !== 'closest'
      const log = [...(s.log ?? []), { cell: act.cell, turn: s.turn, team: a.team, pts, steal, scores: teams.map((t) => t.score) }]
      const next: GameState = { ...s, teams, cells, log, active: null, turn: (s.turn + 1) % s.teams.length }
      return done ? reducer(next, { type: 'end' }) : next
    }

    case 'adjust':
      return { ...s, teams: s.teams.map((t, i) => (i === a.team ? { ...t, score: t.score + a.delta } : t)) }

    case 'end': {
      const questionId = s.settings.finalRound ? pickFinalQuestion(s) : undefined
      if (!questionId) return { ...s, active: null, phase: 'over' }
      return {
        ...s,
        active: null,
        phase: 'final',
        final: { questionId, stage: 'wager', bets: s.teams.map(() => 0), results: s.teams.map(() => null) },
      }
    }

    case 'finalBet': {
      if (!s.final || s.final.stage !== 'wager') return s
      const bet = Math.max(0, Math.min(maxBet(s.teams[a.team]), a.bet))
      return { ...s, final: { ...s.final, bets: s.final.bets.map((b, i) => (i === a.team ? bet : b)) } }
    }

    case 'finalStart':
      return s.final ? { ...s, final: { ...s.final, stage: 'ask' } } : s

    case 'finalReveal':
      return s.final ? { ...s, final: { ...s.final, stage: 'answer' } } : s

    case 'finalMark':
      if (!s.final) return s
      return { ...s, final: { ...s.final, results: s.final.results.map((r, i) => (i === a.team ? a.right : r)) } }

    case 'finalFinish': {
      const f = s.final
      if (!f || f.results.some((r) => r === null)) return s
      markUsed(f.questionId)
      const teams = s.teams.map((t, i) => ({ ...t, score: t.score + (f.results[i] ? f.bets[i] : -f.bets[i]) }))
      return { ...s, teams, final: { ...f, stage: 'done' }, phase: 'over' }
    }

    case 'settings':
      return { ...s, settings: { ...s.settings, ...a.patch } }

    case 'reset':
      return initialState(s.settings)

    case 'restore':
      return a.state
  }
}

/** Ranking: indices of teams sorted by score, best first. */
export const ranking = (s: GameState) => s.teams.map((_, i) => i).sort((a, b) => s.teams[b].score - s.teams[a].score)
