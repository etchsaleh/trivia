import { packQ, t } from './helpers'

const FILM = t('أي فيلم؟', 'Which film?')
const SAYING = t('أي مثل؟', 'Which saying?')

export const emojiMovies = packQ(
  {
    id: 'emoji-movies',
    group: 'screen',
    kind: 'emoji',
    hue: 320,
    glyph: '🍿',
    name: t('أفلام بالإيموجي', 'Emoji movies'),
    blurb: t('فكّوا شفرة الفيلم أو المسلسل', 'Decode the title'),
  },
  [
    { points: 200, emoji: '🧠😡😢😊😱', q: FILM, a: t('قلبًا وقالبًا (Inside Out)', 'Inside Out') },
    { points: 200, emoji: '🃏🦇🌃', q: FILM, a: t('فارس الظلام', 'The Dark Knight') },
    { points: 200, emoji: '🚪🏘️🇸🇾', q: t('أي مسلسل عربي؟', 'Which Arabic series?'), a: t('باب الحارة', 'Bab Al-Hara') },
    { points: 200, emoji: '👻🚫📞', q: FILM, a: t('صائدو الأشباح (Ghostbusters)', 'Ghostbusters') },
    { points: 200, emoji: '🦖🏝️🧬', q: FILM, a: t('الحديقة الجوراسية', 'Jurassic Park') },
    { points: 200, emoji: '💍🌋👣', q: FILM, a: t('سيد الخواتم', 'The Lord of the Rings') },
    { points: 400, emoji: '🏃🍫📦🪶', q: FILM, a: t('فورست غامب', 'Forrest Gump') },
    { points: 400, emoji: '⏰🔙🚗⚡', q: FILM, a: t('العودة إلى المستقبل', 'Back to the Future') },
    { points: 400, emoji: '👽📞🏠🚲', q: FILM, a: t('إي.تي. (E.T.)', 'E.T.') },
    { points: 400, emoji: '🎩🍫🏭🎫', q: FILM, a: t('تشارلي ومصنع الشوكولاتة', 'Charlie and the Chocolate Factory') },
    { points: 400, emoji: '🌌⏳🌽🕳️', q: FILM, a: t('بين النجوم (Interstellar)', 'Interstellar') },
    { points: 400, emoji: '💊🕶️🐇', q: FILM, a: t('ذا ماتريكس', 'The Matrix') },
    { points: 600, emoji: '👴➡️👶', q: FILM, a: t('الحالة الغريبة لبنجامين بتن', 'The Curious Case of Benjamin Button') },
    { points: 600, emoji: '🐺🧱💵', q: FILM, a: t('ذئب وول ستريت', 'The Wolf of Wall Street') },
    { points: 600, emoji: '🤫🐑🐑', q: FILM, a: t('صمت الحملان', 'The Silence of the Lambs') },
    { points: 600, emoji: '🏨🛎️🇭🇺', q: FILM, a: t('فندق بودابست الكبير', 'The Grand Budapest Hotel') },
    { points: 600, emoji: '🧑‍🚀🥔🔴', q: FILM, a: t('المريخي (The Martian)', 'The Martian') },
    { points: 600, emoji: '🚲👧🇸🇦', q: t('أي فيلم عربي؟', 'Which Arab film?'), a: t('وجدة', 'Wadjda') },
    { points: 600, emoji: '🪳💰🏠🇰🇷', q: FILM, a: t('طفيلي (Parasite)', 'Parasite') },
    { points: 600, emoji: '🐺👦🐫🏜️', q: t('أي فيلم عربي؟', 'Which Arab film?'), a: t('ذيب', 'Theeb') },
  ],
)

