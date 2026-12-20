import { pack } from './helpers'

/*
 * Classic Q&A categories. Difficulty follows CONTENT_GUIDE.md:
 * 200 ≈ two in three groups get it after a little thought,
 * 400 ≈ one in three (needs specific knowledge),
 * 600 ≈ one in six (a stumper, but fair and satisfying when revealed).
 */

export const general = pack(
  {
    id: 'general',
    group: 'general',
    hue: 45,
    glyph: '💡',
    name: { ar: 'معلومات عامة', en: 'General knowledge' },
    blurb: { ar: 'حقائق تبدو خاطئة لكنها صحيحة', en: 'Facts that sound wrong but are true' },
  },
  [
    [200, 'وجد علماء الآثار جرارًا منه عمرها ٣٠٠٠ سنة في مقابر الفراعنة وما زال صالحًا للأكل. ما هو؟', 'Archaeologists found 3,000-year-old jars of it in Egyptian tombs, still edible. What food is it?', 'العسل', 'Honey'],
    [200, 'فرو الدب القطبي شفاف وليس أبيض. فما لون جلده تحته؟', "A polar bear's fur is actually transparent. What colour is the skin underneath?", 'أسود', 'Black'],
    [200, 'عطارد أقرب الكواكب إلى الشمس، لكنه ليس الأشد حرارة. أي كوكب هو الأشد حرارة؟', "Mercury is closest to the Sun, but it isn't the hottest planet. Which is?", 'الزهرة', 'Venus'],
    [400, 'أي دولة فيها أهرامات أكثر من مصر؟', 'Which country has more pyramids than Egypt?', 'السودان (أكثر من ٢٠٠ هرم)', 'Sudan (over 200)'],
    [400, 'كرة القدم الكلاسيكية بالأبيض والأسود مصنوعة من خماسيات وسداسيات. كم قطعة إجمالًا؟', 'The classic black-and-white football is stitched from pentagons and hexagons. How many panels in total?', '٣٢ قطعة (١٢ خماسية و٢٠ سداسية)', '32 (12 pentagons, 20 hexagons)'],
    [400, 'لعبة الشطرنج وصلت للعرب من بلاد فارس، لكن أين نشأت أصلًا؟', 'Chess reached the Arabs through Persia, but where was it first invented?', 'الهند', 'India'],
    [600, 'أي دولة تملك أكبر عدد من المناطق الزمنية في العالم (١٢ منطقة)؟', 'Which country covers the most time zones in the world (12)?', 'فرنسا (بفضل أقاليمها فيما وراء البحار)', 'France (thanks to its overseas territories)'],
    [600, 'الحيوان الوطني الرسمي لاسكتلندا حيوان خيالي. ما هو؟', "Scotland's official national animal doesn't exist. What is it?", 'وحيد القرن الأسطوري (اليونيكورن)', 'The unicorn'],
    [600, 'فاكهة الكيوي كان اسمها التجاري القديم «عنب الثعلب ال...»؟ أكمل باسم دولة.', 'Kiwifruit used to be sold as the "_____ gooseberry". Which country fills the gap?', 'الصيني (Chinese gooseberry)', 'Chinese'],
  ],
)

