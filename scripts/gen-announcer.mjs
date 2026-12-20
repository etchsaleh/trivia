#!/usr/bin/env node
/**
 * Records the English announcer (Azure HD voice "Brian") for every question, so the game can
 * play real, expressive audio instead of device speech. Run after adding or editing questions:
 *
 *   AZURE_SPEECH_KEY=... AZURE_SPEECH_REGION=northeurope npm run gen:announcer
 *
 * Writes public/voice/en/{q,a,host}/*.mp3 and public/voice/en/manifest.json. Only new or changed
 * lines are recorded again. The key is read from the environment and never stored.
 */
import { build } from 'esbuild'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const KEY = process.env.AZURE_SPEECH_KEY
const REGION = process.env.AZURE_SPEECH_REGION || 'northeurope'
if (!KEY) {
  console.error('Set AZURE_SPEECH_KEY (and AZURE_SPEECH_REGION, default northeurope).')
  process.exit(1)
}
const VOICE = 'en-US-Brian:DragonHDLatestNeural'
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
  closest: ["Write down your best guess… closest number wins!"],
  text: ['Here it comes…'],
  video: ['Watch closely…'],
}
const ANSWER = ['And the answer is… {a}!', "It's… {a}!", 'The answer… {a}!', 'Drumroll please… {a}!']
const HOST = {
  welcome: ["Welcome to Sahra! Get your teams ready… it's game time!"],
  star: ["Ooh! It's the star question! Double points!", 'Star question! This one is worth double!'],
  steal: ["Time's up! Over to the other team… make it count!", "Time's up! Steal it if you can!", 'Ooh, time! The other team can steal it!'],
  final: ['This is it… the final question! Place your bets!'],
  winner: ['And we have our winners! What a game!', 'Give it up for tonight\'s champions!'],
}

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
  entryPoints: ['src/packs/index.ts'],
  bundle: true,
  format: 'esm',
  platform: 'node',
  outfile: bundle,
  logLevel: 'error',
  define: { 'import.meta.env.DEV': 'false', 'import.meta.env.PROD': 'true' },
  loader: { '.jpg': 'empty', '.png': 'empty', '.svg': 'empty' },
})
const { PACKS } = await import(bundle)

// ---- Build the job list. ----
const jobs = []
for (const p of PACKS)
  for (const q of p.questions) {
    if (PERFORMER.has(q.kind)) continue
    const intro = pick(INTRO[q.points], q.id)
    const body = q.q?.en ?? pick(PROMPT[q.kind] ?? PROMPT.text, q.id + 'p')
    const sum = fnv1a(`${q.q?.en ?? ''}|${q.a.en}`)
    jobs.push({ path: `q/${q.id}.mp3`, kind: 'q', id: q.id, sum, text: `${intro} ${body}` })
    if (q.kind !== 'order') jobs.push({ path: `a/${q.id}.mp3`, kind: 'a', id: q.id, sum, text: pick(ANSWER, q.id + 'a').replace('{a}', q.a.en) })
  }
for (const [name, lines] of Object.entries(HOST))
  lines.forEach((text, i) => jobs.push({ path: `host/${name}-${i}.mp3`, kind: 'host', id: name, sum: fnv1a(text), text }))

const manPath = `${OUT}/manifest.json`
const old = existsSync(manPath) ? JSON.parse(readFileSync(manPath, 'utf8')) : { files: {} }
const files = {}
for (const d of ['q', 'a', 'host']) mkdirSync(`${OUT}/${d}`, { recursive: true })

const todo = jobs.filter((j) => !(old.files?.[j.path] === fnv1a(j.text) && existsSync(`${OUT}/${j.path}`)))
console.log(`${jobs.length} lines, ${todo.length} to record (${todo.reduce((n, j) => n + j.text.length, 0)} characters)`)

let done = 0
const workers = Array.from({ length: 6 }, async () => {
  while (todo.length) {
    const j = todo.shift()
    try {
      writeFileSync(`${OUT}/${j.path}`, await tts(j.text))
      files[j.path] = fnv1a(j.text)
      if (++done % 50 === 0) console.log(`  ${done} recorded`)
    } catch (e) {
      console.error(`failed ${j.path}: ${e.message}`)
    }
  }
})
await Promise.all(workers)
for (const j of jobs) if (!files[j.path] && old.files?.[j.path] === fnv1a(j.text) && existsSync(`${OUT}/${j.path}`)) files[j.path] = old.files[j.path]

// What the game reads: per question, the checksum of its text (so edited questions never play stale audio).
const manifest = { voice: VOICE, files, q: {}, a: {}, host: {} }
for (const j of jobs) {
  if (!files[j.path]) continue
  if (j.kind === 'host') manifest.host[j.id] = (manifest.host[j.id] ?? 0) + 1
  else manifest[j.kind][j.id] = j.sum
}
writeFileSync(manPath, JSON.stringify(manifest))
console.log(`done: ${done} recorded, manifest has ${Object.keys(files).length} clips`)
