#!/usr/bin/env node
/**
 * Records the English announcer (Azure HD voice "Brian") for every question, so the game can
 * play real, expressive audio instead of device speech. Run after adding or editing questions:
 *
 *   AZURE_SPEECH_KEY=... AZURE_SPEECH_REGION=northeurope npm run gen:announcer
 *
 * Clips are kept one per line in voice-src/en/{q,a,host}/ (with recorded.json, the text each was
 * recorded from), so only new or changed lines are recorded again. The game is served packed clips:
 * public/voice/en/<pack>.mp3 holds every clip of one question pack back to back, and
 * public/voice/en/manifest.json says where each clip starts. Few files load faster and fit hosts that
 * limit file counts. With nothing to record, no key is needed (it just repacks). The key is read from
 * the environment and never stored.
 */
import { build } from 'esbuild'
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const KEY = process.env.AZURE_SPEECH_KEY
const REGION = process.env.AZURE_SPEECH_REGION || 'northeurope'
const VOICE = 'en-US-Brian:DragonHDLatestNeural'
const SRC = 'voice-src/en'
const OUT = 'public/voice/en'
const PERFORMER = new Set(['act', 'draw', 'describe'])

/** Must match fnv1a in src/announcer.ts: ties a clip to the exact text it was recorded from. */
function fnv1a(s) {
  let h = 0x811c9dc5
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return (h >>> 0).toString(16)
}
const pick = (arr, seed) => arr[parseInt(fnv1a(seed), 16) % arr.length]

// ---- The host's script: short, varied, game-show energy. "…" is a held pause. ----
const INTRO = {
  200: ['Two hundred points! Here we go…', "Let's warm up! Two hundred points…", 'For two hundred points…'],
  400: ["Four hundred points! Let's turn up the heat…", 'Four hundred points on the line…', 'Okay! For four hundred points…'],
  600: ["Six hundred points! This one's a tough one…", 'Big money now! Six hundred points…', 'For six hundred points… think carefully!'],
}
const PROMPT = {
  picture: ['Take a good look… what is it?', 'Look closely… what are we looking at?'],
  tune: ['Listen closely… name that tune!', 'Ears open… what song is this?'],
  emoji: ['Decode these emojis!', 'Read the emojis… what is it?'],
  link: ["Four clues… what's the link?", 'What connects them all?'],
  clues: ['Three clues… who am I?', 'Listen to the clues… who is it?'],
  order: ['Put these in the right order!', 'Get them in order… all of them!'],
  closest: ['Write down your best guess… closest number wins!'],
  text: ['Here it comes…'],
  video: ['Watch closely…'],
}
const ANSWER = ['And the answer is… {a}!', "It's… {a}!", 'The answer… {a}!', 'Drumroll please… {a}!']
const HOST = {
  welcome: ["Welcome to Sahra! Get your teams ready… it's game time!"],
  star: ["Ooh! It's the star question! Double points!", 'Star question! This one is worth double!'],
  steal: [
    "Time's up! Over to the other team… make it count!",
    "Time's up! Steal it if you can!",
    'Ooh, time! The other team can steal it!',
  ],
  final: ['This is it… the final question! Place your bets!'],
  winner: ['And we have our winners! What a game!', "Give it up for tonight's champions!"],
}

/** Years said the way people say them: 1956 → "nineteen fifty-six", 2006 → "two thousand six",
 *  2022 → "twenty twenty-two", 1960s → "nineteen sixties". Left as digits, the voice can read a
 *  year as a plain number ("one thousand nine hundred…"). */
const ONES = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine']
const TEENS = ['ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen']
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety']
const below100 = (n) => (n < 10 ? ONES[n] : n < 20 ? TEENS[n - 10] : TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : ''))
const plural = (w) => (w.endsWith('y') ? w.slice(0, -1) + 'ies' : w + 's')
function sayYear(y, decade) {
  const hi = Math.floor(y / 100)
  const lo = y % 100
  if (decade) return `${below100(hi)} ${lo ? plural(below100(lo)) : 'hundreds'}`
  if (y >= 2000 && y < 2010) return lo ? `two thousand ${ONES[lo]}` : 'two thousand'
  if (lo === 0) return `${below100(hi)} hundred`
  if (lo < 10) return `${below100(hi)} oh ${ONES[lo]}`
  return `${below100(hi)} ${below100(lo)}`
}
const spokenYears = (text) =>
  text.replace(/\b(1[0-9]{3}|20[0-9]{2})(s?)\b/g, (_, y, s) => sayYear(Number(y), s === 's'))

