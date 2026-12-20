/**
 * The announcer: Brian (an Azure HD voice), pre-recorded for every question by
 * `npm run gen:announcer` into public/voice/en/. English games only; Arabic games stay silent.
 * Where the recordings aren't served (the single-file preview, offline before first use)
 * the announcer is simply quiet.
 */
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
let player: HTMLAudioElement | null = null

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

function play(path: string) {
  try {
    player ??= new Audio()
    player.pause()
    player.src = BASE + path
    void player.play().catch(() => {
      /* autoplay refused or file missing: stay quiet */
    })
  } catch {
    /* no audio on this device */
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
  if (await hasClip(kind, id, qText, aText, lang)) play(`${kind}/${id}.mp3`)
}

/** A host line between questions; a random variant when there are several. */
export async function sayHost(line: HostLine, lang: Lang) {
  if (lang !== 'en') return
  const n = (await loadAnnouncer())?.host[line] ?? 0
  if (n) play(`host/${line}-${Math.floor(Math.random() * n)}.mp3`)
}

export function hush() {
  player?.pause()
}
