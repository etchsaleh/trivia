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

// ---- Hit songs and screen themes: the hook played through, about 12–20 seconds each ----
const rep = (s: string, n: number) => Array.from({ length: n }, () => s.trim()).join(' ')

Object.assign(TUNES, {
  sevennation: {
    id: 'sevennation',
    bpm: 124,
    voice: 'bass',
    notes: rep('E3:1.5 E3:.5 G3:.75 E3:.75 D3:.5 C3:2 B2:2', 4),
    accomp: rep('E2:4 C2:2 B1:2', 4),
  },
  despacito: {
    id: 'despacito',
    bpm: 89,
    voice: 'lead',
    notes: rep('D5:.75 C#5:.75 B4:.5 F#4:.5 R:.5 F#4:.25 F#4:.25 F#4:.25 F#4:.25 F#4:.25 B4:.5 B4:.25 B4:.25 B4:.5 A4:.25 B4:.75 R:1.25', 3),
    accomp: rep(
      'B2:.75 B2:.25 R:.5 B2:.5 B2:.75 B2:.25 R:.5 B2:.5 G2:.75 G2:.25 R:.5 G2:.5 G2:.75 G2:.25 R:.5 G2:.5',
      3,
    ),
  },
  bellaciao: {
    id: 'bellaciao',
    bpm: 132,
    voice: 'lead',
    notes:
      'E4:.5 A4:.5 B4:.5 C5:.5 A4:2 E4:.5 A4:.5 B4:.5 C5:.5 A4:2 E4:.5 A4:.5 B4:.5 C5 B4:.5 A4:.5 C5 B4:.5 A4:.5 E5 E5 E5:.5 D5:.5 E5:.5 F5:.5 F5:2 ' +
      'F5:.5 E5:.5 D5:.5 F5:.5 E5:2 E5:.5 D5:.5 C5:.5 E5:.5 B4:1 C5:.5 B4:.5 A4:3',
    accomp: rep('A2:1 A3+C4+E4:1', 6) + ' ' + rep('E2:1 E3+G#3+B3:1', 2) + ' ' + rep('D2:1 D3+F3+A3:1', 2) + ' ' + rep('A2:1 A3+C4+E4:1', 3) + ' E2:1 E3+G#3+B3:1 A2:2',
  },
  shapeofyou: {
    id: 'shapeofyou',
    bpm: 96,
    voice: 'lead',
    notes: rep('C#5:.75 E5:.75 C#5:.5 C#5:.75 E5:.75 C#5:.5 C#5:.75 E5:.75 C#5:.5 D#5:.75 C#5:.75 B4:.5', 3),
    accomp: rep('C#3:2 C#3:2 F#2:2 F#2:2 A2:2 A2:2 B2:2 B2:2', 1) + ' C#3:2 C#3:2 F#2:2 F#2:2',
  },
  billiejean: {
    id: 'billiejean',
    bpm: 117,
    voice: 'bass',
    notes: rep('F#3:.5 C#3:.5 E3:.5 F#3:.5 E3:.5 C#3:.5 B2:.5 C#3:.5', 8),
    accomp: rep(
      'R:1 F#4+A4+C#5:.5 R:1.5 F#4+A4+C#5:.5 R:.5 R:1 G#4+B4+D#5:.5 R:1.5 G#4+B4+D#5:.5 R:.5 R:1 A4+C#5+E5:.5 R:1.5 A4+C#5+E5:.5 R:.5 R:1 G#4+B4+D#5:.5 R:1.5 G#4+B4+D#5:.5 R:.5',
      2,
    ),
  },
  smoke: {
    id: 'smoke',
    bpm: 112,
    voice: 'bass',
    notes: rep('G3 A#3 C4:1.5 G3:.5 R:.5 A#3:.5 C#4:.5 C4:2 G3 A#3 C4:1.5 A#3:.5 R:.5 G3:3', 2),
    accomp: rep('G2:1 G2:1 G2:1 G2:1', 8),
  },
  sweetchild: {
    id: 'sweetchild',
    bpm: 125,
    voice: 'lead',
    notes: [
      rep('D4:.5 D5:.5 A4:.5 G4:.5 G5:.5 A4:.5 F#5:.5 A4:.5', 2),
      rep('E4:.5 D5:.5 A4:.5 G4:.5 G5:.5 A4:.5 F#5:.5 A4:.5', 2),
      rep('G4:.5 D5:.5 A4:.5 G4:.5 G5:.5 A4:.5 F#5:.5 A4:.5', 2),
      rep('D4:.5 D5:.5 A4:.5 G4:.5 G5:.5 A4:.5 F#5:.5 A4:.5', 2),
    ].join(' '),
    accomp: 'D2:8 C2:8 G2:8 D2:8',
  },
  bitesdust: {
    id: 'bitesdust',
    bpm: 110,
    voice: 'bass',
    notes: rep('E3:.5 E3:.5 E3:.5 R:1 E3:.5 E3:.5 E3:.5 R:.5 G3:.5 E3:.5 A3:1.5 R:.5', 4),
  },
  mario: {
    id: 'mario',
    bpm: 180,
    voice: 'lead',
    notes:
      'E5:.5 E5:.5 R:.5 E5:.5 R:.5 C5:.5 E5 G5 R G4 R ' +
      rep('C5:1.5 G4:1.5 E4:1.5 A4 B4 A#4:.5 A4 G4:.67 E5:.67 G5:.66 A5 F5:.5 G5:.5 R:.5 E5 C5:.5 D5:.5 B4:1.5', 2),
    accomp: 'D3:.5 D3:.5 R:.5 D3:.5 R:.5 D3:.5 D3 G3 R G2 R ' + rep('G2:1.5 E2:1.5 C2:1.5 F2:2 G2:1.5 C3:2 A2:1 B2:1 G2:2.5', 2),
  },
  pirates: {
    id: 'pirates',
    bpm: 150,
    voice: 'lead',
    notes: rep(
      'A3:.5 C4:.5 D4 D4 D4:.5 E4:.5 F4 F4 F4:.5 G4:.5 E4 E4 D4:.5 C4:.5 C4:.5 D4:1.5 A3:.5 C4:.5 D4 D4 D4:.5 E4:.5 F4 F4 F4:.5 G4:.5 E4 E4 D4:.5 C4:.5 D4:2',
      2,
    ),
    accomp: rep('D2:1.5 D3:1.5', 13) + ' D2:1',
  },
  starwars: {
    id: 'starwars',
    bpm: 108,
    voice: 'lead',
    notes: rep('D4:.33 D4:.33 D4:.34 G4:2 D5:2 C5:.33 B4:.33 A4:.34 G5:2 D5 C5:.33 B4:.33 A4:.34 G5:2 D5 C5:.33 B4:.33 C5:.34 A4:2 R:1', 2),
    accomp: rep('R:1 G2:4 C3:2 G2:2 C3:2 G2:2 C3:2 D3:3', 2),
  },
  mission: {
    id: 'mission',
    bpm: 160,
    voice: 'lead',
    notes:
      'R:20 A#4:.5 G4:.5 D4:4 A#4:.5 G4:.5 C#4:4 A#4:.5 G4:.5 C4:4 A#3:.5 C4:1.5 R:3 ' +
      'A#4:.5 G4:.5 D4:4 A#4:.5 G4:.5 C#4:4 A#4:.5 G4:.5 C4:4 A#3:.5 C4:4.5',
    accomp: rep('G2:1.5 G2:1.5 A#2 C3 G2:1.5 G2:1.5 F2 F#2', 6),
  },
  hedwig: {
    id: 'hedwig',
    bpm: 140,
    notes: rep('B3 E4:1.5 G4:.5 F#4 E4:2 B4 A4:3 F#4:3 E4:1.5 G4:.5 F#4 D#4:2 F4 B3:3 R:2', 2),
    accomp: rep('R:1 E3:6 E3:6 B2:6 E3:5 R:2', 2),
  },
  tetris: {
    id: 'tetris',
    bpm: 150,
    voice: 'lead',
    notes:
      'E5:1 B4:.5 C5:.5 D5:1 C5:.5 B4:.5 A4:1 A4:.5 C5:.5 E5:1 D5:.5 C5:.5 B4:1.5 C5:.5 D5:1 E5:1 C5:1 A4:1 A4:2 R:.5 ' +
      'D5:1.5 F5:.5 A5:1 G5:.5 F5:.5 E5:1.5 C5:.5 E5:1 D5:.5 C5:.5 B4:1 B4:.5 C5:.5 D5:1 E5:1 C5:1 A4:1 A4:2',
    accomp: rep('E2:.5 E3:.5', 8) + ' ' + rep('A2:.5 A3:.5', 8) + ' ' + rep('D2:.5 D3:.5', 8) + ' ' + rep('E2:.5 E3:.5', 4) + ' ' + rep('A2:.5 A3:.5', 4),
  },
  nokia: {
    id: 'nokia',
    bpm: 180,
    voice: 'lead',
    notes: rep('E5:.5 D5:.5 F#4 G#4 C#5:.5 B4:.5 D4 E4 B4:.5 A4:.5 C#4 E4 A4:3', 2) + ' R:1 ' + 'E5:.5 D5:.5 F#4 G#4 C#5:.5 B4:.5 D4 E4 B4:.5 A4:.5 C#4 E4 A4:4',
    accomp: rep('A2:2 E3:2 B2:2 E3:2 A2:3', 2) + ' R:1 A2:2 E3:2 B2:2 E3:2 A2:4',
  },
  pinkpanther: {
    id: 'pinkpanther',
    bpm: 120,
    notes:
      'D#4:.5 E4:1.5 R:.5 F#4:.5 G4:1.5 R:.5 D#4:.5 E4:.5 F#4:.5 G4:.5 C5:.5 B4:.5 E4:.5 G4:.5 B4:1.5 A#4:2 A4:.5 G4:.5 E4:.5 D4:.5 E4:3 R:1 ' +
      'D#4:.5 E4:1.5 R:.5 F#4:.5 G4:1.5 R:.5 D#4:.5 E4:.5 F#4:.5 G4:.5 C5:.5 B4:.5 G4:.5 B4:.5 E5:4',
    accomp: rep('E2:1 R:.5 E2:.5 G2:1 R:.5 G2:.5', 7) + ' E2:4',
  },
  thrones: {
    id: 'thrones',
    bpm: 170,
    voice: 'lead',
    notes: rep('G4 C4 D#4:.5 F4:.5', 6) + ' ' + rep('E4 C4 D#4:.5 F4:.5', 6) + ' ' + rep('G4 C4 D#4:.5 F4:.5', 4) + ' D4:4',
    accomp: 'C3:18 C3:18 C3:12 G2:4',
  },
  godfather: {
    id: 'godfather',
    bpm: 90,
    notes: rep(
      'G4:.5 C5:.5 D#5:.5 D5:.5 C5:.5 D#5:.5 C5:.5 D5:.5 C5:.5 G#4:.5 A#4:.5 G4:3 G4:.5 C5:.5 D#5:.5 D5:.5 C5:.5 D#5:.5 C5:.5 D5:.5 C5:.5 G4:.5 F#4:.5 F4:3',
      2,
    ),
    accomp: rep('C3:1 C4+D#4+G4:1 C4+D#4+G4:1', 6) + ' ' + rep('C3:1 C4+D#4+G4:1 C4+D#4+G4:1', 6),
  },
  jaws: {
    id: 'jaws',
    bpm: 100,
    voice: 'bass',
    notes:
      'E2:1.5 F2:.5 R:1 E2:1.5 F2:.5 R:1 E2:1 F2:1 E2:1 F2:1 ' +
      rep('E2:.5 F2:.5', 8) + ' ' + rep('E2:.25 F2:.25', 16) + ' E2+B2+E3:3',
  },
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