export const geography = pack(
  {
    id: 'geography',
    group: 'world',
    hue: 165,
    glyph: '🗺️',
    name: { ar: 'جغرافيا', en: 'Geography' },
    blurb: { ar: 'أبعد من العواصم', en: 'Beyond the capitals' },
  },
  [
    [200, 'ما أكبر دولة في أفريقيا من حيث المساحة؟', 'What is the largest country in Africa by area?', 'الجزائر', 'Algeria'],
    [200, 'أطول حدود برية بين دولتين في العالم تفصل بين أي بلدين؟', 'The longest land border in the world runs between which two countries?', 'كندا والولايات المتحدة', 'Canada and the USA'],
    [200, 'بغداد تقع على ضفاف أي نهر؟', 'Baghdad sits on the banks of which river?', 'دجلة', 'The Tigris'],
    [400, 'نهر الدانوب يمر بعدد من الدول أكثر من أي نهر آخر. كم دولة؟ (تقبل ±١)', 'The Danube flows through more countries than any other river. How many? (±1 accepted)', '١٠ دول', '10'],
    [400, 'البرازيل تملك أكبر جزء من غابات الأمازون. أي دولة تأتي ثانيًا؟', 'Brazil has most of the Amazon rainforest. Which country has the second-largest share?', 'البيرو', 'Peru'],
    [400, 'أي دولة أفريقية كانت تُعرف قديمًا باسم «الحبشة»؟', 'Which African country used to be called Abyssinia?', 'إثيوبيا', 'Ethiopia'],
    [600, 'دولة حبيسة بلا أي ساحل، ومع ذلك تملك قوة بحرية تتدرب في بحيرة. ما هي؟', 'A landlocked country that still keeps a navy, training on a lake. Which one?', 'بوليفيا (بحيرة تيتيكاكا)', 'Bolivia (Lake Titicaca)'],
    [600, 'أعلى عاصمة في العالم (مقر الحكومة) على ارتفاع ٣٦٠٠ متر تقريبًا. ما هي؟', 'The highest capital city in the world (seat of government), about 3,600 m up. Which?', 'لاباز، بوليفيا', 'La Paz, Bolivia'],
    [600, 'أي دولة عربية تطل على المحيط الأطلسي والبحر الأبيض المتوسط معًا؟', 'Which Arab country has coastlines on both the Atlantic and the Mediterranean?', 'المغرب', 'Morocco'],
  ],
)

export const football = pack(
  {
    id: 'football',
    group: 'sport',
    hue: 120,
    glyph: '⚽',
    name: { ar: 'كرة القدم', en: 'Football' },
    blurb: { ar: 'للمتابعين الحقيقيين', en: 'For proper fans' },
  },
  [
    [200, 'المنتخب الوحيد الذي شارك في كل نسخ كأس العالم. من هو؟', 'The only national team to play at every World Cup. Who?', 'البرازيل', 'Brazil'],
    [200, 'أي نادٍ فاز بدوري أبطال أوروبا أكثر من أي نادٍ آخر؟', 'Which club has won the Champions League more than any other?', 'ريال مدريد', 'Real Madrid'],
    [200, 'في مونديال ٢٠٢٢، أي منتخب هزم الأرجنتين (البطل لاحقًا) في أول مباراة لها؟', 'At the 2022 World Cup, who beat eventual champions Argentina in their first match?', 'السعودية (٢–١)', 'Saudi Arabia (2–1)'],
    [400, 'الهداف التاريخي لكأس العالم بـ١٦ هدفًا. من هو؟', "The World Cup's all-time top scorer with 16 goals. Who?", 'ميروسلاف كلوزه', 'Miroslav Klose'],
    [400, 'أول منتخب عربي وأفريقي يبلغ نصف نهائي كأس العالم. من هو وفي أي عام؟', 'The first Arab and African team to reach a World Cup semi-final. Who, and when?', 'المغرب، ٢٠٢٢', 'Morocco, 2022'],
    [400, 'في أي عام شاركت السعودية لأول مرة في كأس العالم؟', 'In what year did Saudi Arabia first play at a World Cup?', '١٩٩٤ (أمريكا)', '1994 (USA)'],
    [600, 'أي منتخب فاز بأول كأس آسيا في التاريخ عام ١٩٥٦؟', 'Who won the very first Asian Cup in 1956?', 'كوريا الجنوبية', 'South Korea'],
    [600, 'الحارس الوحيد في التاريخ الذي فاز بالكرة الذهبية. من هو؟', "The only goalkeeper ever to win the Ballon d'Or. Who?", 'ليف ياشين (١٩٦٣)', 'Lev Yashin (1963)'],
    [600, 'هدف سعيد العويران الأسطوري من منتصف الملعب في مونديال ١٩٩٤ كان ضد أي منتخب؟', "Saeed Al-Owairan's legendary solo goal at USA '94 was scored against which team?", 'بلجيكا', 'Belgium'],
  ],
)

