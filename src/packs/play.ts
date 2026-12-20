import { packQ, t } from './helpers'

/*
 * Performer rounds. The performer scans a QR code and sees the word on their
 * own phone. 200 = a concrete thing, 400 = a scene or character,
 * 600 = an abstract idea that needs real creativity.
 */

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
    { points: 200, a: t('ركوب لعبة الأفعوانية', 'Riding a roller coaster') },
    { points: 200, a: t('تغيير إطار سيارة مثقوب', 'Changing a flat tyre') },
    { points: 200, a: t('قطة تطارد ضوء الليزر', 'A cat chasing a laser dot') },
    { points: 400, a: t('سبايدر مان', 'Spider-Man') },
    { points: 400, a: t('حلاق يقص شعر زبون بشكل سيئ', 'A barber giving a terrible haircut') },
    { points: 400, a: t('حارس مرمى في ركلات الترجيح', 'A goalkeeper in a penalty shootout') },
    { points: 400, a: t('صب القهوة العربية للضيوف', 'Serving Arabic coffee to guests') },
    { points: 600, a: t('اضطراب الرحلات الطويلة (جت لاق)', 'Jet lag') },
    { points: 600, a: t('شعور «ديجا فو» (رأيت هذا من قبل)', 'Déjà vu') },
    { points: 600, a: t('فيديو يعلق أثناء التحميل', 'A video buffering') },
  ],
)

// Not in the catalogue for now: drawing on the shared screen will come back when the performer's
// phone can be the drawing pad (needs a live link between phone and screen).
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
    { points: 200, a: t('جمل', 'A camel') },
    { points: 200, a: t('خيمة في البر', 'A desert tent') },
    { points: 200, a: t('شاورما', 'Shawarma') },
    { points: 400, a: t('زحمة مرور', 'A traffic jam') },
    { points: 400, a: t('الغوص على اللؤلؤ', 'Pearl diving') },
    { points: 400, a: t('كسوف الشمس', 'A solar eclipse') },
    { points: 600, a: t('الواي فاي', 'Wi-Fi') },
    { points: 600, a: t('الجاذبية', 'Gravity') },
    { points: 600, a: t('الحنين إلى الماضي', 'Nostalgia') },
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
    { points: 200, a: t('بيتزا', 'Pizza'), taboo: [t('جبن', 'Cheese'), t('إيطاليا', 'Italy'), t('شريحة', 'Slice'), t('عجين', 'Dough')] },
    { points: 200, a: t('قهوة', 'Coffee'), taboo: [t('فنجان', 'Cup'), t('مشروب', 'Drink'), t('كافيين', 'Caffeine'), t('صباح', 'Morning')] },
    { points: 200, a: t('مطار', 'Airport'), taboo: [t('طائرة', 'Plane'), t('سفر', 'Travel'), t('رحلة', 'Flight'), t('جواز', 'Passport')] },
    { points: 400, a: t('رمضان', 'Ramadan'), taboo: [t('صيام', 'Fasting'), t('شهر', 'Month'), t('إفطار', 'Iftar'), t('هلال', 'Crescent')] },
    { points: 400, a: t('صدى الصوت', 'Echo'), taboo: [t('صوت', 'Sound'), t('يتكرر', 'Repeat'), t('جبل', 'Mountain'), t('كهف', 'Cave')] },
    { points: 400, a: t('ظل', 'Shadow'), taboo: [t('شمس', 'Sun'), t('ضوء', 'Light'), t('أسود', 'Black'), t('يتبعك', 'Follow')] },
    { points: 600, a: t('خوارزمية', 'Algorithm'), taboo: [t('كمبيوتر', 'Computer'), t('خطوات', 'Steps'), t('برمجة', 'Code'), t('الخوارزمي', 'Al-Khwarizmi')] },
    { points: 600, a: t('سراب', 'Mirage'), taboo: [t('صحراء', 'Desert'), t('ماء', 'Water'), t('وهم', 'Illusion'), t('حر', 'Heat')] },
    { points: 600, a: t('التسويف', 'Procrastination'), taboo: [t('تأجيل', 'Delay'), t('بكرة', 'Tomorrow'), t('كسل', 'Lazy'), t('وقت', 'Time')] },
  ],
)

