import type { Pack, Points, Question } from '../types'

type Row = [points: Points, qAr: string, qEn: string, aAr: string, aEn: string, image?: string]

/** Compact way to write a pack: one row per question. */
export function pack(meta: Omit<Pack, 'questions'>, rows: Row[]): Pack {
  const questions: Question[] = rows.map(([points, qAr, qEn, aAr, aEn, image], i) => ({
    id: `${meta.id}-${i + 1}`,
    points,
    q: { ar: qAr, en: qEn },
    a: { ar: aAr, en: aEn },
    image,
  }))
  return { ...meta, questions }
}