export const science = pack(
  {
    id: 'science',
    group: 'science',
    hue: 200,
    glyph: '🔬',
    name: { ar: 'علوم', en: 'Science' },
    blurb: { ar: 'من الذرة إلى المجرة', en: 'From atoms to galaxies' },
  },
  [
    [200, 'أي كوكب يدور على جنبه وكأنه يتدحرج حول الشمس؟', 'Which planet spins on its side, as if rolling around the Sun?', 'أورانوس', 'Uranus'],
    [200, 'جلدك يصنع هذا الفيتامين عندما تتعرض للشمس. ما هو؟', 'Your skin makes this vitamin when sunlight hits it. Which one?', 'فيتامين د', 'Vitamin D'],
    [200, 'ما العنصر الذي يشكل معظم كتلة الشمس؟', 'Which element makes up most of the Sun?', 'الهيدروجين', 'Hydrogen'],
    [400, 'ما أصلب مادة في جسم الإنسان؟', 'What is the hardest substance in the human body?', 'مينا الأسنان', 'Tooth enamel'],
    [400, 'العضو الداخلي الوحيد الذي يستطيع أن ينمو من جديد حتى لو أُزيل معظمه. ما هو؟', 'The only internal organ that can regrow even after most of it is removed. Which?', 'الكبد', 'The liver'],
    [400, 'ما أكثر فصيلة دم شيوعًا في العالم؟', 'What is the most common blood type in the world?', 'O موجب', 'O positive'],
    [600, 'حرفان إنجليزيان لا يظهران في رمز أي عنصر في الجدول الدوري. ما هما؟', 'Two letters of the English alphabet appear in no element symbol on the periodic table. Which two?', 'J و Q', 'J and Q'],
    [600, 'عالم عربي من البصرة يُعد مؤسس علم البصريات الحديث ومؤلف «كتاب المناظر». من هو؟', 'An Arab scholar from Basra, called the father of modern optics, wrote the "Book of Optics". Who?', 'ابن الهيثم', 'Ibn al-Haytham'],
    [600, 'الموز مشع قليلًا بسبب نظير لأي عنصر؟', 'Bananas are slightly radioactive because of an isotope of which element?', 'البوتاسيوم', 'Potassium'],
  ],
)

export const history = pack(
  {
    id: 'history',
    group: 'general',
    hue: 30,
    glyph: '🏛️',
    name: { ar: 'تاريخ', en: 'History' },
    blurb: { ar: 'حضارات ومعارك', en: 'Empires and turning points' },
  },
  [
    [200, 'من عجائب الدنيا السبع القديمة، واحدة فقط ما زالت قائمة. ما هي؟', 'Only one of the Seven Wonders of the Ancient World still stands. Which?', 'الهرم الأكبر في الجيزة', 'The Great Pyramid of Giza'],
    [200, 'ما عاصمة الدولة الأموية؟', 'What was the capital of the Umayyad Caliphate?', 'دمشق', 'Damascus'],
    [200, 'إسطنبول كان اسمها «القسطنطينية». وقبل ذلك؟', 'Istanbul was Constantinople. What was it called before that?', 'بيزنطة', 'Byzantium'],
    [400, 'أي حضارة بنت مدينة ماتشو بيتشو في جبال الأنديز؟', 'Which civilisation built Machu Picchu in the Andes?', 'الإنكا', 'The Inca'],
    [400, 'حجر رشيد مكتوب بثلاث كتابات. أيها ساعد العلماء على فك رموز الهيروغليفية؟', 'The Rosetta Stone has three scripts. Which one let scholars crack hieroglyphs?', 'اليونانية القديمة', 'Ancient Greek'],
    [400, 'أول دولة في العالم منحت المرأة حق التصويت في الانتخابات الوطنية (١٨٩٣)؟', 'The first country to give women the vote in national elections (1893)?', 'نيوزيلندا', 'New Zealand'],
    [600, '«حرب المئة عام» بين إنجلترا وفرنسا استمرت فعليًا كم سنة؟ (تقبل ±٥)', "The Hundred Years' War between England and France actually lasted how many years? (±5)", '١١٦ سنة', '116 years'],
    [600, 'السلطان المملوكي الذي هزم المغول في معركة عين جالوت عام ١٢٦٠. من هو؟', 'The Mamluk sultan who defeated the Mongols at Ain Jalut in 1260. Who?', 'سيف الدين قطز', 'Qutuz'],
    [600, 'أقصر حرب في التاريخ استمرت ٣٨ دقيقة تقريبًا (١٨٩٦). بين بريطانيا وأي سلطنة؟', 'The shortest war in history lasted about 38 minutes (1896). Britain against which sultanate?', 'زنجبار', 'Zanzibar'],
  ],
)

