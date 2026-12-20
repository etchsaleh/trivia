/**
 * Melodies written as notes and synthesized in the browser (no audio files).
 * Format: "NOTE:beats" (C#4:1.5 is C sharp, octave 4, one and a half beats), R = rest.
 * `voice` picks the synth sound: soft (default, music box), lead (bright riff),
 * bass (low and punchy), reed (warm clarinet with vibrato).
 */
export interface Tune {
  id: string
  bpm: number
  notes: string
  voice?: 'soft' | 'lead' | 'bass' | 'reed'
  /** Optional backing line, same format; join notes with + for a chord (E3+G#3+B3). */
  accomp?: string
}

export const TUNES: Record<string, Tune> = {
  // Played when a team wins a steal: the opening of the song as a chiptune, dotted hora rhythm.
  havanagila: {
    id: 'havanagila',
    bpm: 154,
    voice: 'lead',
    notes:
      'E4:1 E4:1.5 G#4:.5 F4:.5 E4:.5 G#4:1 G#4:1.5 B4:.5 A4:.5 G#4:.5 A4:1 A4:1.5 C5:.5 B4:.5 A4:.5 G#4:1 F4:.25 E4:.25 F4:.5 E4:2',
    accomp: 'E2:.5 E3:.5 E2:.5 E3:.5 E2:.5 E3:.5 E2:.5 E3:.5 E2:.5 E3:.5 E2:.5 E3:.5 E2:.5 E3:.5 E2:.5 E3:.5 A2:.5 A3:.5 A2:.5 A3:.5 A2:.5 A3:.5 A2:.5 A3:.5 E2:.5 E3:.5 E2:.5 E3:.5 E2:2',
  },
}

