import { pack } from './helpers'

/*
 * More Q&A categories. Difficulty follows CONTENT_GUIDE.md:
 * 200 ≈ two in three groups get it, 400 ≈ one in three, 600 ≈ one in six.
 */

export const capitals = pack(
  {
    id: 'capitals',
    group: 'world',
    hue: 210,
    glyph: '🏛️',
    name: { ar: 'العواصم', en: 'Capitals' },
    blurb: { ar: 'العاصمة… وليست أكبر مدينة دائمًا', en: 'Not always the biggest city' },
  },
  [
    [200, 'ما عاصمة اليابان؟', 'What is the capital of Japan?', 'طوكيو', 'Tokyo'],
    [200, 'ما عاصمة المغرب؟ (ليست الدار البيضاء!)', 'What is the capital of Morocco? (Not Casablanca!)', 'الرباط', 'Rabat'],
    [200, 'ما عاصمة تركيا؟ (ليست إسطنبول!)', 'What is the capital of Turkey? (Not Istanbul!)', 'أنقرة', 'Ankara'],
    [200, 'ما عاصمة البرازيل؟ (ليست ريو دي جانيرو!)', 'What is the capital of Brazil? (Not Rio de Janeiro!)', 'برازيليا', 'Brasília'],
    [200, 'ما عاصمة الهند؟', 'What is the capital of India?', 'نيودلهي', 'New Delhi'],
    [200, 'ما عاصمة كوريا الجنوبية؟', 'What is the capital of South Korea?', 'سيول', 'Seoul'],
    [400, 'ما عاصمة سويسرا؟ (ليست زيورخ ولا جنيف!)', 'What is the capital of Switzerland? (Not Zurich or Geneva!)', 'برن', 'Bern'],
    [400, 'ما عاصمة نيجيريا؟ (ليست لاغوس!)', 'What is the capital of Nigeria? (Not Lagos!)', 'أبوجا', 'Abuja'],
    [400, 'ما عاصمة نيوزيلندا؟ (ليست أوكلاند!)', 'What is the capital of New Zealand? (Not Auckland!)', 'ويلينغتون', 'Wellington'],
    [400, 'ما عاصمة فيتنام؟', 'What is the capital of Vietnam?', 'هانوي', 'Hanoi'],
    [400, 'ما عاصمة باكستان؟ (ليست كراتشي!)', 'What is the capital of Pakistan? (Not Karachi!)', 'إسلام آباد', 'Islamabad'],
    [400, 'أقصى عاصمة دولة مستقلة نحو الشمال في العالم. ما هي؟', 'The northernmost capital of a sovereign country. Which city?', 'ريكيافيك (آيسلندا)', 'Reykjavík (Iceland)'],
    [600, 'ما عاصمة كازاخستان؟', 'What is the capital of Kazakhstan?', 'أستانا', 'Astana'],
    [600, 'ما عاصمة ميانمار (بورما)؟ (ليست يانغون!)', 'What is the capital of Myanmar? (Not Yangon!)', 'نايبيداو', 'Naypyidaw'],
    [600, 'ما العاصمة الرسمية لساحل العاج؟ (ليست أبيدجان!)', 'What is the official capital of Ivory Coast? (Not Abidjan!)', 'ياموسوكرو', 'Yamoussoukro'],
    [600, 'ما العاصمة الرسمية لتنزانيا؟ (ليست دار السلام!)', 'What is the official capital of Tanzania? (Not Dar es Salaam!)', 'دودوما', 'Dodoma'],
    [600, 'دولة لها ثلاث عواصم: تنفيذية وتشريعية وقضائية. ما هي، وما عواصمها؟', 'One country has three capitals: executive, legislative and judicial. Which country, and which cities?', 'جنوب أفريقيا: بريتوريا وكيب تاون وبلومفونتين', 'South Africa: Pretoria, Cape Town and Bloemfontein'],
    [600, 'ما العاصمة الرسمية لسريلانكا؟ (ليست كولومبو!)', 'What is the official capital of Sri Lanka? (Not Colombo!)', 'سري جاياواردنابورا كوتي', 'Sri Jayawardenepura Kotte'],
  ],
)

