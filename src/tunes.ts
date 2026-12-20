/**
 * Public-domain melodies, written as notes and synthesized in the browser.
 * No recordings, so nothing to license. Format: "NOTE:beats", R = rest.
 * Only add compositions that are out of copyright (composer died 70+ years
 * ago and the melody itself, not just a recording, is public domain).
 */
export interface Tune {
  id: string
  bpm: number
  notes: string
}

export const TUNES: Record<string, Tune> = {
  twinkle: {
    id: 'twinkle',
    bpm: 110,
    notes: 'C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2 G4 G4 F4 F4 E4 E4 D4:2',
  },
  birthday: {
    id: 'birthday',
    bpm: 120,
    notes: 'G4:.75 G4:.25 A4 G4 C5 B4:2 G4:.75 G4:.25 A4 G4 D5 C5:2 G4:.75 G4:.25 G5 E5 C5 B4 A4:2 F5:.75 F5:.25 E5 C5 D5 C5:2',
  },
  jingle: {
    id: 'jingle',
    bpm: 150,
    notes: 'E4 E4 E4:2 E4 E4 E4:2 E4 G4 C4:1.5 D4:.5 E4:4 F4 F4 F4:1.5 F4:.5 F4 E4 E4 E4:.5 E4:.5 E4 D4 D4 E4 D4:2 G4:2',
  },
  oldmac: {
    id: 'oldmac',
    bpm: 130,
    notes: 'G4 G4 G4 D4 E4 E4 D4:2 B4 B4 A4 A4 G4:3 R D4 G4 G4 G4 D4 E4 E4 D4:2',
  },
  odejoy: {
    id: 'odejoy',
    bpm: 120,
    notes: 'E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 E4:1.5 D4:.5 D4:2 E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 D4:1.5 C4:.5 C4:2',
  },
  fifth: {
    id: 'fifth',
    bpm: 108,
    notes: 'R:.5 G4:.5 G4:.5 G4:.5 Eb4:3 R:.5 F4:.5 F4:.5 F4:.5 D4:3',
  },
  elise: {
    id: 'elise',
    bpm: 120,
    notes:
      'E5:.5 D#5:.5 E5:.5 D#5:.5 E5:.5 B4:.5 D5:.5 C5:.5 A4:1.5 C4:.5 E4:.5 A4:.5 B4:1.5 E4:.5 G#4:.5 B4:.5 C5:1.5 E4:.5 E5:.5 D#5:.5 E5:.5 D#5:.5 E5:.5 B4:.5 D5:.5 C5:.5 A4:2',
  },
  turkish: {
    id: 'turkish',
    bpm: 112,
    notes:
      'B4:.25 A4:.25 G#4:.25 A4:.25 C5:1 D5:.25 C5:.25 B4:.25 C5:.25 E5:1 F5:.25 E5:.25 D#5:.25 E5:.25 B5:.25 A5:.25 G#5:.25 A5:.25 B5:.25 A5:.25 G#5:.25 A5:.25 C6:2',
  },
  mountain: {
    id: 'mountain',
    bpm: 150,
    notes: 'B3 C#4 D4 E4 F#4 D4 F#4:2 F4 C#4 F4:2 E4 C4 E4:2 B3 C#4 D4 E4 F#4 D4 F#4 B4 A4 F#4 D4 F#4 A4:2',
  },
  nachtmusik: {
    id: 'nachtmusik',
    bpm: 132,
    notes:
      'G4 R:.5 D4:.5 G4 R:.5 D4:.5 G4:.5 D4:.5 G4:.5 B4:.5 D5:2 C5 R:.5 A4:.5 C5 R:.5 A4:.5 C5:.5 A4:.5 F#4:.5 A4:.5 D4:2',
  },
  toreador: {
    id: 'toreador',
    bpm: 112,
    notes: 'C5 D5:.75 C5:.25 A4 A4 A4:.75 G4:.25 A4:.75 Bb4:.25 A4:2 Bb4 G4:.75 C5:.25 A4:2 F4 D4:.75 G4:.25 C4:2',
  },
  spring: {
    id: 'spring',
    bpm: 112,
    notes: 'E4 G#4 G#4 G#4 F#4:.5 E4:.5 B4:3 B4:.5 A4:.5 G#4 G#4 G#4 F#4:.5 E4:.5 B4:3',
  },
  morning: {
    id: 'morning',
    bpm: 100,
    notes:
      'G4:.5 E4:.5 D4:.5 C4:.5 D4:.5 E4:.5 G4:.5 E4:.5 D4:.5 C4:.5 D4:.5 E4:.25 D4:.25 E4:.5 G4:.5 E4:.5 G4:.5 A4:.5 E4:.5 A4:.5 G4:.5 E4:.5 D4:.5 C4:2',
  },
  mozart40: {
    id: 'mozart40',
    bpm: 120,
    notes: 'Eb5:.5 D5:.5 D5 Eb5:.5 D5:.5 D5 Eb5:.5 D5:.5 D5 Bb5:2 Bb5:.5 A5:.5 G5 G5:.5 F5:.5 Eb5 Eb5:.5 D5:.5 C5 C5:2',
  },
  cancan: {
    id: 'cancan',
    bpm: 150,
    notes: 'C4 D4:.5 F4:.5 E4:.5 D4:.5 G4 G4 G4:.5 A4:.5 E4:.5 F4:.5 D4 D4 D4:.5 F4:.5 E4:.5 D4:.5 C4:.5 C5:.5 B4:.5 A4:.5 G4:.5 F4:.5 E4:.5 D4:.5 C4:2',
  },
}

const SEMI: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }

/** Parse "C#4:1.5" into frequency (Hz, 0 for rest) and beats. */
export function parseTune(t: Tune): { freq: number; beats: number }[] {
  return t.notes
    .trim()
    .split(/\s+/)
    .map((tok) => {
      const [n, b] = tok.split(':')
      const beats = b ? parseFloat(b) : 1
      if (n === 'R') return { freq: 0, beats }
      const m = /^([A-G])([#b]?)(\d)$/.exec(n)
      if (!m) throw new Error(`Bad note ${tok}`)
      const semi = SEMI[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0)
      const midi = (parseInt(m[3]) + 1) * 12 + semi
      return { freq: 440 * Math.pow(2, (midi - 69) / 12), beats }
    })
}

export const tuneSeconds = (t: Tune) => (parseTune(t).reduce((s, n) => s + n.beats, 0) * 60) / t.bpm