export const gulf = pack(
  {
    id: 'gulf',
    group: 'gulf',
    hue: 35,
    glyph: '🐪',
    name: { ar: 'الخليج', en: 'The Gulf' },
    blurb: { ar: 'تراث وتاريخ وعادات', en: 'Heritage, history, customs' },
  },
  [
    [200, 'الطبق الوطني في الكويت والبحرين وقطر: أرز وبهارات ولحم أو دجاج. ما اسمه؟', 'National dish of Kuwait, Bahrain and Qatar: spiced rice with meat or chicken. Name it.', 'المكبوس (المجبوس)', 'Machboos'],
    [200, 'العباءة الرجالية الفاخرة التي تُلبس فوق الثوب في المناسبات. ما اسمها؟', 'The fine cloak men wear over the thobe on formal occasions. What is it called?', 'البشت', 'Bisht'],
    [200, 'في أي يوم وشهر تحتفل الإمارات بيومها الوطني؟', 'On what day and month is UAE National Day?', '٢ ديسمبر', '2 December'],
    [400, 'عاصمة الدولة السعودية الأولى، وتراثها اليوم على قائمة اليونسكو. ما هي؟', 'Capital of the First Saudi State, now a UNESCO site. Which?', 'الدرعية (حي الطريف)', 'Diriyah (At-Turaif)'],
    [400, 'المغني الذي يرفع الصوت بالأهازيج على سفينة الغوص ليشجع البحارة. ماذا يسمى؟', 'The singer on a pearl-diving boat who leads the sailors in song. What is he called?', 'النهّام', 'Al-Nahham'],
    [400, 'قبل ١٩٧١، ماذا كانت تسمى الإمارات المتصالحة التي أصبحت دولة الإمارات؟', 'Before 1971, what were the emirates that became the UAE called in English?', 'الساحل المتصالح (Trucial States)', 'The Trucial States'],
    [600, 'كم عدد الرؤوس المسننة في علم قطر؟', 'How many points are on the serrated edge of the Qatari flag?', 'تسعة', 'Nine'],
    [600, 'من بين الدول المطلة على الخليج العربي، أيها تملك أقصر ساحل عليه؟', 'Of all countries on the Gulf, which has the shortest Gulf coastline?', 'العراق', 'Iraq'],
    [600, 'ما معنى اسم «البحرين» بحسب أشهر التفسيرات؟', 'What does the name "Bahrain" literally mean?', 'بحران (ماء عذب ومالح)', 'Two seas (fresh and salt water)'],
  ],
)

