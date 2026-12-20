import { packQ, t } from './helpers'

export const actIt = packQ(
  {
    id: 'act-it',
    group: 'play',
    kind: 'act',
    hue: 15,
    glyph: '🎭',
    name: t('مثّلها', 'Act it out'),
    blurb: t('تمثيل صامت بدون كلام', 'Charades: no talking'),
  },
  [
    { points: 200, a: t('السباحة', 'Swimming') },
    { points: 200, a: t('قيادة سيارة', 'Driving a car') },
    { points: 200, a: t('قرد', 'A monkey') },
    { points: 400, a: t('سبايدر مان', 'Spider-Man') },
    { points: 400, a: t('صب القهوة العربية', 'Pouring Arabic coffee') },
    { points: 400, a: t('حارس مرمى يصد ضربة جزاء', 'A goalkeeper saving a penalty') },
    { points: 600, a: t('فيلم تايتانيك', 'The film Titanic') },
    { points: 600, a: t('الصيد بالصقور', 'Falconry') },
    { points: 600, a: t('تركيب أثاث من الكرتون', 'Assembling flat-pack furniture') },
  ],
)

export const drawIt = packQ(
  {
    id: 'draw-it',
    group: 'play',
    kind: 'draw',
    hue: 190,
    glyph: '✏️',
    name: t('ارسمها', 'Draw it'),
    blurb: t('ارسم على الشاشة والفريق يخمّن', 'Draw on screen, the team guesses'),
  },
  [
    { points: 200, a: t('بيت', 'A house') },
    { points: 200, a: t('الشمس', 'The sun') },
    { points: 200, a: t('سمكة', 'A fish') },
    { points: 400, a: t('جمل', 'A camel') },
    { points: 400, a: t('طائرة', 'An aeroplane') },
    { points: 400, a: t('برج خليفة', 'Burj Khalifa') },
    { points: 600, a: t('زحمة مرور', 'A traffic jam') },
    { points: 600, a: t('الغوص على اللؤلؤ', 'Pearl diving') },
    { points: 600, a: t('خيمة في البر', 'A desert camping trip') },
  ],
)

export const describeIt = packQ(
  {
    id: 'describe-it',
    group: 'play',
    kind: 'describe',
    hue: 55,
    glyph: '🤐',
    name: t('وصّفها', 'Describe it'),
    blurb: t('صِف الكلمة بدون الكلمات الممنوعة', 'Describe it without the banned words'),
  },
  [
    { points: 200, a: t('بيتزا', 'Pizza'), taboo: [t('جبن', 'Cheese'), t('إيطاليا', 'Italy'), t('شريحة', 'Slice')] },
    { points: 200, a: t('جوال', 'Phone'), taboo: [t('اتصال', 'Call'), t('شاشة', 'Screen'), t('موبايل', 'Mobile')] },
    { points: 200, a: t('قهوة', 'Coffee'), taboo: [t('فنجان', 'Cup'), t('مشروب', 'Drink'), t('كافيين', 'Caffeine')] },
    { points: 400, a: t('كرة القدم', 'Football'), taboo: [t('كرة', 'Ball'), t('هدف', 'Goal'), t('ميسي', 'Messi')] },
    { points: 400, a: t('صحراء', 'Desert'), taboo: [t('رمل', 'Sand'), t('حر', 'Hot'), t('جمل', 'Camel')] },
    { points: 400, a: t('رمضان', 'Ramadan'), taboo: [t('صيام', 'Fasting'), t('شهر', 'Month'), t('إفطار', 'Iftar')] },
    { points: 600, a: t('واي فاي', 'Wi-Fi'), taboo: [t('إنترنت', 'Internet'), t('كلمة السر', 'Password'), t('راوتر', 'Router')] },
    { points: 600, a: t('كسوف', 'Eclipse'), taboo: [t('شمس', 'Sun'), t('قمر', 'Moon'), t('ظلام', 'Dark')] },
    { points: 600, a: t('جواز السفر', 'Passport'), taboo: [t('سفر', 'Travel'), t('مطار', 'Airport'), t('دولة', 'Country')] },
  ],
)
