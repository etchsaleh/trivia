import { packQ, t } from './helpers'

export const nameTheTune = packQ(
  {
    id: 'tunes',
    group: 'music',
    kind: 'tune',
    hue: 265,
    glyph: '🎼',
    name: t('خمّن اللحن', 'Name that tune'),
    blurb: t('ألحان كلاسيكية وشعبية مشهورة', 'Famous classical and folk melodies'),
  },
  [
    { points: 200, tune: 'twinkle', a: t('تلألئي يا نجمة صغيرة (Twinkle Twinkle)', 'Twinkle Twinkle Little Star') },
    { points: 200, tune: 'birthday', a: t('سنة حلوة يا جميل (Happy Birthday)', 'Happy Birthday') },
    { points: 200, tune: 'jingle', a: t('جنغل بيلز', 'Jingle Bells') },
    { points: 400, tune: 'odejoy', a: t('نشيد الفرح – بيتهوفن', 'Ode to Joy – Beethoven') },
    { points: 200, tune: 'oldmac', a: t('العم ماكدونالد عنده مزرعة', 'Old MacDonald Had a Farm') },
    { points: 400, tune: 'elise', a: t('إلى إليزا – بيتهوفن', 'Für Elise – Beethoven') },
    { points: 600, tune: 'turkish', a: t('المارش التركي – موتسارت', 'Turkish March – Mozart') },
    { points: 600, tune: 'mountain', a: t('في قاعة ملك الجبل – غريغ', 'In the Hall of the Mountain King – Grieg') },
    { points: 600, tune: 'toreador', a: t('أغنية مصارع الثيران (كارمن) – بيزيه', 'Toreador Song (Carmen) – Bizet') },
  ],
)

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
    { points: 400, tune: 'shapeofyou', a: t('Shape of You – إد شيران', 'Shape of You – Ed Sheeran') },
    { points: 400, tune: 'billiejean', a: t('Billie Jean – مايكل جاكسون', 'Billie Jean – Michael Jackson') },
    { points: 400, tune: 'smoke', a: t('Smoke on the Water – ديب بيربل', 'Smoke on the Water – Deep Purple') },
    { points: 600, tune: 'sweetchild', a: t("Sweet Child O' Mine – غانز آند روزز", "Sweet Child O' Mine – Guns N' Roses") },
    { points: 600, tune: 'bitesdust', a: t('Another One Bites the Dust – كوين', 'Another One Bites the Dust – Queen') },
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
