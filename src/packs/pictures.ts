import { packQ, t } from './helpers'

/*
 * Picture puzzles. Masks hide most of the picture until the answer:
 * `crop: [x, y, size]` shows one window (percent of the picture),
 * `tiles: [cols, rows], show: [...]` uncovers a few tiles of a grid.
 */

export const flagFragments = packQ(
  {
    id: 'flag-fragments',
    group: 'world',
    kind: 'picture',
    hue: 150,
    glyph: '🏳️',
    name: t('قطعة من علم', 'Flag fragments'),
    blurb: t('جزء صغير فقط. أي علم هو؟', 'Just a corner. Whose flag?'),
  },
  [
    { points: 200, art: { flag: 'ca' }, mask: { crop: [18, 15, 34] }, a: t('كندا', 'Canada') },
    { points: 200, art: { flag: 'lb' }, mask: { crop: [38, 34, 24] }, a: t('لبنان', 'Lebanon') },
    { points: 200, art: { flag: 'br' }, mask: { crop: [34, 54, 24] }, a: t('البرازيل', 'Brazil') },
    { points: 400, art: { flag: 'mx' }, mask: { crop: [45, 30, 24] }, a: t('المكسيك', 'Mexico') },
    { points: 400, art: { flag: 'om' }, mask: { crop: [2, 2, 24] }, a: t('عُمان', 'Oman') },
    { points: 400, art: { flag: 'lk' }, mask: { crop: [44, 26, 24] }, a: t('سريلانكا', 'Sri Lanka') },
    { points: 400, art: { flag: 'eg' }, mask: { crop: [36, 30, 24] }, a: t('مصر', 'Egypt') },
    { points: 600, art: { flag: 'bt' }, mask: { crop: [30, 60, 22] }, a: t('بوتان', 'Bhutan') },
    { points: 600, art: { flag: 'mz' }, mask: { crop: [8, 38, 22] }, a: t('موزمبيق', 'Mozambique') },
    { points: 600, art: { flag: 'ki' }, mask: { crop: [30, 8, 36] }, a: t('كيريباتي', 'Kiribati') },
    { points: 600, art: { flag: 'ec' }, mask: { crop: [35, 8, 30] }, a: t('الإكوادور', 'Ecuador') },
  ],
)

export const countryShapes = packQ(
  {
    id: 'country-shapes',
    group: 'world',
    kind: 'picture',
    hue: 180,
    glyph: '🧭',
    name: t('شكل الدولة', 'Country shapes'),
    blurb: t('خريطة بلا أسماء ولا جيران', 'An outline, no names, no neighbours'),
  },
  [
    { points: 200, art: { shape: 'italy' }, a: t('إيطاليا', 'Italy') },
    { points: 200, art: { shape: 'chile' }, a: t('تشيلي', 'Chile') },
    { points: 200, art: { shape: 'saudi' }, a: t('السعودية', 'Saudi Arabia') },
    { points: 400, art: { shape: 'japan' }, a: t('اليابان', 'Japan') },
    { points: 400, art: { shape: 'uk' }, a: t('المملكة المتحدة', 'United Kingdom') },
    { points: 400, art: { shape: 'qatar' }, a: t('قطر', 'Qatar') },
    { points: 400, art: { shape: 'egypt' }, a: t('مصر', 'Egypt') },
    { points: 600, art: { shape: 'oman' }, a: t('عُمان', 'Oman') },
    { points: 600, art: { shape: 'lebanon' }, a: t('لبنان', 'Lebanon') },
    { points: 600, art: { shape: 'kuwait' }, a: t('الكويت', 'Kuwait') },
    { points: 600, art: { shape: 'iceland' }, a: t('آيسلندا', 'Iceland') },
    { points: 600, art: { shape: 'cyprus' }, a: t('قبرص', 'Cyprus') },
  ],
)

export const minimalPosters = packQ(
  {
    id: 'minimal-posters',
    group: 'screen',
    kind: 'picture',
    hue: 15,
    glyph: '🎞️',
    name: t('ملصق ناقص', 'Minimal posters'),
    blurb: t('فيلم في رسمة واحدة، أو جزء منها', 'A whole film in one drawing, or part of one'),
  },
  [
    { points: 200, art: { poster: 'jaws' }, a: t('الفك المفترس (Jaws)', 'Jaws') },
    { points: 200, art: { poster: 'glasses' }, a: t('هاري بوتر', 'Harry Potter') },
    { points: 200, art: { poster: 'balloons' }, a: t('فوق (Up)', 'Up') },
    { points: 400, art: { poster: 'matrix' }, a: t('المصفوفة (The Matrix)', 'The Matrix') },
    { points: 400, art: { poster: 'top' }, a: t('إنسبشن', 'Inception') },
    { points: 400, art: { poster: 'ship' }, a: t('تايتانيك', 'Titanic') },
    { points: 600, art: { poster: 'fire' }, mask: { tiles: [3, 4], show: [4, 9] }, a: t('العودة إلى المستقبل', 'Back to the Future') },
    { points: 600, art: { poster: 'ring' }, mask: { tiles: [3, 4], show: [4, 7] }, a: t('إنترستيلر', 'Interstellar') },
    { points: 600, art: { poster: 'boat' }, mask: { tiles: [3, 4], show: [6, 8] }, a: t('حياة باي', 'Life of Pi') },
    { points: 600, art: { poster: 'drain' }, mask: { tiles: [3, 4], show: [1, 10] }, a: t('إت (It)', 'It') },
  ],
)
