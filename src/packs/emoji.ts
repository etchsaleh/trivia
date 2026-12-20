import { packQ, t } from './helpers'

export const emojiMovies = packQ(
  {
    id: 'emoji-movies',
    group: 'screen',
    kind: 'emoji',
    hue: 320,
    glyph: '🍿',
    name: t('أفلام بالإيموجي', 'Emoji movies'),
    blurb: t('فكّوا شفرة الفيلم', 'Decode the film title'),
  },
  [
    { points: 200, emoji: '🦁👑', q: t('أي فيلم؟', 'Which film?'), a: t('الأسد الملك', 'The Lion King') },
    { points: 200, emoji: '❄️👸⛄', q: t('أي فيلم؟', 'Which film?'), a: t('فروزن', 'Frozen') },
    { points: 200, emoji: '🕷️🧑', q: t('أي فيلم؟', 'Which film?'), a: t('سبايدر مان', 'Spider-Man') },
    { points: 400, emoji: '🚢🧊💔', q: t('أي فيلم؟', 'Which film?'), a: t('تايتانيك', 'Titanic') },
    { points: 400, emoji: '🦖🏝️🚙', q: t('أي فيلم؟', 'Which film?'), a: t('جوراسيك بارك', 'Jurassic Park') },
    { points: 400, emoji: '🧙‍♂️💍🌋', q: t('أي فيلم؟', 'Which film?'), a: t('سيد الخواتم', 'The Lord of the Rings') },
    { points: 600, emoji: '🧑‍🚀🌽🕳️⏳', q: t('أي فيلم؟', 'Which film?'), a: t('إنترستيلر', 'Interstellar') },
    { points: 600, emoji: '🃏🦇🌃', q: t('أي فيلم؟', 'Which film?'), a: t('فارس الظلام', 'The Dark Knight') },
    { points: 600, emoji: '🍫🏭🎟️🎩', q: t('أي فيلم؟', 'Which film?'), a: t('تشارلي ومصنع الشوكولاتة', 'Charlie and the Chocolate Factory') },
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
    { points: 200, emoji: '⏰ = 🥇', q: t('أي مثل؟', 'Which saying?'), a: t('الوقت من ذهب', 'Time is gold (time is money)') },
    { points: 200, emoji: '🪨 ➡️ 🐦🐦', q: t('أي مثل؟', 'Which saying?'), a: t('ضرب عصفورين بحجر واحد', 'Kill two birds with one stone') },
    { points: 200, emoji: '👁️ = 👁️  🦷 = 🦷', q: t('أي مثل؟', 'Which saying?'), a: t('العين بالعين والسن بالسن', 'An eye for an eye, a tooth for a tooth') },
    { points: 400, emoji: '✋🐦 > 🌳🐦🐦🐦', q: t('أي مثل؟', 'Which saying?'), a: t('عصفور في اليد خير من عشرة على الشجرة', 'A bird in the hand is worth two in the bush') },
    { points: 400, emoji: '🚫💨 ⬅️ 🚫🔥', q: t('أي مثل؟', 'Which saying?'), a: t('لا دخان بلا نار', 'No smoke without fire') },
    { points: 400, emoji: '🗣️ = 🥈   🤐 = 🥇', q: t('أي مثل؟', 'Which saying?'), a: t('إذا كان الكلام من فضة فالسكوت من ذهب', 'Speech is silver, silence is golden') },
    { points: 600, emoji: '🛣️ 1000 ⬅️ 👣 1', q: t('أي مثل؟', 'Which saying?'), a: t('رحلة الألف ميل تبدأ بخطوة', 'A journey of a thousand miles begins with a single step') },
    { points: 600, emoji: '🐢 ✅   🐇 ❌', q: t('أي مثل؟', 'Which saying?'), a: t('في التأني السلامة وفي العجلة الندامة', 'Slow and steady wins the race') },
    { points: 600, emoji: '🐪 🙈 ↪️', q: t('أي مثل خليجي؟', 'Which Gulf saying?'), a: t('الجمل ما يشوف عوج رقبته', "The camel can't see its own crooked neck") },
  ],
)