export const startsWith = pack(
  {
    id: 'starts-with',
    group: 'puzzles',
    hue: 270,
    glyph: '🔤',
    name: { ar: 'كلمة تبدأ بحرف', en: 'Starts with…' },
    blurb: { ar: 'المعنى والحرف الأول… والكلمة عليك', en: 'The meaning and first letter. Find the word' },
  },
  [
    [200, 'كلمة معناها «كبير جدًا» وتبدأ بحرف «ض»', 'A word meaning "very big" that starts with E', 'ضخم', 'Enormous'],
    [200, 'كلمة معناها «مكان استعارة الكتب» وتبدأ بحرف «م»', 'A word meaning "a place to borrow books" that starts with L', 'مكتبة', 'Library'],
    [200, 'كلمة معناها «عكس القديم» وتبدأ بحرف «ح»', 'A word meaning "the opposite of old-fashioned" that starts with M', 'حديث', 'Modern'],
    [200, 'كلمة معناها «من يقود الطائرة» وتبدأ بحرف «ط»', 'A word meaning "the person who flies a plane" that starts with P', 'طيّار', 'Pilot'],
    [200, 'كلمة معناها «في غاية الفرح» وتبدأ بحرف «م»', 'A word meaning "very pleased" that starts with D', 'مبتهج', 'Delighted'],
    [200, 'كلمة معناها «صغير الأسد» وتبدأ بحرف «ش»', 'A word meaning "a young lion" that starts with C', 'شبل', 'Cub'],
    [400, 'كلمة معناها «لا يخاف شيئًا» وتبدأ بحرف «ش»', 'A word meaning "afraid of nothing" that starts with F', 'شجاع', 'Fearless'],
    [400, 'كلمة معناها «يحدث مرة كل عام» وتبدأ بحرف «س»', 'A word meaning "happening once a year" that starts with A', 'سنوي', 'Annual'],
    [400, 'كلمة معناها «كلمة تحمل معنى كلمة أخرى» وتبدأ بحرف «م»', 'A word meaning "a word with the same meaning as another" that starts with S', 'مرادف', 'Synonym'],
    [400, 'كلمة معناها «قديم جدًا من زمن بعيد» وتبدأ بحرف «ع»', 'A word meaning "very old, from long ago" that starts with A', 'عتيق', 'Ancient'],
    [400, 'كلمة معناها «علم دراسة النجوم والكواكب» وتبدأ بحرف «ف»', 'A word meaning "the study of stars and planets" that starts with A', 'الفلك (علم الفلك)', 'Astronomy'],
    [400, 'كلمة معناها «كثير الكلام» وتبدأ بحرف «ث»', 'A word meaning "someone who talks too much" that starts with C', 'ثرثار', 'Chatterbox'],
    [600, 'كلمة معناها «يعمل بيديه الاثنتين بالمهارة نفسها» وتبدأ بحرف «أ»', 'A word meaning "equally skilled with both hands" that starts with A', 'أضبط', 'Ambidextrous'],
    [600, 'كلمة معناها «الخوف من الأماكن الضيقة المغلقة» وتبدأ بحرف «ر»', 'A word meaning "fear of small, enclosed spaces" that starts with C', 'رُهاب الأماكن المغلقة', 'Claustrophobia'],
    [600, 'كلمة معناها «لا يدوم إلا وقتًا قصيرًا» وتبدأ بحرف «ز»', 'A word meaning "lasting a very short time" that starts with E', 'زائل', 'Ephemeral'],
    [600, 'كلمة معناها «صغير الحصان» وتبدأ بحرف «م»', 'A word meaning "a young horse" that starts with F', 'مُهر', 'Foal'],
    [600, 'كلمة معناها «من يمشي وهو نائم» وتبدأ بحرف «س»', 'A word meaning "a person who walks in their sleep" that starts with S', 'سائر نائم (السير أثناء النوم)', 'Sleepwalker (somnambulist)'],
    [600, 'كلمة معناها «صوت الحصان» وتبدأ بحرف «ص»', 'A word meaning "the sound a horse makes" that starts with N', 'صهيل', 'Neigh'],
  ],
)

