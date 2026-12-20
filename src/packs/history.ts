import { pack } from './helpers'

export default pack(
  {
    id: 'history',
    group: 'general',
    hue: 25,
    glyph: '🏛️',
    name: { ar: 'تاريخ', en: 'History' },
    blurb: { ar: 'حضارات وأحداث وتواريخ', en: 'Empires, events and dates' },
  },
  [
    [200, 'أي حضارة بنت أهرامات الجيزة؟', 'Which civilisation built the pyramids of Giza?', 'المصريون القدماء', 'The ancient Egyptians'],
    [200, 'أي دولة أهدت تمثال الحرية للولايات المتحدة؟', 'Which country gave the Statue of Liberty to the USA?', 'فرنسا', 'France'],
    [200, 'في أي عام انتهت الحرب العالمية الثانية؟', 'In what year did World War II end?', '١٩٤٥', '1945'],
    [400, 'في أي عام تأسست دولة الإمارات العربية المتحدة؟', 'In what year was the United Arab Emirates founded?', '١٩٧١', '1971'],
    [400, 'من أول رئيس للولايات المتحدة؟', 'Who was the first President of the United States?', 'جورج واشنطن', 'George Washington'],
    [400, 'أي دولة اتخذت القسطنطينية عاصمةً لها بعد فتحها عام ١٤٥٣؟', 'Which empire made Constantinople its capital after 1453?', 'الدولة العثمانية', 'The Ottoman Empire'],
    [600, 'في أي عام أُعلن توحيد المملكة العربية السعودية باسمها الحالي؟', 'In what year was the Kingdom of Saudi Arabia proclaimed under its current name?', '١٩٣٢', '1932'],
    [600, 'أي مدينة أسسها العباسيون عاصمةً لهم عام ٧٦٢م؟', 'Which city did the Abbasids found as their capital in 762 CE?', 'بغداد', 'Baghdad'],
    [600, 'في أي عام سقط جدار برلين؟', 'In what year did the Berlin Wall fall?', '١٩٨٩', '1989'],
  ],
)