export const emojiProverbs = packQ(
  {
    id: 'emoji-proverbs',
    group: 'puzzles',
    kind: 'emoji',
    hue: 30,
    glyph: '🧩',
    name: t('أمثال بالإيموجي', 'Emoji proverbs'),
    blurb: t('أمثال وحكم مشفّرة', 'Sayings in code'),
  },
  [
    { points: 200, emoji: '🪨 ➡️ 🐦🐦', q: SAYING, a: t('ضرب عصفورين بحجر واحد', 'Kill two birds with one stone') },
    { points: 200, emoji: '🗣️ = 🥈   🤐 = 🥇', q: SAYING, a: t('إذا كان الكلام من فضة فالسكوت من ذهب', 'Speech is silver, silence is golden') },
    { points: 200, emoji: '🍎📅 ➡️ 👨‍⚕️🚫', q: SAYING, a: t('تفاحة في اليوم تغنيك عن الطبيب', 'An apple a day keeps the doctor away') },
    { points: 200, emoji: '🙈 ➡️ 🧠❌', q: SAYING, a: t('بعيد عن العين بعيد عن القلب', 'Out of sight, out of mind') },
    { points: 200, emoji: '🐦🪶🐦🪶🤝', q: SAYING, a: t('الطيور على أشكالها تقع', 'Birds of a feather flock together') },
    { points: 200, emoji: '🌅🐦 ➡️ 🪱', q: SAYING, a: t('الطائر المبكر يصطاد الدودة', 'The early bird catches the worm') },
    { points: 400, emoji: '✋🐦 > 🌳🐦🐦', q: SAYING, a: t('عصفور في اليد خير من عشرة على الشجرة', 'A bird in the hand is worth two in the bush') },
    { points: 400, emoji: '🍯 🚫 ⬅️ 🐝💥', q: SAYING, a: t('من أراد العسل صبر على لسع النحل', 'No honey without bee stings') },
    { points: 400, emoji: '🐢 🏁🥇   🐇 😴', q: SAYING, a: t('في التأني السلامة وفي العجلة الندامة', 'Slow and steady wins the race') },
    { points: 400, emoji: '🏛️ 🚫 1️⃣☀️', q: SAYING, a: t('روما لم تُبنَ في يوم واحد', "Rome wasn't built in a day") },
    { points: 400, emoji: '🥚🥚🥚 🚫 🧺1️⃣', q: SAYING, a: t('لا تضع كل البيض في سلة واحدة', "Don't put all your eggs in one basket") },
    { points: 400, emoji: '👨‍🍳👨‍🍳👨‍🍳 ➡️ 🍲🤢', q: SAYING, a: t('كثرة الطباخين تفسد الطبخة', 'Too many cooks spoil the broth') },
    { points: 400, emoji: '🤔 ➡️ 🐈💀', q: SAYING, a: t('الفضول قتل القطة', 'Curiosity killed the cat') },
    { points: 600, emoji: '🐪 🙈 ↪️', q: t('أي مثل خليجي؟', 'Which Gulf saying?'), a: t('الجمل ما يشوف عوج رقبته', "The camel can't see its own crooked neck") },
    { points: 600, emoji: '🛣️ 1000 ⬅️ 👣 1', q: SAYING, a: t('رحلة الألف ميل تبدأ بخطوة', 'A journey of a thousand miles begins with a single step') },
    { points: 600, emoji: '🍽️ ➡️ 👁️ ➡️ 🫃', q: SAYING, a: t('عينه أكبر من بطنه', 'His eyes are bigger than his stomach') },
    { points: 600, emoji: '🦅❓ ➡️ 🔥🍗', q: t('أي مثل عربي؟', 'Which Arab saying?'), a: t('اللي ما يعرف الصقر يشويه', "He who doesn't know the falcon grills it") },
    { points: 600, emoji: '🚪💨 ➡️ 🔒😌', q: t('أي مثل عربي؟', 'Which Arab saying?'), a: t('الباب اللي يجيك منه الريح سدّه واستريح', 'Shut the door the wind comes through, and rest') },
    { points: 600, emoji: '🐒 👀👩 = 🦌', q: t('أي مثل عربي؟', 'Which Arab saying?'), a: t('القرد في عين أمه غزال', 'To its mother, the monkey is a gazelle') },
    { points: 600, emoji: '🧅↔️🧅 🚫👉', q: t('أي مثل عربي؟', 'Which Arab saying?'), a: t('لا تدخل بين البصلة وقشرتها', "Don't come between the onion and its skin") },
    { points: 600, emoji: '🐣🔢 🚫 ⬅️ 🥚', q: SAYING, a: t('لا تعدّ الدجاج قبل أن يفقس', "Don't count your chickens before they hatch") },
  ],
)
