import { packQ, t } from './helpers'

export const whoAmI = packQ(
  {
    id: 'who-am-i',
    group: 'puzzles',
    kind: 'clues',
    hue: 255,
    glyph: '🕵️',
    name: t('من أنا؟', 'Who am I?'),
    blurb: t('تلميح بعد تلميح', 'One clue at a time'),
  },
  [
    {
      points: 200,
      a: t('ليونيل ميسي', 'Lionel Messi'),
      clues: [t('ولدت في روزاريو', 'I was born in Rosario'), t('لعبت أغلب مسيرتي في برشلونة', 'I spent most of my career at Barcelona'), t('رفعت كأس العالم ٢٠٢٢', 'I lifted the 2022 World Cup')],
    },
    {
      points: 200,
      a: t('ميكي ماوس', 'Mickey Mouse'),
      clues: [t('ظهرت أول مرة عام ١٩٢٨', 'I first appeared in 1928'), t('لدي صديقة اسمها ميني', 'My girlfriend is called Minnie'), t('أنا فأر ديزني الشهير', "I am Disney's famous mouse")],
    },
    {
      points: 200,
      a: t('ألبرت أينشتاين', 'Albert Einstein'),
      clues: [t('حصلت على جائزة نوبل عام ١٩٢١', 'I won the Nobel Prize in 1921'), t('شعري المنكوش مشهور', 'My messy hair is famous'), t('معادلتي: E=mc²', 'My equation: E=mc²')],
    },
    {
      points: 400,
      a: t('ابن بطوطة', 'Ibn Battuta'),
      clues: [t('عشت في القرن الرابع عشر', 'I lived in the 14th century'), t('سافرت أكثر من ١٠٠ ألف كيلومتر', 'I travelled over 100,000 km'), t('رحّالة مغربي من طنجة', 'A Moroccan traveller from Tangier')],
    },
    {
      points: 400,
      a: t('كليوباترا', 'Cleopatra'),
      clues: [t('كنت آخر حكام سلالتي', 'I was the last ruler of my dynasty'), t('تحالفت مع مارك أنطوني', 'I allied with Mark Antony'), t('ملكة مصر الشهيرة', 'The famous queen of Egypt')],
    },
    {
      points: 400,
      a: t('محمد صلاح', 'Mohamed Salah'),
      clues: [t('ولدت في نجريج', 'I was born in Nagrig'), t('لعبت لروما وتشيلسي', 'I played for Roma and Chelsea'), t('«الفرعون المصري» في ليفربول', 'The Egyptian King at Liverpool')],
    },
    {
      points: 600,
      a: t('الخوارزمي', 'Al-Khwarizmi'),
      clues: [t('عملت في بيت الحكمة ببغداد', 'I worked at the House of Wisdom in Baghdad'), t('كلمة «خوارزمية» مشتقة من اسمي', 'The word "algorithm" comes from my name'), t('أبو علم الجبر', 'The father of algebra')],
    },
    {
      points: 600,
      a: t('ماري كوري', 'Marie Curie'),
      clues: [t('ولدت في وارسو', 'I was born in Warsaw'), t('فزت بنوبل في علمين مختلفين', 'I won Nobel Prizes in two different sciences'), t('اكتشفت الراديوم والبولونيوم', 'I discovered radium and polonium')],
    },
    {
      points: 600,
      a: t('ابن سينا', 'Ibn Sina (Avicenna)'),
      clues: [t('ولدت قرب بخارى', 'I was born near Bukhara'), t('يسمونني في الغرب Avicenna', 'The West calls me Avicenna'), t('ألّفت «القانون في الطب»', 'I wrote The Canon of Medicine')],
    },
  ],
)

