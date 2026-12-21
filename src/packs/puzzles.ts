import { packQ, t } from './helpers'

const link = (emoji: string, ar: string, en: string) => ({ emoji, text: t(ar, en) })

export const theLink = packQ(
  {
    id: 'the-link',
    group: 'puzzles',
    kind: 'link',
    hue: 210,
    glyph: '🔗',
    name: t('الرابط', 'The link'),
    blurb: t('أربعة أشياء وسر واحد يجمعها', 'Four things, one hidden connection'),
  },
  [
    {
      points: 200,
      items: [link('🗼', 'طوكيو', 'Tokyo'), link('🥐', 'باريس', 'Paris'), link('🌴', 'لوس أنجلوس', 'Los Angeles'), link('🦘', 'بريزبن', 'Brisbane')],
      a: t('مدن تستضيف الألعاب الأولمبية الصيفية (٢٠٢٠–٢٠٣٢)', 'Summer Olympic hosts, 2020 to 2032'),
    },
    {
      points: 200,
      items: [link('📱', 'نوكيا', 'Nokia'), link('🛋️', 'ايكيا', 'IKEA'), link('🧱', 'ليغو', 'LEGO'), link('🎧', 'سبوتيفاي', 'Spotify')],
      a: t('شركات من دول الشمال الأوروبي', 'Nordic companies'),
    },
    {
      points: 200,
      items: [link('📜', 'ابن سينا', 'Ibn Sina'), link('⚗️', 'الرازي', 'Al-Razi'), link('🔪', 'الزهراوي', 'Al-Zahrawi'), link('🫀', 'ابن النفيس', 'Ibn al-Nafis')],
      a: t('أطباء عرب ومسلمون', 'Physicians of the Islamic Golden Age'),
    },
    {
      points: 200,
      items: [link('🔴', 'مارس', 'Mars'), link('🌌', 'جالكسي', 'Galaxy'), link('🥛', 'ميلكي واي', 'Milky Way'), link('🥥', 'باونتي', 'Bounty')],
      a: t('ألواح شوكولاتة', 'Chocolate bars'),
    },
    {
      points: 200,
      items: [link('🐆', 'جاغوار', 'Jaguar'), link('🐎', 'موستانج', 'Mustang'), link('🐞', 'بيتل', 'Beetle'), link('🦌', 'إمبالا', 'Impala')],
      a: t('سيارات تحمل أسماء حيوانات', 'Cars named after animals'),
    },
    {
      points: 200,
      items: [link('⚡', 'بيكاتشو', 'Pikachu'), link('🍄', 'ماريو', 'Mario'), link('🦔', 'سونيك', 'Sonic'), link('🗡️', 'لينك', 'Link')],
      a: t('شخصيات ألعاب فيديو', 'Video game characters'),
    },
    {
      points: 400,
      items: [link('❤️', 'ياقوت', 'Ruby'), link('🦪', 'لؤلؤ', 'Pearl'), link('💚', 'زمرد', 'Emerald'), link('🪸', 'مرجان', 'Coral')],
      a: t('أسماء ذكرى الزواج بالإنجليزية (٤٠، ٣٠، ٥٥، ٣٥ سنة)', 'Wedding anniversaries (40th, 30th, 55th, 35th)'),
    },
    {
      points: 400,
      items: [link('🕌', 'دمشق', 'Damascus'), link('🌴', 'أريحا', 'Jericho'), link('⛵', 'جبيل', 'Byblos'), link('🏰', 'حلب', 'Aleppo')],
      a: t('من أقدم المدن المأهولة باستمرار في العالم', 'Among the oldest continuously inhabited cities'),
    },
    {
      points: 400,
      items: [link('🏙️', 'أبوظبي', 'Abu Dhabi'), link('🏝️', 'البحرين', 'Bahrain'), link('🌊', 'جدة', 'Jeddah'), link('🏟️', 'لوسيل', 'Lusail')],
      a: t('حلبات سباقات الفورمولا ١', 'Formula 1 Grand Prix venues'),
    },
    {
      points: 400,
      items: [link('☕', 'Coffee', 'Coffee'), link('🍬', 'Sugar', 'Sugar'), link('➗', 'Algebra', 'Algebra'), link('🛋️', 'Sofa', 'Sofa')],
      a: t('كلمات إنجليزية أصلها عربي (قهوة، سكر، الجبر، صُفّة)', 'English words that come from Arabic'),
    },
    {
      points: 400,
      items: [link('🧵', 'الحرير', 'Silk'), link('🌶️', 'التوابل', 'Spice'), link('🪔', 'البخور', 'Incense'), link('🟠', 'الكهرمان', 'Amber')],
      a: t('طرق تجارة تاريخية: طريق الحرير والتوابل والبخور والكهرمان', 'Historic trade routes: the Silk, Spice, Incense and Amber roads'),
    },
    {
      points: 400,
      items: [link('🦁', 'سكار', 'Scar'), link('👑', 'كلوديوس', 'Claudius'), link('🐾', 'سيمبا', 'Simba'), link('💀', 'هاملت', 'Hamlet')],
      a: t('«الأسد الملك» مبنية على «هاملت»: العم الشرير وابن الأخ', 'The Lion King retells Hamlet: the wicked uncle and the prince'),
    },
    {
      points: 600,
      items: [link('🪐', 'بلوتو', 'Pluto'), link('🌾', 'سيريس', 'Ceres'), link('⚔️', 'إيريس', 'Eris'), link('🗿', 'ماكيماكي', 'Makemake')],
      a: t('كواكب قزمة', 'Dwarf planets'),
    },
    {
      points: 600,
      items: [link('🧪', 'ذهب', 'Gold'), link('⚙️', 'حديد', 'Iron'), link('🥫', 'قصدير', 'Tin'), link('🔴', 'نحاس', 'Copper')],
      a: t('رموزها الكيميائية من أسمائها اللاتينية (Au, Fe, Sn, Cu)', 'Chemical symbols from Latin names (Au, Fe, Sn, Cu)'),
    },
    {
      points: 600,
      items: [link('⭐', 'ألدبران', 'Aldebaran'), link('🦅', 'ألطائر', 'Altair'), link('🔴', 'منكب الجوزاء', 'Betelgeuse'), link('🦶', 'رجل الجبار', 'Rigel')],
      a: t('نجوم أسماؤها عربية الأصل', 'Stars whose names come from Arabic'),
    },
    {
      points: 600,
      items: [link('🎈', 'هيدروجين', 'Hydrogen'), link('🎉', 'هيليوم', 'Helium'), link('🔋', 'ليثيوم', 'Lithium'), link('💠', 'بيريليوم', 'Beryllium')],
      a: t('أول أربعة عناصر في الجدول الدوري (١ إلى ٤)', 'The first four elements of the periodic table (1 to 4)'),
    },
    {
      points: 600,
      items: [link('🌍', 'أطلس', 'Atlas'), link('📐', 'محور', 'Axis'), link('🦴', 'لامي', 'Hyoid'), link('🐎', 'ركاب', 'Stapes')],
      a: t('عظام في جسم الإنسان (الأطلس والمحور فقرتان في الرقبة)', 'Bones of the human body (atlas and axis are neck vertebrae)'),
    },
    {
      points: 600,
      items: [link('⚓', 'موكا', 'Mocha'), link('🏝️', 'جافا', 'Java'), link('🌺', 'كونا', 'Kona'), link('🚢', 'سانتوس', 'Santos')],
      a: t('أنواع قهوة سُميت على أسماء أماكن (اليمن، إندونيسيا، هاواي، البرازيل)', 'Coffees named after places (Yemen, Indonesia, Hawaii, Brazil)'),
    },
  ],
)