export const movies = pack(
  {
    id: 'movies',
    group: 'screen',
    hue: 350,
    glyph: '🎬',
    name: { ar: 'أفلام', en: 'Movies' },
    blurb: { ar: 'من هوليوود إلى السينما العربية', en: 'Hollywood to Arab cinema' },
  },
  [
    [200, 'عبارة سواحلية تعني «لا تقلق» اشتهرت في أغنية من «الأسد الملك». ما هي؟', 'A Swahili phrase meaning "no worries", made famous by a Lion King song. What is it?', 'هاكونا ماتاتا', 'Hakuna Matata'],
    [200, 'فيلم بيكسار عن صبي يدخل عالم الأموات في «يوم الموتى» المكسيكي. ما اسمه؟', "Pixar film about a boy who enters the Land of the Dead on Mexico's Day of the Dead.", 'كوكو', 'Coco'],
    [200, 'جملة «سأعود» الشهيرة قالها شوارزنيجر في أي سلسلة؟', 'Schwarzenegger\'s famous "I\'ll be back" comes from which film series?', 'المدمر (ذا ترميناتور)', 'The Terminator'],
    [400, 'في فيلم «إنسبشن»، ما الشيء الذي يدور ليعرف كوب إن كان في حلم؟', 'In Inception, what object does Cobb spin to check if he is dreaming?', 'خذروف (نحلة دوارة)', 'A spinning top'],
    [400, 'الممثل المصري الذي رُشح للأوسكار عن «لورنس العرب». من هو؟', 'The Egyptian actor Oscar-nominated for Lawrence of Arabia. Who?', 'عمر الشريف', 'Omar Sharif'],
    [400, 'في «البريق» لستانلي كوبريك، ما اسم الفندق المسكون؟', "In Kubrick's The Shining, what is the haunted hotel called?", 'فندق أوفرلوك', 'The Overlook Hotel'],
    [600, 'أول فيلم غير ناطق بالإنجليزية يفوز بأوسكار أفضل فيلم (٢٠٢٠). ما هو؟', 'The first non-English-language film to win Best Picture (2020). Which?', 'طفيلي (Parasite)', 'Parasite'],
    [600, 'فيلم أردني عن صبي بدوي في الصحراء رُشح للأوسكار عام ٢٠١٦. ما اسمه؟', 'Jordanian film about a Bedouin boy in the desert, Oscar-nominated in 2016. Its title?', 'ذيب', 'Theeb'],
    [600, 'ما اسم حيوان الكسلان في سلسلة «العصر الجليدي»؟', 'What is the sloth called in the Ice Age films?', 'سيد', 'Sid'],
  ],
)

export const animals = pack(
  {
    id: 'animals',
    group: 'science',
    hue: 95,
    glyph: '🦒',
    name: { ar: 'عالم الحيوان', en: 'Animal kingdom' },
    blurb: { ar: 'أغرب مما تتخيل', en: 'Stranger than you think' },
  },
  [
    [200, 'هذا الطائر يولد رماديًا ويصبح ورديًا بسبب طعامه. ما هو؟', 'This bird is born grey and turns pink because of what it eats. Which?', 'الفلامنغو (النحام)', 'The flamingo'],
    [200, 'الطائر الوحيد القادر على الطيران إلى الخلف. ما هو؟', 'The only bird that can fly backwards. Which?', 'الطائر الطنان', 'The hummingbird'],
    [200, 'سنام الجمل لا يخزن الماء. ماذا يخزن؟', "A camel's hump doesn't store water. What does it store?", 'الدهون', 'Fat'],
    [400, 'كم قلبًا للأخطبوط؟', 'How many hearts does an octopus have?', 'ثلاثة', 'Three'],
    [400, 'أي حيوان ثديي لديه أطول فترة حمل (حوالي ٢٢ شهرًا)؟', 'Which mammal has the longest pregnancy (about 22 months)?', 'الفيل', 'The elephant'],
    [400, 'أسرع حيوان على وجه الأرض يتجاوز ٣٠٠ كم/ساعة عند الانقضاض. ما هو؟', 'The fastest animal on Earth, over 300 km/h in a dive. What is it?', 'صقر الشاهين', 'The peregrine falcon'],
    [600, 'حيوان بصماته تشبه بصمات الإنسان لدرجة قد تخدع المحققين. ما هو؟', 'Its fingerprints are so like ours they could fool a crime lab. Which animal?', 'الكوالا', 'The koala'],
    [600, 'ثديي يبيض، وللذكر منه شوكة سامة في قدمه. ما هو؟', 'A mammal that lays eggs, and the male has a venomous spur. What is it?', 'خلد الماء (البلاتيبوس)', 'The platypus'],
    [600, 'كم حجرة في معدة الجمل؟', "How many compartments are in a camel's stomach?", 'ثلاث', 'Three'],
  ],
)

