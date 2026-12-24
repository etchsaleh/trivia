/**
 * Host banter: short quips for moments in the game (a steal, a new leader, nobody knowing).
 * Only some moments get one, so they stay a surprise. Each quip shows as a caption in the game's
 * language, and Brian says the English one when the announcer is on. The English lines are
 * recorded by scripts/gen-announcer.mjs as host clips named `<moment>-<index>`.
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

type Line = { en: string; ar: string }

export const ADLIBS: Record<Moment, Line[]> = {
  correct: [
    { en: 'Correct! Nicely done.', ar: 'صح! برافو عليكم' },
    { en: 'Too easy for you!', ar: 'سهلة عليكم!' },
    { en: 'Big brain energy!', ar: 'إيه العبقرية دي!' },
    { en: 'Textbook!', ar: 'بالضبط كده!' },
    { en: "Yes! That's the one.", ar: 'هي دي!' },
  ],
  genius: [
    { en: 'Six hundred points… are you a genius?', ar: '٦٠٠ نقطة… إنتو عباقرة؟' },
    { en: 'Wow! I did not think anyone would get that!', ar: 'معقول! ما توقعتش حد يعرفها' },
    { en: "Okay… who's been studying?", ar: 'مين كان بيذاكر؟' },
    { en: 'Unbelievable! Take a bow!', ar: 'تستاهلوا التصفيق!' },
  ],
  nobody: [
    { en: 'Nobody? Not a single one?', ar: 'ولا حد؟ ولا فريق واحد؟' },
    { en: 'Tough crowd tonight…', ar: 'الجمهور صعب الليلة…' },
    { en: "Don't worry… I didn't know it either.", ar: 'ولا يهمكم… حتى أنا ما كنتش أعرفها' },
    { en: "Oof. Let's pretend that never happened.", ar: 'يلا ننسى إنها حصلت' },
    { en: 'And the points go… nowhere!', ar: 'والنقط راحت… على ولا حد!' },
  ],
  stolen: [
    { en: 'Daylight robbery!', ar: 'سرقة في عز الضهر!' },
    { en: 'Snatched! Right from under their noses!', ar: 'خطفوها من تحت مناخيرهم!' },
    { en: 'Ooh… that has to hurt!', ar: 'آه… دي توجع!' },
    { en: 'Finders keepers!', ar: 'اللي يلاقي حاجة ياخدها!' },
  ],
  lead: [
    { en: 'And we have a new leader!', ar: 'عندنا متصدر جديد!' },
    { en: 'Change at the top!', ar: 'تغيير على القمة!' },
    { en: 'The tables have turned!', ar: 'الترابيزة اتقلبت!' },
    { en: "Look who's on top now!", ar: 'شوفوا مين فوق دلوقتي!' },
  ],
  tie: [
    { en: 'All square at the top!', ar: 'تعادل على القمة!' },
    { en: "It's neck and neck!", ar: 'راس براس!' },
    { en: 'Dead even! This is getting tense…', ar: 'متساويين! الجو بقى سخن…' },
  ],
  streak: [
    { en: 'Three in a row! Somebody stop them!', ar: 'تلاتة ورا بعض! حد يوقفهم!' },
    { en: "They're on fire!", ar: 'نار يا حبيبي نار!' },
    { en: 'Hat trick! Is anyone else playing?', ar: 'هاتريك! في حد تاني بيلعب؟' },
  ],
  runaway: [
    { en: 'Is this even a contest anymore?', ar: 'هي دي لسه مسابقة؟' },
    { en: "Somebody call for help… it's a runaway!", ar: 'حد ينقذ الباقيين!' },
    { en: 'The others need a miracle!', ar: 'الباقيين محتاجين معجزة!' },
  ],
  halfway: [
    { en: "We're halfway there!", ar: 'وصلنا لنص اللعبة!' },
    { en: 'Half the board gone… plenty still to play for!', ar: 'نص اللوحة خلص… ولسه الفرصة موجودة!' },
  ],
  last: [
    { en: 'Last question on the board… make it count!', ar: 'آخر سؤال في اللوحة… ركّزوا!' },
    { en: 'This is the last one… everything on the line!', ar: 'آخر واحد… كل حاجة على المحك!' },
  ],
  pow_call: [
    { en: "Phone a friend! I hope they're awake…", ar: 'اتصل بصديق! يا رب يكون صاحي…' },
    { en: 'Calling for backup!', ar: 'طلب نجدة!' },
  ],
  pow_twice: [
    { en: 'Two answers… hedging your bets!', ar: 'إجابتين… لعب على المضمون!' },
    { en: 'Two shots at it? Fair enough!', ar: 'فرصتين؟ ماشي!' },
  ],
  pow_pit: [
    { en: 'The Pit! Ruthless!', ar: 'الحفرة! من غير رحمة!' },
    { en: "Ooh, The Pit… somebody's in trouble!", ar: 'الحفرة… في حد هيقع!' },
  ],
  pow_double: [
    { en: 'Double or nothing! Bold move!', ar: 'يا دبل يا ولا حاجة! جرأة!' },
    { en: 'Double points… feeling confident?', ar: 'نقط مضاعفة… واثقين؟' },
  ],
  pow_shield: [
    { en: 'Shield up… playing it safe!', ar: 'الدرع شغّال… لعب آمن!' },
    { en: 'Shields up! No risk here.', ar: 'درع! من غير مخاطرة' },
  ],
  pow_swap: [
    { en: 'A swap! Sneaky…', ar: 'تبديل! حركة ذكية…' },
    { en: "Don't like that one? Swap it!", ar: 'ما عجبكوش؟ بدّلوه!' },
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

export interface Quip {
  moment: Moment
  index: number
  text: string
  at: number
}

export const QUIP_EVENT = 'sahra:quip'
const lastIndex: Partial<Record<Moment, number>> = {}

/** Pick a quip for a moment (or none, by its chance), never the same one twice running. */
export function pickQuip(moment: Moment, lang: 'ar' | 'en', roll = Math.random()): Quip | null {
  if (roll >= CHANCE[moment]) return null
  const lines = ADLIBS[moment]
  let index = Math.floor(Math.random() * lines.length)
  if (lines.length > 1 && index === lastIndex[moment]) index = (index + 1) % lines.length
  lastIndex[moment] = index
  return { moment, index, text: lines[index][lang], at: Date.now() }
}