const who = (points: 200 | 400 | 600, ar: string, en: string, clues: [string, string][]) => ({
  points,
  a: t(ar, en),
  clues: clues.map(([a, e]) => t(a, e)),
})

export const whoAmI = packQ(
  {
    id: 'who-am-i',
    group: 'puzzles',
    kind: 'clues',
    hue: 255,
    glyph: '🕵️',
    name: t('من أنا؟', 'Who am I?'),
    blurb: t('ثلاثة تلميحات دفعة واحدة', 'Three clues, all at once'),
  },
  [
    who(200, 'ابن بطوطة', 'Ibn Battuta', [
      ['خرجت للحج ولم أعد إلا بعد ٢٤ عامًا', 'I left for Hajj and came home 24 years later'],
      ['سافرت أبعد من ماركو بولو', 'I travelled farther than Marco Polo'],
      ['مطار مدينتي طنجة يحمل اسمي', 'The airport of my city, Tangier, bears my name'],
    ]),
    who(200, 'أم كلثوم', 'Umm Kulthum', [
      ['بدأت الغناء متنكرة في زي صبي', 'I started singing dressed as a boy'],
      ['حفلاتي الشهرية كانت توقف الشوارع العربية', 'My monthly concerts emptied Arab streets'],
      ['أغنياتي تتجاوز الساعة أحيانًا', 'Some of my songs last over an hour'],
    ]),
    who(200, 'نيكولا تسلا', 'Nikola Tesla', [
      ['خسرت «حرب التيارات» إعلاميًا لكني فزت علميًا', 'I lost the "war of the currents" in the press but won it in science'],
      ['كنت أحب الحمام أكثر من البشر', 'I preferred pigeons to people'],
      ['شركة سيارات كهربائية تحمل اسمي', 'An electric car company carries my name'],
    ]),
    who(200, 'زها حديد', 'Zaha Hadid', [
      ['ولدت في بغداد', 'I was born in Baghdad'],
      ['أول امرأة تفوز بجائزة بريتزكر', 'First woman to win the Pritzker Prize'],
      ['صممت مركز حيدر علييف في باكو', 'I designed the Heydar Aliyev Center in Baku'],
    ]),
    who(200, 'ماري كوري', 'Marie Curie', [
      ['ولدت في وارسو', 'I was born in Warsaw'],
      ['فزت بنوبل في علمين مختلفين', 'I won Nobel Prizes in two different sciences'],
      ['سمّيت عنصرًا كيميائيًا على اسم وطني', 'I named a chemical element after my homeland'],
    ]),
    who(200, 'صلاح الدين الأيوبي', 'Saladin', [
      ['ولدت في تكريت', 'I was born in Tikrit'],
      ['أصولي كردية', 'My roots are Kurdish'],
      ['استعدت القدس عام ١١٨٧', 'I took back Jerusalem in 1187'],
    ]),
    who(400, 'ابن سينا', 'Ibn Sina (Avicenna)', [
      ['ولدت قرب بخارى', 'I was born near Bukhara'],
      ['كتابي «القانون في الطب» دُرّس في أوروبا قرونًا', 'My Canon of Medicine was taught in Europe for centuries'],
      ['الأوروبيون سمّوني باسم لاتيني', 'Europeans knew me by a Latin name'],
    ]),
    who(400, 'الخوارزمي', 'Al-Khwarizmi', [
      ['عملت في بيت الحكمة ببغداد', 'I worked at the House of Wisdom in Baghdad'],
      ['عنوان كتابي أعطى «الجبر» اسمه', 'The title of my book gave algebra its name'],
      ['اسمي صار كلمة يستخدمها كل مبرمج', 'My name became a word every programmer uses'],
    ]),
    who(400, 'تشارلي تشابلن', 'Charlie Chaplin', [
      ['ولدت في لندن', 'I was born in London'],
      ['شخصيتي الأشهر متشرد بقبعة مستديرة وعصا', 'My best-known character is a tramp with a bowler hat and cane'],
      ['سخرت من هتلر في «الديكتاتور العظيم»', 'I mocked Hitler in The Great Dictator'],
    ]),
    who(400, 'مانسا موسى', 'Mansa Musa', [
      ['حكمت إمبراطورية مالي', 'I ruled the Mali Empire'],
      ['يُقال إنني أغنى إنسان في التاريخ', 'I am often called the richest person in history'],
      ['ذهبي الذي وزعته في رحلة الحج أسقط سعر الذهب في القاهرة', 'The gold I handed out on my pilgrimage crashed its price in Cairo'],
    ]),
    who(400, 'أميليا إيرهارت', 'Amelia Earhart', [
      ['أول امرأة تعبر الأطلسي بالطائرة منفردة', 'First woman to fly solo across the Atlantic'],
      ['اختفيت فوق المحيط الهادئ عام ١٩٣٧', 'I vanished over the Pacific in 1937'],
      ['كنت أحاول الطيران حول العالم', 'I was trying to fly around the world'],
    ]),
    who(400, 'ملالا يوسفزاي', 'Malala Yousafzai', [
      ['أُطلق عليّ النار في حافلة المدرسة', 'I was shot on my school bus'],
      ['أصغر من فاز بجائزة نوبل', 'I am the youngest Nobel laureate'],
      ['ولدت في وادي سوات', 'I was born in the Swat Valley'],
    ]),
    who(600, 'الجزري', 'Al-Jazari', [
      ['عملت لدى الأرتقيين في ديار بكر', 'I served the Artuqid court in Diyarbakır'],
      ['صممت ساعة على شكل فيل', 'I designed a clock shaped like an elephant'],
      ['يلقبونني «أبو الروبوتات»', 'Some call me the father of robotics'],
    ]),
    who(600, 'فيروز', 'Fairuz', [
      ['اسمي الحقيقي نهاد حداد', 'My real name is Nouhad Haddad'],
      ['اشتهرت مع الأخوين رحباني', 'I rose to fame with the Rahbani brothers'],
      ['صوتي يرافق صباحات العرب', 'My voice is the sound of Arab mornings'],
    ]),
    who(600, 'ابن خلدون', 'Ibn Khaldun', [
      ['ولدت في تونس', 'I was born in Tunis'],
      ['قابلت تيمورلنك عند أسوار دمشق', 'I met Timur outside the walls of Damascus'],
      ['مقدمتي تُعد أساس علم الاجتماع', 'My Muqaddimah founded sociology'],
    ]),
    who(600, 'فاطمة الفهرية', 'Fatima al-Fihri', [
      ['ولدت في القيروان', 'I was born in Kairouan'],
      ['أنفقت ميراثي على بناء مسجد', 'I spent my inheritance on building a mosque'],
      ['أسست أقدم جامعة ما زالت تعمل في العالم', 'I founded the oldest university still operating'],
    ]),
    who(600, 'عباس بن فرناس', 'Abbas ibn Firnas', [
      ['عشت في قرطبة في القرن التاسع', 'I lived in 9th-century Córdoba'],
      ['حاولت الطيران بجناحين من ريش', 'I tried to fly with wings of feathers'],
      ['فوهة على سطح القمر تحمل اسمي', 'A crater on the Moon bears my name'],
    ]),
    who(600, 'زرياب', 'Ziryab', [
      ['لقبي يعني «الطائر الأسود»', 'My nickname means "blackbird"'],
      ['انتقلت من بغداد إلى قرطبة', 'I moved from Baghdad to Córdoba'],
      ['أضفت وترًا خامسًا للعود', 'I added a fifth string to the oud'],
    ]),
  ],
)

