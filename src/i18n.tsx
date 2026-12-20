import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { store } from './storage'
import type { L, Lang } from './types'

const STRINGS = {
  appName: { ar: 'مجلس', en: 'Majlis' },
  tagline: { ar: 'تحدي أسئلة بين فريقين على شاشة واحدة', en: 'A team trivia showdown on one screen' },
  newGame: { ar: 'لعبة جديدة', en: 'New game' },
  resume: { ar: 'أكمل اللعبة', en: 'Resume game' },
  howToPlay: { ar: 'طريقة اللعب', en: 'How to play' },
  settings: { ar: 'الإعدادات', en: 'Settings' },
  close: { ar: 'إغلاق', en: 'Close' },
  back: { ar: 'رجوع', en: 'Back' },

  teamsTitle: { ar: 'الفرق', en: 'Teams' },
  teamsHint: { ar: 'سمّوا فرقكم. يمكن اللعب من ٢ إلى ٤ فرق.', en: 'Name your teams. Play with 2 to 4.' },
  teamN: { ar: 'الفريق {n}', en: 'Team {n}' },
  addTeam: { ar: 'أضف فريقًا', en: 'Add team' },
  removeTeam: { ar: 'احذف الفريق', en: 'Remove team' },
  chooseCategories: { ar: 'اختاروا الفئات', en: 'Choose categories' },

  pickTitle: { ar: 'اختيار الفئات', en: 'Pick categories' },
  pickTurn: { ar: 'دور {team} للاختيار', en: '{team}, pick a category' },
  pickEach: { ar: 'كل فريق يختار {n} فئات', en: 'Each team picks {n}' },
  pickDone: { ar: 'اكتمل الاختيار', en: 'All categories picked' },
  randomFill: { ar: 'أكمل عشوائيًا', en: 'Fill the rest randomly' },
  undoPick: { ar: 'تراجع عن آخر اختيار', en: 'Undo last pick' },
  startGame: { ar: 'ابدأ اللعب', en: 'Start the game' },
  freshLeft: { ar: '{n} سؤال جديد', en: '{n} new questions' },
  noneFresh: { ar: 'لعبتم كل أسئلتها', en: 'All played before' },

  turnOf: { ar: 'دور {team}', en: '{team}, your turn' },
  pickQuestion: { ar: 'اختاروا سؤالًا من اللوحة', en: 'Choose a question from the board' },
  undo: { ar: 'تراجع', en: 'Undo' },
  endGame: { ar: 'أنهِ اللعبة', en: 'End game' },
  menu: { ar: 'القائمة', en: 'Menu' },
  adjustScore: { ar: 'تعديل النقاط', en: 'Adjust score' },
  fullscreen: { ar: 'ملء الشاشة', en: 'Full screen' },
  quitToHome: { ar: 'الخروج للرئيسية', en: 'Quit to home' },
  confirmEnd: { ar: 'إنهاء اللعبة وعرض النتيجة؟', en: 'End the game and show the results?' },
  confirmQuit: { ar: 'ستُحذف اللعبة الحالية. هل أنت متأكد؟', en: 'This deletes the current game. Are you sure?' },

  points: { ar: 'نقطة', en: 'points' },
  answeringNow: { ar: 'يجيب الآن: {team}', en: 'Answering: {team}' },
  stealOpen: { ar: 'فرصة السرقة', en: 'Steal chance' },
  stealFor: { ar: 'السرقة لـ {team}', en: '{team} can steal' },
  stealForAll: { ar: 'السرقة متاحة لبقية الفرق', en: 'Other teams can steal' },
  wrongSteal: { ar: 'خطأ، افتح السرقة', en: 'Wrong, open the steal' },
  showAnswer: { ar: 'اعرض الإجابة', en: 'Show answer' },
  answer: { ar: 'الإجابة', en: 'Answer' },
  whoGotIt: { ar: 'من أجاب صح؟', en: 'Who got it right?' },
  nobody: { ar: 'لا أحد', en: 'Nobody' },
  backToBoard: { ar: 'رجوع للوحة', en: 'Back to board' },
  timeUp: { ar: 'انتهى الوقت', en: "Time's up" },
  pause: { ar: 'إيقاف مؤقت', en: 'Pause' },
  play: { ar: 'استئناف', en: 'Resume' },
  restartTimer: { ar: 'أعد المؤقت', en: 'Restart timer' },

  lifelines: { ar: 'وسائل المساعدة', en: 'Lifelines' },
  ll_call: { ar: 'اتصال بصديق', en: 'Call a friend' },
  ll_call_d: { ar: 'اتصلوا بشخص واحد خارج الفريق. لديكم {n} ثانية.', en: 'Phone one person outside the team. You get {n} seconds.' },
  ll_twice: { ar: 'جاوب جوابين', en: 'Two answers' },
  ll_twice_d: { ar: 'قدّموا إجابتين، وتُحسب إن كانت إحداهما صحيحة.', en: 'Give two answers. It counts if either one is right.' },
  ll_pit: { ar: 'الحفرة', en: 'The Pit' },
  ll_pit_d: { ar: 'إن أجبتم صح، تُخصم النقاط نفسها من الخصم.', en: 'Answer right and the same points come off a rival.' },
  pitWho: { ar: 'من تريدون أن يقع في الحفرة؟', en: 'Who goes in the pit?' },
  pitOn: { ar: 'الحفرة على {team}: −{pts}', en: 'Pit on {team}: −{pts}' },
  callActive: { ar: 'المكالمة جارية', en: 'On the call' },
  twiceActive: { ar: 'مسموح بإجابتين', en: 'Two answers allowed' },
  used: { ar: 'مستخدمة', en: 'Used' },

  resultsTitle: { ar: 'النتيجة النهائية', en: 'Final scores' },
  winner: { ar: 'الفائز', en: 'Winner' },
  tie: { ar: 'تعادل!', en: "It's a tie!" },
  playAgain: { ar: 'العب مرة أخرى بنفس الفرق', en: 'Play again with the same teams' },
  home: { ar: 'الرئيسية', en: 'Home' },

  timerAsk: { ar: 'وقت الإجابة', en: 'Answer time' },
  timerSteal: { ar: 'وقت السرقة', en: 'Steal time' },
  timerCall: { ar: 'وقت المكالمة', en: 'Call time' },
  seconds: { ar: 'ث', en: 's' },
  sound: { ar: 'المؤثرات الصوتية', en: 'Sound effects' },
  resetHistory: { ar: 'إعادة ضبط الأسئلة الملعوبة', en: 'Reset played questions' },
  resetHistoryHint: {
    ar: 'تتجنب اللعبة الأسئلة التي لعبتموها على هذا الجهاز. أعد الضبط لتظهر من جديد.',
    en: 'Games skip questions already played on this device. Reset to bring them back.',
  },
  resetDone: { ar: 'تمت إعادة الضبط', en: 'Played questions reset' },
  language: { ar: 'English', en: 'العربية' },

  rules: {
    ar: [
      'يختار كل فريق فئاته بالتناوب حتى تكتمل اللوحة.',
      'في كل دور، يختار الفريق سؤالًا من اللوحة. الأسئلة الأصعب نقاطها أعلى: ٢٠٠ و٤٠٠ و٦٠٠.',
      'للفريق وقت محدد للإجابة. إن أخطأ أو انتهى الوقت، تنتقل فرصة السرقة للفريق الآخر.',
      'المقدّم يعرض الإجابة ويحدد من أجاب صح. ثم ينتقل الدور للفريق التالي.',
      'لكل فريق ثلاث وسائل مساعدة، كل واحدة مرة واحدة في اللعبة: اتصال بصديق، جاوب جوابين، والحفرة.',
      'عندما تنتهي أسئلة اللوحة، يفوز صاحب أعلى نقاط.',
    ],
    en: [
      'Teams take turns picking categories until the board is full.',
      'Each turn, a team chooses a question from the board. Harder questions are worth more: 200, 400 or 600.',
      'The team has a set time to answer. If they get it wrong or run out of time, the other team gets a chance to steal.',
      'The host reveals the answer and taps who got it right. Then the turn passes to the next team.',
      'Each team has three lifelines, usable once per game: Call a friend, Two answers and The Pit.',
      'When the board is cleared, the highest score wins.',
    ],
  },
} satisfies Record<string, L | { ar: string[]; en: string[] }>

type Key = keyof typeof STRINGS

interface I18n {
  lang: Lang
  setLang: (l: Lang) => void
  t: (key: Exclude<Key, 'rules'>, vars?: Record<string, string | number>) => string
  /** Pick the current language from a bilingual value. */
  pick: (v: L) => string
  rules: string[]
  num: (n: number) => string
}

const Ctx = createContext<I18n | null>(null)
const LANG_KEY = 'majlis.lang'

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
    let s = (STRINGS[key] as L)[lang]
    if (vars) for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, typeof v === 'number' ? num(v) : v)
    return s
  }

  const value: I18n = { lang, setLang, t, pick: (v) => v[lang], rules: STRINGS.rules[lang], num }
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useI18n() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useI18n outside provider')
  return v
}
