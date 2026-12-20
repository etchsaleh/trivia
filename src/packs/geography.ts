import { pack } from './helpers'

export default pack(
  {
    id: 'geography',
    group: 'world',
    hue: 200,
    glyph: '🧭',
    name: { ar: 'جغرافيا', en: 'Geography' },
    blurb: { ar: 'عواصم وأنهار وصحارى', en: 'Capitals, rivers and deserts' },
  },
  [
    [200, 'ما عاصمة اليابان؟', 'What is the capital of Japan?', 'طوكيو', 'Tokyo'],
    [200, 'ما أطول نهر في أفريقيا؟', 'What is the longest river in Africa?', 'نهر النيل', 'The Nile'],
    [200, 'في أي قارة تقع البرازيل؟', 'Which continent is Brazil in?', 'أمريكا الجنوبية', 'South America'],
    [400, 'ما عاصمة أستراليا؟', 'What is the capital of Australia?', 'كانبرا', 'Canberra'],
    [400, 'ما اسم أكبر صحراء رملية متصلة في العالم؟', 'What is the largest continuous sand desert in the world?', 'الربع الخالي', "The Rub' al Khali (Empty Quarter)"],
    [400, 'ما أصغر دولة في العالم من حيث المساحة؟', 'What is the smallest country in the world by area?', 'الفاتيكان', 'Vatican City'],
    [600, 'ما عاصمة كازاخستان؟', 'What is the capital of Kazakhstan?', 'أستانا', 'Astana'],
    [600, 'ما المضيق الذي يصل البحر الأحمر بخليج عدن؟', 'Which strait connects the Red Sea to the Gulf of Aden?', 'مضيق باب المندب', 'Bab el-Mandeb'],
    [600, 'ما أعلى جبل في أفريقيا؟', 'What is the highest mountain in Africa?', 'كليمنجارو', 'Kilimanjaro'],
  ],
)