export const space = pack(
  {
    id: 'space',
    group: 'science',
    hue: 240,
    glyph: '🚀',
    name: { ar: 'الفضاء', en: 'Space' },
    blurb: { ar: 'كواكب ورحلات', en: 'Planets and missions' },
  },
  [
    [200, 'أي كوكب لديه أكبر عدد من الأقمار المعروفة؟', 'Which planet has the most known moons?', 'زحل', 'Saturn'],
    [200, 'ماذا يوجد في قلب مجرة درب التبانة؟', 'What sits at the centre of the Milky Way?', 'ثقب أسود هائل', 'A supermassive black hole'],
    [200, 'ما اسم المسبار الإماراتي الذي وصل إلى المريخ عام ٢٠٢١؟', 'What is the name of the UAE probe that reached Mars in 2021?', 'مسبار الأمل', 'Hope'],
    [400, 'كم دقيقة يستغرق ضوء الشمس ليصل إلى الأرض تقريبًا؟', 'Roughly how many minutes does sunlight take to reach Earth?', '٨ دقائق', '8 minutes'],
    [400, 'أول رائد فضاء عربي ومسلم (١٩٨٥). من هو؟', 'The first Arab and Muslim in space (1985). Who?', 'الأمير سلطان بن سلمان', 'Prince Sultan bin Salman'],
    [400, 'ما أعلى جبل معروف في المجموعة الشمسية؟', 'What is the tallest known mountain in the Solar System?', 'أوليمبوس مونز على المريخ', 'Olympus Mons, on Mars'],
    [600, 'أول رائد فضاء عربي يمشي في الفضاء (٢٠٢٣). من هو؟', 'The first Arab astronaut to do a spacewalk (2023). Who?', 'سلطان النيادي', 'Sultan Al Neyadi'],
    [600, 'أبعد جسم صنعه الإنسان عن الأرض. ما هو؟', 'The farthest human-made object from Earth. What is it?', 'المسبار فوياجر ١', 'Voyager 1'],
    [600, 'يوم واحد على هذا الكوكب أطول من سنته. أي كوكب؟', 'A day on this planet is longer than its year. Which?', 'الزهرة', 'Venus'],
  ],
)

export const food = pack(
  {
    id: 'food',
    group: 'general',
    hue: 20,
    glyph: '🍲',
    name: { ar: 'أكل ومطابخ', en: 'Food' },
    blurb: { ar: 'أصول الأطباق وأسرارها', en: 'Where dishes really come from' },
  },
  [
    [200, 'الفاكهة الوحيدة التي بذورها على سطحها الخارجي. ما هي؟', 'The only fruit that wears its seeds on the outside. Which?', 'الفراولة', 'The strawberry'],
    [200, 'الطحينة تصنع من أي بذور؟', 'Tahini is made from which seeds?', 'السمسم', 'Sesame'],
    [200, 'صلصة البيستو الإيطالية: ريحان وزيت وجبن، وأي مكسرات؟', 'Italian pesto: basil, oil, cheese, and which nut?', 'الصنوبر', 'Pine nuts'],
    [400, 'أي دولة هي أكبر منتج للتمور في العالم؟', 'Which country produces the most dates in the world?', 'مصر', 'Egypt'],
    [400, 'أغلى توابل العالم، تُقطف خيوطها من الزهرة يدويًا. ما هي؟', "The world's most expensive spice, hand-picked threads from a flower. What is it?", 'الزعفران', 'Saffron'],
    [400, 'البيتزا الحديثة ولدت في أي مدينة إيطالية؟', 'Modern pizza was born in which Italian city?', 'نابولي', 'Naples'],
    [600, 'الكرواسون الفرنسي أصله مخبوز من أي دولة؟', 'The French croissant descends from a pastry from which country?', 'النمسا (الكيبفرل)', 'Austria (the kipferl)'],
    [600, 'معظم «الواسابي» في مطاعم السوشي خارج اليابان ليس واسابي حقيقيًا. ما هو غالبًا؟', 'Most "wasabi" served outside Japan isn\'t real wasabi. What is it usually?', 'فجل حار ملوّن (هورسرادش)', 'Dyed horseradish'],
    [600, 'أي دولة يشرب سكانها أكبر كمية قهوة للفرد في العالم؟', 'Which country drinks the most coffee per person?', 'فنلندا', 'Finland'],
  ],
)

