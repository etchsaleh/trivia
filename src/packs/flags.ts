import { packQ, t } from './helpers'

export const worldFlags = packQ(
  {
    id: 'flags',
    group: 'world',
    kind: 'flag',
    hue: 210,
    glyph: '🏳️',
    name: t('أعلام العالم', 'World flags'),
    blurb: t('العلم يتكشّف تدريجيًا', 'The flag zooms out slowly'),
  },
  [
    { points: 200, flag: 'JP', a: t('اليابان', 'Japan') },
    { points: 200, flag: 'BR', a: t('البرازيل', 'Brazil') },
    { points: 200, flag: 'CA', a: t('كندا', 'Canada') },
    { points: 400, flag: 'KR', a: t('كوريا الجنوبية', 'South Korea') },
    { points: 400, flag: 'MX', a: t('المكسيك', 'Mexico') },
    { points: 400, flag: 'GR', a: t('اليونان', 'Greece') },
    { points: 600, flag: 'NP', a: t('نيبال', 'Nepal') },
    { points: 600, flag: 'KZ', a: t('كازاخستان', 'Kazakhstan') },
    { points: 600, flag: 'BT', a: t('بوتان', 'Bhutan') },
  ],
)

export const arabFlags = packQ(
  {
    id: 'arab-flags',
    group: 'gulf',
    kind: 'flag',
    hue: 140,
    glyph: '🇸🇦',
    name: t('أعلام عربية', 'Arab flags'),
    blurb: t('تشابهت علينا الألوان', 'Same colours, different flags'),
  },
  [
    { points: 200, flag: 'SA', a: t('السعودية', 'Saudi Arabia') },
    { points: 200, flag: 'EG', a: t('مصر', 'Egypt') },
    { points: 200, flag: 'MA', a: t('المغرب', 'Morocco') },
    { points: 400, flag: 'KW', a: t('الكويت', 'Kuwait') },
    { points: 400, flag: 'JO', a: t('الأردن', 'Jordan') },
    { points: 400, flag: 'LB', a: t('لبنان', 'Lebanon') },
    { points: 600, flag: 'BH', a: t('البحرين', 'Bahrain') },
    { points: 600, flag: 'MR', a: t('موريتانيا', 'Mauritania') },
    { points: 600, flag: 'KM', a: t('جزر القمر', 'Comoros') },
  ],
)
