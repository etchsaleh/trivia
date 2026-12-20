import { pack } from './helpers'

export default pack(
  {
    id: 'general',
    group: 'general',
    hue: 45,
    glyph: '💡',
    name: { ar: 'معلومات عامة', en: 'General knowledge' },
    blurb: { ar: 'من كل بحر قطرة', en: 'A little of everything' },
  },
  [
    [200, 'كم عدد أيام السنة الكبيسة؟', 'How many days are in a leap year?', '٣٦٦ يومًا', '366 days'],
    [200, 'ما اللون الناتج عن خلط الأزرق والأصفر؟', 'What colour do you get by mixing blue and yellow?', 'الأخضر', 'Green'],
    [200, 'كم عدد أضلاع الشكل السداسي؟', 'How many sides does a hexagon have?', 'ستة', 'Six'],
    [400, 'ما أكبر عضو في جسم الإنسان؟', 'What is the largest organ of the human body?', 'الجلد', 'The skin'],
    [400, 'أي آلة موسيقية تحتوي على ٨٨ مفتاحًا؟', 'Which musical instrument has 88 keys?', 'البيانو', 'The piano'],
    [400, 'كم عدد لاعبي فريق الكرة الطائرة داخل الملعب؟', 'How many players does a volleyball team have on court?', 'ستة لاعبين', 'Six'],
    [600, 'ما أصلب مادة طبيعية معروفة؟', 'What is the hardest naturally occurring substance?', 'الألماس', 'Diamond'],
    [600, 'من رسم لوحة الموناليزا؟', 'Who painted the Mona Lisa?', 'ليوناردو دا فينشي', 'Leonardo da Vinci'],
    [600, 'في أي عام غرقت سفينة تايتانيك؟', 'In what year did the Titanic sink?', '١٩١٢', '1912'],
  ],
)
