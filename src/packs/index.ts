import type { GroupId, L, Pack } from '../types'
import { TIERS } from '../types'
import animals from './animals'
import { describeIt, actIt, drawIt } from './play'
import { emojiMovies, emojiProverbs } from './emoji'
import { arabFlags, worldFlags } from './flags'
import food from './food'
import football from './football'
import general from './general'
import geography from './geography'
import gulf from './gulf'
import history from './history'
import movies from './movies'
import { classical, humIt, nameTheTune } from './music'
import { anime, cars } from './niche'
import { capitals, closest, inOrder, whoAmI } from './puzzles'
import science from './science'
import space from './space'

/**
 * To add a category: create a pack with `pack(...)` (text questions) or
 * `packQ(...)` (any kind) from ./helpers, with at least two questions per
 * tier (200/400/600), then add it to this list.
 */
export const PACKS: Pack[] = [
  general,
  actIt,
  nameTheTune,
  worldFlags,
  emojiMovies,
  football,
  drawIt,
  whoAmI,
  gulf,
  humIt,
  describeIt,
  arabFlags,
  geography,
  capitals,
  movies,
  anime,
  emojiProverbs,
  closest,
  inOrder,
  classical,
  history,
  science,
  space,
  animals,
  food,
  cars,
]

export const GROUPS: { id: GroupId; name: L; glyph: string }[] = [
  { id: 'play', name: { ar: 'تمثيل ورسم', en: 'Act & draw' }, glyph: '🎭' },
  { id: 'music', name: { ar: 'موسيقى', en: 'Music' }, glyph: '🎵' },
  { id: 'general', name: { ar: 'ثقافة عامة', en: 'General' }, glyph: '💡' },
  { id: 'world', name: { ar: 'العالم', en: 'World' }, glyph: '🌍' },
  { id: 'screen', name: { ar: 'أفلام وأنمي', en: 'Screen' }, glyph: '🎬' },
  { id: 'sport', name: { ar: 'رياضة وسيارات', en: 'Sport & cars' }, glyph: '⚽' },
  { id: 'puzzles', name: { ar: 'ألغاز', en: 'Puzzles' }, glyph: '🧩' },
  { id: 'gulf', name: { ar: 'الخليج والعرب', en: 'Gulf & Arab' }, glyph: '🐪' },
  { id: 'science', name: { ar: 'علوم وطبيعة', en: 'Science & nature' }, glyph: '🔬' },
]

export const packById = (id: string) => PACKS.find((p) => p.id === id)

export const questionById = (id: string) => {
  for (const p of PACKS) {
    const q = p.questions.find((x) => x.id === id)
    if (q) return q
  }
  return undefined
}

// Catch content mistakes while developing.
if (import.meta.env.DEV) {
  const ids = new Set<string>()
  for (const p of PACKS) {
    if (ids.has(p.id)) console.error(`Duplicate pack id ${p.id}`)
    ids.add(p.id)
    for (const tier of TIERS) {
      const n = p.questions.filter((q) => q.points === tier).length
      if (n < 2) console.error(`Pack ${p.id} has only ${n} questions worth ${tier}`)
    }
    for (const q of p.questions) {
      if (q.kind === 'choice' && !q.options?.some((o) => o.en === q.a.en)) console.error(`${q.id}: answer not among options`)
      if (q.kind === 'flag' && !q.flag) console.error(`${q.id}: missing flag`)
      if (q.kind === 'tune' && !q.tune) console.error(`${q.id}: missing tune`)
    }
  }
}
