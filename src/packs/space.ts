import { pack } from './helpers'

export default pack(
  {
    id: 'space',
    group: 'science',
    hue: 240,
    glyph: '🪐',
    name: { ar: 'فضاء', en: 'Space' },
    blurb: { ar: 'كواكب ورحلات ورواد', en: 'Planets, missions, astronauts' },
  },
  [
    [200, 'أي كوكب يُعرف بالكوكب الأحمر؟', 'Which planet is known as the Red Planet?', 'المريخ', 'Mars'],
    [200, 'ما أقرب نجم إلى الأرض؟', 'What is the closest star to Earth?', 'الشمس', 'The Sun'],
    [200, 'من أول إنسان مشى على سطح القمر؟', 'Who was the first person to walk on the Moon?', 'نيل آرمسترونغ', 'Neil Armstrong'],
    [400, 'ما أكبر كوكب في المجموعة الشمسية؟', 'What is the largest planet in the Solar System?', 'المشتري', 'Jupiter'],
    [400, 'من أول رائد فضاء عربي؟', 'Who was the first Arab astronaut?', 'الأمير سلطان بن سلمان (١٩٨٥)', 'Prince Sultan bin Salman (1985)'],
    [400, 'كم عدد كواكب المجموعة الشمسية؟', 'How many planets are in the Solar System?', 'ثمانية', 'Eight'],
    [600, 'ما اسم المسبار الإماراتي الذي أُطلق إلى المريخ عام ٢٠٢٠؟', "What is the name of the UAE's Mars probe launched in 2020?", 'مسبار الأمل', 'Hope (Al Amal)'],
    [600, 'أي كوكب لديه أكبر عدد من الأقمار المعروفة؟', 'Which planet has the most known moons?', 'زحل', 'Saturn'],
    [600, 'من أول إنسان صعد إلى الفضاء؟', 'Who was the first human in space?', 'يوري غاغارين', 'Yuri Gagarin'],
  ],
)
