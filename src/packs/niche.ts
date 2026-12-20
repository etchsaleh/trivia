import { pack } from './helpers'

export const anime = pack(
  {
    id: 'anime',
    group: 'screen',
    hue: 350,
    glyph: '🍥',
    name: { ar: 'أنمي', en: 'Anime' },
    blurb: { ar: 'من كابتن ماجد إلى ون بيس', en: 'From Captain Tsubasa to One Piece' },
  },
  [
    [200, 'ما اسم الفتى الذي يحلم بأن يصبح ملك القراصنة في «ون بيس»؟', 'In One Piece, who dreams of becoming King of the Pirates?', 'مونكي دي لوفي', 'Monkey D. Luffy'],
    [200, 'ما نوع بوكيمون «بيكاتشو»؟', 'What type of Pokémon is Pikachu?', 'كهربائي', 'Electric'],
    [200, 'ما الاسم العربي لمسلسل «Captain Tsubasa»؟', 'What is Captain Tsubasa called in Arabic?', 'كابتن ماجد', 'Captain Majid'],
    [400, 'إلى أي عِرق ينتمي «غوكو» في «دراغون بول»؟', 'In Dragon Ball, what race is Goku?', 'السايان', 'Saiyan'],
    [400, 'ما الاسم الحقيقي للمحقق كونان؟', "What is Detective Conan's real name?", 'شينيتشي كودو', 'Shinichi Kudo'],
    [400, 'إلى أي قرية ينتمي «ناروتو»؟', 'Which village is Naruto from?', 'قرية الورق المخفية (كونوها)', 'The Hidden Leaf Village (Konoha)'],
    [600, 'أي استوديو أنتج فيلم «المخطوفة» (Spirited Away)؟', 'Which studio made Spirited Away?', 'استوديو جيبلي', 'Studio Ghibli'],
    [600, 'ما اسم الشخصية الرئيسية في «هجوم العمالقة»؟', 'Who is the main character of Attack on Titan?', 'إرين ييغر', 'Eren Yeager'],
    [600, 'ما اسم مؤلف مانغا «ون بيس»؟', 'Who created the One Piece manga?', 'إييتشيرو أودا', 'Eiichiro Oda'],
  ],
)

export const cars = pack(
  {
    id: 'cars',
    group: 'sport',
    hue: 0,
    glyph: '🏎️',
    name: { ar: 'سيارات', en: 'Cars' },
    blurb: { ar: 'شعارات وماركات وتاريخ', en: 'Badges, brands and history' },
  },
  [
    [200, 'أي شركة تصنع سيارة «كورولا»؟', 'Which company makes the Corolla?', 'تويوتا', 'Toyota'],
    [200, 'ما الحيوان في شعار فيراري؟', "Which animal is on Ferrari's badge?", 'حصان', 'A horse'],
    [200, 'من أي دولة شركة BMW؟', 'Which country is BMW from?', 'ألمانيا', 'Germany'],
    [400, 'أي ماركة شعارها أربع حلقات متشابكة؟', 'Which brand has four interlocking rings as its badge?', 'أودي', 'Audi'],
    [400, 'أي شركة تصنع سيارة «موستانغ»؟', 'Which company makes the Mustang?', 'فورد', 'Ford'],
    [400, 'ما الحيوان في شعار لامبورغيني؟', "Which animal is on Lamborghini's badge?", 'ثور', 'A bull'],
    [600, 'إلامَ يرمز اختصار BMW؟', 'What does BMW stand for?', 'Bayerische Motoren Werke (مصانع محركات بافاريا)', 'Bayerische Motoren Werke'],
    [600, 'من أي دولة شركة «كوينيغسيغ»؟', 'Which country is Koenigsegg from?', 'السويد', 'Sweden'],
    [600, 'ما أول سيارة أُنتجت على خط تجميع بكميات كبيرة؟', 'What was the first car mass-produced on an assembly line?', 'فورد موديل تي', 'Ford Model T'],
  ],
)
