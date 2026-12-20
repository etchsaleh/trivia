/** Tiny synthesized sound effects: no audio files to load. */
let ctx: AudioContext | null = null
let enabled = true

export const setSoundEnabled = (on: boolean) => {
  enabled = on
}

function audio() {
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
  win: () => [523, 659, 784, 659, 784, 1046].forEach((f, i) => tone(f, 0.3, 'triangle', 0.14, i * 0.12)),
}
