import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { BRAND } from './brand/brand'
import { store } from './storage'
import type { Kind, L, Lang, PowerId } from './types'

const STRINGS = {
  appName: BRAND.name,
  tagline: BRAND.tagline,
  newGame: { ar: 'لعبة جديدة', en: 'New game' },
  resume: { ar: 'أكمل اللعبة', en: 'Resume game' },
  howToPlay: { ar: 'طريقة اللعب', en: 'How to play' },
  settings: { ar: 'الإعدادات', en: 'Settings' },
  close: { ar: 'إغلاق', en: 'Close' },
  back: { ar: 'رجوع', en: 'Back' },
  next: { ar: 'التالي', en: 'Next' },
  language: { ar: 'English', en: 'العربية' },

  teamsTitle: { ar: 'الفرق', en: 'Teams' },
  teamsHint: { ar: 'سمّوا فرقكم. يمكن اللعب من ٢ إلى ٤ فرق.', en: 'Name your teams. Play with 2 to 4.' },
  teamN: { ar: 'الفريق {n}', en: 'Team {n}' },
  addTeam: { ar: 'أضف فريقًا', en: 'Add team' },
  removeTeam: { ar: 'احذف الفريق', en: 'Remove team' },
  choosePowers: { ar: 'اختاروا وسائل المساعدة', en: 'Choose power-ups' },

  draftTitle: { ar: 'وسائل المساعدة', en: 'Power-ups' },
  draftHint: { ar: 'كل فريق يختار {n} من ٦. كل وسيلة تُستخدم مرة واحدة.', en: 'Each team picks {n} of 6. Each one works once per game.' },
  draftCount: { ar: '{n} من {max}', en: '{n} of {max}' },
  randomize: { ar: 'اختيار عشوائي', en: 'Pick at random' },
  chooseCategories: { ar: 'اختاروا الفئات', en: 'Choose categories' },

  pickTitle: { ar: 'اختيار الفئات', en: 'Pick categories' },
  pickTurn: { ar: 'دور {team} للاختيار', en: '{team}, pick a category' },
  pickEach: { ar: 'كل فريق يختار {n} فئات', en: 'Each team picks {n}' },
  pickDone: { ar: 'اكتمل الاختيار', en: 'All categories picked' },
  randomFill: { ar: 'أكمل عشوائيًا', en: 'Fill randomly' },
  undoPick: { ar: 'تراجع', en: 'Undo pick' },
  startGame: { ar: 'ابدأ اللعب', en: 'Start the game' },
  startGameCost: { ar: 'ابدأ اللعب (لعبة واحدة)', en: 'Start the game (1 game)' },
  freshLeft: { ar: '{n} سؤال جديد', en: '{n} new' },
  noneFresh: { ar: 'لعبتموها كلها', en: 'All played' },
  search: { ar: 'ابحث عن فئة', en: 'Search categories' },
  allGroups: { ar: 'الكل', en: 'All' },
  noResults: { ar: 'لا توجد فئة بهذا الاسم. جرّب كلمة أخرى.', en: 'No category matches. Try another word.' },

  turnOf: { ar: 'دور {team}', en: '{team}, your turn' },
  pickQuestion: { ar: 'اختاروا سؤالًا من اللوحة', en: 'Choose a question from the board' },
  undo: { ar: 'تراجع', en: 'Undo' },
  endGame: { ar: 'أنهِ اللعبة', en: 'End game' },
  menu: { ar: 'القائمة', en: 'Menu' },
  adjustScore: { ar: 'تعديل النقاط', en: 'Adjust score' },
  fullscreen: { ar: 'ملء الشاشة', en: 'Full screen' },
  quitToHome: { ar: 'الخروج للرئيسية', en: 'Quit to home' },
  confirmEnd: { ar: 'إنهاء اللوحة والانتقال للنهاية؟', en: 'Finish the board and go to the ending?' },
  confirmQuit: { ar: 'ستُحذف اللعبة الحالية. هل أنت متأكد؟', en: 'This deletes the current game. Are you sure?' },

  points: { ar: 'نقطة', en: 'points' },
  golden: { ar: 'سؤال النجمة', en: 'Star question' },
  goldenSub: { ar: 'النقاط مضاعفة', en: 'Double points' },
  answeringNow: { ar: 'يجيب الآن: {team}', en: 'Answering: {team}' },
  performing: { ar: 'يؤدي الآن: {team}', en: 'Performing: {team}' },
  stealOpen: { ar: 'فرصة السرقة', en: 'Steal chance' },
  stealFor: { ar: 'السرقة لـ {team}', en: '{team} can steal' },
  otherTeams: { ar: 'بقية الفرق', en: 'the other teams' },
  askFlow: {
    ar: '{team} يجاوب أولًا بصوت عالٍ، ثم يحاول {other} قبل كشف الإجابة.',
    en: '{team} answers first, out loud. Then {other} get a guess before the reveal.',
  },
  toSteal: { ar: 'تمّت الإجابة: دور {other}', en: 'Answer given: over to {other}' },
  stealFlow: { ar: 'يقول {other} إجابتهم الآن، ثم اكشفوا الإجابة.', en: '{other}: say your guess now, then reveal.' },
  stealTurn: {
    ar: 'دور {team} ({n} من {total}): إجابة واحدة، ولا تكرار لإجابة قيلت.',
    en: '{team} ({n} of {total}): one guess, and it can’t repeat an answer already given.',
  },
  nextSteal: { ar: 'التالي: {team}', en: 'Next: {team}' },
  askFlowMany: {
    ar: '{team} يجاوب أولًا بصوت عالٍ. ثم تحاول بقية الفرق بالدور، تبدأ بـ {other}، قبل كشف الإجابة.',
    en: '{team} answers first, out loud. Then the other teams take turns to guess, starting with {other}, before the reveal.',
  },
  oneRight: { ar: 'لا تتكرر الإجابات، فلا يصيب إلا فريق واحد.', en: 'No answer can be given twice, so only one team can be right.' },
  stolen: { ar: 'سرقة!', en: 'Stolen!' },
  skip: { ar: 'تخطَّ', en: 'Skip' },
  recapTitle: { ar: 'لحظات السهرة', en: 'Moments of the night' },
  shareCard: { ar: 'شارك بطاقة السهرة', en: 'Share the recap card' },
  cardSaved: { ar: 'تم حفظ الصورة', en: 'Image saved' },
  hl_comeback: { ar: 'عودة تاريخية: {team} قلبوا تأخرًا بـ {pts} نقطة', en: '{team} came back from {pts} points down' },
  hl_bestSteal: { ar: 'أكبر سرقة: {team} خطفوا {pts} نقطة في «{cat}»', en: 'Biggest steal: {team} snatched {pts} in {cat}' },
  hl_thief: { ar: 'لصوص الليلة: {team} ({n} سرقات)', en: 'Thieves of the night: {team} ({n} steals)' },
  hl_leadChanges: { ar: 'الصدارة تبدّلت {n} مرات', en: 'The lead changed hands {n} times' },
  hl_streak: { ar: 'سلسلة نارية: {team} أصابوا {n} أسئلة متتالية', en: 'Hot streak: {team} got {n} in a row' },
  hl_star: { ar: 'سؤال النجمة كان من نصيب {team} (+{pts})', en: '{team} took the star question (+{pts})' },
  hl_stumped: { ar: 'أعجز الجميع: {answer}', en: 'Stumped everyone: {answer}' },
  tapToStart: { ar: 'اضغط للبدء', en: 'Tap to start' },
  announcer: { ar: 'المذيع', en: 'Announcer' },
  banter: { ar: 'تعليقات المذيع', en: 'Host banter' },
  readAloud: { ar: 'اقرأ بصوت', en: 'Read aloud' },
  stealTag: { ar: 'سرقة', en: 'steal' },
  powerOne: {
    ar: 'وسيلة واحدة لكل سؤال، ويمكن تغييرها حتى كشف الإجابة.',
    en: 'One per question. You can change it until the answer is shown.',
  },
  powerLocked: { ar: 'تم تبديل السؤال، لا يمكن تغيير الوسيلة.', en: 'Question swapped, the power-up is locked in.' },
  showAnswer: { ar: 'اعرض الإجابة', en: 'Show answer' },
  answer: { ar: 'الإجابة', en: 'Answer' },
  whoGotIt: { ar: 'من أجاب صح؟', en: 'Who got it right?' },
  whoClosest: { ar: 'من كان الأقرب؟', en: 'Who was closest?' },
  nobody: { ar: 'لا أحد', en: 'Nobody' },
  timeUp: { ar: 'انتهى الوقت', en: "Time's up" },
  pause: { ar: 'إيقاف مؤقت', en: 'Pause' },
  play: { ar: 'استئناف', en: 'Resume' },
  restartTimer: { ar: 'أعد المؤقت', en: 'Restart timer' },

  briefTitle: { ar: 'المؤدي يمسح الرمز بجواله', en: 'Performer: scan with your phone' },
  briefHint: { ar: 'الكلمة تظهر على جوالك فقط. لا تُريها لأحد!', en: 'The word appears on your phone only. Keep it hidden!' },
  scanToSee: { ar: 'امسح لرؤية الكلمة السرية', en: 'Scan to see the secret word' },
  noPhone: { ar: 'لا يوجد جوال؟ اعرضها هنا', en: 'No phone? Show it here' },
  picturePrompt: { ar: 'ما هذا؟', en: 'What is it?' },
  mapPrompt: { ar: 'ما الدولة الملوّنة؟', en: 'Name the highlighted country' },
  dotPrompt: { ar: 'ما المدينة عند النقطة؟', en: 'Which city is the dot?' },
  landmarkPrompt: { ar: 'أي معلم هذا؟', en: 'Which landmark is this?' },
  monoPrompt: { ar: 'علم أي دولة؟', en: 'Whose flag?' },
  linkPrompt: { ar: 'ما الذي يربط بينها؟', en: 'What links them?' },
  cluesPrompt: { ar: 'من أنا؟', en: 'Who am I?' },
  holdToPeek: { ar: 'اضغط مطولًا لرؤية الكلمة', en: 'Press and hold to see the word' },
  peekAgain: { ar: 'اضغط مطولًا للتذكير', en: 'Hold to peek again' },
  startPerform: { ar: 'جاهز؟ ابدأ المؤقت', en: 'Ready? Start the timer' },
  bannedWords: { ar: 'كلمات ممنوعة', en: 'Banned words' },
  clearCanvas: { ar: 'امسح', en: 'Clear' },
  kindPrompt_act: { ar: 'مثّلها بدون كلام أو أصوات', en: 'Act it out, no talking or sounds' },
  kindPrompt_draw: { ar: 'ارسمها بدون حروف أو أرقام', en: 'Draw it, no letters or numbers' },
  kindPrompt_describe: { ar: 'صِفها بدون الكلمات الممنوعة', en: 'Describe it without the banned words' },
  tunePrompt: { ar: 'ما اسم هذا اللحن؟', en: 'Name this tune' },
  playTune: { ar: 'شغّل اللحن', en: 'Play the tune' },
  stop: { ar: 'أوقف', en: 'Stop' },
  orderHint: { ar: 'اكتبوا الترتيب على ورقة', en: 'Write your order on paper' },
  closestHint: { ar: 'كل فريق يكتب رقمه على ورقة', en: 'Each team writes a number on paper' },

  powers: { ar: 'وسائل المساعدة', en: 'Power-ups' },
  pw_call: { ar: 'اتصال بصديق', en: 'Call a friend' },
  pw_call_d: { ar: 'اتصلوا بشخص واحد خارج الفريق لمدة {n} ثانية.', en: 'Phone one person outside the team for {n} seconds.' },
  pw_twice: { ar: 'جاوب جوابين', en: 'Two answers' },
  pw_twice_d: { ar: 'قدّموا إجابتين، وتُحسب إن كانت إحداهما صحيحة.', en: 'Give two answers. It counts if either is right.' },
  pw_pit: { ar: 'الحفرة', en: 'The Pit' },
  pw_pit_d: { ar: 'إن أجبتم صح، تُخصم النقاط نفسها من الخصم.', en: 'Answer right and a rival loses the same points.' },
  pw_double: { ar: 'دبل', en: 'Double' },
  pw_double_d: { ar: 'نقاط هذا السؤال مضاعفة لكم.', en: 'This question is worth double to you.' },
  pw_shield: { ar: 'الدرع', en: 'Shield' },
  pw_shield_d: { ar: 'لا يحق لأحد سرقة هذا السؤال.', en: 'Nobody can steal this question.' },
  pw_swap: { ar: 'بدّل السؤال', en: 'Swap' },
  pw_swap_d: { ar: 'استبدلوا السؤال بآخر من الفئة والقيمة نفسها.', en: 'Swap for another question of the same category and value.' },
  pitWho: { ar: 'من تريدون أن يقع في الحفرة؟', en: 'Who goes in the pit?' },
  pitOn: { ar: 'الحفرة على {team}', en: 'Pit on {team}' },
  doubleOn: { ar: 'دبل ×٢', en: 'Double ×2' },
  shieldOn: { ar: 'الدرع مفعّل', en: 'Shield on' },
  callActive: { ar: 'المكالمة جارية', en: 'On the call' },
  twiceActive: { ar: 'مسموح بإجابتين', en: 'Two answers allowed' },

  finalTitle: { ar: 'السؤال الأخير', en: 'Final question' },
  finalHint: {
    ar: 'كل فريق يراهن بجزء من نقاطه. الإجابة الصحيحة تضيف الرهان، والخاطئة تخصمه.',
    en: 'Each team bets some points. Right adds the bet, wrong takes it away.',
  },
  finalCategory: { ar: 'الفئة: {cat}', en: 'Category: {cat}' },
  bet: { ar: 'الرهان', en: 'Bet' },
  lockBets: { ar: 'ثبّتوا الرهانات واعرضوا السؤال', en: 'Lock bets and show the question' },
  finalWrite: { ar: 'كل فريق يكتب إجابته على ورقة', en: 'Each team writes its answer on paper' },
  markTeams: { ar: 'من أجاب صح؟', en: 'Who got it right?' },
  right: { ar: 'صح', en: 'Right' },
  wrong: { ar: 'خطأ', en: 'Wrong' },
  showResults: { ar: 'اعرض النتيجة النهائية', en: 'Show final scores' },

  resultsTitle: { ar: 'النتيجة النهائية', en: 'Final scores' },
  winner: { ar: 'الفائز', en: 'Winner' },
  tie: { ar: 'تعادل!', en: "It's a tie!" },
  playAgain: { ar: 'العب مرة أخرى بنفس الفرق', en: 'Play again with the same teams' },
  home: { ar: 'الرئيسية', en: 'Home' },

  timerAsk: { ar: 'وقت الإجابة', en: 'Answer time' },
  timerSteal: { ar: 'وقت السرقة', en: 'Steal time' },
  timerCall: { ar: 'وقت المكالمة', en: 'Call time' },
  timerPerform: { ar: 'وقت التمثيل والوصف', en: 'Act and describe time' },
  finalRoundSetting: { ar: 'السؤال الأخير بالرهان', en: 'Final wager question' },
  seconds: { ar: 'ث', en: 's' },
  sound: { ar: 'المؤثرات الصوتية', en: 'Sound effects' },
  resetHistory: { ar: 'إعادة ضبط الأسئلة الملعوبة', en: 'Reset played questions' },
  resetHistoryHint: {
    ar: 'تتجنب اللعبة الأسئلة التي لعبتموها على هذا الجهاز. أعد الضبط لتظهر من جديد.',
    en: 'Games skip questions already played on this device. Reset to bring them back.',
  },
  resetDone: { ar: 'تمت إعادة الضبط', en: 'Played questions reset' },

  gamesLeft: { ar: '{n} لعبة', en: '{n} games' },
  gamesLeftOne: { ar: 'لعبة واحدة', en: '1 game' },
  getGames: { ar: 'اشترِ ألعابًا', en: 'Get games' },
  storeTitle: { ar: 'المتجر', en: 'Store' },
  storeHint: {
    ar: 'كل لعبة = لوحة كاملة بفئاتكم، مع السؤال الأخير. الألعاب لا تنتهي صلاحيتها.',
    en: 'Each game is a full board of your categories plus the final question. Games never expire.',
  },
  outOfGames: { ar: 'انتهت ألعابكم. اشتروا لعبة لتبدأوا.', en: "You're out of games. Get more to start." },
  balance: { ar: 'رصيدك', en: 'Your balance' },
  nGames: { ar: '{n} ألعاب', en: '{n} games' },
  gameWord: { ar: 'لعبة', en: 'game' },
  gamesWord: { ar: 'ألعاب', en: 'games' },
  oneGame: { ar: 'لعبة واحدة', en: '1 game' },
  perGame: { ar: '{price} للعبة', en: '{price} per game' },
  save: { ar: 'وفّر {n}٪', en: 'Save {n}%' },
  popular: { ar: 'الأكثر طلبًا', en: 'Most popular' },
  best: { ar: 'أفضل قيمة', en: 'Best value' },
  buy: { ar: 'اشترِ', en: 'Buy' },
  checkoutTitle: { ar: 'الدفع', en: 'Checkout' },
  demoBanner: { ar: 'نسخة تجريبية: لا يُخصم أي مبلغ.', en: 'Demo checkout: no money is taken.' },
  payWith: { ar: 'ادفع عبر', en: 'Pay with' },
  m_applepay: { ar: 'Apple Pay', en: 'Apple Pay' },
  m_mada: { ar: 'مدى', en: 'mada' },
  m_stcpay: { ar: 'STC Pay', en: 'STC Pay' },
  m_card: { ar: 'بطاقة ائتمانية', en: 'Credit card' },
  paying: { ar: 'جارٍ الدفع…', en: 'Paying…' },
  paid: { ar: 'تمت الإضافة! {n}', en: 'Added! {n}' },
  payFailed: { ar: 'لم يكتمل الدفع. لم يُخصم شيء، حاول مرة أخرى.', en: "Payment didn't go through. Nothing was charged; try again." },
  done: { ar: 'تم', en: 'Done' },
  firstFree: { ar: 'لعبتكم الأولى مجانية', en: 'Your first game is free' },
} satisfies Record<string, L>

