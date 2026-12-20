import { pack } from './helpers'

export default pack(
  {
    id: 'movies',
    group: 'screen',
    hue: 280,
    glyph: '🎬',
    name: { ar: 'أفلام', en: 'Movies' },
    blurb: { ar: 'شخصيات ومشاهد لا تُنسى', en: 'Characters and big scenes' },
  },
  [
    [200, 'ما اسم شبل الأسد في فيلم «الأسد الملك»؟', 'What is the lion cub called in The Lion King?', 'سيمبا', 'Simba'],
    [200, 'في أي فيلم تُقال عبارة «إلى اللانهاية وما بعدها»؟', 'Which film has the line "To infinity and beyond"?', 'حكاية لعبة (Toy Story)', 'Toy Story'],
    [200, 'ما اسم رجل الثلج في فيلم «فروزن»؟', 'What is the snowman called in Frozen?', 'أولاف', 'Olaf'],
    [400, 'ما اسم مدرسة هاري بوتر؟', "What is the name of Harry Potter's school?", 'هوغوورتس', 'Hogwarts'],
    [400, 'من الممثل الذي أدى دور «جاك» في فيلم تايتانيك ١٩٩٧؟', 'Who played Jack in the 1997 film Titanic?', 'ليوناردو دي كابريو', 'Leonardo DiCaprio'],
    [400, 'ما اسم المخلوق المهووس بالخاتم في «سيد الخواتم»؟', 'In The Lord of the Rings, which creature is obsessed with the ring?', 'غولوم (سميغول)', 'Gollum (Sméagol)'],
    [600, 'من أخرج فيلم «جوراسيك بارك»؟', 'Who directed Jurassic Park?', 'ستيفن سبيلبرغ', 'Steven Spielberg'],
    [600, 'ما اسم الدولة الأفريقية الخيالية في فيلم «بلاك بانثر»؟', 'What is the fictional African nation in Black Panther?', 'واكاندا', 'Wakanda'],
    [600, 'ما الفيلم الذي فاز بأول جائزة أوسكار لأفضل فيلم؟', 'Which film won the very first Academy Award for Best Picture?', 'أجنحة (Wings)', 'Wings'],
  ],
)
