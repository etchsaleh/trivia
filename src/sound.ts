import { parseLine, type Tune } from './tunes'
import introUrl from './assets/audio/intro.mp3'

/** Tiny synthesized sound effects and the tune player: no audio files to load. */
let ctx: AudioContext | null = null
let enabled = true

export const setSoundEnabled = (on: boolean) => {
  enabled = on
}

export function audio() {
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AC) return null
    ctx = new AC()
  }
  if (ctx.state === 'suspended') void ctx.resume()
  return ctx
}

function tone(freq: number, dur: number, type: OscillatorType = 'sine', gain = 0.15, delay = 0) {
  if (!enabled) return
  const a = audio()
  if (!a) return
  const t0 = a.currentTime + delay
  const osc = a.createOscillator()
  const g = a.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, t0)
  g.gain.setValueAtTime(0.0001, t0)
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.01)
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
  osc.connect(g).connect(a.destination)
  osc.start(t0)
  osc.stop(t0 + dur + 0.05)
}

export const sfx = {
  tap: () => tone(660, 0.06, 'triangle', 0.08),
  open: () => {
    tone(392, 0.12, 'triangle')
    tone(587, 0.18, 'triangle', 0.15, 0.08)
  },
  tick: () => tone(1046, 0.05, 'square', 0.04),
  timeUp: () => {
    tone(220, 0.35, 'sawtooth', 0.12)
    tone(196, 0.45, 'sawtooth', 0.12, 0.18)
  },
  correct: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.22, 'triangle', 0.14, i * 0.08)),
  wrong: () => tone(160, 0.4, 'square', 0.08),
  golden: () => [784, 988, 1175, 1568, 1976].forEach((f, i) => tone(f, 0.35, 'sine', 0.12, i * 0.06)),
  power: () => {
    tone(330, 0.1, 'square', 0.06)
    tone(660, 0.2, 'triangle', 0.12, 0.07)
  },
  coin: () => {
    tone(988, 0.08, 'square', 0.07)
    tone(1319, 0.3, 'square', 0.07, 0.08)
  },
  win: () => [523, 659, 784, 659, 784, 1046].forEach((f, i) => tone(f, 0.3, 'triangle', 0.14, i * 0.12)),
}

type Voice = NonNullable<Tune['voice']> | 'pluck'

const VOICES: Record<Voice, readonly (readonly [OscillatorType, number, number])[]> = {
  soft: [
    ['triangle', 1, 0.22],
    ['sine', 2, 0.06],
  ],
  lead: [
    ['square', 1, 0.07],
    ['triangle', 1, 0.16],
    ['sine', 2, 0.04],
  ],
  bass: [
    ['sawtooth', 1, 0.11],
    ['triangle', 1, 0.24],
    ['sine', 0.5, 0.12],
  ],
  reed: [
    ['sawtooth', 1, 0.1],
    ['square', 1, 0.05],
    ['triangle', 1, 0.12],
  ],
  pluck: [
    ['triangle', 1, 0.2],
    ['sine', 1, 0.12],
  ],
}

/** One note: oscillators through a gain envelope. Reed notes sustain, get a filter and a vibrato. */
function note(a: AudioContext, out: AudioNode, voice: Voice, freq: number, t0: number, len: number, level: number) {
  const reed = voice === 'reed'
  const bus = a.createGain()
  bus.gain.value = level
  if (reed) {
    const lp = a.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = Math.min(freq * 4, 5000)
    lp.Q.value = 0.8
    bus.connect(lp).connect(out)
  } else bus.connect(out)

  let lfo: OscillatorNode | null = null
  let depth: GainNode | null = null
  if (reed && len > 0.3) {
    lfo = a.createOscillator()
    lfo.frequency.value = 5.5
    depth = a.createGain()
    depth.gain.setValueAtTime(0, t0)
    depth.gain.linearRampToValueAtTime(freq * 0.012, t0 + Math.min(0.35, len * 0.6))
    lfo.connect(depth)
    lfo.start(t0)
    lfo.stop(t0 + len)
  }

  const made: OscillatorNode[] = lfo ? [lfo] : []
  for (const [type, mult, gain] of VOICES[voice]) {
    const o = a.createOscillator()
    const g = a.createGain()
    o.type = type
    o.frequency.value = freq * mult
    if (depth) depth.connect(o.frequency)
    g.gain.setValueAtTime(0.0001, t0)
    if (reed) {
      // Breathy attack, held body, short release: a played note, not a plucked one.
      g.gain.exponentialRampToValueAtTime(gain, t0 + 0.04)
      g.gain.setValueAtTime(gain, t0 + Math.max(0.05, len - 0.08))
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + len)
    } else {
      g.gain.exponentialRampToValueAtTime(gain, t0 + 0.012)
      g.gain.exponentialRampToValueAtTime(gain * 0.5, t0 + Math.min(0.15, len * 0.5))
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + len * 0.98)
    }
    o.connect(g).connect(bus)
    o.start(t0)
    o.stop(t0 + len)
    made.push(o)
  }
  return made
}

