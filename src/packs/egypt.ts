import { pack } from './helpers'

export const egyptMusic = pack(
  {
    id: 'egypt-music',
    group: 'egypt',
    hue: 40,
    glyph: '🎙️',
    name: { ar: 'مزيكا مصرية', en: 'Egyptian music' },
    blurb: { ar: 'من أم كلثوم إلى المهرجانات', en: 'From Umm Kulthum to mahraganat' },
  },
  [
    [200, '«كوكب الشرق» لقب أي مطربة؟', '"Star of the East" is the nickname of which singer?', 'أم كلثوم', 'Umm Kulthum'],
    [200, '«العندليب الأسمر» لقب أي مطرب؟', '"The Dark-Skinned Nightingale" is the nickname of which singer?', 'عبد الحليم حافظ', 'Abdel Halim Hafez'],
    [200, 'مطرب «تملّي معاك» و«نور العين». من هو؟', 'The singer of "Tamally Maak" and "Nour El Ein". Who?', 'عمرو دياب', 'Amr Diab'],
    [200, 'أغنية المهرجانات «بنت الجيران» اشتهرت بصوت مَن؟', 'The mahraganat hit "Bint El Geran" made which singer famous?', 'حسن شاكوش (مع عمر كمال)', 'Hassan Shakosh (with Omar Kamal)'],
    [400, 'أغنية «إنت عمري» لأم كلثوم كانت «لقاء السحاب» مع أي ملحن؟', 'Umm Kulthum\'s "Enta Omri" was the "meeting of the giants" with which composer?', 'محمد عبد الوهاب', 'Mohamed Abdel Wahab'],
    [400, '«الكينج» لقب أي مطرب نوبي الأصل؟', '"The King" is the nickname of which singer of Nubian roots?', 'محمد منير', 'Mohamed Mounir'],
    [400, 'قصيدة «قارئة الفنجان» لنزار قباني غناها مَن؟', 'Nizar Qabbani\'s poem "Qareat Al-Fengan" was sung by whom?', 'عبد الحليم حافظ', 'Abdel Halim Hafez'],
    [400, 'مَن غنّت «ما شربتش من نيلها»؟', 'Who sang "Mashrebtesh Men Nilha"?', 'شيرين عبد الوهاب', 'Sherine Abdel Wahab'],
    [600, 'من لحّن «بلادي بلادي» التي أصبحت النشيد الوطني المصري؟', 'Who composed "Biladi, Biladi", which became Egypt\'s national anthem?', 'سيد درويش', 'Sayed Darwish'],
    [600, 'من كتب قصيدة «الأطلال» التي غنتها أم كلثوم؟', 'Who wrote the poem "Al-Atlal" that Umm Kulthum sang?', 'إبراهيم ناجي', 'Ibrahim Nagi'],
    [600, 'من لحّن «ألف ليلة وليلة» و«سيرة الحب» لأم كلثوم؟', 'Who composed "Alf Leila wa Leila" and "Seerat El Hob" for Umm Kulthum?', 'بليغ حمدي', 'Baligh Hamdi'],
    [600, 'في أي مدينة تُوفي عبد الحليم حافظ عام ١٩٧٧؟', 'In which city did Abdel Halim Hafez die in 1977?', 'لندن', 'London'],
  ],
)