const RULES: { ar: string[]; en: string[] } = {
  ar: [
    'سمّوا الفرق، ثم يختار كل فريق ٣ وسائل مساعدة من ٦. تُستخدم وسيلة واحدة فقط في كل سؤال.',
    'يختار كل فريق فئاته بالتناوب: أسئلة، خرائط، أعلام، معالم، ملصقات، تمثيل وأكثر.',
    'في كل دور، يفتح الفريق سؤالًا من اللوحة: ٢٠٠ أو ٤٠٠ أو ٦٠٠ نقطة. وفي كل لوحة سؤال نجمة مخفي بنقاط مضاعفة.',
    'يجاوب صاحب الدور أولًا، ثم تحاول بقية الفرق بالدور قبل كشف الإجابة. لكل فريق إجابة واحدة، ولا يجوز تكرار إجابة قيلت، فلا يصيب إلا فريق واحد.',
    'في أسئلة التمثيل والوصف، يمسح المؤدي رمز QR فتظهر الكلمة على جواله فقط.',
    'بعد اللوحة يأتي السؤال الأخير: كل فريق يراهن بنقاطه. والأعلى نقاطًا يفوز.',
  ],
  en: [
    'Name the teams, then each team picks 3 of 6 power-ups. Only one can be used per question.',
    'Teams take turns picking categories: trivia, maps, flags, landmarks, posters, charades and more.',
    'Each turn, a team opens a question worth 200, 400 or 600. Every board hides one star question worth double.',
    'The team whose turn it is answers first, then the other teams take turns to steal before the reveal. One guess per team, and no repeating an answer already given, so only one team can be right.',
    'In act and describe questions, the performer scans a QR code and the word appears on their phone only.',
    'After the board comes the final question: each team bets its points. Highest score wins.',
  ],
}

