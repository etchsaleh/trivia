import type { GroupId, L, Pack } from '../types'
import { TIERS } from '../types'
import { emojiMovies, emojiProverbs } from './emoji'
import { hitSongs, screenThemes } from './music'
import { blackWhiteFlags, countryShapes, dotOnTheMap, flagFragments, landmarks, minimalPosters, onTheMap } from './pictures'
import { egyptGeneral, egyptMusic, egyptScreen } from './egypt'
import { actIt, actMovies, actShows, describeIt, drawIt } from './play'
import { capitals, didYouKnow, startsWith } from './more'
import { arabFaces, intlFaces, zoomIn } from './photos'
import { closest, inOrder, theLink, whoAmI } from './puzzles'
import { anime, animals, cars, food, football, general, geography, gulf, history, movies, science, space } from './trivia'

/**
 * To add a category: create a pack with `pack(...)` (text questions) or
 * `packQ(...)` (any kind) from ./helpers, with at least two questions per
 * tier (200/400/600), then add it to this list.
 */
export const PACKS: Pack[] = [
  general,
  didYouKnow,
  capitals,
  arabFaces,
  intlFaces,
  zoomIn,
  startsWith,
  actMovies,
  egyptScreen,
  onTheMap,
  minimalPosters,
  landmarks,
  actIt,
  flagFragments,
  theLink,
  egyptMusic,
  actShows,
  football,
  whoAmI,
  countryShapes,
  gulf,
  egyptGeneral,
  dotOnTheMap,
  blackWhiteFlags,
  emojiMovies,
  describeIt,
  geography,
  movies,
  anime,
  emojiProverbs,
  closest,
  inOrder,
  hitSongs,
  screenThemes,
  history,
  science,
  space,
  animals,
  food,
  cars,
]

export const GROUPS: { id: GroupId; name: L; glyph: string }[] = [
  { id: 'play', name: { ar: 'تمثيل ووصف', en: 'Act & describe' }, glyph: '🎭' },
  { id: 'music', name: { ar: 'موسيقى', en: 'Music' }, glyph: '🎵' },
  { id: 'general', name: { ar: 'ثقافة عامة', en: 'General' }, glyph: '💡' },
  { id: 'world', name: { ar: 'العالم', en: 'World' }, glyph: '🌍' },
  { id: 'screen', name: { ar: 'أفلام وأنمي', en: 'Screen' }, glyph: '🎬' },
  { id: 'sport', name: { ar: 'رياضة وسيارات', en: 'Sport & cars' }, glyph: '⚽' },
  { id: 'puzzles', name: { ar: 'ألغاز', en: 'Puzzles' }, glyph: '🧩' },
  { id: 'egypt', name: { ar: 'مصر', en: 'Egypt' }, glyph: '🏺' },
  { id: 'gulf', name: { ar: 'الخليج والعرب', en: 'Gulf & Arab' }, glyph: '🐪' },
  { id: 'science', name: { ar: 'علوم وطبيعة', en: 'Science & nature' }, glyph: '🔬' },
]

/** Packs taken out of the catalogue: still found by id, so a game already using one plays on. */
const RETIRED = [drawIt]

export const packById = (id: string) => PACKS.find((p) => p.id === id) ?? RETIRED.find((p) => p.id === id)

export const questionById = (id: string) => {
  for (const p of [...PACKS, ...RETIRED]) {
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
      if (q.kind === 'picture' && !q.art) console.error(`${q.id}: missing art`)
      if (q.kind === 'link' && q.items?.length !== 4) console.error(`${q.id}: a link needs four items`)
      if (q.kind === 'clues' && !q.clues?.length) console.error(`${q.id}: missing clues`)
      if (q.kind === 'order' && (q.options?.length ?? 0) < 3) console.error(`${q.id}: order needs at least three items`)
      if (q.kind === 'tune' && !q.tune) console.error(`${q.id}: missing tune`)
    }
  }
}
