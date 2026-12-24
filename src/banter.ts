import { pickQuip, QUIP_EVENT, type Moment } from './adlibs'
import { sayQuip } from './announcer'
import type { GameState, Lang, Settings } from './types'

/** Maybe say something about this moment: a caption for everyone, Brian's voice in English games. */
export function quip(moment: Moment, lang: Lang, settings: Settings) {
  if (!settings.banter) return
  const q = pickQuip(moment, lang)
  if (!q) return
  window.dispatchEvent(new CustomEvent(QUIP_EVENT, { detail: q }))
  if (settings.announcer && lang === 'en') void sayQuip(q.moment, q.index)
}

const leaders = (scores: number[]) => {
  const top = Math.max(...scores)
  return scores.flatMap((s, i) => (s === top ? [i] : []))
}

/**
 * The moment worth a word after the question just played, the biggest first:
 * the last tile, a new leader, a tie at the top, a streak, a runaway, halfway, a steal,
 * a 600 cracked, nobody knowing it, or just a right answer.
 */
export function momentAfterPlay(s: GameState): Moment | null {
  const log = s.log ?? []
  const play = log[log.length - 1]
  if (!play) return null
  const before = log.length > 1 ? log[log.length - 2].scores : s.teams.map(() => 0)
  const open = s.cells.filter((c) => c.result === null).length
  const total = s.cells.length

  if (open === 0) return null // the final round or the results take it from here
  if (open === 1) return 'last'
  const now = leaders(play.scores)
  const was = leaders(before)
  const top = Math.max(...play.scores)
  if (top > 0 && now.length === 1 && was.length === 1 && now[0] !== was[0]) return 'lead'
  if (top > 0 && now.length > 1 && was.length === 1 && play.team >= 0) return 'tie'
  if (play.team >= 0) {
    const run = [...log].reverse().findIndex((p) => p.team !== play.team)
    const streak = run === -1 ? log.length : run
    if (streak === 3 || streak === 5) return 'streak'
  }
  const gap = (sc: number[]) => {
    const sorted = [...sc].sort((a, b) => b - a)
    return sorted[0] - sorted[1]
  }
  if (gap(play.scores) >= 1500 && gap(before) < 1500) return 'runaway'
  if (open === Math.floor(total / 2)) return 'halfway'
  if (play.steal) return 'stolen'
  if (play.team === -1) return 'nobody'
  if (play.pts >= 600) return 'genius'
  if (open > 0) return 'correct'
  return null
}