export const anime = pack(
  {
    id: 'anime',
    group: 'screen',
    hue: 300,
    glyph: '🍥',
    name: { ar: 'أنمي', en: 'Anime' },
    blurb: { ar: 'من سبيستون إلى اليوم', en: 'From Spacetoon to today' },
  },
  [
    [200, 'ما اسم «كابتن ماجد» في النسخة اليابانية الأصلية؟', 'What is "Captain Majed" called in the original Japanese series?', 'كابتن تسوباسا (تسوباسا أوزورا)', 'Captain Tsubasa (Tsubasa Ozora)'],
    [200, 'ماذا يحلم لوفي في «ون بيس» أن يصبح؟', 'In One Piece, what does Luffy dream of becoming?', 'ملك القراصنة', 'King of the Pirates'],
    [200, 'أنمي يعيش فيه البشر خلف أسوار عملاقة خوفًا من العمالقة. ما اسمه؟', 'Anime where humanity hides behind giant walls from man-eating giants.', 'هجوم العمالقة', 'Attack on Titan'],
    [400, 'من أي عرق فضائي ينحدر غوكو في «دراغون بول»؟', 'Which alien race does Goku come from in Dragon Ball?', 'السايان', 'Saiyan'],
    [400, 'ما الاسم الحقيقي للمحقق كونان قبل أن يصغر؟', 'What is Detective Conan\'s real name before he was shrunk?', 'شينيتشي كودو', 'Shinichi Kudo'],
    [400, 'الاستوديو الذي أنتج «المخطوفة» و«جاري توتورو». ما اسمه؟', 'The studio behind Spirited Away and My Neighbor Totoro.', 'استوديو جيبلي', 'Studio Ghibli'],
    [600, 'مؤلف مانغا «ون بيس». من هو؟', 'Who created the One Piece manga?', 'إيتشيرو أودا', 'Eiichiro Oda'],
    [600, 'ما اسم بلدة آش الأصلية في بوكيمون؟', "What is Ash's hometown in Pokémon?", 'بلدة باليت', 'Pallet Town'],
    [600, 'ما اسم عائلة «لايت» صاحب مذكرة الموت؟', 'What is the family name of Light, owner of the Death Note?', 'ياغامي', 'Yagami'],
  ],
)

export const cars = pack(
  {
    id: 'cars',
    group: 'sport',
    hue: 5,
    glyph: '🏎️',
    name: { ar: 'سيارات', en: 'Cars' },
    blurb: { ar: 'شعارات وأسرار الشركات', en: 'Badges and brand secrets' },
  },
  [
    [200, 'الشركة المصنعة للاندكروزر. ما هي؟', 'Which company makes the Land Cruiser?', 'تويوتا', 'Toyota'],
    [200, 'حصان يقف على قائمتيه الخلفيتين شعار أي شركة؟', 'A horse rearing on its hind legs is whose badge?', 'فيراري', 'Ferrari'],
    [200, 'ثور هائج على شعار أي سيارة إيطالية؟', 'A charging bull is the badge of which Italian carmaker?', 'لامبورغيني', 'Lamborghini'],
    [400, 'حلقات أودي الأربع ترمز إلى ماذا؟', "What do Audi's four rings stand for?", 'أربع شركات اندمجت (أوتو يونيون)', 'Four merged companies (Auto Union)'],
    [400, 'شعار مازيراتي (الرمح الثلاثي) مأخوذ من نافورة في أي مدينة؟', "Maserati's trident comes from a fountain in which city?", 'بولونيا (نافورة نبتون)', 'Bologna (Neptune Fountain)'],
    [400, 'لامبورغيني وبنتلي وبورشه كلها تتبع أي مجموعة؟', 'Lamborghini, Bentley and Porsche all belong to which group?', 'مجموعة فولكس فاغن', 'Volkswagen Group'],
    [600, 'ماذا يعني اختصار BMW؟', 'What does BMW stand for?', 'مصانع محركات بافاريا', 'Bayerische Motoren Werke (Bavarian Motor Works)'],
    [600, 'من أي دولة شركة كوينيجسيج للسيارات الخارقة؟', 'Which country is supercar maker Koenigsegg from?', 'السويد', 'Sweden'],
    [600, 'أول سيارة أُنتجت على خط تجميع متحرك (١٩١٣). ما طرازها؟', 'The first car built on a moving assembly line (1913). Which model?', 'فورد موديل تي', 'Ford Model T'],
  ],
)