export const didYouKnow = pack(
  {
    id: 'did-you-know',
    group: 'general',
    hue: 15,
    glyph: '🤯',
    name: { ar: 'هل تعلم؟', en: 'Did you know?' },
    blurb: { ar: 'معلومات غريبة لكنها صحيحة', en: 'Strange but true' },
  },
  [
    [200, 'الطائر الوحيد القادر على الطيران إلى الخلف. ما هو؟', 'The only bird that can fly backwards. Which?', 'الطائر الطنان', 'The hummingbird'],
    [200, 'الحيوان الثديي الوحيد القادر على الطيران الحقيقي. ما هو؟', 'The only mammal capable of true flight. Which?', 'الخفاش', 'The bat'],
    [200, 'علميًا، أيهما من التوت: الفراولة أم الموز؟', 'Scientifically, which one is a berry: the strawberry or the banana?', 'الموز', 'The banana'],
    [200, 'أيهما أثقل: كيلو ريش أم كيلو حديد؟', 'Which is heavier: a kilo of feathers or a kilo of iron?', 'لا أحد، كلاهما كيلو', 'Neither, both weigh a kilo'],
    [200, 'أي كوكب يدور وهو مستلقٍ على جانبه؟', 'Which planet spins lying on its side?', 'أورانوس', 'Uranus'],
    [200, 'حيوان بطيء جدًا يستطيع حبس أنفاسه نحو ٤٠ دقيقة، أكثر من الدلفين. ما هو؟', 'A very slow animal can hold its breath for about 40 minutes, longer than a dolphin. Which?', 'الكسلان', 'The sloth'],
    [400, 'أيهما ظهر على الأرض أولًا: أسماك القرش أم الأشجار؟', 'Which appeared on Earth first: sharks or trees?', 'أسماك القرش', 'Sharks'],
    [400, 'فاكهة تطفو على الماء لأن ربعها تقريبًا هواء. ما هي؟', 'This fruit floats in water because about a quarter of it is air. Which?', 'التفاح', 'The apple'],
    [400, 'أي دولة فيها أكثر من نصف بحيرات العالم؟', 'Which country has more than half of the world\'s lakes?', 'كندا', 'Canada'],
    [400, 'كليوباترا عاشت أقرب زمنيًا إلى: بناء الهرم الأكبر أم هبوط الإنسان على القمر؟', 'Did Cleopatra live closer in time to the building of the Great Pyramid or to the Moon landing?', 'هبوط الإنسان على القمر', 'The Moon landing'],
    [400, 'برج إيفل أطول بنحو ١٥ سم في الصيف. لماذا؟', 'The Eiffel Tower is about 15 cm taller in summer. Why?', 'الحرارة تمدّد الحديد', 'Heat makes the iron expand'],
    [400, 'عضو في الجسم يستطيع أن ينمو من جديد حتى لو أُزيل معظمه. ما هو؟', 'Which organ can grow back even after most of it is removed?', 'الكبد', 'The liver'],
    [600, 'جزء من الجسم بلا أوعية دموية، يأخذ الأكسجين من الهواء مباشرة. ما هو؟', 'Which part of the body has no blood vessels and takes its oxygen straight from the air?', 'قرنية العين', 'The cornea'],
    [600, 'جامعة أكسفورد أقدم من أي إمبراطورية في الأمريكتين؟', 'Oxford University is older than which empire of the Americas?', 'إمبراطورية الأزتك', 'The Aztec Empire'],
    [600, 'الدولة الوحيدة التي علمها ليس مستطيلًا. ما هي؟', 'The only country whose flag is not a rectangle. Which?', 'نيبال', 'Nepal'],
    [600, 'حيوان أسترالي فضلاته على شكل مكعبات. ما هو؟', 'An Australian animal whose droppings are cube-shaped. Which?', 'الومبت', 'The wombat'],
    [600, 'أول دولة استخدمت النقود الورقية قبل أكثر من ألف عام. ما هي؟', 'The first country to use paper money, over a thousand years ago. Which?', 'الصين', 'China'],
    [600, 'خرافة شائعة تقول إن سور الصين العظيم يُرى بالعين المجردة من مكان ما. من أين؟', 'A popular myth says the Great Wall of China can be seen with the naked eye from where?', 'من القمر (وهذا غير صحيح)', 'From the Moon (it can\'t)'],
  ],
)