export const closest = packQ(
  {
    id: 'closest',
    group: 'puzzles',
    kind: 'closest',
    hue: 175,
    glyph: '🎯',
    name: t('الأقرب يفوز', 'Closest wins'),
    blurb: t('كل فريق يكتب رقمًا والأقرب يأخذ النقاط', 'Each team writes a number, nearest wins'),
  },
  [
    { points: 200, q: t('كم يبلغ ارتفاع برج خليفة بالمتر؟', 'How tall is Burj Khalifa, in metres?'), a: t('٨٢٨ مترًا', '828 m') },
    { points: 200, q: t('كم عدد عظام جسم الإنسان البالغ؟', 'How many bones are in the adult human body?'), a: t('٢٠٦', '206') },
    { points: 200, q: t('كم عدد الدول الأعضاء في الأمم المتحدة من أفريقيا؟', 'How many African countries are UN members?'), a: t('٥٤', '54') },
    { points: 400, q: t('في أي عام صدر أول آيفون؟', 'In what year was the first iPhone released?'), a: t('٢٠٠٧', '2007') },
    { points: 400, q: t('كم دقيقة في اليوم الواحد؟', 'How many minutes are in a day?'), a: t('١٤٤٠', '1,440') },
    { points: 400, q: t('كم عدد سور القرآن الكريم؟', 'How many surahs are in the Quran?'), a: t('١١٤', '114') },
    { points: 600, q: t('كم يبعد القمر عن الأرض بالكيلومتر تقريبًا؟', 'Roughly how far is the Moon from Earth, in km?'), a: t('نحو ٣٨٤ ألف كم', 'About 384,400 km') },
    { points: 600, q: t('كم يبلغ ارتفاع قمة إيفرست بالمتر؟', 'How tall is Mount Everest, in metres?'), a: t('٨٨٤٩ مترًا', '8,849 m') },
    { points: 600, q: t('كم سرعة الصوت في الهواء بالمتر في الثانية تقريبًا؟', 'Roughly how fast is sound in air, in metres per second?'), a: t('نحو ٣٤٣ م/ث', 'About 343 m/s') },
  ],
)

export const inOrder = packQ(
  {
    id: 'in-order',
    group: 'puzzles',
    kind: 'order',
    hue: 100,
    glyph: '🔢',
    name: t('رتّبها', 'Put it in order'),
    blurb: t('رتّبوا العناصر بالترتيب الصحيح', 'Sort the items correctly'),
  },
  [
    {
      points: 200,
      q: t('رتّب الكواكب من الأقرب إلى الشمس', 'Order these planets from nearest the Sun'),
      a: t('عطارد، الزهرة، الأرض، المريخ', 'Mercury, Venus, Earth, Mars'),
      options: [t('عطارد', 'Mercury'), t('الزهرة', 'Venus'), t('الأرض', 'Earth'), t('المريخ', 'Mars')],
    },
    {
      points: 200,
      q: t('رتّب من الأصغر إلى الأكبر', 'Order from smallest to largest'),
      a: t('نملة، قطة، حصان، فيل', 'Ant, cat, horse, elephant'),
      options: [t('نملة', 'Ant'), t('قطة', 'Cat'), t('حصان', 'Horse'), t('فيل', 'Elephant')],
    },
    {
      points: 400,
      q: t('رتّب الاختراعات من الأقدم إلى الأحدث', 'Order these inventions from oldest to newest'),
      a: t('المطبعة، الهاتف، التلفزيون، الإنترنت', 'Printing press, telephone, television, internet'),
      options: [t('المطبعة', 'Printing press'), t('الهاتف', 'Telephone'), t('التلفزيون', 'Television'), t('الإنترنت', 'Internet')],
    },
    {
      points: 400,
      q: t('رتّب الدول من الأكبر مساحة إلى الأصغر', 'Order these countries from largest to smallest area'),
      a: t('السعودية، عُمان، الإمارات، الكويت', 'Saudi Arabia, Oman, UAE, Kuwait'),
      options: [t('السعودية', 'Saudi Arabia'), t('عُمان', 'Oman'), t('الإمارات', 'UAE'), t('الكويت', 'Kuwait')],
    },
    {
      points: 400,
      q: t('رتّب الدول المستضيفة لكأس العالم زمنيًا', 'Order these World Cup hosts by year'),
      a: t('ألمانيا ٢٠٠٦، جنوب أفريقيا ٢٠١٠، البرازيل ٢٠١٤، روسيا ٢٠١٨', 'Germany 2006, South Africa 2010, Brazil 2014, Russia 2018'),
      options: [t('ألمانيا', 'Germany'), t('جنوب أفريقيا', 'South Africa'), t('البرازيل', 'Brazil'), t('روسيا', 'Russia')],
    },
    {
      points: 600,
      q: t('رتّب الأشهر الهجرية من الأول', 'Order these Hijri months, first to last'),
      a: t('محرم، صفر، ربيع الأول، ربيع الآخر', "Muharram, Safar, Rabi' al-Awwal, Rabi' al-Thani"),
      options: [t('محرم', 'Muharram'), t('صفر', 'Safar'), t('ربيع الأول', "Rabi' al-Awwal"), t('ربيع الآخر', "Rabi' al-Thani")],
    },
    {
      points: 600,
      q: t('رتّب الدول من الأقدم تأسيسًا', 'Order these dynasties by founding, oldest first'),
      a: t('الأموية، العباسية، الفاطمية، العثمانية', 'Umayyad, Abbasid, Fatimid, Ottoman'),
      options: [t('الأموية', 'Umayyad'), t('العباسية', 'Abbasid'), t('الفاطمية', 'Fatimid'), t('العثمانية', 'Ottoman')],
    },
  ],
)