export interface TunePlayback {
  stop: () => void
  analyser: AnalyserNode
  duration: number
}

/**
 * Play a melody with a soft plucked voice. `limit` cuts it short (seconds).
 * Plays even when sound effects are off: the tune is the question.
 */
export function playTune(tune: Tune, limit = Infinity, onEnd?: () => void): TunePlayback | null {
  const a = audio()
  if (!a) return null
  const out = a.createGain()
  out.gain.value = 0.9
  const analyser = a.createAnalyser()
  analyser.fftSize = 64
  out.connect(analyser).connect(a.destination)

  const beat = 60 / tune.bpm
  const start = a.currentTime + 0.05
  const oscs: OscillatorNode[] = []

  /** Schedule one line of notes in a voice; returns its length in seconds. */
  const line = (notes: string, voice: Voice, level = 1) => {
    let t = 0
    for (const n of parseLine(notes)) {
      const dur = n.beats * beat
      if (t >= limit) break
      const len = Math.min(dur, limit - t)
      for (const f of n.freqs) oscs.push(...note(a, out, voice, f, start + t, len, level / Math.sqrt(n.freqs.length)))
      t += dur
    }
    return t
  }

  const melody = line(tune.notes, tune.voice ?? 'soft')
  const t = tune.accomp ? Math.max(melody, line(tune.accomp, 'pluck', 0.55)) : melody
  const duration = Math.min(t, limit)
  const timer = window.setTimeout(() => onEnd?.(), (duration + 0.1) * 1000)
  return {
    analyser,
    duration,
    stop: () => {
      window.clearTimeout(timer)
      out.gain.setTargetAtTime(0, a.currentTime, 0.03)
      oscs.forEach((o) => {
        try {
          o.stop(a.currentTime + 0.1)
        } catch {
          /* already stopped */
        }
      })
    },
  }
}

let introBuf: Promise<AudioBuffer | null> | null = null
let intro: AudioBufferSourceNode | null = null

/** Decode the jingle once. A data: URL (single-file build) is decoded in place, since a page's
 *  content policy may block loading media or fetching from data: URLs. */
export function loadIntro() {
  const a = audio()
  if (!a) return Promise.resolve(null)
  introBuf ??= (async () => {
    try {
      let bytes: ArrayBuffer
      if (introUrl.startsWith('data:')) {
        const bin = atob(introUrl.slice(introUrl.indexOf(',') + 1))
        const arr = new Uint8Array(bin.length)
        for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i)
        bytes = arr.buffer
      } else bytes = await (await fetch(introUrl)).arrayBuffer()
      return await a.decodeAudioData(bytes)
    } catch {
      introBuf = null
      return null
    }
  })()
  return introBuf
}

/** Whether sound can start without a tap (the browser's autoplay policy allows it). */
export async function canAutoplay() {
  const a = audio()
  if (!a) return false
  if (a.state !== 'running') await Promise.race([a.resume().catch(() => {}), new Promise((r) => setTimeout(r, 250))])
  return a.state === 'running'
}

/** The recorded "Yalla nil'ab" jingle, played as the logo animates in. Resolves once it starts
 *  (or false when sound is off or it cannot play), so the caller can start the animation with it. */
export async function playIntro() {
  if (!enabled) return false
  stopIntro()
  const a = audio()
  if (!a) return false
  const asked = performance.now()
  const buf = await loadIntro()
  if (!buf || !enabled || performance.now() - asked > 2500) return false
  const src = a.createBufferSource()
  const g = a.createGain()
  g.gain.value = 0.9
  src.buffer = buf
  src.connect(g).connect(a.destination)
  src.start()
  intro = src
  src.onended = () => {
    if (intro === src) intro = null
  }
  return true
}

export function stopIntro() {
  try {
    intro?.stop()
  } catch {
    /* already stopped */
  }
  intro = null
}