/** Plain text with "…" pauses → SSML. */
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const ssml = (text) =>
  `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><voice name="${VOICE}">` +
  esc(text.replace(/[«»“”"]/g, '')).replace(/…/g, '<break time="550ms"/>') +
  `</voice></speak>`

async function tts(text) {
  for (let i = 0; i < 6; i++) {
    const res = await fetch(`https://${REGION}.tts.speech.microsoft.com/cognitiveservices/v1`, {
      method: 'POST',
      headers: {
        'Ocp-Apim-Subscription-Key': KEY,
        'Content-Type': 'application/ssml+xml',
        'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3',
        'User-Agent': 'sahra-announcer',
      },
      body: ssml(text),
    })
    if (res.ok) return Buffer.from(await res.arrayBuffer())
    if (res.status === 429 || res.status >= 500) {
      await new Promise((r) => setTimeout(r, 2000 * (i + 1)))
      continue
    }
    throw new Error(`HTTP ${res.status} ${await res.text()}`)
  }
  throw new Error('gave up after retries')
}

// ---- Load the question packs (TypeScript) through esbuild. ----
const bundle = join(tmpdir(), `sahra-packs-${process.pid}.mjs`)
await build({
  entryPoints: ['scripts/announcer-entry.ts'],
  bundle: true,
  format: 'esm',
  platform: 'node',
  outfile: bundle,
  logLevel: 'error',
  define: { 'import.meta.env.DEV': 'false', 'import.meta.env.PROD': 'true' },
  loader: { '.jpg': 'empty', '.png': 'empty', '.svg': 'empty' },
})
const { PACKS, ADLIBS } = await import(bundle)

// ---- Build the job list. ----
const jobs = []
for (const p of PACKS)
  for (const q of p.questions) {
    if (PERFORMER.has(q.kind)) continue
    const intro = pick(INTRO[q.points], q.id)
    const body = q.q?.en ?? pick(PROMPT[q.kind] ?? PROMPT.text, q.id + 'p')
    const sum = fnv1a(`${q.q?.en ?? ''}|${q.a.en}`)
    jobs.push({ path: `q/${q.id}.mp3`, bank: p.id, kind: 'q', id: q.id, sum, text: spokenYears(`${intro} ${body}`) })
    if (q.kind !== 'order')
      jobs.push({ path: `a/${q.id}.mp3`, bank: p.id, kind: 'a', id: q.id, sum, text: spokenYears(pick(ANSWER, q.id + 'a').replace('{a}', q.a.en)) })
  }
// Host banter (src/adlibs.ts): the English side of each quip, under its moment's name.
const QUIPS = Object.fromEntries(Object.entries(ADLIBS).map(([m, lines]) => [m, lines.map((l) => l.en)]))
for (const [name, lines] of Object.entries({ ...HOST, ...QUIPS }))
  lines.forEach((text, i) => jobs.push({ path: `host/${name}-${i}.mp3`, bank: 'host', kind: 'host', id: name, sum: fnv1a(text), text }))

const recPath = `${SRC}/recorded.json`
const old = { files: existsSync(recPath) ? JSON.parse(readFileSync(recPath, 'utf8')) : {} }
const files = {}
for (const d of ['q', 'a', 'host']) mkdirSync(`${SRC}/${d}`, { recursive: true })

const todo = jobs.filter((j) => !(old.files?.[j.path] === fnv1a(j.text) && existsSync(`${SRC}/${j.path}`)))
console.log(`${jobs.length} lines, ${todo.length} to record (${todo.reduce((n, j) => n + j.text.length, 0)} characters)`)
if (todo.length && !KEY) {
  console.error('Set AZURE_SPEECH_KEY (and AZURE_SPEECH_REGION, default northeurope).')
  process.exit(1)
}

let done = 0
const workers = Array.from({ length: 6 }, async () => {
  while (todo.length) {
    const j = todo.shift()
    try {
      writeFileSync(`${SRC}/${j.path}`, await tts(j.text))
      files[j.path] = fnv1a(j.text)
      if (++done % 50 === 0) console.log(`  ${done} recorded`)
    } catch (e) {
      console.error(`failed ${j.path}: ${e.message}`)
    }
  }
})
await Promise.all(workers)
for (const j of jobs)
  if (!files[j.path] && old.files?.[j.path] === fnv1a(j.text) && existsSync(`${SRC}/${j.path}`)) files[j.path] = old.files[j.path]

writeFileSync(recPath, JSON.stringify(files, null, 0))

// ---- Pack: one file per question pack, clips back to back (each MP3 decodes on its own). ----
mkdirSync(OUT, { recursive: true })
for (const f of readdirSync(OUT)) if (f.endsWith('.mp3')) rmSync(`${OUT}/${f}`)
const banks = new Map()
for (const j of jobs) if (files[j.path]) banks.set(j.bank, [...(banks.get(j.bank) ?? []), j])
// What the game reads: per question, the checksum of its text (so edited questions never play stale
// audio), and where each clip sits: key → [pack file, byte offset, byte length].
const manifest = { voice: VOICE, q: {}, a: {}, host: {}, clips: {} }
for (const [bank, list] of banks) {
  const parts = []
  let at = 0
  for (const j of list) {
    const buf = readFileSync(`${SRC}/${j.path}`)
    manifest.clips[j.path.replace(/\.mp3$/, '')] = [bank, at, buf.length]
    parts.push(buf)
    at += buf.length
    if (j.kind === 'host') manifest.host[j.id] = (manifest.host[j.id] ?? 0) + 1
    else manifest[j.kind][j.id] = j.sum
  }
  writeFileSync(`${OUT}/${bank}.mp3`, Buffer.concat(parts))
}
writeFileSync(`${OUT}/manifest.json`, JSON.stringify(manifest))
console.log(`done: ${done} recorded, ${Object.keys(manifest.clips).length} clips in ${banks.size} packs`)
