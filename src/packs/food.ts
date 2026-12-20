import { pack } from './helpers'

export default pack(
  {
    id: 'food',
    group: 'general',
    hue: 15,
    glyph: '🍲',
    name: { ar: 'أكلات', en: 'Food' },
    blurb: { ar: 'أطباق ومكونات من العالم', en: 'Dishes and ingredients' },
  },
  [
    [200, 'ما المكون الرئيسي في الحمص بالطحينة؟', 'What is the main ingredient of hummus?', 'الحمص', 'Chickpeas'],
    [200, 'من أي بلد أصل البيتزا؟', 'Which country does pizza come from?', 'إيطاليا', 'Italy'],
    [200, 'ما الفاكهة التي يُصنع منها الغواكامولي؟', 'Which fruit is guacamole made from?', 'الأفوكادو', 'Avocado'],
    [400, 'ما الحبوب الأساسية في الكبسة؟', 'What is the main grain in kabsa?', 'الأرز', 'Rice'],
    [400, 'ما أغلى بهار في العالم من حيث الوزن؟', 'What is the most expensive spice in the world by weight?', 'الزعفران', 'Saffron'],
    [400, 'ما اسم الطبق الياباني من الأرز المتبل والسمك النيء؟', 'What is the Japanese dish of vinegared rice and raw fish?', 'السوشي', 'Sushi'],
    [600, 'من أي بلد أصل طبق الباييا؟', 'Which country is paella from?', 'إسبانيا', 'Spain'],
    [600, 'من أي حبوب تُصنع الطعمية المصرية تقليديًا؟', 'What is Egyptian falafel (ta’meya) traditionally made from?', 'الفول', 'Fava beans'],
    [600, 'من أي نوع من المكسرات تُصنع المرزبانية؟', 'Which nut is marzipan made from?', 'اللوز', 'Almonds'],
  ],
)