type Key = keyof typeof STRINGS

interface I18n {
  lang: Lang
  setLang: (l: Lang) => void
  t: (key: Key, vars?: Record<string, string | number>) => string
  /** Pick the current language from a bilingual value. */
  pick: (v: L) => string
  rules: string[]
  num: (n: number) => string
  power: (id: PowerId) => string
  powerDesc: (id: PowerId, callSeconds: number) => string
  kindLabel: (k: Kind) => string
}

const KIND_LABELS: Record<Kind, L> = {
  text: { ar: 'سؤال وجواب', en: 'Q&A' },
  picture: { ar: 'صورة ناقصة', en: 'Picture puzzle' },
  link: { ar: 'الرابط', en: 'Connection' },
  emoji: { ar: 'إيموجي', en: 'Emoji' },
  tune: { ar: 'صوت', en: 'Audio' },
  clues: { ar: 'تلميحات', en: 'Clues' },
  order: { ar: 'ترتيب', en: 'Ordering' },
  closest: { ar: 'تقدير', en: 'Estimate' },
  act: { ar: 'تمثيل', en: 'Charades' },
  draw: { ar: 'رسم', en: 'Drawing' },
  describe: { ar: 'وصف', en: 'Describe' },
  video: { ar: 'فيديو', en: 'Video' },
}

const Ctx = createContext<I18n | null>(null)
const LANG_KEY = 'lang'

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = store.get(LANG_KEY)
    if (saved === 'ar' || saved === 'en') return saved
    return navigator.language?.startsWith('ar') ? 'ar' : 'en'
  })

  useEffect(() => {
    store.set(LANG_KEY, lang)
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }, [lang])

  const fmt = new Intl.NumberFormat(lang === 'ar' ? 'ar-SA' : 'en-US')
  const num = (n: number) => fmt.format(n)

  const t: I18n['t'] = (key, vars) => {
    let s = STRINGS[key][lang]
    if (vars) for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, typeof v === 'number' ? num(v) : v)
    return s
  }

  const value: I18n = {
    lang,
    setLang,
    t,
    pick: (v) => v[lang],
    rules: RULES[lang],
    num,
    power: (id) => t(`pw_${id}` as Key),
    powerDesc: (id, n) => t(`pw_${id}_d` as Key, { n }),
    kindLabel: (k) => KIND_LABELS[k][lang],
  }
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useI18n() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useI18n outside provider')
  return v
}
