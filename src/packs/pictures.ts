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

export const blackWhiteFlags = packQ(
  {
    id: 'bw-flags',
    group: 'world',
    kind: 'picture',
    hue: 220,
    glyph: '🏁',
    name: t('أعلام بلا ألوان', 'Black & white flags'),
    blurb: t('الشكل فقط، والألوان تعود مع الإجابة', 'Shapes only; the colour comes back with the answer'),
  },
  [
    { points: 200, art: { flag: 'sa' }, mask: { mono: true }, a: t('السعودية', 'Saudi Arabia') },
    { points: 200, art: { flag: 'kr' }, mask: { mono: true }, a: t('كوريا الجنوبية', 'South Korea') },
    { points: 200, art: { flag: 'in' }, mask: { mono: true }, a: t('الهند', 'India') },
    { points: 400, art: { flag: 'tr' }, mask: { mono: true }, a: t('تركيا', 'Turkey') },
    { points: 400, art: { flag: 'pt' }, mask: { mono: true }, a: t('البرتغال', 'Portugal') },
    { points: 400, art: { flag: 'ke' }, mask: { mono: true }, a: t('كينيا', 'Kenya') },
    { points: 600, art: { flag: 'al' }, mask: { mono: true }, a: t('ألبانيا', 'Albania') },
    { points: 600, art: { flag: 'ug' }, mask: { mono: true }, a: t('أوغندا', 'Uganda') },
    { points: 600, art: { flag: 'pg' }, mask: { mono: true }, a: t('بابوا غينيا الجديدة', 'Papua New Guinea') },
  ],
)

export const onTheMap = packQ(
  {
    id: 'on-the-map',
    group: 'world',
    kind: 'picture',
    hue: 140,
    glyph: '📍',
    name: t('على الخريطة', 'On the map'),
    blurb: t('دولة ملوّنة بلا أسماء. ما هي؟', 'One country lit up, no names. Which?'),
  },
  [
    { points: 200, art: { map: 'europe', hi: 'Portugal' }, a: t('البرتغال', 'Portugal') },
    { points: 200, art: { map: 'samerica', hi: 'Argentina' }, a: t('الأرجنتين', 'Argentina') },
    { points: 200, art: { map: 'mideast', hi: 'Yemen' }, a: t('اليمن', 'Yemen') },
    { points: 200, art: { map: 'africa', hi: 'Madagascar' }, a: t('مدغشقر', 'Madagascar') },
    { points: 400, art: { map: 'africa', hi: 'Chad' }, a: t('تشاد', 'Chad') },
    { points: 400, art: { map: 'europe', hi: 'Belarus' }, a: t('بيلاروسيا', 'Belarus') },
    { points: 400, art: { map: 'mideast', hi: 'Jordan' }, a: t('الأردن', 'Jordan') },
    { points: 400, art: { map: 'africa', hi: 'Somalia' }, a: t('الصومال', 'Somalia') },
    { points: 600, art: { map: 'africa', hi: 'Burkina Faso' }, a: t('بوركينا فاسو', 'Burkina Faso') },
    { points: 600, art: { map: 'europe', hi: 'Moldova' }, a: t('مولدوفا', 'Moldova') },
    { points: 600, art: { map: 'asia', hi: 'Laos' }, a: t('لاوس', 'Laos') },
    { points: 600, art: { map: 'samerica', hi: 'Paraguay' }, a: t('باراغواي', 'Paraguay') },
    { points: 600, art: { map: 'africa', hi: 'Malawi' }, a: t('مالاوي', 'Malawi') },
  ],
)

export const dotOnTheMap = packQ(
  {
    id: 'dot-on-the-map',
    group: 'gulf',
    kind: 'picture',
    hue: 10,
    glyph: '🎯',
    name: t('النقطة على الخريطة', 'Dot on the map'),
    blurb: t('مدن عربية بلا أسماء. أين النقطة؟', 'Arab cities, no labels. Where is the dot?'),
  },
  [
    { points: 200, art: { map: 'mideast', dot: [46.72, 24.71] }, a: t('الرياض', 'Riyadh') },
    { points: 200, art: { map: 'mideast', dot: [29.92, 31.2] }, a: t('الإسكندرية', 'Alexandria') },
    { points: 200, art: { map: 'mideast', dot: [47.98, 29.37] }, a: t('مدينة الكويت', 'Kuwait City') },
    { points: 400, art: { map: 'mideast', dot: [47.78, 30.51] }, a: t('البصرة', 'Basra') },
    { points: 400, art: { map: 'mideast', dot: [36.57, 28.38] }, a: t('تبوك', 'Tabuk') },
    { points: 400, art: { map: 'mideast', dot: [54.09, 17.02] }, a: t('صلالة', 'Salalah') },
    { points: 400, art: { map: 'mideast', dot: [32.9, 24.09] }, a: t('أسوان', 'Aswan') },
    { points: 600, art: { map: 'mideast', dot: [42.51, 18.22] }, a: t('أبها', 'Abha') },
    { points: 600, art: { map: 'mideast', dot: [43.13, 36.34] }, a: t('الموصل', 'Mosul') },
    { points: 600, art: { map: 'mideast', dot: [41.69, 27.52] }, a: t('حائل', "Ha'il") },
    { points: 600, art: { map: 'mideast', dot: [37.16, 36.2] }, a: t('حلب', 'Aleppo') },
  ],
)

export const landmarks = packQ(
  {
    id: 'landmarks',
    group: 'world',
    kind: 'picture',
    hue: 30,
    glyph: '🗼',
    name: t('ظلال المعالم', 'Landmark silhouettes'),
    blurb: t('ظل معلم شهير عند الغروب', 'A famous landmark at sunset'),
  },
  [
    { points: 200, art: { landmark: 'eiffel' }, a: t('برج إيفل، باريس', 'Eiffel Tower, Paris') },
    { points: 200, art: { landmark: 'pisa' }, a: t('برج بيزا المائل', 'Leaning Tower of Pisa') },
    { points: 200, art: { landmark: 'liberty' }, a: t('تمثال الحرية، نيويورك', 'Statue of Liberty, New York') },
    { points: 400, art: { landmark: 'taj' }, a: t('تاج محل، الهند', 'Taj Mahal, India') },
    { points: 400, art: { landmark: 'bigben' }, a: t('بيغ بن، لندن', 'Big Ben, London') },
    { points: 400, art: { landmark: 'colosseum' }, a: t('الكولوسيوم، روما', 'Colosseum, Rome') },
    { points: 400, art: { landmark: 'stonehenge' }, a: t('ستونهنج، إنجلترا', 'Stonehenge, England') },
    { points: 600, art: { landmark: 'basil' }, a: t('كاتدرائية القديس باسيل، موسكو', "St Basil's Cathedral, Moscow") },
    { points: 600, art: { landmark: 'angkor' }, a: t('أنغكور وات، كمبوديا', 'Angkor Wat, Cambodia') },
    { points: 600, art: { landmark: 'moai' }, a: t('تماثيل المواي، جزيرة الفصح', 'Moai, Easter Island') },
    { points: 600, art: { landmark: 'masmak' }, a: t('قصر المصمك، الرياض', 'Masmak Fortress, Riyadh') },
  ],
)
