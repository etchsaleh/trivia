import type { Pack } from '../types'
import general from './general'
import geography from './geography'
import football from './football'
import science from './science'
import history from './history'
import food from './food'
import gulf from './gulf'
import movies from './movies'
import animals from './animals'
import space from './space'

/**
 * To add a pack: create a file next to this one using `pack(...)` from
 * ./helpers, give it at least two questions per tier (200/400/600), then
 * add it to this list.
 */
export const PACKS: Pack[] = [general, geography, football, science, history, food, gulf, movies, animals, space]

export const packById = (id: string) => PACKS.find((p) => p.id === id)

export const questionById = (id: string) => {
  for (const p of PACKS) {
    const q = p.questions.find((x) => x.id === id)
    if (q) return q
  }
  return undefined
}
