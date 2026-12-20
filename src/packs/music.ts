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
    { points: 400, tune: 'fifth', a: t('السيمفونية الخامسة – بيتهوفن', 'Symphony No. 5 – Beethoven') },
    { points: 400, tune: 'elise', a: t('إلى إليزا – بيتهوفن', 'Für Elise – Beethoven') },
    { points: 600, tune: 'turkish', a: t('المارش التركي – موتسارت', 'Turkish March – Mozart') },
    { points: 600, tune: 'mountain', a: t('في قاعة ملك الجبل – غريغ', 'In the Hall of the Mountain King – Grieg') },
    { points: 600, tune: 'toreador', a: t('أغنية مصارع الثيران (كارمن) – بيزيه', 'Toreador Song (Carmen) – Bizet') },
  ],
)

export const classical = packQ(
  {
    id: 'classical',
    group: 'music',
    kind: 'tune',
    hue: 290,
    glyph: '🎻',
    name: t('موسيقى كلاسيكية', 'Classical music'),
    blurb: t('لمن يعرف الملحّنين', 'For composer buffs'),
  },
  [
    { points: 200, tune: 'oldmac', a: t('أغنية «العم ماكدونالد» الشعبية', 'Old MacDonald Had a Farm') },
    { points: 200, tune: 'cancan', a: t('رقصة الكان كان – أوفنباخ', 'Can-can (Galop infernal) – Offenbach') },
    { points: 400, tune: 'spring', a: t('الربيع (الفصول الأربعة) – فيفالدي', 'Spring (The Four Seasons) – Vivaldi') },
    { points: 400, tune: 'nachtmusik', a: t('موسيقى ليلية صغيرة – موتسارت', 'Eine kleine Nachtmusik – Mozart') },
    { points: 600, tune: 'morning', a: t('مزاج الصباح – غريغ', 'Morning Mood – Grieg') },
    { points: 600, tune: 'mozart40', a: t('السيمفونية الأربعون – موتسارت', 'Symphony No. 40 – Mozart') },
  ],
)

export const humIt = packQ(
  {
    id: 'hum-it',
    group: 'music',
    kind: 'hum',
    hue: 340,
    glyph: '🎤',
    name: t('دندنها', 'Hum it'),
    blurb: t('واحد يدندن والباقي يخمّن', 'One hums, the team guesses'),
  },
  [
    { points: 200, a: t('بيبي شارك', 'Baby Shark') },
    { points: 200, a: t('ديسباسيتو', 'Despacito') },
    { points: 200, a: t('We Will Rock You – كوين', 'We Will Rock You – Queen') },
    { points: 400, a: t('نور العين – عمرو دياب', 'Nour El Ain – Amr Diab') },
    { points: 400, a: t('واكا واكا – شاكيرا', 'Waka Waka – Shakira') },
    { points: 400, a: t('Shape of You – إد شيران', 'Shape of You – Ed Sheeran') },
    { points: 600, a: t('أنت عمري – أم كلثوم', 'Enta Omri – Umm Kulthum') },
    { points: 600, a: t('Bohemian Rhapsody – كوين', 'Bohemian Rhapsody – Queen') },
    { points: 600, a: t('Thriller – مايكل جاكسون', 'Thriller – Michael Jackson') },
  ],
)
