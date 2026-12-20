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
 * The `lang` is the accent hint sent with the text. HD voices officially list ar-EG and ar-SA;
 * ar-JO is accepted too, and Kuwaiti uses ar-SA (the nearest Gulf accent).
 */
export const VOICE = 'en-US-Brian:DragonHDLatestNeural'

export const DIALECTS = {
  eg: { name: 'Egyptian (Cairo)', lang: 'ar-EG' },
  jo: { name: 'Jordanian (Amman)', lang: 'ar-JO' },
  kw: { name: 'Kuwaiti', lang: 'ar-SA' },
}

/*
 * Spelling follows pronunciation, not formal Arabic: the voice reads the letters it is given.
 * Egyptian: ق → أ (نُأطة، دلوأتي، الوأت), ث → ت/س (تانية، تِمسال، كلسوم), numbers as spoken
 *   (ميتين، رُبعُميّة، سُتّميّة).
 * Jordanian (urban Amman): ق → أ (نُأطة، الوأت), هلّأ for "now", ث → ت in تانية.
 * Kuwaiti: ق → گ (نُگطة، فريگ، الوگت), Gulf words (الحين، هني، يبي، منو، شنو).
 */
export const LINES = {
  welcome: {
    eg: 'أهلاً وسهلاً بيكو في سهرة! جهّزوا نفسكو, اللعب هيبتدي دلوأتي!',
    jo: 'أهلا وسهلا فيكم بسهرة! جهّزوا حالكم, هلّأ رح نبلّش!',
    kw: 'هلا والله ومرحبا فيكم في سهرة! زهّبوا عمركم, الحين بنبدا!',
  },
  q200: {
    eg: 'سؤال بميتين نُأطة.',
    jo: 'سؤال على ميتين نُأطة.',
    kw: 'سؤال على ميتين نُگطة.',
  },
  q400: {
    eg: 'سؤال برُبعُميّة نُأطة.',
    jo: 'سؤال على أربعميّة نُأطة.',
    kw: 'سؤال على أربعميّة نُگطة.',
  },
  q600: {
    eg: 'سؤال بسُتّميّة نُأطة… ركّزوا كويّس!',
    jo: 'سؤال على سِتّميّة نُأطة… ركّزوا منيح!',
    kw: 'سؤال على سِتّميّة نُگطة… ركّزوا عدل!',
  },
  star: {
    eg: 'سؤال النجمة! النُّأط هنا دَبل!',
    jo: 'سؤال النجمة! النُّأط هون دَبل!',
    kw: 'سؤال النجمة! النِّگاط هني دَبل!',
  },
  steal: {
    eg: 'الوأت خِلِص! الفرصة دلوأتي للفريء التاني… معاكو عشرين تانية.',
    jo: 'خِلِص الوأت! هلّأ الفرصة للفريء التاني… معكم عشرين تانية.',
    kw: 'خلص الوگت! الحين الفرصة للفريگ الثاني… عندكم عشرين ثانية.',
  },
  stolen: {
    eg: 'يا سلام! خطفوها منّكو!',
    jo: 'يا سلام! سرأوها منكم!',
    kw: 'يا سلام! باگوها منكم!',
  },
  correct: {
    eg: 'إجابة صح! برافو عليكو!',
    jo: 'جواب صح! يعطيكم العافية!',
    kw: 'جواب صح! عفيه عليكم!',
  },
  nobody: {
    eg: 'ولا حد عِرِفها! الإجابة الصح هي…',
    jo: 'ولا حدا عِرِفها! الجواب الصح هو…',
    kw: 'محد عرفها! الجواب الصح هو…',
  },
  final: {
    eg: 'وصلنا للسؤال الأخير! كل فريء يراهن باللي هو عايزُه من النُّأط بتاعتُه.',
    jo: 'وصلنا للسؤال الأخير! كل فريء براهن بالنُّأط اللي بدّه ياها.',
    kw: 'وصلنا للسؤال الأخير! كل فريگ يراهن على اللي يبيه من نِگاطه.',
  },
  winner: {
    eg: 'ألف مبروك! الليلة ليلتكو!',
    jo: 'ألف مبروك! الليلة إلكم!',
    kw: 'ألف مبروك! الليلة ليلتكم!',
  },
  // Two questions rewritten as a host would say them, to judge the spoken-question style.
  sampleQ1: {
    eg: 'أنهي دولة اللي إدّت أمريكا تِمسال الحُرّية هدية؟',
    jo: 'شو هي الدولة اللي أهدت أمريكا تمثال الحرية؟',
    kw: 'شنو هي الدولة اللي أهدت أمريكا تمثال الحرية؟',
  },
  sampleQ2: {
    eg: 'مين اللي لحّن أغنية إنت عمري, للست أم كلسوم؟',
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