export const capitals = packQ(
  {
    id: 'capitals',
    group: 'world',
    kind: 'choice',
    hue: 220,
    glyph: '🏙️',
    name: t('عواصم: اختر الصح', 'Capitals: pick one'),
    blurb: t('أربعة خيارات وواحد صحيح', 'Four options, one right'),
  },
  [
    { points: 200, q: t('ما عاصمة تركيا؟', 'What is the capital of Turkey?'), a: t('أنقرة', 'Ankara'), options: [t('إسطنبول', 'Istanbul'), t('أنقرة', 'Ankara'), t('إزمير', 'Izmir'), t('بورصة', 'Bursa')] },
    { points: 200, q: t('ما عاصمة المغرب؟', 'What is the capital of Morocco?'), a: t('الرباط', 'Rabat'), options: [t('الدار البيضاء', 'Casablanca'), t('مراكش', 'Marrakesh'), t('الرباط', 'Rabat'), t('فاس', 'Fez')] },
    { points: 200, q: t('ما عاصمة البرازيل؟', 'What is the capital of Brazil?'), a: t('برازيليا', 'Brasília'), options: [t('ريو دي جانيرو', 'Rio de Janeiro'), t('ساو باولو', 'São Paulo'), t('برازيليا', 'Brasília'), t('سلفادور', 'Salvador')] },
    { points: 400, q: t('ما عاصمة سويسرا؟', 'What is the capital of Switzerland?'), a: t('برن', 'Bern'), options: [t('زيورخ', 'Zurich'), t('جنيف', 'Geneva'), t('بازل', 'Basel'), t('برن', 'Bern')] },
    { points: 400, q: t('ما عاصمة نيجيريا؟', 'What is the capital of Nigeria?'), a: t('أبوجا', 'Abuja'), options: [t('لاغوس', 'Lagos'), t('أبوجا', 'Abuja'), t('كانو', 'Kano'), t('إبادان', 'Ibadan')] },
    { points: 400, q: t('ما عاصمة نيوزيلندا؟', 'What is the capital of New Zealand?'), a: t('ويلينغتون', 'Wellington'), options: [t('أوكلاند', 'Auckland'), t('ويلينغتون', 'Wellington'), t('كرايستشيرش', 'Christchurch'), t('هاملتون', 'Hamilton')] },
    { points: 600, q: t('ما عاصمة ميانمار؟', 'What is the capital of Myanmar?'), a: t('نايبيداو', 'Naypyidaw'), options: [t('يانغون', 'Yangon'), t('ماندالاي', 'Mandalay'), t('نايبيداو', 'Naypyidaw'), t('باغو', 'Bago')] },
    { points: 600, q: t('ما عاصمة تنزانيا؟', 'What is the capital of Tanzania?'), a: t('دودوما', 'Dodoma'), options: [t('دار السلام', 'Dar es Salaam'), t('أروشا', 'Arusha'), t('زنجبار', 'Zanzibar'), t('دودوما', 'Dodoma')] },
    { points: 600, q: t('ما عاصمة ساحل العاج؟', "What is the capital of Côte d'Ivoire?"), a: t('ياموسوكرو', 'Yamoussoukro'), options: [t('أبيدجان', 'Abidjan'), t('ياموسوكرو', 'Yamoussoukro'), t('بواكيه', 'Bouaké'), t('سان بيدرو', 'San-Pédro')] },
  ],
)
