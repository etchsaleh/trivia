import { parseTune, type Tune } from './tunes'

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
  let t = 0
  const oscs: OscillatorNode[] = []
  for (const n of parseTune(tune)) {
    const dur = n.beats * beat
    if (t >= limit) break
    if (n.freq > 0) {
      const t0 = start + t
      const len = Math.min(dur, limit - t)
      const voice: readonly (readonly [OscillatorType, number, number])[] =
        tune.voice === 'lead'
          ? [
              ['square', 1, 0.07],
              ['triangle', 1, 0.16],
              ['sine', 2, 0.04],
            ]
          : tune.voice === 'bass'
            ? [
                ['sawtooth', 1, 0.11],
                ['triangle', 1, 0.24],
                ['sine', 0.5, 0.12],
              ]
            : [
                ['triangle', 1, 0.22],
                ['sine', 2, 0.06],
              ]
      for (const [type, mult, gain] of voice) {
        const o = a.createOscillator()
        const g = a.createGain()
        o.type = type
        o.frequency.value = n.freq * mult
        g.gain.setValueAtTime(0.0001, t0)
        g.gain.exponentialRampToValueAtTime(gain, t0 + 0.012)
        g.gain.exponentialRampToValueAtTime(gain * 0.5, t0 + Math.min(0.15, len * 0.5))
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + len * 0.98)
        o.connect(g).connect(out)
        o.start(t0)
        o.stop(t0 + len)
        oscs.push(o)
      }
    }
    t += dur
  }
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
