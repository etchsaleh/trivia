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

export const classical = packQ(
  {
    id: 'classical',
    group: 'music',
    kind: 'tune',
    hue: 290,
    glyph: '🎻',
    name: t('موسيقى كلاسيكية', 'Classical music'),
    blurb: t('اسم القطعة والملحّن معًا', 'Name the piece and the composer'),
  },
  [
    { points: 200, tune: 'cancan', q: t('ما اسم هذه الرقصة الشهيرة؟', 'Name this famous dance'), a: t('رقصة الكان كان – أوفنباخ', 'Can-can (Galop infernal) – Offenbach') },
    { points: 200, tune: 'fifth', q: t('من الملحّن؟', 'Who composed it?'), a: t('بيتهوفن (السيمفونية الخامسة)', 'Beethoven (Symphony No. 5)') },
    { points: 400, tune: 'spring', q: t('القطعة والملحّن', 'Piece and composer'), a: t('الربيع (الفصول الأربعة) – فيفالدي', 'Spring (The Four Seasons) – Vivaldi') },
    { points: 400, tune: 'nachtmusik', q: t('القطعة والملحّن', 'Piece and composer'), a: t('موسيقى ليلية صغيرة – موتسارت', 'Eine kleine Nachtmusik – Mozart') },
    { points: 600, tune: 'morning', q: t('القطعة والملحّن', 'Piece and composer'), a: t('مزاج الصباح (بير جينت) – غريغ', 'Morning Mood (Peer Gynt) – Grieg') },
    { points: 600, tune: 'mozart40', q: t('القطعة والملحّن', 'Piece and composer'), a: t('السيمفونية الأربعون – موتسارت', 'Symphony No. 40 – Mozart') },
  ],
)
