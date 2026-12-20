import { pack } from './helpers'

export default pack(
  {
    id: 'animals',
    group: 'science',
    hue: 95,
    glyph: '🦅',
    name: { ar: 'حيوانات', en: 'Animals' },
    blurb: { ar: 'من الصحراء إلى المحيط', en: 'From desert to ocean' },
  },
  [
    [200, 'ما أكبر حيوان على وجه الأرض؟', 'What is the largest animal on Earth?', 'الحوت الأزرق', 'The blue whale'],
    [200, 'أي حيوان يُلقب بـ«سفينة الصحراء»؟', 'Which animal is called the "ship of the desert"?', 'الجمل', 'The camel'],
    [200, 'كم عدد أرجل العنكبوت؟', 'How many legs does a spider have?', 'ثماني أرجل', 'Eight'],
    [400, 'ما أسرع حيوان بري؟', 'What is the fastest land animal?', 'الفهد (الشيتا)', 'The cheetah'],
    [400, 'ما الحيوان الثديي الوحيد القادر على الطيران؟', 'Which is the only mammal capable of true flight?', 'الخفاش', 'The bat'],
    [400, 'ماذا يُسمى صغير الكنغر؟', 'What is a baby kangaroo called?', 'جوي (Joey)', 'A joey'],
    [600, 'كم قلبًا للأخطبوط؟', 'How many hearts does an octopus have?', 'ثلاثة قلوب', 'Three'],
    [600, 'أي طائر يضع أكبر بيض في العالم؟', 'Which bird lays the largest eggs?', 'النعامة', 'The ostrich'],
    [600, 'ماذا تُسمى مجموعة الأسود بالإنجليزية؟', 'What is a group of lions called?', 'Pride (زُمرة)', 'A pride'],
  ],
)
