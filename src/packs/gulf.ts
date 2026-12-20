import { pack } from './helpers'

export default pack(
  {
    id: 'gulf',
    group: 'gulf',
    hue: 5,
    glyph: '🐪',
    name: { ar: 'الخليج والعرب', en: 'Gulf & Arab culture' },
    blurb: { ar: 'تراث وعادات وأماكن', en: 'Heritage, customs and places' },
  },
  [
    [200, 'ما الفاكهة التي تُقدَّم تقليديًا مع القهوة العربية؟', 'Which fruit is traditionally served with Arabic coffee?', 'التمر', 'Dates'],
    [200, 'ما عملة الكويت؟', 'What is the currency of Kuwait?', 'الدينار الكويتي', 'The Kuwaiti dinar'],
    [200, 'ما عاصمة سلطنة عُمان؟', 'What is the capital of Oman?', 'مسقط', 'Muscat'],
    [400, 'ما اسم فن النسيج البدوي التقليدي؟', 'What is the traditional Bedouin weaving craft called?', 'السدو', 'Sadu'],
    [400, 'ما اسم أطول مبنى في العالم والموجود في دبي؟', 'What is the name of the tallest building in the world, in Dubai?', 'برج خليفة', 'Burj Khalifa'],
    [400, 'ما اسم الآلة الوترية العربية ذات الشكل الكمثري؟', 'What is the pear-shaped Arabic string instrument called?', 'العود', 'The oud'],
    [600, 'ما المهنة الرئيسية لأهل سواحل الخليج قبل اكتشاف النفط؟', 'What was the main livelihood of Gulf coastal towns before oil?', 'الغوص على اللؤلؤ', 'Pearl diving'],
    [600, 'من الشاعر الملقب بـ«أمير الشعراء»؟', 'Which poet is known as the "Prince of Poets"?', 'أحمد شوقي', 'Ahmed Shawqi'],
    [600, 'ما أول موقع سعودي أُدرج في قائمة التراث العالمي لليونسكو؟', 'What was the first Saudi site on the UNESCO World Heritage list?', 'الحِجر (مدائن صالح)', 'Hegra (Al-Hijr / Mada’in Salih)'],
  ],
)
