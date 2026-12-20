import { pack } from './helpers'

export default pack(
  {
    id: 'football',
    group: 'sport',
    hue: 130,
    glyph: '⚽',
    name: { ar: 'كرة القدم', en: 'Football' },
    blurb: { ar: 'كؤوس وأندية ونجوم', en: 'Cups, clubs and legends' },
  },
  [
    [200, 'كم عدد لاعبي كل فريق داخل الملعب؟', 'How many players does each team have on the pitch?', '١١ لاعبًا', '11'],
    [200, 'من فاز بكأس العالم ٢٠٢٢؟', 'Who won the 2022 World Cup?', 'الأرجنتين', 'Argentina'],
    [200, 'كم دقيقة مدة المباراة الأصلية بدون أشواط إضافية؟', 'How long is a match, not counting extra time?', '٩٠ دقيقة', '90 minutes'],
    [400, 'أي دولة استضافت كأس العالم ٢٠٢٢؟', 'Which country hosted the 2022 World Cup?', 'قطر', 'Qatar'],
    [400, 'أي نادٍ يُلقب بـ«الشياطين الحمر»؟', 'Which club is nicknamed "The Red Devils"?', 'مانشستر يونايتد', 'Manchester United'],
    [400, 'أي منتخب فاز عليه المنتخب السعودي ٢–١ في كأس العالم ٢٠٢٢؟', 'Saudi Arabia beat which team 2–1 at the 2022 World Cup?', 'الأرجنتين', 'Argentina'],
    [600, 'أي منتخب فاز بكأس العالم أكثر عدد من المرات؟', 'Which country has won the most World Cups?', 'البرازيل (٥ مرات)', 'Brazil (5 titles)'],
    [600, 'من فاز بأول كأس عالم عام ١٩٣٠؟', 'Who won the first World Cup in 1930?', 'الأوروغواي', 'Uruguay'],
    [600, 'من اللاعب الأكثر فوزًا بالكرة الذهبية؟', "Which player has won the most Ballon d'Or awards?", 'ليونيل ميسي', 'Lionel Messi'],
  ],
)
