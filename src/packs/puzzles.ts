import { packQ, t } from './helpers'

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
      items: [
        { emoji: '🍎', text: t('أبل', 'Apple') },
        { emoji: '🫐', text: t('بلاك بيري', 'BlackBerry') },
        { emoji: '🍊', text: t('أورنج', 'Orange') },
        { emoji: '🥭', text: t('مانجو', 'Mango') },
      ],
      a: t('فواكه وأسماء شركات أيضًا', 'Fruits that are also company names'),
    },
    {
      points: 200,
      items: [
        { emoji: '🐍', text: t('بايثون', 'Python') },
        { emoji: '☕', text: t('جافا', 'Java') },
        { emoji: '🐦', text: t('سويفت', 'Swift') },
        { emoji: '💎', text: t('روبي', 'Ruby') },
      ],
      a: t('لغات برمجة', 'Programming languages'),
    },
    {
      points: 200,
      items: [
        { emoji: '🌊', text: t('النيل', 'Nile') },
        { emoji: '📦', text: t('أمازون', 'Amazon') },
        { emoji: '🇯🇴', text: t('الأردن', 'Jordan') },
        { emoji: '🦍', text: t('الكونغو', 'Congo') },
      ],
      a: t('أنهار', 'Rivers'),
    },
    {
      points: 400,
      items: [
        { emoji: '🗼', text: t('طوكيو', 'Tokyo') },
        { emoji: '🥐', text: t('باريس', 'Paris') },
        { emoji: '🌴', text: t('لوس أنجلوس', 'Los Angeles') },
        { emoji: '🦘', text: t('بريزبن', 'Brisbane') },
      ],
      a: t('مدن تستضيف الألعاب الأولمبية الصيفية (٢٠٢٠–٢٠٣٢)', 'Summer Olympic hosts, 2020 to 2032'),
    },
    {
      points: 400,
      items: [
        { emoji: '📱', text: t('نوكيا', 'Nokia') },
        { emoji: '🛋️', text: t('ايكيا', 'IKEA') },
        { emoji: '🧱', text: t('ليغو', 'LEGO') },
        { emoji: '🎧', text: t('سبوتيفاي', 'Spotify') },
      ],
      a: t('شركات من دول الشمال الأوروبي', 'Nordic companies'),
    },
    {
      points: 400,
      items: [
        { emoji: '📜', text: t('ابن سينا', 'Ibn Sina') },
        { emoji: '⚗️', text: t('الرازي', 'Al-Razi') },
        { emoji: '🔪', text: t('الزهراوي', 'Al-Zahrawi') },
        { emoji: '🫀', text: t('ابن النفيس', 'Ibn al-Nafis') },
      ],
      a: t('أطباء عرب ومسلمون', 'Physicians of the Islamic Golden Age'),
    },
    {
      points: 600,
      items: [
        { emoji: '🦁', text: t('سكار', 'Scar') },
        { emoji: '👑', text: t('كلوديوس', 'Claudius') },
        { emoji: '🐾', text: t('سيمبا', 'Simba') },
        { emoji: '💀', text: t('هاملت', 'Hamlet') },
      ],
      a: t('«الأسد الملك» مبنية على «هاملت»: العم الشرير وابن الأخ', 'The Lion King retells Hamlet: the wicked uncle and the prince'),
    },
    {
      points: 600,
      items: [
        { emoji: '🪐', text: t('بلوتو', 'Pluto') },
        { emoji: '🌾', text: t('سيريس', 'Ceres') },
        { emoji: '⚔️', text: t('إيريس', 'Eris') },
        { emoji: '🗿', text: t('ماكيماكي', 'Makemake') },
      ],
      a: t('كواكب قزمة', 'Dwarf planets'),
    },
    {
      points: 600,
      items: [
        { emoji: '🧪', text: t('ذهب', 'Gold') },
        { emoji: '⚙️', text: t('حديد', 'Iron') },
        { emoji: '🥫', text: t('قصدير', 'Tin') },
        { emoji: '🔴', text: t('نحاس', 'Copper') },
      ],
      a: t('رموزها الكيميائية من أسمائها اللاتينية (Au, Fe, Sn, Cu)', 'Chemical symbols from Latin names (Au, Fe, Sn, Cu)'),
    },
  ],
)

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
    {
      points: 200,
      a: t('كريستيانو رونالدو', 'Cristiano Ronaldo'),
      clues: [t('ولدت على جزيرة في المحيط الأطلسي', 'I was born on an island in the Atlantic'), t('لعبت في أربعة دوريات مختلفة', 'I have played in four different leagues'), t('احتفالي يقلده الملايين', 'Millions copy my goal celebration')],
    },
    {
      points: 200,
      a: t('كليوباترا', 'Cleopatra'),
      clues: [t('لم أكن مصرية الأصل رغم أنني حكمت مصر', 'I ruled Egypt but was not Egyptian by blood'), t('أحببت قائدين رومانيين', 'I loved two Roman generals'), t('تقول الأسطورة إن أفعى أنهت حياتي', 'Legend says a snake ended my life')],
    },
    {
      points: 200,
      a: t('ابن بطوطة', 'Ibn Battuta'),
      clues: [t('خرجت للحج ولم أعد إلا بعد ٢٤ عامًا', 'I left for Hajj and came home 24 years later'), t('سافرت أبعد من ماركو بولو', 'I travelled farther than Marco Polo'), t('مطار مدينتي طنجة يحمل اسمي', 'The airport of my city, Tangier, bears my name')],
    },
    {
      points: 400,
      a: t('أم كلثوم', 'Umm Kulthum'),
      clues: [t('بدأت الغناء متنكرة في زي صبي', 'I started singing dressed as a boy'), t('حفلاتي الشهرية كانت توقف الشوارع العربية', 'My monthly concerts emptied Arab streets'), t('أغنياتي تتجاوز الساعة أحيانًا', 'Some of my songs last over an hour')],
    },
    {
      points: 400,
      a: t('نيكولا تسلا', 'Nikola Tesla'),
      clues: [t('خسرت «حرب التيارات» إعلاميًا لكني فزت علميًا', 'I lost the "war of the currents" in the press but won it in science'), t('كنت أحب الحمام أكثر من البشر', 'I preferred pigeons to people'), t('شركة سيارات كهربائية تحمل اسمي', 'An electric car company carries my name')],
    },
    {
      points: 400,
      a: t('زها حديد', 'Zaha Hadid'),
      clues: [t('ولدت في بغداد', 'I was born in Baghdad'), t('أول امرأة تفوز بجائزة بريتزكر', 'First woman to win the Pritzker Prize'), t('صممت مركز حيدر علييف في باكو', 'I designed the Heydar Aliyev Center in Baku')],
    },
    {
      points: 600,
      a: t('الجزري', 'Al-Jazari'),
      clues: [t('عملت لدى الأرتقيين في ديار بكر', 'I served the Artuqid court in Diyarbakır'), t('صممت ساعة على شكل فيل', 'I designed a clock shaped like an elephant'), t('يلقبونني «أبو الروبوتات»', 'Some call me the father of robotics')],
    },
    {
      points: 600,
      a: t('فيروز', 'Fairuz'),
      clues: [t('اسمي الحقيقي نهاد حداد', 'My real name is Nouhad Haddad'), t('اشتهرت مع الأخوين رحباني', 'I rose to fame with the Rahbani brothers'), t('صوتي يرافق صباحات العرب', 'My voice is the sound of Arab mornings')],
    },
    {
      points: 600,
      a: t('ابن خلدون', 'Ibn Khaldun'),
      clues: [t('ولدت في تونس', 'I was born in Tunis'), t('قابلت تيمورلنك عند أسوار دمشق', 'I met Timur outside the walls of Damascus'), t('مقدمتي تُعد أساس علم الاجتماع', 'My Muqaddimah founded sociology')],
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
    { points: 200, q: t('كم عظمة لدى المولود الجديد تقريبًا؟ (البالغ لديه ٢٠٦)', 'Roughly how many bones does a newborn baby have? (adults have 206)'), a: t('نحو ٣٠٠', 'About 300') },
    { points: 200, q: t('كم دولة عضو في الأمم المتحدة؟', 'How many member states does the UN have?'), a: t('١٩٣', '193') },
    { points: 400, q: t('كم لغة يتحدث بها البشر اليوم تقريبًا؟', 'Roughly how many languages are spoken in the world today?'), a: t('نحو ٧٠٠٠', 'About 7,000') },
    { points: 400, q: t('في أي عام أُرسل أول بريد إلكتروني؟', 'In what year was the first email sent?'), a: t('١٩٧١', '1971') },
    { points: 400, q: t('كم يبلغ طول سور الصين العظيم بكل فروعه بالكيلومتر؟', 'How long is the Great Wall of China with all its branches, in km?'), a: t('نحو ٢١١٩٦ كم', 'About 21,196 km') },
    { points: 600, q: t('كم مرة ينبض قلب الإنسان في اليوم تقريبًا؟', 'Roughly how many times does a human heart beat in a day?'), a: t('نحو ١٠٠ ألف', 'About 100,000') },
    { points: 600, q: t('كم لترًا من الماء يحتاج إنتاج كيلو واحد من لحم البقر تقريبًا؟', 'Roughly how many litres of water does it take to produce 1 kg of beef?'), a: t('نحو ١٥ ألف لتر', 'About 15,000 litres') },
    { points: 600, q: t('بكم كيلومتر في الثانية تدور الأرض حول الشمس؟', 'How fast does Earth orbit the Sun, in km per second?'), a: t('نحو ٣٠ كم/ث', 'About 30 km/s') },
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
    blurb: t('الترتيب كاملًا أو لا نقاط', 'All in the right order, or no points'),
  },
  [
    {
      points: 200,
      q: t('رتّب حسب سنة التأسيس، من الأقدم', 'Order by founding year, oldest first'),
      a: t('أمازون ١٩٩٤، جوجل ١٩٩٨، فيسبوك ٢٠٠٤، يوتيوب ٢٠٠٥', 'Amazon 1994, Google 1998, Facebook 2004, YouTube 2005'),
      options: [t('أمازون', 'Amazon'), t('جوجل', 'Google'), t('فيسبوك', 'Facebook'), t('يوتيوب', 'YouTube')],
    },
    {
      points: 200,
      q: t('رتّب الاختراعات من الأقدم', 'Order these inventions, oldest first'),
      a: t('المطبعة، التلسكوب، المحرك البخاري، الهاتف', 'Printing press, telescope, steam engine, telephone'),
      options: [t('المطبعة', 'Printing press'), t('التلسكوب', 'Telescope'), t('المحرك البخاري', 'Steam engine'), t('الهاتف', 'Telephone')],
    },
    {
      points: 200,
      q: t('رتّب الكواكب من الأكبر حجمًا', 'Order these planets, largest first'),
      a: t('المشتري، زحل، أورانوس، نبتون', 'Jupiter, Saturn, Uranus, Neptune'),
      options: [t('المشتري', 'Jupiter'), t('زحل', 'Saturn'), t('أورانوس', 'Uranus'), t('نبتون', 'Neptune')],
    },
    {
      points: 400,
      q: t('رتّب المباني من الأطول', 'Order these buildings, tallest first'),
      a: t('برج خليفة، ميرديكا ١١٨، برج شنغهاي، برج ساعة مكة', 'Burj Khalifa, Merdeka 118, Shanghai Tower, Makkah Clock Tower'),
      options: [t('برج خليفة', 'Burj Khalifa'), t('ميرديكا ١١٨', 'Merdeka 118'), t('برج شنغهاي', 'Shanghai Tower'), t('برج ساعة مكة', 'Makkah Clock Tower')],
    },
    {
      points: 400,
      q: t('رتّب الأشهر الهجرية', 'Put these Hijri months in order'),
      a: t('صفر، جمادى الأولى، شعبان، ذو القعدة', "Safar, Jumada al-Ula, Sha'ban, Dhu al-Qa'dah"),
      options: [t('صفر', 'Safar'), t('جمادى الأولى', 'Jumada al-Ula'), t('شعبان', "Sha'ban"), t('ذو القعدة', "Dhu al-Qa'dah")],
    },
    {
      points: 400,
      q: t('رتّب الدول حسب عدد السكان، من الأكثر', 'Order by population, largest first'),
      a: t('مصر، العراق، السعودية، الإمارات', 'Egypt, Iraq, Saudi Arabia, UAE'),
      options: [t('مصر', 'Egypt'), t('العراق', 'Iraq'), t('السعودية', 'Saudi Arabia'), t('الإمارات', 'UAE')],
    },
    {
      points: 600,
      q: t('رتّب حسب المسافة الجوية من الرياض، الأقرب أولًا', 'Order by flying distance from Riyadh, nearest first'),
      a: t('الدوحة، الكويت، دبي، مسقط', 'Doha, Kuwait City, Dubai, Muscat'),
      options: [t('الدوحة', 'Doha'), t('الكويت', 'Kuwait City'), t('دبي', 'Dubai'), t('مسقط', 'Muscat')],
    },
    {
      points: 600,
      q: t('رتّب الدول (الخلافات) من الأقدم', 'Order these dynasties, oldest first'),
      a: t('الأموية، العباسية، الفاطمية، العثمانية', 'Umayyad, Abbasid, Fatimid, Ottoman'),
      options: [t('الأموية', 'Umayyad'), t('العباسية', 'Abbasid'), t('الفاطمية', 'Fatimid'), t('العثمانية', 'Ottoman')],
    },
    {
      points: 600,
      q: t('رتّب المحيطات من الأكبر', 'Order the oceans, largest first'),
      a: t('الهادئ، الأطلسي، الهندي، الجنوبي', 'Pacific, Atlantic, Indian, Southern'),
      options: [t('الهادئ', 'Pacific'), t('الأطلسي', 'Atlantic'), t('الهندي', 'Indian'), t('الجنوبي', 'Southern')],
    },
  ],
)
