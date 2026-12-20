/**
 * Announcer host lines in three spoken dialects, read by one HD voice (Brian).
 *
 * Pause marks (turned into SSML breaks by toSsml):
 *   ","  short breath      250 ms
 *   "…"  dramatic pause    600 ms
 *   "."  end of sentence   450 ms
 *   "!"  end of exclamation 450 ms
 *   "؟"  end of question   500 ms
 * Write numbers as spoken words. Keep one space between words, none before punctuation.
 * The `lang` is the accent hint sent with the text: HD voices officially support ar-EG and ar-SA,
 * so Jordanian and Kuwaiti use ar-SA (the nearest supported accent) with dialect wording.
 */
export const VOICE = 'en-US-Brian:DragonHDLatestNeural'

export const DIALECTS = {
  eg: { name: 'Egyptian (Cairo)', lang: 'ar-EG' },
  jo: { name: 'Jordanian (Amman)', lang: 'ar-SA' },
  kw: { name: 'Kuwaiti', lang: 'ar-SA' },
}

export const LINES = {
  welcome: {
    eg: 'أهلاً وسهلاً بيكو في سهرة! جهّزوا نفسكو, اللعب هيبدأ دلوقتي!',
    jo: 'أهلا وسهلا فيكم بسهرة! جهّزوا حالكم, هسّا رح نبلّش!',
    kw: 'هلا والله ومرحبا فيكم في سهرة! زهّبوا عمركم, الحين بنبدا!',
  },
  q200: {
    eg: 'سؤال بميتين نقطة.',
    jo: 'سؤال على ميتين نقطة.',
    kw: 'سؤال على ميتين نقطة.',
  },
  q400: {
    eg: 'سؤال بأربعمية نقطة.',
    jo: 'سؤال على أربعمية نقطة.',
    kw: 'سؤال على أربعمية نقطة.',
  },
  q600: {
    eg: 'سؤال بستّمية نقطة… ركّزوا كويس!',
    jo: 'سؤال على ستّمية نقطة… ركّزوا منيح!',
    kw: 'سؤال على ستّمية نقطة… ركّزوا عدل!',
  },
  star: {
    eg: 'سؤال النجمة! النقط هنا دَبل!',
    jo: 'سؤال النجمة! النقاط هون دَبل!',
    kw: 'سؤال النجمة! النقاط هني دَبل!',
  },
  steal: {
    eg: 'الوقت خلص! الفرصة دلوقتي للفريق التاني… معاكو عشرين ثانية.',
    jo: 'خلص الوقت! هسّا الفرصة للفريق الثاني… معكم عشرين ثانية.',
    kw: 'خلص الوقت! الحين الفرصة للفريق الثاني… عندكم عشرين ثانية.',
  },
  stolen: {
    eg: 'يا سلام! خطفوها منكو!',
    jo: 'يا سلام! سرقوها منكم!',
    kw: 'يا سلام! باقوها منكم!',
  },
  correct: {
    eg: 'إجابة صح! برافو عليكو!',
    jo: 'جواب صح! يعطيكم العافية!',
    kw: 'جواب صح! عفيه عليكم!',
  },
  nobody: {
    eg: 'ولا حد عرفها! الإجابة الصح هي…',
    jo: 'ولا حدا عرفها! الجواب الصح هو…',
    kw: 'محد عرفها! الجواب الصح هو…',
  },
  final: {
    eg: 'وصلنا للسؤال الأخير! كل فريق يراهن على اللي هو عايزه من النقط بتاعته.',
    jo: 'وصلنا للسؤال الأخير! كل فريق براهن على قدّ ما بدّه من نقاطه.',
    kw: 'وصلنا للسؤال الأخير! كل فريق يراهن على اللي يبيه من نقاطه.',
  },
  winner: {
    eg: 'ألف مبروك! الليلة ليلتكو!',
    jo: 'ألف مبروك! الليلة إلكم!',
    kw: 'ألف مبروك! الليلة ليلتكم!',
  },
  // Two questions rewritten as a host would say them, to judge the spoken-question style.
  sampleQ1: {
    eg: 'أنهي دولة اللي إدّت أمريكا تمثال الحرية هدية؟',
    jo: 'شو هي الدولة اللي أهدت أمريكا تمثال الحرية؟',
    kw: 'شنو هي الدولة اللي أهدت أمريكا تمثال الحرية؟',
  },
  sampleQ2: {
    eg: 'مين اللي لحّن أغنية إنت عمري, للست أم كلثوم؟',
    jo: 'مين اللي لحّن أغنية إنت عمري, لأم كلثوم؟',
    kw: 'منو اللي لحّن أغنية إنت عمري, لأم كلثوم؟',
  },
}

const PAUSE = { ',': 250, '…': 600, '.': 450, '!': 450, '؟': 500 }

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Text with pause marks → the inside of an SSML <lang> element. */
export function toSsmlBody(text) {
  const clean = text.replace(/\s+/g, ' ').trim()
  let out = ''
  for (const ch of clean) {
    if (ch in PAUSE) {
      // Keep the punctuation for intonation, then add an exact pause.
      const mark = ch === ',' ? '،' : ch
      out = out.trimEnd() + esc(mark) + `<break time="${PAUSE[ch]}ms"/> `
    } else if (ch === ' ' && out.endsWith(' ')) {
      // One space only: the pause already ends with one.
    } else out += esc(ch)
  }
  return out.trim()
}

/** A full SSML document for one or more lines in a dialect. */
export function toSsml(dialect, texts, gapMs = 0) {
  const { lang } = DIALECTS[dialect]
  const body = texts.map(toSsmlBody).join(gapMs ? `<break time="${gapMs}ms"/>` : ' ')
  return (
    `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="${lang}">` +
    `<voice name="${VOICE}"><lang xml:lang="${lang}">${body}</lang></voice></speak>`
  )
}
