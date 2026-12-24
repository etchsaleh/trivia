/**
 * The announcer: Brian (an Azure HD voice), pre-recorded for every question by
 * `npm run gen:announcer` into public/voice/en/: one file per question pack holding its clips back
 * to back, and a manifest saying where each clip sits. English games only; Arabic stays silent.
 * Clips are fetched and played through WebAudio, which a page's media policy can't block.
 * Where the recordings aren't served (offline before first use) the announcer is simply quiet.
 */
import { audio } from './sound'
import type { Lang } from './types'

interface Manifest {
  /** Question id → checksum of the text it was recorded from. */
  q: Record<string, string>
  a: Record<string, string>
  /** Host line → how many variants exist. */
  host: Record<string, number>
  /** Clip key ('q/<id>', 'a/<id>', 'host/<line>-<n>') → [pack file, byte offset, byte length]. */
  clips: Record<string, [string, number, number]>
}

export type HostLine = 'welcome' | 'star' | 'steal' | 'final' | 'winner'

const BASE = './voice/en/'
let manifest: Promise<Manifest | null> | null = null
const packs = new Map<string, Promise<ArrayBuffer | null>>()
let current: AudioBufferSourceNode | null = null
let turn = 0

/** Must match fnv1a in scripts/gen-announcer.mjs. */
export function fnv1a(s: string) {
  let h = 0x811c9dc5
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return (h >>> 0).toString(16)
}

/** Load the list of recorded clips once. */
export function loadAnnouncer(): Promise<Manifest | null> {
  manifest ??= fetch(BASE + 'manifest.json', { cache: 'no-cache' })
    .then((r) => (r.ok ? (r.json() as Promise<Manifest>) : null))
    .catch(() => null)
  return manifest
}

/** A whole pack file, fetched once and kept for the rest of the game. */
function pack(name: string) {
  let p = packs.get(name)
  if (!p) {
    p = fetch(`${BASE}${name}.mp3`)
      .then((r) => (r.ok ? r.arrayBuffer() : null))
      .catch(() => null)
      .then((b) => {
        if (!b) packs.delete(name)
        return b
      })
    packs.set(name, p)
  }
  return p
}

async function play(key: string) {
  hush()
  const mine = turn
  const a = audio()
  if (!a) return
  try {
    const where = (await loadAnnouncer())?.clips?.[key]
    if (!where) return
    const [name, at, len] = where
    const bytes = await pack(name)
    if (!bytes || mine !== turn) return
    // decodeAudioData takes ownership of its buffer, so hand it a copy of just this clip.
    const buf = await a.decodeAudioData(bytes.slice(at, at + len))
    // A newer line (or hush) came while this one loaded: drop it.
    if (mine !== turn) return
    const src = a.createBufferSource()
    src.buffer = buf
    src.connect(a.destination)
    src.start()
    current = src
    // Clear it once it ends, so a waiting quip knows the coast is clear.
    src.addEventListener('ended', () => {
      if (current === src) current = null
    })
  } catch {
    /* missing file or no audio on this device: stay quiet */
  }
}

/** Start loading a question's pack early, so its clip is ready when the question opens. */
export function warmPack(name: string) {
  // Performer packs (act, draw) have no clips, so no file.
  void loadAnnouncer().then((m) => m && Object.values(m.clips ?? {}).some((c) => c[0] === name) && void pack(name))
}

/** Is there a recording of this exact question text? */
export async function hasClip(kind: 'q' | 'a', id: string, qText: string | undefined, aText: string, lang: Lang) {
  if (lang !== 'en') return false
  const m = await loadAnnouncer()
  return !!m && m[kind][id] === fnv1a(`${qText ?? ''}|${aText}`)
}

/** Read a question (kind 'q') or its answer (kind 'a'), if recorded for this exact text. */
export async function sayQuestion(kind: 'q' | 'a', id: string, qText: string | undefined, aText: string, lang: Lang) {
  if (await hasClip(kind, id, qText, aText, lang)) void play(`${kind}/${id}`)
}

/** A host line between questions; a random variant when there are several. */
export async function sayHost(line: HostLine, lang: Lang) {
  if (lang !== 'en') return
  const n = (await loadAnnouncer())?.host[line] ?? 0
  if (n) void play(`host/${line}-${Math.floor(Math.random() * n)}`)
}

export function hush() {
  turn++
  try {
    current?.stop()
  } catch {
    /* already ended */
  }
  current = null
}

/**
 * A quip (host banter). It never cuts Brian off: if he is still talking it waits for him to
 * finish, and is dropped if something else (a new question, a hush) comes first.
 */
export async function sayQuip(moment: string, index: number) {
  const key = `host/${moment}-${index}`
  if (!(await loadAnnouncer())?.clips?.[key]) return
  const busy = current
  if (!busy) return void play(key)
  const mine = turn
  busy.addEventListener('ended', () => {
    if (mine === turn && (!current || current === busy)) void play(key)
  })
}
