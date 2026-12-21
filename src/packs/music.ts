import { packQ, t } from './helpers'

export const hitSongs = packQ(
  {
    id: 'hit-songs',
    group: 'music',
    kind: 'tune',
    hue: 330,
    glyph: '🎧',
    name: t('أغاني مشهورة', 'Hit songs'),
    blurb: t('اللحن الشهير بدون كلمات. ما الأغنية؟', 'The famous hook, no words. Which song?'),
  },
  [
    { points: 200, tune: 'despacito', a: t('ديسباسيتو – لويس فونسي', 'Despacito – Luis Fonsi') },
    { points: 200, tune: 'sevennation', a: t('Seven Nation Army – ذا وايت سترايبس', 'Seven Nation Army – The White Stripes') },
    { points: 200, tune: 'bellaciao', a: t('بيلا تشاو', 'Bella Ciao') },
    { points: 400, tune: 'shapeofyou', q: t('اسم الأغنية والمغني؟', 'Name the song and the artist'), a: t('Shape of You – إد شيران', 'Shape of You – Ed Sheeran') },
    { points: 400, tune: 'billiejean', q: t('اسم الأغنية والمغني؟', 'Name the song and the artist'), a: t('Billie Jean – مايكل جاكسون', 'Billie Jean – Michael Jackson') },
    { points: 400, tune: 'smoke', q: t('اسم الأغنية والمغني؟', 'Name the song and the artist'), a: t('Smoke on the Water – ديب بيربل', 'Smoke on the Water – Deep Purple') },
    { points: 600, tune: 'sweetchild', q: t('اسم الأغنية والمغني؟', 'Name the song and the artist'), a: t("Sweet Child O' Mine – غانز آند روزز", "Sweet Child O' Mine – Guns N' Roses") },
    { points: 600, tune: 'bitesdust', q: t('اسم الأغنية والمغني؟', 'Name the song and the artist'), a: t('Another One Bites the Dust – كوين', 'Another One Bites the Dust – Queen') },
    { points: 600, tune: 'nokia', a: t('نغمة نوكيا الشهيرة', 'The Nokia ringtone') },
  ],
)

export const screenThemes = packQ(
  {
    id: 'screen-themes',
    group: 'music',
    kind: 'tune',
    hue: 285,
    glyph: '🎬',
    name: t('موسيقى أفلام وألعاب', 'Film & game themes'),
    blurb: t('من أي فيلم أو مسلسل أو لعبة؟', 'Which film, show or game?'),
  },
  [
    { points: 200, tune: 'mario', a: t('سوبر ماريو', 'Super Mario') },
    { points: 200, tune: 'tetris', a: t('تتريس', 'Tetris') },
    { points: 200, tune: 'pirates', a: t('قراصنة الكاريبي', 'Pirates of the Caribbean') },
    { points: 200, tune: 'starwars', a: t('حرب النجوم', 'Star Wars') },
    { points: 400, tune: 'mission', a: t('المهمة المستحيلة', 'Mission: Impossible') },
    { points: 400, tune: 'hedwig', a: t('هاري بوتر', 'Harry Potter') },
    { points: 400, tune: 'jaws', a: t('الفك المفترس (Jaws)', 'Jaws') },
    { points: 600, tune: 'thrones', a: t('صراع العروش', 'Game of Thrones') },
    { points: 600, tune: 'pinkpanther', a: t('النمر الوردي', 'The Pink Panther') },
    { points: 600, tune: 'godfather', a: t('العرّاب', 'The Godfather') },
  ],
)
