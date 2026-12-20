import { packById, questionById } from '../packs'
import type { GameState, L } from '../types'
import { ranking } from './logic'

/** One highlight line for the recap. `team` colours it; -1 means nobody. */
export interface Highlight {
  id: 'thief' | 'bestSteal' | 'comeback' | 'leadChanges' | 'streak' | 'star' | 'stumped'
  team: number
  /** Values for the line's placeholders. Bilingual values are picked at render time. */
  vars: Record<string, string | number | L>
}

const isL = (v: unknown): v is L => typeof v === 'object' && v !== null && 'ar' in v

/** Fill a highlight's placeholders for one language. */
export function highlightVars(h: Highlight, lang: 'ar' | 'en'): Record<string, string | number> {
  return Object.fromEntries(Object.entries(h.vars).map(([k, v]) => [k, isL(v) ? v[lang] : v]))
}

/** The moments worth sharing, most interesting first (at most `max`). */
export function recap(s: GameState, max = 4): Highlight[] {
  const log = s.log ?? []
  const out: Highlight[] = []
  const name = (i: number) => s.teams[i]?.name ?? ''
  const final = s.teams.map((t) => t.score)
  const winner = ranking(s)[0]

  // Comeback: the deepest hole the winner climbed out of.
  let worst = 0
  for (const p of log) {
    const others = Math.max(...p.scores.filter((_, i) => i !== winner))
    worst = Math.max(worst, others - p.scores[winner])
  }
  if (worst >= 400 && final.filter((x) => x === final[winner]).length === 1) {
    out.push({ id: 'comeback', team: winner, vars: { team: name(winner), pts: worst } })
  }

  // Biggest single steal.
  const steals = log.filter((p) => p.steal)
  const best = steals.reduce<(typeof steals)[number] | null>((b, p) => (!b || p.pts > b.pts ? p : b), null)
  if (best) {
    const cell = s.cells[best.cell]
    const pack = cell && packById(cell.packId)
    out.push({ id: 'bestSteal', team: best.team, vars: { team: name(best.team), pts: best.pts, cat: pack?.name ?? { ar: '', en: '' } } })
  }

  // Most steals.
  const count = s.teams.map((_, i) => steals.filter((p) => p.team === i).length)
  const thief = count.indexOf(Math.max(...count))
  if (count[thief] >= 2 && count.filter((c) => c === count[thief]).length === 1) {
    out.push({ id: 'thief', team: thief, vars: { team: name(thief), n: count[thief] } })
  }

  // Lead changes across the board.
  let leader = -1
  let changes = 0
  for (const p of log) {
    const top = Math.max(...p.scores)
    const leaders = p.scores.map((x, i) => (x === top ? i : -1)).filter((i) => i >= 0)
    if (leaders.length === 1 && top > 0 && leaders[0] !== leader) {
      if (leader !== -1) changes++
      leader = leaders[0]
    }
  }
  if (changes >= 3) out.push({ id: 'leadChanges', team: -1, vars: { n: changes } })

  // Longest run of own-turn answers in a row.
  let bestRun = { team: -1, n: 0 }
  s.teams.forEach((_, i) => {
    let run = 0
    for (const p of log.filter((x) => x.turn === i)) {
      run = p.team === i ? run + 1 : 0
      if (run > bestRun.n) bestRun = { team: i, n: run }
    }
  })
  if (bestRun.n >= 3) out.push({ id: 'streak', team: bestRun.team, vars: { team: name(bestRun.team), n: bestRun.n } })

  // The star question.
  const star = log.find((p) => s.cells[p.cell]?.golden)
  if (star && star.team >= 0) out.push({ id: 'star', team: star.team, vars: { team: name(star.team), pts: star.pts } })

  // The question nobody got: the priciest one.
  const missed = log.filter((p) => p.team < 0).sort((a, b) => s.cells[b.cell].points - s.cells[a.cell].points)[0]
  if (missed) {
    const q = questionById(s.cells[missed.cell].questionId)
    if (q) out.push({ id: 'stumped', team: -1, vars: { answer: q.a } })
  }

  return out.slice(0, max)
}