const near = (points: 200 | 400 | 600, qAr: string, qEn: string, aAr: string, aEn: string) => ({ points, q: t(qAr, qEn), a: t(aAr, aEn) })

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
    near(200, 'كم يبلغ ارتفاع برج خليفة بالمتر؟', 'How tall is Burj Khalifa, in metres?', '٨٢٨ مترًا', '828 m'),
    near(200, 'كم عظمة لدى المولود الجديد تقريبًا؟ (البالغ لديه ٢٠٦)', 'Roughly how many bones does a newborn baby have? (adults have 206)', 'نحو ٣٠٠', 'About 300'),
    near(200, 'كم دولة عضو في الأمم المتحدة؟', 'How many member states does the UN have?', '١٩٣', '193'),
    near(200, 'كم دولة في قارة أفريقيا؟', 'How many countries are there in Africa?', '٥٤', '54'),
    near(200, 'كم مفتاحًا في البيانو القياسي؟', 'How many keys does a standard piano have?', '٨٨', '88'),
    near(200, 'كم دقيقة في الأسبوع؟', 'How many minutes are there in a week?', '١٠٠٨٠', '10,080'),
    near(400, 'كم لغة يتحدث بها البشر اليوم تقريبًا؟', 'Roughly how many languages are spoken in the world today?', 'نحو ٧٠٠٠', 'About 7,000'),
    near(400, 'في أي عام أُرسل أول بريد إلكتروني؟', 'In what year was the first email sent?', '١٩٧١', '1971'),
    near(400, 'كم يبلغ طول سور الصين العظيم بكل فروعه بالكيلومتر؟', 'How long is the Great Wall of China with all its branches, in km?', 'نحو ٢١١٩٦ كم', 'About 21,196 km'),
    near(400, 'كم مترًا عمق خندق ماريانا، أعمق نقطة في المحيطات؟', 'How deep is the Mariana Trench, the deepest point in the ocean, in metres?', 'نحو ١١ ألف متر (١٠٩٣٥ تقريبًا)', 'About 11,000 m (roughly 10,935)'),
    near(400, 'كم آية في القرآن الكريم؟', 'How many verses (ayat) are in the Quran?', '٦٢٣٦ آية', '6,236'),
    near(400, 'كم مترًا ارتفاع قمة إيفرست؟', 'How tall is Mount Everest, in metres?', '٨٨٤٩ مترًا', '8,849 m'),
    near(600, 'كم مرة ينبض قلب الإنسان في اليوم تقريبًا؟', 'Roughly how many times does a human heart beat in a day?', 'نحو ١٠٠ ألف', 'About 100,000'),
    near(600, 'كم لترًا من الماء يحتاج إنتاج كيلو واحد من لحم البقر تقريبًا؟', 'Roughly how many litres of water does it take to produce 1 kg of beef?', 'نحو ١٥ ألف لتر', 'About 15,000 litres'),
    near(600, 'بكم كيلومتر في الثانية تدور الأرض حول الشمس؟', 'How fast does Earth orbit the Sun, in km per second?', 'نحو ٣٠ كم/ث', 'About 30 km/s'),
    near(600, 'كم عدد سكان آيسلندا تقريبًا؟', 'Roughly what is the population of Iceland?', 'نحو ٤٠٠ ألف', 'About 400,000'),
    near(600, 'كم عظمة في يد الإنسان ومعصمه معًا؟', 'How many bones are in one human hand and wrist together?', '٢٧', '27'),
    near(600, 'كم كيلومترًا يبعد القمر عن الأرض في المتوسط؟', 'On average, how far is the Moon from Earth, in km?', 'نحو ٣٨٤ ألف كم', 'About 384,000 km'),
  ],
)

