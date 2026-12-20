#!/usr/bin/env node
/**
 * Records one review file per dialect with every host line, a pause between each,
 * so the scripts can be checked by ear. Writes voice-samples/review-<dialect>.mp3.
 *
 *   AZURE_SPEECH_KEY=... AZURE_SPEECH_REGION=northeurope node scripts/voice/review.mjs
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { DIALECTS, LINES, toSsml } from './host-lines.mjs'

const key = process.env.AZURE_SPEECH_KEY
const region = process.env.AZURE_SPEECH_REGION || 'northeurope'
if (!key) throw new Error('Set AZURE_SPEECH_KEY')

mkdirSync('voice-samples', { recursive: true })
for (const d of Object.keys(DIALECTS)) {
  const ssml = toSsml(d, Object.values(LINES).map((l) => l[d]), 1100)
  const res = await fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
    method: 'POST',
    headers: {
      'Ocp-Apim-Subscription-Key': key,
      'Content-Type': 'application/ssml+xml',
      'X-Microsoft-OutputFormat': 'audio-24khz-96kbitrate-mono-mp3',
      'User-Agent': 'sahra-voice',
    },
    body: ssml,
  })
  if (!res.ok) {
    console.error(`${d}: HTTP ${res.status} ${await res.text()}`)
    continue
  }
  writeFileSync(`voice-samples/review-${d}.mp3`, Buffer.from(await res.arrayBuffer()))
  console.log(`saved voice-samples/review-${d}.mp3`)
}