export const egyptScreen = pack(
  {
    id: 'egypt-screen',
    group: 'egypt',
    hue: 20,
    glyph: '🎥',
    name: { ar: 'أفلام ومسلسلات مصرية', en: 'Egyptian film & TV' },
    blurb: { ar: 'نجوم وأفلام ومسلسلات لا تُنسى', en: 'Stars, classics and Ramadan series' },
  },
  [
    [200, '«الزعيم» لقب أي نجم كوميدي؟', '"El Zaeem" (The Leader) is the nickname of which comedy star?', 'عادل إمام', 'Adel Imam'],
    [200, 'مَن جسّد شخصية «اللمبي» في السينما؟', 'Who played the character "El Limby"?', 'محمد سعد', 'Mohamed Saad'],
    [200, 'مسلسل «الكبير أوي» من بطولة مَن؟', 'Who stars in the series "El Kabeer Awy"?', 'أحمد مكي', 'Ahmed Mekky'],
    [200, 'مسرحية عادل إمام وسعيد صالح الشهيرة عن طلاب مشاغبين. ما اسمها؟', 'Adel Imam and Saeed Saleh\'s famous play about unruly students. Its name?', 'مدرسة المشاغبين', 'Madrasat El Moshaghebeen'],
    [400, 'في مسلسل «رأفت الهجان»، في أي دولة كان البطل يتجسس؟', 'In the series "Raafat El Haggan", in which country was the hero spying?', 'إسرائيل', 'Israel'],
    [400, 'في أي فيلم يعود أحمد حلمي من أمريكا إلى مصر بجواز سفر أمريكي؟', 'In which film does Ahmed Helmy return to Egypt from the US with an American passport?', 'عسل إسود', 'Asal Eswed'],
    [400, 'أي مطرب قام ببطولة فيلم «إسماعيلية رايح جاي» (١٩٩٧)؟', 'Which singer starred in "Ismailia Rayeh Gai" (1997)?', 'محمد فؤاد', 'Mohamed Fouad'],
    [400, 'الكرتون الرمضاني الشهير عن طفل نوبي ومعزته «رشيدة». ما اسمه؟', 'The beloved Ramadan cartoon about a Nubian boy and his goat Rashida. Its name?', 'بكّار', 'Bakkar'],
    [600, 'مخرج «باب الحديد» و«المصير»، كرّمه مهرجان كان عن مجمل أعماله عام ١٩٩٧. من هو؟', 'Director of "Cairo Station" and "Destiny", honoured at Cannes for his life\'s work in 1997. Who?', 'يوسف شاهين', 'Youssef Chahine'],
    [600, 'مَن لعب دور الشيخ حسني الكفيف في فيلم «الكيت كات»؟', 'Who played the blind Sheikh Hosny in "El Kit Kat"?', 'محمود عبد العزيز', 'Mahmoud Abdel Aziz'],
    [600, 'من كتب مسلسل «ليالي الحلمية»؟', 'Who wrote the series "Layali El Helmeya"?', 'أسامة أنور عكاشة', 'Osama Anwar Okasha'],
    [600, 'مَن لعب دور «عبد الغفور البرعي» في «لن أعيش في جلباب أبي»؟', 'Who played Abdel Ghafour El Borai in "Lan A\'ish fi Gilbab Abi"?', 'نور الشريف', 'Nour El Sherif'],
  ],
)

export const egyptGeneral = pack(
  {
    id: 'egypt-general',
    group: 'egypt',
    hue: 45,
    glyph: '🏺',
    name: { ar: 'مصر: ثقافة عامة', en: 'Egypt: general knowledge' },
    blurb: { ar: 'تاريخ وجغرافيا ومعالم', en: 'History, places and people' },
  },
  [
    [200, 'السد الضخم الذي بُني على النيل في الستينيات. ما اسمه؟', 'The huge dam built on the Nile in the 1960s. What is it called?', 'السد العالي (في أسوان)', 'The Aswan High Dam'],
    [200, 'الجنيه المصري يساوي ١٠٠ من أي عملة صغيرة؟', 'The Egyptian pound is made up of 100 of what?', 'قرش', 'Piastres'],
    [200, 'أي قناة افتُتحت عام ١٨٦٩ وتصل المتوسط بالبحر الأحمر؟', 'Which canal opened in 1869, linking the Mediterranean and the Red Sea?', 'قناة السويس', 'The Suez Canal'],
    [200, 'سوق خان الخليلي الشهير في أي مدينة؟', 'The famous Khan el-Khalili bazaar is in which city?', 'القاهرة', 'Cairo'],
    [400, 'أول عربي يفوز بجائزة نوبل للآداب (١٩٨٨). من هو؟', 'The first Arab to win the Nobel Prize in Literature (1988). Who?', 'نجيب محفوظ', 'Naguib Mahfouz'],
    [400, 'الفرعون الشاب الذي اكتشف هوارد كارتر مقبرته شبه سليمة عام ١٩٢٢. من هو؟', 'The boy pharaoh whose nearly intact tomb Howard Carter found in 1922. Who?', 'توت عنخ آمون', 'Tutankhamun'],
    [400, 'الحجر الذي فكّ رموز الهيروغليفية سُمّي على اسم أي مدينة مصرية؟', 'The stone that unlocked hieroglyphs is named after which Egyptian town?', 'رشيد (حجر رشيد)', 'Rashid (the Rosetta Stone)'],
    [400, 'فاز أحمد زويل بجائزة نوبل عام ١٩٩٩ في أي مجال؟', 'Ahmed Zewail won the 1999 Nobel Prize in which field?', 'الكيمياء', 'Chemistry'],
    [600, 'هرم سقارة المدرّج، أقدم الأهرامات، بُني لأي فرعون؟', 'The Step Pyramid at Saqqara, the oldest pyramid, was built for which pharaoh?', 'زوسر', 'Djoser'],
    [600, 'في أي عام أمّم جمال عبد الناصر قناة السويس؟', 'In which year did Nasser nationalise the Suez Canal?', '١٩٥٦', '1956'],
    [600, 'المنخفض الصحراوي الضخم غرب مصر، ينزل أكثر من ١٣٠ مترًا تحت سطح البحر. ما اسمه؟', 'The vast desert depression in western Egypt, over 130 m below sea level. Its name?', 'منخفض القطارة', 'The Qattara Depression'],
    [600, 'في أي قرية وُلد محمد صلاح؟', 'In which village was Mohamed Salah born?', 'نجريج (محافظة الغربية)', 'Nagrig (Gharbia)'],
  ],
)
