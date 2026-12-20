import { pack } from './helpers'

export default pack(
  {
    id: 'science',
    group: 'science',
    hue: 170,
    glyph: '🧪',
    name: { ar: 'علوم', en: 'Science' },
    blurb: { ar: 'فيزياء وكيمياء وأحياء', en: 'Physics, chemistry, biology' },
  },
  [
    [200, 'ما الغاز الذي تمتصه النباتات من الهواء؟', 'Which gas do plants absorb from the air?', 'ثاني أكسيد الكربون', 'Carbon dioxide'],
    [200, 'ما الصيغة الكيميائية للماء؟', 'What is the chemical formula for water?', 'H₂O', 'H₂O'],
    [200, 'كم عدد أرجل الحشرة؟', 'How many legs does an insect have?', 'ست أرجل', 'Six'],
    [400, 'عند أي درجة مئوية يغلي الماء عند مستوى سطح البحر؟', 'At what temperature in Celsius does water boil at sea level?', '١٠٠ درجة', '100 °C'],
    [400, 'ما اسم مركز الذرة؟', 'What is the centre of an atom called?', 'النواة', 'The nucleus'],
    [400, 'أي خلايا الدم تقاوم العدوى؟', 'Which blood cells fight infection?', 'خلايا الدم البيضاء', 'White blood cells'],
    [600, 'ما الرمز الكيميائي للذهب؟', 'What is the chemical symbol for gold?', 'Au', 'Au'],
    [600, 'كم تبلغ سرعة الضوء تقريبًا بالكيلومتر في الثانية؟', 'Roughly how fast is light, in kilometres per second?', 'نحو ٣٠٠ ألف كم/ث', 'About 300,000 km/s'],
    [600, 'ما أكثر غاز وفرةً في الغلاف الجوي للأرض؟', "What is the most abundant gas in Earth's atmosphere?", 'النيتروجين', 'Nitrogen'],
  ],
)