const order = (points: 200 | 400 | 600, qAr: string, qEn: string, aAr: string, aEn: string, items: [string, string][]) => ({
  points,
  q: t(qAr, qEn),
  a: t(aAr, aEn),
  options: items.map(([a, e]) => t(a, e)),
})

export const inOrder = packQ(
  {
    id: 'in-order',
    group: 'puzzles',
    kind: 'order',
    hue: 100,
    glyph: '🔢',
    name: t('رتّبها', 'Put it in order'),
    blurb: t('الترتيب كاملًا أو لا نقاط', 'All in the right order, or no points'),
  },
  [
    order(200, 'رتّب حسب سنة التأسيس، من الأقدم', 'Order by founding year, oldest first', 'أمازون ١٩٩٤، جوجل ١٩٩٨، فيسبوك ٢٠٠٤، يوتيوب ٢٠٠٥', 'Amazon 1994, Google 1998, Facebook 2004, YouTube 2005', [
      ['أمازون', 'Amazon'],
      ['جوجل', 'Google'],
      ['فيسبوك', 'Facebook'],
      ['يوتيوب', 'YouTube'],
    ]),
    order(200, 'رتّب الاختراعات من الأقدم', 'Order these inventions, oldest first', 'المطبعة، التلسكوب، المحرك البخاري، الهاتف', 'Printing press, telescope, steam engine, telephone', [
      ['المطبعة', 'Printing press'],
      ['التلسكوب', 'Telescope'],
      ['المحرك البخاري', 'Steam engine'],
      ['الهاتف', 'Telephone'],
    ]),
    order(200, 'رتّب الكواكب من الأكبر حجمًا', 'Order these planets, largest first', 'المشتري، زحل، أورانوس، نبتون', 'Jupiter, Saturn, Uranus, Neptune', [
      ['المشتري', 'Jupiter'],
      ['زحل', 'Saturn'],
      ['أورانوس', 'Uranus'],
      ['نبتون', 'Neptune'],
    ]),
    order(200, 'رتّب حسب المساحة، من الأكبر', 'Order by area, largest first', 'السعودية، عُمان، الإمارات، الكويت', 'Saudi Arabia, Oman, UAE, Kuwait', [
      ['السعودية', 'Saudi Arabia'],
      ['عُمان', 'Oman'],
      ['الإمارات', 'UAE'],
      ['الكويت', 'Kuwait'],
    ]),
    order(200, 'رتّب أفلام بيكسار حسب سنة العرض، من الأقدم', 'Order these Pixar films by release, oldest first', 'حكاية لعبة ١٩٩٥، البحث عن نيمو ٢٠٠٣، أب ٢٠٠٩، كوكو ٢٠١٧', 'Toy Story 1995, Finding Nemo 2003, Up 2009, Coco 2017', [
      ['حكاية لعبة', 'Toy Story'],
      ['البحث عن نيمو', 'Finding Nemo'],
      ['أب (Up)', 'Up'],
      ['كوكو', 'Coco'],
    ]),
    order(200, 'رتّب حسب البعد عن الشمس، الأقرب أولًا', 'Order by distance from the Sun, nearest first', 'المريخ، سيريس (حزام الكويكبات)، المشتري، زحل', 'Mars, Ceres (asteroid belt), Jupiter, Saturn', [
      ['المريخ', 'Mars'],
      ['سيريس', 'Ceres'],
      ['المشتري', 'Jupiter'],
      ['زحل', 'Saturn'],
    ]),
    order(400, 'رتّب المباني من الأطول', 'Order these buildings, tallest first', 'برج خليفة، ميرديكا ١١٨، برج شنغهاي، برج ساعة مكة', 'Burj Khalifa, Merdeka 118, Shanghai Tower, Makkah Clock Tower', [
      ['برج خليفة', 'Burj Khalifa'],
      ['ميرديكا ١١٨', 'Merdeka 118'],
      ['برج شنغهاي', 'Shanghai Tower'],
      ['برج ساعة مكة', 'Makkah Clock Tower'],
    ]),
    order(400, 'رتّب الأشهر الهجرية', 'Put these Hijri months in order', 'صفر، جمادى الأولى، شعبان، ذو القعدة', "Safar, Jumada al-Ula, Sha'ban, Dhu al-Qa'dah", [
      ['صفر', 'Safar'],
      ['جمادى الأولى', 'Jumada al-Ula'],
      ['شعبان', "Sha'ban"],
      ['ذو القعدة', "Dhu al-Qa'dah"],
    ]),
    order(400, 'رتّب الدول حسب عدد السكان، من الأكثر', 'Order by population, largest first', 'مصر، العراق، السعودية، الإمارات', 'Egypt, Iraq, Saudi Arabia, UAE', [
      ['مصر', 'Egypt'],
      ['العراق', 'Iraq'],
      ['السعودية', 'Saudi Arabia'],
      ['الإمارات', 'UAE'],
    ]),
    order(400, 'رتّب الدول حسب أول استضافة لكأس العالم، من الأقدم', 'Order by when each first hosted the World Cup, earliest first', 'المكسيك ١٩٧٠، الأرجنتين ١٩٧٨، الولايات المتحدة ١٩٩٤، قطر ٢٠٢٢', 'Mexico 1970, Argentina 1978, USA 1994, Qatar 2022', [
      ['المكسيك', 'Mexico'],
      ['الأرجنتين', 'Argentina'],
      ['الولايات المتحدة', 'USA'],
      ['قطر', 'Qatar'],
    ]),
    order(400, 'رتّب المدن حسب استضافة الأولمبياد الصيفية، من الأقدم', 'Order these Summer Olympic hosts, earliest first', 'موسكو ١٩٨٠، سيول ١٩٨٨، سيدني ٢٠٠٠، بكين ٢٠٠٨', 'Moscow 1980, Seoul 1988, Sydney 2000, Beijing 2008', [
      ['موسكو', 'Moscow'],
      ['سيول', 'Seoul'],
      ['سيدني', 'Sydney'],
      ['بكين', 'Beijing'],
    ]),
    order(400, 'رتّب العناصر حسب العدد الذري، من الأصغر', 'Order these elements by atomic number, lowest first', 'الكربون ٦، الأكسجين ٨، الحديد ٢٦، الذهب ٧٩', 'Carbon 6, Oxygen 8, Iron 26, Gold 79', [
      ['الكربون', 'Carbon'],
      ['الأكسجين', 'Oxygen'],
      ['الحديد', 'Iron'],
      ['الذهب', 'Gold'],
    ]),
    order(600, 'رتّب حسب المسافة الجوية من الرياض، الأقرب أولًا', 'Order by flying distance from Riyadh, nearest first', 'الدوحة، الكويت، دبي، مسقط', 'Doha, Kuwait City, Dubai, Muscat', [
      ['الدوحة', 'Doha'],
      ['الكويت', 'Kuwait City'],
      ['دبي', 'Dubai'],
      ['مسقط', 'Muscat'],
    ]),
    order(600, 'رتّب الدول (الخلافات) من الأقدم', 'Order these dynasties, oldest first', 'الأموية، العباسية، الفاطمية، العثمانية', 'Umayyad, Abbasid, Fatimid, Ottoman', [
      ['الأموية', 'Umayyad'],
      ['العباسية', 'Abbasid'],
      ['الفاطمية', 'Fatimid'],
      ['العثمانية', 'Ottoman'],
    ]),
    order(600, 'رتّب المحيطات من الأكبر', 'Order the oceans, largest first', 'الهادئ، الأطلسي، الهندي، الجنوبي', 'Pacific, Atlantic, Indian, Southern', [
      ['الهادئ', 'Pacific'],
      ['الأطلسي', 'Atlantic'],
      ['الهندي', 'Indian'],
      ['الجنوبي', 'Southern'],
    ]),
    order(600, 'رتّب الإمبراطوريات حسب نشأتها، من الأقدم', 'Order these empires by when they began, oldest first', 'الأخمينية (الفارسية)، الرومانية، البيزنطية، المغولية', 'Achaemenid (Persian), Roman, Byzantine, Mongol', [
      ['الأخمينية', 'Achaemenid'],
      ['الرومانية', 'Roman'],
      ['البيزنطية', 'Byzantine'],
      ['المغولية', 'Mongol'],
    ]),
    order(600, 'رتّب الاختراعات الصينية من الأقدم', 'Order these Chinese inventions, oldest first', 'الورق، البارود، البوصلة للملاحة، الطباعة بالحروف المتحركة', 'Paper, gunpowder, the navigational compass, movable type', [
      ['الورق', 'Paper'],
      ['البارود', 'Gunpowder'],
      ['البوصلة للملاحة', 'Navigational compass'],
      ['الحروف المتحركة', 'Movable type'],
    ]),
    order(600, 'رتّب حسب سنة الاستقلال، من الأقدم', 'Order by year of independence, earliest first', 'مصر ١٩٢٢، الكويت ١٩٦١، الجزائر ١٩٦٢، الإمارات ١٩٧١', 'Egypt 1922, Kuwait 1961, Algeria 1962, UAE 1971', [
      ['مصر', 'Egypt'],
      ['الكويت', 'Kuwait'],
      ['الجزائر', 'Algeria'],
      ['الإمارات', 'UAE'],
    ]),
  ],
)
