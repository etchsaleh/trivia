/**
 * The announcer: Brian (an Azure HD voice), pre-recorded for every question by
 * `npm run gen:announcer` into public/voice/en/. English games only; Arabic games stay silent.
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
}

export type HostLine = 'welcome' | 'star' | 'steal' | 'final' | 'winner'

const BASE = './voice/en/'
let manifest: Promise<Manifest | null> | null = null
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

async function play(path: string) {
  hush()
  const mine = turn
  const a = audio()
  if (!a) return
  try {
    const res = await fetch(BASE + path)
    if (!res.ok) return
    const buf = await a.decodeAudioData(await res.arrayBuffer())
    // A newer line (or hush) came while this one loaded: drop it.
    if (mine !== turn) return
    const src = a.createBufferSource()
    src.buffer = buf
    src.connect(a.destination)
    src.start()
    current = src
  } catch {
    /* missing file or no audio on this device: stay quiet */
  }
}

/** Is there a recording of this exact question text? */
export async function hasClip(kind: 'q' | 'a', id: string, qText: string | undefined, aText: string, lang: Lang) {
  if (lang !== 'en') return false
  const m = await loadAnnouncer()
  return !!m && m[kind][id] === fnv1a(`${qText ?? ''}|${aText}`)
}

/** Read a question (kind 'q') or its answer (kind 'a'), if recorded for this exact text. */
export async function sayQuestion(kind: 'q' | 'a', id: string, qText: string | undefined, aText: string, lang: Lang) {
  if (await hasClip(kind, id, qText, aText, lang)) void play(`${kind}/${id}.mp3`)
}

/** A host line between questions; a random variant when there are several. */
export async function sayHost(line: HostLine, lang: Lang) {
  if (lang !== 'en') return
  const n = (await loadAnnouncer())?.host[line] ?? 0
  if (n) void play(`host/${line}-${Math.floor(Math.random() * n)}.mp3`)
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
