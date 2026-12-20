import type { Kind, Pack, Points, Question } from '../types'

type Meta = Omit<Pack, 'questions' | 'kind'> & { kind?: Kind }
type Row = [points: Points, qAr: string, qEn: string, aAr: string, aEn: string, image?: string]

/** Classic text pack: one row per question. */
export function pack(meta: Meta, rows: Row[]): Pack {
  const kind = meta.kind ?? 'text'
  const questions: Question[] = rows.map(([points, qAr, qEn, aAr, aEn, image], i) => ({
    id: `${meta.id}-${i + 1}`,
    kind: image ? 'image' : kind,
    points,
    q: { ar: qAr, en: qEn },
    a: { ar: aAr, en: aEn },
    image,
  }))
  return { ...meta, kind, questions }
}

export type QIn = Omit<Question, 'id' | 'kind'> & { kind?: Kind }

/** Pack of any question kind, written as objects. */
export function packQ(meta: Meta & { kind: Kind }, qs: QIn[]): Pack {
  return {
    ...meta,
    questions: qs.map((q, i) => ({ ...q, id: `${meta.id}-${i + 1}`, kind: q.kind ?? meta.kind })),
  }
}

/** Shorthand for bilingual text. */
export const t = (ar: string, en: string) => ({ ar, en })