export const logos = pack(
  {
    id: 'logos',
    group: 'general',
    hue: 330,
    glyph: '🏷️',
    name: { ar: 'خمّن الشعار', en: 'Guess the logo' },
    blurb: { ar: 'نصف الشعار… والماركة عليك', en: 'We describe the logo, you name the brand' },
  },
  [
    [200, 'شعارها تفاحة مقضومة. ما الماركة؟', 'Its logo is an apple with a bite taken out. Which brand?', 'أبل', 'Apple'],
    [200, 'شعارها حرف M أصفر على شكل قوسين. ما الماركة؟', 'Its logo is a yellow M made of two arches. Which brand?', 'ماكدونالدز', "McDonald's"],
    [200, 'شعارها علامة «صح» منحنية. ما الماركة؟', 'Its logo is a curved tick, the "swoosh". Which brand?', 'نايكي', 'Nike'],
    [200, 'شعارها حورية بحر خضراء بذيلين. ما الماركة؟', 'Its logo is a green mermaid with two tails. Which brand?', 'ستاربكس', 'Starbucks'],
    [200, 'شعارها صدفة بحرية صفراء وحمراء. ما الماركة؟', 'Its logo is a yellow and red seashell. Which brand?', 'شل', 'Shell'],
    [200, 'شعارها شبح أبيض على خلفية صفراء. ما التطبيق؟', 'Its logo is a white ghost on a yellow background. Which app?', 'سناب شات', 'Snapchat'],
    [400, 'شعارها ثلاثة خطوط متوازية. ما الماركة؟', 'Its logo is three parallel stripes. Which brand?', 'أديداس', 'Adidas'],
    [400, 'شعارها دائرة مقسومة بموجة إلى أحمر وأبيض وأزرق. ما الماركة؟', 'Its logo is a circle split by a wave into red, white and blue. Which brand?', 'بيبسي', 'Pepsi'],
    [400, 'شعارها قطّ بري كبير يقفز. ما الماركة؟', 'Its logo is a big cat in mid-leap. Which brand?', 'بوما', 'Puma'],
    [400, 'شعارها تمساح أخضر صغير على القمصان. ما الماركة؟', 'Its logo is a small green crocodile on shirts. Which brand?', 'لاكوست', 'Lacoste'],
    [400, 'تحت اسمها سهم يشبه الابتسامة يمتد من حرف A إلى حرف Z. ما الماركة؟', 'Under its name, a smile-shaped arrow runs from the A to the Z. Which brand?', 'أمازون', 'Amazon'],
    [400, 'شعارها كاميرا مرسومة بخطوط داخل مربع بتدرج وردي وبرتقالي وبنفسجي. ما التطبيق؟', 'Its logo is an outlined camera in a pink, orange and purple gradient square. Which app?', 'إنستغرام', 'Instagram'],
    [600, 'في شعارها دبّ مختبئ داخل جبل. ما الماركة؟', 'Its logo has a bear hidden inside a mountain. Which brand?', 'توبليرون', 'Toblerone'],
    [600, 'في شعارها سهم مخفي في الفراغ بين حرفين. ما الماركة؟', 'Its logo hides an arrow in the gap between two letters. Which brand?', 'فيديكس (بين E وx)', 'FedEx (between the E and the x)'],
    [600, 'شعارها وجه رجل عجوز بلحية صغيرة وربطة عنق على شكل فراشة. ما الماركة؟', 'Its logo is the face of an old man with a goatee and a bow tie. Which brand?', 'كنتاكي (KFC)', 'KFC'],
    [600, 'شعارها تاج ذهبي بخمسة رؤوس. ما الماركة؟', 'Its logo is a golden crown with five points. Which brand?', 'رولكس', 'Rolex'],
    [600, 'شعارها حرفا C متشابكان، ظهرًا لظهر. ما الماركة؟', 'Its logo is two interlocking letter Cs, back to back. Which brand?', 'شانيل', 'Chanel'],
    [600, 'شعارها ثوران أحمران يتناطحان أمام شمس صفراء. ما الماركة؟', 'Its logo is two red bulls charging at each other in front of a yellow sun. Which brand?', 'ريد بُل', 'Red Bull'],
  ],
)
