import { packQ, t } from './helpers'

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
    { points: 200, emoji: '🐀👨‍🍳🇫🇷', q: t('أي فيلم؟', 'Which film?'), a: t('راتاتوي', 'Ratatouille') },
    { points: 200, emoji: '🧞🪔🐒', q: t('أي فيلم؟', 'Which film?'), a: t('علاء الدين', 'Aladdin') },
    { points: 200, emoji: '🤠🚀🧸', q: t('أي فيلم؟', 'Which film?'), a: t('حكاية لعبة (Toy Story)', 'Toy Story') },
    { points: 400, emoji: '🧠😡😢😊😱', q: t('أي فيلم؟', 'Which film?'), a: t('قلبًا وقالبًا (Inside Out)', 'Inside Out') },
    { points: 400, emoji: '🃏🦇🌃', q: t('أي فيلم؟', 'Which film?'), a: t('فارس الظلام', 'The Dark Knight') },
    { points: 400, emoji: '🚪🏘️🇸🇾', q: t('أي مسلسل عربي؟', 'Which Arabic series?'), a: t('باب الحارة', 'Bab Al-Hara') },
    { points: 600, emoji: '🏃🍫📦🪶', q: t('أي فيلم؟', 'Which film?'), a: t('فورست غامب', 'Forrest Gump') },
    { points: 600, emoji: '🐺🧱💵', q: t('أي فيلم؟', 'Which film?'), a: t('ذئب وول ستريت', 'The Wolf of Wall Street') },
    { points: 600, emoji: '👴➡️👶', q: t('أي فيلم؟', 'Which film?'), a: t('الحالة الغريبة لبنجامين بتن', 'The Curious Case of Benjamin Button') },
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
    { points: 200, emoji: '🪨 ➡️ 🐦🐦', q: t('أي مثل؟', 'Which saying?'), a: t('ضرب عصفورين بحجر واحد', 'Kill two birds with one stone') },
    { points: 200, emoji: '🚫💨 ⬅️ 🚫🔥', q: t('أي مثل؟', 'Which saying?'), a: t('لا دخان بلا نار', 'No smoke without fire') },
    { points: 200, emoji: '🗣️ = 🥈   🤐 = 🥇', q: t('أي مثل؟', 'Which saying?'), a: t('إذا كان الكلام من فضة فالسكوت من ذهب', 'Speech is silver, silence is golden') },
    { points: 400, emoji: '✋🐦 > 🌳🐦🐦', q: t('أي مثل؟', 'Which saying?'), a: t('عصفور في اليد خير من عشرة على الشجرة', 'A bird in the hand is worth two in the bush') },
    { points: 400, emoji: '🍯 🚫 ⬅️ 🐝💥', q: t('أي مثل؟', 'Which saying?'), a: t('من أراد العسل صبر على لسع النحل', 'No honey without bee stings') },
    { points: 400, emoji: '🐢 🏁🥇   🐇 😴', q: t('أي مثل؟', 'Which saying?'), a: t('في التأني السلامة وفي العجلة الندامة', 'Slow and steady wins the race') },
    { points: 600, emoji: '🐪 🙈 ↪️', q: t('أي مثل خليجي؟', 'Which Gulf saying?'), a: t('الجمل ما يشوف عوج رقبته', "The camel can't see its own crooked neck") },
    { points: 600, emoji: '🛣️ 1000 ⬅️ 👣 1', q: t('أي مثل؟', 'Which saying?'), a: t('رحلة الألف ميل تبدأ بخطوة', 'A journey of a thousand miles begins with a single step') },
    { points: 600, emoji: '🍽️ ➡️ 👁️ ➡️ 🫃', q: t('أي مثل؟', 'Which saying?'), a: t('عينه أكبر من بطنه', 'His eyes are bigger than his stomach') },
  ],
)