export const actMovies = packQ(
  {
    id: 'act-movies',
    group: 'play',
    kind: 'act',
    hue: 350,
    glyph: '🎞️',
    name: t('مثّل الفيلم', 'Act the movie'),
    blurb: t('تمثيل صامت لأسماء أفلام', 'Charades: movie titles'),
  },
  [
    { points: 200, a: t('تايتانيك', 'Titanic') },
    { points: 200, a: t('الأسد الملك', 'The Lion King') },
    { points: 200, a: t('هاري بوتر', 'Harry Potter') },
    { points: 200, a: t('الفك المفترس', 'Jaws') },
    { points: 200, a: t('ملكة الثلج (فروزن)', 'Frozen') },
    { points: 200, a: t('اللمبي', 'El Limby') },
    { points: 400, a: t('البحث عن نيمو', 'Finding Nemo') },
    { points: 400, a: t('الحديقة الجوراسية', 'Jurassic Park') },
    { points: 400, a: t('وحدي في المنزل', 'Home Alone') },
    { points: 400, a: t('حكاية لعبة (توي ستوري)', 'Toy Story') },
    { points: 400, a: t('ذا ماتريكس', 'The Matrix') },
    { points: 400, a: t('علاء الدين', 'Aladdin') },
    { points: 600, a: t('استهلال (إنسبشن)', 'Inception') },
    { points: 600, a: t('العرّاب', 'The Godfather') },
    { points: 600, a: t('العودة إلى المستقبل', 'Back to the Future') },
    { points: 600, a: t('قراصنة الكاريبي', 'Pirates of the Caribbean') },
    { points: 600, a: t('المنبوذ (كاست أواي)', 'Cast Away') },
    { points: 600, a: t('عسل إسود', 'Asal Eswed (Black Honey)') },
  ],
)

export const actShows = packQ(
  {
    id: 'act-shows',
    group: 'play',
    kind: 'act',
    hue: 210,
    glyph: '📺',
    name: t('مثّل المسلسل', 'Act the TV show'),
    blurb: t('تمثيل صامت لمسلسلات وبرامج', 'Charades: TV shows'),
  },
  [
    { points: 200, a: t('سبونج بوب', 'SpongeBob SquarePants') },
    { points: 200, a: t('توم وجيري', 'Tom and Jerry') },
    { points: 200, a: t('لعبة الحبار', 'Squid Game') },
    { points: 200, a: t('مستر بين', 'Mr. Bean') },
    { points: 200, a: t('عائلة سيمبسون', 'The Simpsons') },
    { points: 200, a: t('بكّار', 'Bakkar') },
    { points: 400, a: t('صراع العروش', 'Game of Thrones') },
    { points: 400, a: t('البروفيسور (لا كاسا دي بابل)', 'Money Heist') },
    { points: 400, a: t('الهروب من السجن (بريزن بريك)', 'Prison Break') },
    { points: 400, a: t('من سيربح المليون؟', 'Who Wants to Be a Millionaire?') },
    { points: 400, a: t('باب الحارة', 'Bab Al-Hara') },
    { points: 400, a: t('الكبير أوي', 'El Kabeer Awy') },
    { points: 600, a: t('بريكنغ باد', 'Breaking Bad') },
    { points: 600, a: t('أشياء غريبة (سترينجر ثينغز)', 'Stranger Things') },
    { points: 600, a: t('التاج (ذا كراون)', 'The Crown') },
    { points: 600, a: t('شارلوك', 'Sherlock') },
    { points: 600, a: t('طاش ما طاش', 'Tash Ma Tash') },
    { points: 600, a: t('رأفت الهجان', 'Raafat El Haggan') },
  ],
)
