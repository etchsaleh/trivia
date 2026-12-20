#!/usr/bin/env node
/**
 * Records one short sample in each candidate announcer voice (Azure AI Speech neural voices),
 * so the owner can pick the default. Writes MP3s to voice-samples/ (gitignored).
 *
 *   AZURE_SPEECH_KEY=... AZURE_SPEECH_REGION=northeurope node scripts/voice-samples.mjs
 *
 * The key is read from the environment only and never written anywhere.
 */
import { mkdirSync, writeFileSync } from 'node:fs'

const key = process.env.AZURE_SPEECH_KEY
const region = process.env.AZURE_SPEECH_REGION || 'northeurope'
if (!key) {
  console.error('Set AZURE_SPEECH_KEY (and AZURE_SPEECH_REGION, default northeurope).')
  process.exit(1)
}

// Same question for everyone so the voices compare fairly, then a host line in each dialect.
const QUESTION = 'السؤال بأربعمية نقطة: مين لحّن «إنت عمري» لأم كلثوم؟'
const VOICES = [
  { id: 'ar-EG-SalmaNeural', locale: 'ar-EG', host: 'يلا يا جماعة، دور الفريق التاني! معاكم عشرين ثانية… سرقة!' },
  { id: 'ar-EG-ShakirNeural', locale: 'ar-EG', host: 'يلا يا جماعة، دور الفريق التاني! معاكم عشرين ثانية… سرقة!' },
  { id: 'ar-JO-SanaNeural', locale: 'ar-JO', host: 'يلا يا شباب، هسّا دور الفريق الثاني! معكم عشرين ثانية… سرقة!' },
  { id: 'ar-JO-TaimNeural', locale: 'ar-JO', host: 'يلا يا شباب، هسّا دور الفريق الثاني! معكم عشرين ثانية… سرقة!' },
]

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const ssml = (v) =>
  `<speak version="1.0" xml:lang="${v.locale}"><voice name="${v.id}">` +
  `<prosody rate="-3%">${esc(QUESTION)}</prosody><break time="700ms"/>` +
  `<prosody rate="+4%" pitch="+3%">${esc(v.host)}</prosody></voice></speak>`

mkdirSync('voice-samples', { recursive: true })
for (const v of VOICES) {
  const res = await fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
    method: 'POST',
    headers: {
      'Ocp-Apim-Subscription-Key': key,
      'Content-Type': 'application/ssml+xml',
      'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3',
      'User-Agent': 'sahra-voice-samples',
    },
    body: ssml(v),
  })
  if (!res.ok) {
    console.error(`${v.id}: HTTP ${res.status} ${await res.text()}`)
    continue
  }
  const file = `voice-samples/${v.id}.mp3`
  writeFileSync(file, Buffer.from(await res.arrayBuffer()))
  console.log(`saved ${file}`)
}