// ---- Hit songs and screen themes (main hook or riff) ----
Object.assign(TUNES, {
  sevennation: { id: 'sevennation', bpm: 124, voice: 'bass', notes: 'E3:1.5 E3:.5 G3:.75 E3:.75 D3:.5 C3:2 B2:2 E3:1.5 E3:.5 G3:.75 E3:.75 D3:.5 C3:2 B2:2' },
  despacito: { id: 'despacito', bpm: 89, voice: 'lead', notes: 'D5:.75 C#5:.75 B4:.5 F#4:.5 R:.5 F#4:.25 F#4:.25 F#4:.25 F#4:.25 F#4:.25 B4:.5 B4:.25 B4:.25 B4:.5 A4:.25 B4:.75' },
  bellaciao: { id: 'bellaciao', bpm: 132, voice: 'lead', notes: 'E4:.5 A4:.5 B4:.5 C5:.5 A4:2 E4:.5 A4:.5 B4:.5 C5:.5 A4:2 E4:.5 A4:.5 B4:.5 C5 B4:.5 A4:.5 C5 B4:.5 A4:.5 E5 E5 E5:.5 D5:.5 E5:.5 F5:.5 F5:2' },
  shapeofyou: { id: 'shapeofyou', bpm: 96, voice: 'lead', notes: 'C#5:.75 E5:.75 C#5:.5 C#5:.75 E5:.75 C#5:.5 C#5:.75 E5:.75 C#5:.5 D#5:.75 C#5:.75 B4:.5 C#5:.75 E5:.75 C#5:.5 C#5:.75 E5:.75 C#5:.5' },
  billiejean: { id: 'billiejean', bpm: 117, voice: 'bass', notes: 'F#3:.5 C#3:.5 E3:.5 F#3:.5 E3:.5 C#3:.5 B2:.5 C#3:.5 F#3:.5 C#3:.5 E3:.5 F#3:.5 E3:.5 C#3:.5 B2:.5 C#3:.5' },
  smoke: { id: 'smoke', bpm: 112, voice: 'bass', notes: 'G3 A#3 C4:1.5 G3:.5 R:.5 A#3:.5 C#4:.5 C4:2 G3 A#3 C4:1.5 A#3:.5 R:.5 G3:3' },
  sweetchild: { id: 'sweetchild', bpm: 125, voice: 'lead', notes: 'D4:.5 D5:.5 A4:.5 G4:.5 G5:.5 A4:.5 F#5:.5 A4:.5 D4:.5 D5:.5 A4:.5 G4:.5 G5:.5 A4:.5 F#5:.5 A4:.5 E4:.5 D5:.5 A4:.5 G4:.5 G5:.5 A4:.5 F#5:.5 A4:.5' },
  bitesdust: { id: 'bitesdust', bpm: 110, voice: 'bass', notes: 'E3:.5 E3:.5 E3:.5 R:1 E3:.5 E3:.5 E3:.5 R:.5 G3:.5 E3:.5 A3:1.5 R:.5 E3:.5 E3:.5 E3:.5 R:1 E3:.5 E3:.5 E3:.5 R:.5 G3:.5 E3:.5 A3:1.5' },
  mario: { id: 'mario', bpm: 180, voice: 'lead', notes: 'E5:.5 E5:.5 R:.5 E5:.5 R:.5 C5:.5 E5 G5 R G4 R' },
  pirates: { id: 'pirates', bpm: 150, voice: 'lead', notes: 'A3:.5 C4:.5 D4 D4 D4:.5 E4:.5 F4 F4 F4:.5 G4:.5 E4 E4 D4:.5 C4:.5 C4:.5 D4:1.5 A3:.5 C4:.5 D4 D4 D4:.5 E4:.5 F4 F4 F4:.5 G4:.5 E4 E4 D4:.5 C4:.5 D4:2' },
  starwars: { id: 'starwars', bpm: 108, voice: 'lead', notes: 'D4:.33 D4:.33 D4:.34 G4:2 D5:2 C5:.33 B4:.33 A4:.34 G5:2 D5 C5:.33 B4:.33 A4:.34 G5:2 D5 C5:.33 B4:.33 C5:.34 A4:2' },
  mission: { id: 'mission', bpm: 160, voice: 'bass', notes: 'G3:1.5 G3:1.5 A#3 C4 G3:1.5 G3:1.5 F3 F#3 G3:1.5 G3:1.5 A#3 C4 G3:1.5 G3:1.5 F3 F#3' },
  hedwig: { id: 'hedwig', bpm: 140, notes: 'B3 E4:1.5 G4:.5 F#4 E4:2 B4 A4:3 F#4:3 E4:1.5 G4:.5 F#4 D#4:2 F4 B3:3' },
  nokia: { id: 'nokia', bpm: 180, voice: 'lead', notes: 'E5:.5 D5:.5 F#4 G#4 C#5:.5 B4:.5 D4 E4 B4:.5 A4:.5 C#4 E4 A4:3' },
  pinkpanther: { id: 'pinkpanther', bpm: 120, notes: 'D#4:.5 E4:1.5 R:.5 F#4:.5 G4:1.5 R:.5 D#4:.5 E4:.5 F#4:.5 G4:.5 C5:.5 B4:.5 E4:.5 G4:.5 B4:1.5 A#4:2' },
  thrones: { id: 'thrones', bpm: 170, voice: 'lead', notes: 'G4 C4 D#4:.5 F4:.5 G4 C4 D#4:.5 F4:.5 G4 C4 D#4:.5 F4:.5 G4 C4 D#4:.5 F4:.5 D4:3' },
  godfather: { id: 'godfather', bpm: 90, notes: 'G4:.5 C5:.5 D#5:.5 D5:.5 C5:.5 D#5:.5 C5:.5 D5:.5 C5:.5 G#4:.5 A#4:.5 G4:3' },
  jaws: { id: 'jaws', bpm: 100, voice: 'bass', notes: 'E2:1.5 F2:.5 R:1 E2:1.5 F2:.5 R:1 E2:.5 F2:.5 E2:.5 F2:.5 E2:.5 F2:.5 E2:.5 F2:.5 E2:.25 F2:.25 E2:.25 F2:.25 E2:.25 F2:.25 E2:.25 F2:.25' },
} satisfies Record<string, Tune>)

const SEMI: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }

const noteFreq = (n: string) => {
  const m = /^([A-G])([#b]?)(\d)$/.exec(n)
  if (!m) throw new Error(`Bad note ${n}`)
  const semi = SEMI[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0)
  const midi = (parseInt(m[3]) + 1) * 12 + semi
  return 440 * Math.pow(2, (midi - 69) / 12)
}

/** Parse "C#4:1.5" (or a chord "E3+G#3:2") into frequencies (empty for a rest) and beats. */
export function parseLine(line: string): { freqs: number[]; beats: number }[] {
  return line
    .trim()
    .split(/\s+/)
    .map((tok) => {
      const [n, b] = tok.split(':')
      const beats = b ? parseFloat(b) : 1
      return { freqs: n === 'R' ? [] : n.split('+').map(noteFreq), beats }
    })
}

/** The melody line as single notes (freq 0 for a rest). */
export function parseTune(t: Tune): { freq: number; beats: number }[] {
  return parseLine(t.notes).map((n) => ({ freq: n.freqs[0] ?? 0, beats: n.beats }))
}

export const tuneSeconds = (t: Tune) => (parseTune(t).reduce((s, n) => s + n.beats, 0) * 60) / t.bpm
