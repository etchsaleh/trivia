/**
 * Host banter: short quips for moments in the game (a steal, a new leader, nobody knowing).
 * Only some moments get one, so they stay a surprise. Brian says them in English games when the
 * announcer is on; they are recorded by scripts/gen-announcer.mjs as host clips `<moment>-<index>`.
 */
export type Moment =
  | 'correct'
  | 'genius'
  | 'nobody'
  | 'stolen'
  | 'lead'
  | 'tie'
  | 'streak'
  | 'runaway'
  | 'halfway'
  | 'last'
  | 'pow_call'
  | 'pow_twice'
  | 'pow_pit'
  | 'pow_double'
  | 'pow_shield'
  | 'pow_swap'

export const ADLIBS: Record<Moment, string[]> = {
  correct: [
    'Correct! Nicely done.',
    'Too easy for you!',
    'Big brain energy!',
    'Textbook!',
    "Yes! That's the one.",
  ],
  genius: [
    'Six hundred points… are you a genius?',
    'Wow! I did not think anyone would get that!',
    "Okay… who's been studying?",
    'Unbelievable! Take a bow!',
  ],
  nobody: [
    'Nobody? Not a single one?',
    'Tough crowd tonight…',
    "Don't worry… I didn't know it either.",
    "Oof. Let's pretend that never happened.",
    'And the points go… nowhere!',
  ],
  stolen: [
    'Daylight robbery!',
    'Snatched! Right from under their noses!',
    'Ooh… that has to hurt!',
    'Finders keepers!',
  ],
  lead: [
    'And we have a new leader!',
    'Change at the top!',
    'The tables have turned!',
    "Look who's on top now!",
  ],
  tie: [
    'All square at the top!',
    "It's neck and neck!",
    'Dead even! This is getting tense…',
  ],
  streak: [
    'Three in a row! Somebody stop them!',
    "They're on fire!",
    'Hat trick! Is anyone else playing?',
  ],
  runaway: [
    'Is this even a contest anymore?',
    "Somebody call for help… it's a runaway!",
    'The others need a miracle!',
  ],
  halfway: [
    "We're halfway there!",
    'Half the board gone… plenty still to play for!',
  ],
  last: [
    'Last question on the board… make it count!',
    'This is the last one… everything on the line!',
  ],
  pow_call: [
    "Phone a friend! I hope they're awake…",
    'Calling for backup!',
  ],
  pow_twice: [
    'Two answers… hedging your bets!',
    'Two shots at it? Fair enough!',
  ],
  pow_pit: [
    'The Pit! Ruthless!',
    "Ooh, The Pit… somebody's in trouble!",
  ],
  pow_double: [
    'Double or nothing! Bold move!',
    'Double points… feeling confident?',
  ],
  pow_shield: [
    'Shield up… playing it safe!',
    'Shields up! No risk here.',
  ],
  pow_swap: [
    'A swap! Sneaky…',
    "Don't like that one? Swap it!",
  ],
}

/** How often each moment gets a quip: big moments nearly always, routine ones now and then. */
export const CHANCE: Record<Moment, number> = {
  last: 1,
  halfway: 0.8,
  lead: 0.8,
  tie: 0.8,
  streak: 0.9,
  runaway: 0.8,
  stolen: 0.6,
  genius: 0.6,
  nobody: 0.5,
  correct: 0.25,
  pow_call: 0.5,
  pow_twice: 0.5,
  pow_pit: 0.6,
  pow_double: 0.6,
  pow_shield: 0.5,
  pow_swap: 0.5,
}

const lastIndex: Partial<Record<Moment, number>> = {}

/** Pick a quip for a moment (or none, by its chance), never the same one twice running. */
export function pickQuip(moment: Moment, roll = Math.random()): number | null {
  if (roll >= CHANCE[moment]) return null
  const lines = ADLIBS[moment]
  let index = Math.floor(Math.random() * lines.length)
  if (lines.length > 1 && index === lastIndex[moment]) index = (index + 1) % lines.length
  lastIndex[moment] = index
  return index
}
