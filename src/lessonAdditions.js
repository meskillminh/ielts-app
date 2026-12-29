// Speaking 8, Writing 8, and sections added to earlier lessons.
// Methods and phrase lists follow the course documents; exercises and model answers are original.
const words = (prefix, rows) => rows.map(([word, type, definition, example], i) => ({ id: `${prefix}_v${i + 1}`, word, type, definition, example }))

export const speakingLesson8 = {
  id: 's8',
  category: 'Speaking',
  title: 'Lesson 8: Part 2 – Objects',
  summary: [
    'Part 2: bạn có 1 phút chuẩn bị và nói liên tục 1–2 phút.',
    'Đi theo 5 phần: giới thiệu, có được món đồ khi nào và bằng cách nào, ngoại hình, công dụng và cảm xúc, kết luận.',
    'Dùng thì quá khứ đơn khi kể vì sao có món đồ, và hiện tại đơn khi tả món đồ.',
  ],
  structures: [
    { id: 's8_1', name: 'Mở bài', formula: "I'm going to talk about + object, which + relative clause", example: "I'm going to talk about my old camera, which I have had since high school." },
    { id: 's8_2', name: 'Chất liệu', formula: 'be made of + material (still visible) / be made from + material (changed)', example: 'The box is made of wood. / Paper is made from wood.' },
    { id: 's8_3', name: 'Công dụng', formula: 'I use it to + V / It helps me (to) + V / It allows me to + V', example: 'It allows me to keep track of my running distance.' },
    { id: 's8_4', name: 'Kết luận', formula: "For me, it's more than just a/an + object. It + V…", example: "For me, it's more than just a watch. It reminds me of my grandfather." },
  ],
  vocabulary: words('s8', [
    ['sentimental value', 'noun phrase', 'giá trị tinh thần', 'The ring is not expensive, but it has great sentimental value.'],
    ['invaluable', 'adjective', 'vô giá, cực kỳ hữu ích', 'This notebook is invaluable to me.'],
    ['indispensable', 'adjective', 'không thể thiếu', 'My laptop has become indispensable for my work.'],
    ['relive an experience', 'phrase', 'sống lại một trải nghiệm', 'Looking at the photos lets me relive that trip.'],
    ['lift my spirit', 'phrase', 'làm tinh thần phấn chấn', 'Playing the guitar always lifts my spirit.'],
    ['set aside', 'phrasal verb', 'để dành (tiền)', 'I set aside some money every month to buy it.'],
    ['pay a visit to', 'phrase', 'đến thăm', 'My aunt bought it when she paid a visit to Japan.'],
    ['pass with flying colours', 'idiom', 'đỗ với điểm rất cao', 'I passed the exam with flying colours.'],
    ['be awarded first prize', 'phrase', 'được trao giải nhất', 'I was awarded first prize in a drawing contest.'],
    ['sleek', 'adjective', 'bóng bẩy, thanh thoát', 'It has a sleek black design.'],
    ['durable', 'adjective', 'bền', 'The bag is light but durable.'],
    ['spacious', 'adjective', 'rộng rãi', 'It looks compact, but it is quite spacious inside.'],
  ]),
  guides: [
    { title: 'Bài nói gồm 5 phần', parts: [
      { table: { head: ['Phần', 'Nói gì', 'Câu gợi ý'], rows: [
        ['1. Giới thiệu', 'Món đồ là gì', "I'm going to talk about …, which …"],
        ['2. Nguồn gốc', 'Có khi nào, từ ai, vì sao', 'I got it … years ago, when I …'],
        ['3. Ngoại hình', 'Màu, chất liệu, kích thước, thiết kế', "It's made of … and has a simple yet modern design."],
        ['4. Công dụng và cảm xúc', 'Dùng để làm gì, cảm thấy thế nào', 'I use it to … It makes me feel …'],
        ['5. Kết luận', 'Vì sao món đồ quan trọng', "It's more than just a …"],
      ] } },
      { h: 'Dùng 1 phút chuẩn bị', list: ['Ghi một từ khóa cho mỗi phần, không viết cả câu.', 'Chọn món đồ có thật để dễ kể chi tiết.', 'Chuẩn bị sẵn một câu chuyện ngắn cho phần nguồn gốc.'] },
    ] },
    { title: 'Kể vì sao bạn có món đồ', parts: [
      { h: 'Tự mua bằng tiền tiết kiệm', text: 'I bought it when I was a [freshman]. I was working part-time at a [café], and I set aside a little money every month. After [six months], I finally had enough to buy it.' },
      { h: 'Được tặng', text: 'It was a gift from my [sister] on my [20th birthday]. She bought it when she paid a visit to [Da Nang]. I was really surprised, because I had wanted one for a long time.' },
      { h: 'Phần thưởng', text: 'My parents gave it to me as a reward when I [passed my exam with flying colours / was awarded first prize]. They wanted to congratulate me and encourage me to try even harder.' },
    ] },
    { title: 'Tả ngoại hình', parts: [
      { table: { head: ['Về', 'Cụm từ'], rows: [
        ['Thiết kế', ['simple yet modern', 'sleek and stylish', 'elegant', 'old-fashioned but charming']],
        ['Kích thước', ['compact but spacious', 'small enough to fit in my pocket', 'about the size of a book']],
        ['Chất lượng', ['durable', 'sturdy', 'well-made', 'as good as new']],
        ['Chất liệu', ['made of leather', 'made of wood', 'made of metal', 'made of cotton']],
      ] } },
    ] },
    { title: 'Nói công dụng theo loại đồ vật', parts: [
      { table: { head: ['Loại', 'Cụm từ'], rows: [
        ['Đồ công nghệ', ['stay in touch with my family', 'store important files', 'work from anywhere']],
        ['Đồ hằng ngày', ['make my daily life easier', 'keep my things organised', 'save me a lot of time']],
        ['Sách', ['broaden my knowledge', 'take my mind off work', 'give me a new point of view']],
        ['Đồ chơi', ['bring back childhood memories', 'keep me entertained for hours']],
        ['Quà tặng', ['remind me of the person who gave it to me', 'have great sentimental value']],
        ['Quần áo', ['keep me warm', 'make me feel confident', 'go well with almost everything']],
        ['Nội thất', ['make my room feel cosier', 'help me work more comfortably']],
        ['Đồ thể thao', ['help me stay in shape', 'keep me motivated to exercise']],
        ['Đồ theo sở thích', ['help me unwind after a long day', 'let me express my creativity']],
      ] } },
    ] },
    { title: 'Câu kết', parts: [
      { h: 'Vẫn đang dùng', example: "Although I've had it for years, I still use it every day." },
      { h: 'Giữ làm kỷ niệm', example: "I don't use it much any more, but I keep it because it brings back happy memories." },
      { h: 'Ý nghĩa lớn hơn món đồ', example: "To me, it's more than just an object. It's a part of my story." },
    ] },
  ],
  practiceExamples: [
    { question: 'Describe an important object you own', bands: [
      { band: '5.0', answer: "I'm going to talk about my laptop, which is very important to me. I bought it three years ago when I was a student. I worked part-time in a café and I saved money for six months. It is silver and it is made of metal. It is thin and not heavy, so I can take it to school or to a café. I use it to study, write my homework and watch films. It also helps me talk to my family because they live far away. I feel happy when I use it because I bought it with my own money. It is old now, but it still works well. So, my laptop is very useful and I will keep using it." },
      { band: '6.5', answer: "I'm going to talk about my laptop, which I use almost every day. I got it about three years ago, when I was a freshman. At that time I was working part-time at a small café, and I set aside a little money every month. It took me around six months, so I was really proud when I finally bought it.\n\nAs for its appearance, it has a simple yet modern design. It's silver, it's made of metal, and it's light enough to carry in my backpack. It's also quite durable. I've dropped it once or twice, and it still works perfectly.\n\nI mainly use it to study and to store all my important files. It also allows me to stay in touch with my family, who live in another city. After a long day, I sometimes use it to watch a film, which helps me unwind.\n\nAlthough there are newer models now, I don't want to replace it yet. For me, it's more than just a laptop. It reminds me that I can reach a goal if I'm patient." },
    ] },
    { question: 'Describe a gift that you treasure', bands: [
      { band: '6.5', answer: "I'd like to talk about a wristwatch, which my grandfather gave me on my eighteenth birthday. He had worn it himself for more than twenty years, so I was speechless when he put it in my hand.\n\nIt's a rather old-fashioned watch with a round white face and a brown strap that is made of leather. There are a few scratches on the glass, but I would never change it, because every mark has a story behind it.\n\nI don't wear it every day, as I'm afraid of losing it. I usually save it for special occasions such as weddings or important interviews. Whenever I put it on, I feel calmer and more confident, as if my grandfather were standing next to me.\n\nIt probably isn't worth much money, but it has enormous sentimental value. One day I hope to pass it on to my own child, along with the stories he told me." },
    ] },
    { question: 'Describe a piece of clothing that is special to you', bands: [
      { band: '6.5', answer: "I'm going to describe a dark blue jacket, which I bought on a trip to Da Lat two years ago. I had packed only T-shirts, and the weather turned out to be much colder than I expected. A friend took me to the night market, and I found this jacket there at a very reasonable price.\n\nIt's made of thick cotton, with two large pockets and a hood. The design is quite simple, so it goes well with almost everything I own.\n\nThese days I mostly wear it on rainy mornings or when I travel. It keeps me warm, of course, but the main reason I love it is that it lets me relive that trip. I can still remember us walking around the lake and laughing about how badly I had packed.\n\nSo even though it's a bit faded now, I'm not going to throw it away. It's a small reminder of one of my best holidays." },
    ] },
  ],
  homeworkQuestions: [
    'Describe something you own that is very important to you.',
    'Describe an object you treasure and would never sell.',
    'Describe a piece of clothing you like to wear on special occasions.',
    'Describe something that you need for your job or your studies.',
  ],
}

export const writingLesson8 = {
  id: 'write_8',
  category: 'Writing',
  title: 'Lesson 8 - Mixed Charts (Biểu đồ kết hợp)',
  summary: [
    'Mixed charts là đề có từ hai biểu đồ trở lên, và mỗi biểu đồ có nội dung khác nhau.',
    'Overview gồm 2 câu: mỗi câu nêu một điểm nổi bật của một biểu đồ, không có số liệu.',
    'Body 1 tả biểu đồ 1, Body 2 tả biểu đồ 2. Trong mỗi đoạn, đi từ số liệu cao nhất đến thấp nhất.',
  ],
  structures: [
    { id: 'w8_1', name: 'Introduction', formula: 'The [chart 1] shows + …, while the [chart 2] illustrates + …', example: 'The bar chart shows how many adults in each age group took evening courses, while the pie chart illustrates their main reasons.' },
    { id: 'w8_2', name: 'Chuyển sang biểu đồ', formula: 'In terms of / As regards / Looking at / Turning to + noun, clause', example: 'Turning to the pie chart, career development was the most common reason.' },
    { id: 'w8_3', name: 'So sánh số lần', formula: 'A + be + twice / three times as high as + B', example: 'The figure for people in their twenties was twice as high as that for people in their forties.' },
    { id: 'w8_4', name: 'Có khả năng hơn', formula: 'S + be + more / less likely to + V + than + …', example: 'Younger adults were more likely to join a course than older people.' },
  ],
  vocabulary: words('w8', [
    ['account for the largest proportion', 'phrase', 'chiếm tỷ lệ lớn nhất', 'Career reasons accounted for the largest proportion of answers.'],
    ['represent the largest share', 'phrase', 'chiếm phần lớn nhất', 'Rent represented the largest share of spending.'],
    ['constitute the majority', 'phrase', 'chiếm đa số', 'Women constituted the majority of participants.'],
    ['make up over half', 'phrase', 'chiếm hơn một nửa', 'Students made up over half of the audience.'],
    ['a small fraction', 'noun phrase', 'một phần nhỏ', 'Only a small fraction of people gave another reason.'],
    ['negligible', 'adjective', 'không đáng kể', 'The proportion of retired visitors was negligible.'],
    ['participant / attendee', 'noun', 'người tham gia', 'Most participants were under forty.'],
    ['participation rate', 'noun phrase', 'tỷ lệ tham gia', 'The participation rate fell with age.'],
    ['age distribution', 'noun phrase', 'sự phân bố theo độ tuổi', 'The bar chart shows the age distribution of visitors.'],
    ['contributor to', 'noun phrase', 'yếu tố góp phần', 'Traffic is a major contributor to air pollution.'],
  ]),
  essayStructure: {
    introduction: 'Một câu, nối hai biểu đồ bằng “while” hoặc “and”. Paraphrase nội dung của từng biểu đồ.',
    overview: 'Câu 1: Overall, + điểm nổi bật của biểu đồ 1.\nCâu 2: Additionally, + điểm nổi bật của biểu đồ 2.\nKhông đưa số liệu.',
    body1: 'In terms of / As regards + biểu đồ 1. Tả nhóm cao nhất trước, rồi đến các nhóm thấp hơn. So sánh bằng “twice as high as”, “followed by”.',
    body2: 'Turning to + biểu đồ 2. Tả từ cao nhất đến thấp nhất. Nếu có liên hệ rõ ràng thì so sánh với biểu đồ 1.',
    target: '150+ words (Task 1), khoảng 170–190 từ là vừa',
  },
  guides: [
    { title: 'Paraphrase cho đề về tham gia hoạt động', parts: [
      { table: { head: ['Ý', 'Cách nói'], rows: [
        ['Tham gia', ['attend', 'participate in', 'take part in', 'join', 'enrol in', 'engage in']],
        ['Người tham gia', ['participants', 'attendees', 'people who took part']],
        ['Nhóm tuổi 20–29', ['the 20–29 age group', 'people aged 20 to 29', '20- to 29-year-olds', 'people in their twenties']],
        ['Lý do', ['reason for', 'factor in', 'cause of (thường là việc xấu)', 'contributor to']],
      ] }, note: 'Attend đi thẳng với danh từ: “attend a course”, không nói “attend in a course”.' },
    ] },
    { title: 'Đổi phần trăm thành chữ', parts: [
      { table: { head: ['Số liệu', 'Cách viết'], rows: [
        ['51–55%', ['just over half', 'a slight majority']],
        ['48–49%', ['just under half', 'nearly half']],
        ['32–33%', ['almost one third', 'about a third']],
        ['24–26%', ['approximately a quarter']],
        ['19–21%', ['around one fifth', 'one in five']],
        ['1–3%', ['a negligible proportion', 'only a small fraction']],
      ] } },
    ] },
    { title: 'Số liệu cho bài mẫu', parts: [
      { text: 'Số liệu dưới đây được đặt ra để luyện tập.' },
      { h: 'Bar chart: adults who took an evening course in one city, 2022', table: { head: ['Age group', 'Percentage'], rows: [['20–29', '34%'], ['30–39', '28%'], ['40–49', '17%'], ['50–59', '12%'], ['60 and over', '6%']] } },
      { h: 'Pie chart: main reason for taking a course', table: { head: ['Reason', 'Percentage'], rows: [['Career development', '42%'], ['Personal interest', '28%'], ['Meeting new people', '15%'], ['Gaining a qualification', '10%'], ['Other', '5%']] } },
    ] },
  ],
  commonMistakes: [
    { wrong: 'The percentage of career reasons accounted for 42%.', right: 'Career reasons accounted for 42%. / The percentage of people giving career reasons was 42%.', rule: '“Account for” đi với nhóm, không đi với “the percentage of”.' },
    { wrong: 'propotion', right: 'proportion', rule: 'Chính tả: pro-por-tion.' },
    { wrong: 'In 2022, this group accounts for 34%.', right: 'In 2022, this group accounted for 34%.', rule: 'Năm đã qua thì dùng quá khứ đơn.' },
    { wrong: 'twice higher than', right: 'twice as high as', rule: 'Với “twice” phải dùng “as … as”.' },
    { wrong: 'The young people was more likely join.', right: 'Young people were more likely to join.', rule: 'be likely + to + V; “people” là số nhiều.' },
  ],
  practiceExamples: [
    { question: 'The bar chart shows the percentage of adults in different age groups who took an evening course in one city in 2022. The pie chart shows their main reasons for doing so. Summarise the main features and make comparisons.', bands: [
      { band: '5.0', answer: 'The bar chart shows adults who took an evening course in 2022, and the pie chart shows the reasons.\n\nOverall, young people took more courses than old people. Career was the biggest reason.\n\nIn the bar chart, people from 20 to 29 were the highest at 34%. The 30–39 group was 28%. The 40–49 group was 17% and the 50–59 group was 12%. People aged 60 and over were the lowest at 6%.\n\nIn the pie chart, 42% of people wanted to develop their career. Personal interest was 28%. Meeting new people was 15% and getting a qualification was 10%. Other reasons were only 5%.' },
      { band: '6.5', answer: 'The bar chart shows the percentage of adults in five age groups who attended an evening course in one city in 2022, while the pie chart illustrates their main reasons.\n\nOverall, the participation rate fell steadily with age. Additionally, career development was the most common reason for joining a course.\n\nIn terms of age, people aged 20 to 29 recorded the highest figure, at 34%, followed by the 30–39 age group, at 28%. The participation rate among people in their forties was 17%, which was half the figure for the youngest group. Older adults were less likely to take part, with 12% of those aged 50 to 59 and only 6% of people aged 60 and over.\n\nTurning to the reasons, career development accounted for the largest proportion, at 42%. Personal interest came second, at 28%, while 15% of learners wanted to meet new people. By contrast, only one in ten people hoped to gain a qualification, and other reasons made up the remaining 5%.' },
      { band: '7.0', answer: 'The bar chart compares participation in evening courses across five age groups in one city in 2022, while the pie chart breaks down the main reasons learners gave for enrolling.\n\nOverall, the older people were, the less likely they were to attend a course. It is also clear that professional motives outweighed all others.\n\nAs regards age, adults in their twenties were the most active learners: just over a third of them (34%) took a course, closely followed by 28% of those in their thirties. The rate then dropped sharply to 17% among 40- to 49-year-olds, exactly half that of the youngest group. Participation was lower still among people aged 50 to 59, at 12%, and stood at a mere 6% for those aged 60 and over.\n\nLooking at motivation, career development represented the largest share, at 42%, whereas personal interest was cited by 28% of learners. Social reasons were considerably less common, at 15%, and gaining a qualification was mentioned by just one in ten. The remaining 5% gave other reasons.' },
    ] },
  ],
  homeworkQuestions: [
    'Write an introduction and a two-sentence overview for a bar chart about museum visitors by age and a pie chart about how they travelled there.',
    'Rewrite three sentences from the Band 5.0 answer using “followed by”, “twice as high as” and “be more likely to”.',
  ],
}

// Added to the end of each list in the lesson with the same id
export const lessonAdditions = {
  speak_1: {
    guides: [
      { title: 'Thêm cụm từ cho thời gian và nơi chốn', parts: [
        { table: { head: ['Hỏi', 'Cụm từ', 'Ví dụ'], rows: [
          ['How often', ['three or four times a month', 'every three months', 'once in a while'], 'I go to the cinema three or four times a month.'],
          ['When', ['on holidays', 'at weekends', 'after work', 'first thing in the morning'], 'On holidays, I usually visit my grandparents.'],
          ['Where', ['in my hometown', 'around the corner', 'in the city centre'], 'In my hometown, there is a lovely market by the river.'],
        ] } },
        { h: 'Câu mở rộng với “not only”', text: "It's not only a way to [relax], but it also helps me [learn something new].", example: "Reading is not only a way to relax, but it also helps me learn something new." },
      ] },
    ],
  },
  speak_2: {
    guides: [
      { title: 'Ý tưởng theo chủ đề', parts: [
        { table: { head: ['Chủ đề', 'Khi thuận lợi', 'Khi không thuận lợi'], rows: [
          ['Cooking', 'have a day off → try a new recipe', 'get home late → order takeaway'],
          ['Reading', 'need to unwind → read a few chapters', 'feel sleepy → listen to a podcast'],
          ['Exercise', 'the weather is nice → go jogging', 'it is raining → stretch at home'],
          ['Shopping for clothes', 'get my salary → treat myself', 'am on a tight budget → just look around'],
          ['Films', 'am with friends → go to the cinema', 'am alone → binge-watch a series at home'],
          ['Social media', 'have free time → share photos', 'have a deadline → turn off notifications'],
          ['Cafés', 'want to meet friends → choose a lively café', 'need to focus → choose a quiet one'],
        ] } },
        { h: 'Feel và find', table: { head: ['Cấu trúc', 'Ví dụ'], rows: [
          ['I feel + adjective (cảm xúc của mình)', 'I feel relaxed when I cook.'],
          ['I find + noun / V-ing + adjective (nhận xét về việc đó)', 'I find cooking relaxing.'],
        ] }, note: 'Tính từ đuôi -ed tả cảm xúc của người, đuôi -ing tả tính chất của việc.' },
      ] },
    ],
  },
  speak_3: {
    practiceExamples: [
      { question: 'Where is your hometown?', bands: [
        { band: '5.0', answer: 'My hometown is Da Nang. It is a city in the centre of Vietnam. It is famous for beautiful beaches and seafood. I live there with my family.' },
        { band: '6.5', answer: "I was born and raised in Da Nang, which is a fairly lively city on the central coast of Vietnam. It's best known for its long sandy beaches and fresh seafood, so it attracts plenty of tourists in summer. I've moved away for work, but I still go back whenever I can." },
      ] },
      { question: 'What do you like most about your hometown?', bands: [
        { band: '5.0', answer: 'I like the people most because they are very friendly. For example, my neighbours often help my family. So I feel happy when I am at home.' },
        { band: '6.5', answer: "What I treasure most is the hospitality of the local people. To be more specific, everyone is warm and always willing to give you a hand. For example, when my parents were away, our neighbours brought me dinner every evening. That's probably why I feel such a strong sense of belonging there." },
      ] },
      { question: 'Is there anything you dislike about it?', bands: [
        { band: '5.0', answer: "Yes, I don't like the traffic. There are too many motorbikes in the morning, so I am often late. It makes me tired." },
        { band: '6.5', answer: "To be honest, I love my hometown, but the traffic can be a real problem. There are far too many motorbikes at rush hour, so a ten-minute trip can easily take half an hour. I find it quite stressful, especially when I have an early class." },
      ] },
      { question: 'Do you like the area you live in now?', bands: [
        { band: '6.5', answer: "Absolutely. I'm living in a fairly quiet part of the city, and almost everything I need is within walking distance. For instance, there's a small market downstairs and a park across the street, which makes my daily life a lot easier. The only downside is that it gets a bit noisy at weekends." },
      ] },
      { question: 'Do you work or are you a student?', bands: [
        { band: '5.0', answer: 'I am a student. I study business at university. I am in my second year. I like it because it is useful for my future job.' },
        { band: '6.5', answer: "At the moment I'm working as an accountant for a small company in the city centre. I've been there for about two years. I chose this job because it suits my personality: I'm quite careful, and I enjoy working with numbers." },
      ] },
      { question: 'What are your plans for the future?', bands: [
        { band: '6.5', answer: "In the short term, I'm planning to improve my English so that I can apply for a position in an international company. After that, I'd like to save enough money to start a small business of my own. It won't be easy, but I think I'm heading in the right direction." },
      ] },
    ],
    homeworkQuestions: ['Has your hometown changed much in recent years?', 'Would you recommend your hometown to visitors?', 'What do you like about your job or your studies?'],
  },
  speak_4: {
    vocabulary: words('speak_4_add', [
      ['at my own pace', 'phrase', 'theo tốc độ của riêng mình', 'I prefer studying alone because I can learn at my own pace.'],
      ['early bird', 'noun', 'người hay dậy sớm', "I'm an early bird, so I prefer working in the morning."],
      ['night owl', 'noun', 'cú đêm, người hay thức khuya', "I'm a night owl, so I prefer studying late in the evening."],
      ['suit my lifestyle', 'phrase', 'hợp với lối sống của tôi', 'Working from home suits my lifestyle.'],
      ['get distracted', 'phrase', 'bị phân tâm', 'I get distracted easily when I study in a group.'],
      ['be worth the money', 'phrase', 'đáng đồng tiền', 'Eating out is expensive, but sometimes it is worth the money.'],
    ]),
    guides: [
      { title: 'Các cặp lựa chọn hay gặp', parts: [
        { table: { head: ['Câu hỏi', 'Lý do cho A', 'Lý do cho B'], rows: [
          ['Morning or evening?', "I'm an early bird, and my mind is fresh.", "I'm a night owl, and it's quieter at night."],
          ['Alone or with others?', 'I can do things at my own pace.', 'We can share ideas and motivate each other.'],
          ['Online or in person?', "It's flexible and saves travel time.", "It's easier to stay focused and ask questions."],
          ['Eating out or cooking?', 'I can try new dishes without any washing-up.', "It's healthier and more budget-friendly."],
          ['Travelling alone or in a group?', 'I have more freedom to change my plans.', "It's safer, and we can share the cost."],
        ] } },
      ] },
    ],
  },
  speak_5: {
    vocabulary: words('speak_5_add', [
      ['residential area', 'noun phrase', 'khu dân cư', 'I live in a quiet residential area.'],
      ['on the outskirts of', 'phrase', 'ở vùng ven, ngoại ô', 'Our house is on the outskirts of the city.'],
      ['fully furnished', 'adjective', 'đầy đủ nội thất', 'I rent a small, fully furnished apartment.'],
      ['natural light', 'noun phrase', 'ánh sáng tự nhiên', 'My room gets a lot of natural light in the morning.'],
      ['cramped', 'adjective', 'chật chội', 'The kitchen is a bit cramped for four people.'],
      ['easygoing', 'adjective', 'dễ tính, thoải mái', 'My best friend is easygoing and fun to be around.'],
      ['supportive', 'adjective', 'hay ủng hộ, giúp đỡ', 'My parents have always been supportive of my choices.'],
      ['take after', 'phrasal verb', 'giống (người thân)', 'I take after my mother; we are both quite stubborn.'],
      ['catch up with', 'phrasal verb', 'gặp để trò chuyện, cập nhật tin tức', 'I catch up with my old friends every few months.'],
      ['keep in touch with', 'phrase', 'giữ liên lạc với', 'I keep in touch with my cousins through group chats.'],
    ]),
    topicSections: [
      { name: 'I – HOME', questions: [
        { question: 'Do you live in a house or an apartment?', template: "At the moment, I'm living in a [type] in [area]. It's [adjective], and I share it with [people]. What I like about it is that [advantage].", options: { type: ['small apartment', 'three-storey house', 'rented room'], area: ['a residential area', 'the city centre', 'the outskirts of the city'], adjective: ['cosy', 'spacious', 'fully furnished', 'a bit cramped'], advantage: ["it's close to my workplace", 'it gets a lot of natural light', "it's quiet at night"] } },
        { question: 'What is your favourite room?', template: "My favourite room is definitely my [room]. It's [adjective], and I've decorated it with [things]. I spend most of my time there [activity], and it's the place where I can [feeling].", options: { room: ['bedroom', 'living room', 'kitchen'], things: ['some plants', 'family photos', 'a small bookshelf'], activity: ['reading', 'watching films', 'cooking with my family'], feeling: ['be myself', 'recharge my batteries', 'get some privacy'] } },
        { question: 'Is there anything you would like to change about your home?', template: "If I could change one thing, I'd [change], because at the moment [problem]. That would [result].", options: { change: ['make the kitchen bigger', 'add a balcony', 'buy a new desk'], problem: ["it's a bit cramped", "there isn't enough storage", 'it gets very hot in summer'], result: ['make my daily life easier', 'help me relax', 'give me more space to work'] } },
        { question: 'What is your neighbourhood like?', template: "I'd say it's a [adjective] neighbourhood. There's [place] within walking distance, so [benefit]. The only downside is that [problem].", options: { adjective: ['peaceful', 'friendly', 'lively'], place: ['a park', 'a market', 'a bus stop'], benefit: ["I don't need to travel far", 'I can go for a walk every evening'], problem: ['the street floods when it rains', "it's hard to find a parking space"] } },
      ] },
      { name: 'II – FAMILY AND FRIENDS', questions: [
        { question: 'Do you have a large family?', template: "Not really. There are [number] of us: [members]. We're a close-knit family, and we always try to [activity] together.", options: { activity: ['have dinner', 'visit our grandparents', 'spend the weekend'] } },
        { question: 'Who are you closest to in your family?', template: "I'm closest to my [person]. I look up to [him / her] because [he / she] is [adjective]. Whenever I have a problem, I know I can rely on [him / her].", options: { person: ['mother', 'father', 'older sister', 'grandfather'], adjective: ['hard-working', 'patient', 'supportive', 'open-minded'] } },
        { question: 'How often do you see your friends?', template: "Because of my busy schedule, I only see my friends [frequency]. We usually [activity] and catch up with each other. In between, we keep in touch [way].", options: { frequency: ['once or twice a month', 'at weekends', 'every few weeks'], activity: ['go for coffee', 'have dinner', 'play badminton'], way: ['through group chats', 'by phone'] } },
        { question: 'What makes a good friend?', template: "For me, a good friend is someone who is [adjective]. In other words, someone who [behaviour]. I'm lucky, because I have one or two friends like that.", options: { adjective: ['trustworthy', 'easygoing', 'honest', 'supportive'], behaviour: ['keeps my secrets', 'is there for me in difficult times', 'tells me the truth'] } },
        { question: 'Do you prefer spending time with family or friends?', template: "It really depends. If I want to [reason A], I'd rather be with my family. But if I feel like [reason B], I'll call my friends.", options: { reasonA: ['relax and feel at home', 'talk about something serious'], reasonB: ['trying something new', 'having a laugh'] } },
      ] },
    ],
    practiceExamples: [
      { question: 'What is your favourite room at home?', bands: [{ band: '6.5', answer: "My favourite room is definitely my bedroom. It isn't very big, but it's cosy and gets a lot of natural light in the morning. I've decorated it with a few plants and some family photos. After a busy day, it's the one place where I can close the door and recharge my batteries." }] },
      { question: 'Who are you closest to in your family?', bands: [{ band: '6.5', answer: "I get along well with everyone, but I'm closest to my older sister. We grew up sharing a room, so she knows me better than anyone. I really look up to her, because she's hard-working and never complains. Even now that we live in different cities, we keep in touch almost every day." }] },
    ],
    homeworkQuestions: ['Do you live in a house or an apartment?', 'How often do you see your friends?', 'What makes a good friend?', 'Is there anything you would like to change about your home?'],
  },
  write_1: {
    guides: [
      { title: 'Xác định dạng đề Task 1', parts: [
        { table: { head: ['Mốc thời gian', 'Dạng', 'Cần làm', 'Hay gặp'], rows: [
          ['Từ 2 mốc trở lên', 'Thay đổi theo thời gian', 'Tả xu hướng tăng, giảm, dao động', ['line graph', 'bar chart nhiều năm', 'table nhiều năm', 'maps']],
          ['Chỉ 1 mốc', 'So sánh', 'So sánh khác biệt và tỷ lệ giữa các nhóm', ['pie chart', 'bar chart 1 năm', 'table 1 năm']],
          ['Không có mốc', 'Quy trình (process)', 'Tả các bước theo thứ tự', ['process diagram']],
        ] } },
      ] },
      { title: 'Chọn chủ ngữ cho số liệu', parts: [
        { table: { head: ['Chủ ngữ', 'Đi với', 'Ví dụ'], rows: [
          ['the number of', 'danh từ đếm được số nhiều', 'The number of visitors rose to 500.'],
          ['the amount of', 'danh từ không đếm được', 'The amount of water used fell to 40 litres.'],
          ['the percentage / proportion of', 'cả hai loại, đơn vị %', 'The percentage of smokers was 25%.'],
          ['the … rate', 'cụm cố định: unemployment, birth, death, poverty', 'The birth rate remained at 12%.'],
          ['the price / sales / income of', 'dùng trực tiếp, không thêm “the number of” hay “the amount of”', 'The price of oil doubled.'],
        ] } },
        { h: 'Dùng “figure” để tránh lặp', table: { head: ['Khi nào', 'Dùng', 'Ví dụ'], rows: [
          ['Cùng đối tượng', 'this figure', 'The number of students was 100 in 1960. This figure doubled by 1970.'],
          ['Khác đối tượng', 'the figure for …', 'People ate 250 grams of chicken. The figure for beef was 100 grams.'],
        ] } },
        { h: 'Rút gọn mệnh đề quan hệ trong chủ ngữ', table: { head: ['Dạng', 'Cách rút gọn', 'Ví dụ'], rows: [
          ['Chủ động', 'bỏ who / which, đổi động từ thành V-ing', 'people who travel by train → people travelling by train'],
          ['Bị động', 'bỏ which + be, giữ V3', 'water which is used at home → water used at home'],
        ] } },
      ] },
    ],
    commonMistakes: [
      { wrong: 'the amount of price', right: 'the price', rule: 'price, sales và income đã là số liệu.' },
      { wrong: 'peaked in 70%', right: 'peaked at 70%', rule: 'peak at + số; reach a peak of + số.' },
      { wrong: 'It hit its lowest point at 5%.', right: 'It hit its lowest point of 5%.', rule: 'a peak of / a low of + số.' },
      { wrong: 'The figure reduced to 20%.', right: 'The figure fell / decreased to 20%.', rule: '“Reduce” thường cần tân ngữ hoặc dạng bị động: was reduced to.' },
    ],
    exercises: [
      { title: 'Exercise: translate into English', instructions: 'Dùng đủ 5 thành phần: chủ ngữ, xu hướng, mức độ, số liệu, thời gian.', questions: [
        'Số người đi xe buýt tăng nhẹ từ 2 triệu năm 2010 lên 2,3 triệu năm 2015.',
        'Lượng giấy được tái chế tăng mạnh trong suốt giai đoạn.',
        'Giá cà phê đạt đỉnh 6 đô la một ký vào năm 2011.',
        'Tỷ lệ thất nghiệp dao động giữa 4% và 6% từ năm 2000 đến 2010.',
        'Doanh số xe đạp giữ nguyên ở mức 50.000 chiếc trong 5 năm đầu.',
      ], answers: [
        'The number of people travelling by bus increased slightly from 2 million in 2010 to 2.3 million in 2015.',
        'The amount of paper recycled rose sharply throughout the period.',
        'The price of coffee peaked at 6 dollars per kilogram in 2011.',
        'The unemployment rate fluctuated between 4% and 6% from 2000 to 2010.',
        'Sales of bicycles remained unchanged at 50,000 units over the first five years.',
      ] },
    ],
  },
  write_2: {
    guides: [
      { title: 'Một ý, ba cấu trúc', parts: [
        { table: { head: ['Cấu trúc', 'Ví dụ'], rows: [
          ['S + verb + adverb + number + time', 'Car sales fell slightly to 20,000 in 2010.'],
          ['There was a/an + adjective + noun + number + in + S + time', 'There was a slight fall to 20,000 in car sales in 2010.'],
          ['S + saw / experienced / recorded + a/an + adjective + noun + number + time', 'Car sales saw a slight fall to 20,000 in 2010.'],
        ] }, note: 'Đổi cấu trúc giữa các câu để đoạn văn không bị lặp.' },
        { h: 'Khi đồ thị có nhiều đoạn', steps: ['Chia đường thành các đoạn: ổn định, tăng, giảm.', 'Viết một câu cho mỗi đoạn, mỗi câu dùng một cấu trúc khác nhau.', 'Từ câu thứ hai, thay chủ ngữ bằng “this figure”.'] },
      ] },
    ],
    exercises: [
      { title: 'Exercise: rewrite in two other ways', instructions: 'Viết lại mỗi câu bằng “There was…” và “S + experienced / saw / recorded…”.', questions: [
        'The number of cyclists rose considerably to 8,000 in 2018.',
        'The price of rice dropped gradually to 1 dollar per kilogram over the decade.',
        'Ticket sales increased sharply to 30,000 in July.',
      ], answers: [
        'There was a considerable rise to 8,000 in the number of cyclists in 2018. / The number of cyclists experienced a considerable rise to 8,000 in 2018.',
        'There was a gradual drop to 1 dollar per kilogram in the price of rice over the decade. / The price of rice saw a gradual drop to 1 dollar per kilogram over the decade.',
        'There was a sharp increase to 30,000 in ticket sales in July. / Ticket sales recorded a sharp increase to 30,000 in July.',
      ] },
    ],
  },
  write_3: {
    guides: [
      { title: 'Viết trọn một đoạn xu hướng', parts: [
        { steps: ['Câu đầu: In + năm đầu, S + started at / was + số liệu, …', 'Nối diễn biến tiếp theo bằng “which then”, “before + V-ing” hoặc “After that”.', 'Đổi sang đối tượng khác bằng “Similarly”, “In contrast” hoặc “Meanwhile”.', 'Kết thúc bằng số liệu ở mốc cuối.'] },
        { h: 'However hay In contrast?', table: { head: ['Từ nối', 'Dùng khi', 'Ví dụ'], rows: [
          ['However', 'cùng một đối tượng, đổi hướng', 'The price rose to 100 dollars. However, it fell to 80 dollars in March.'],
          ['In contrast / By contrast', 'hai đối tượng, hướng ngược nhau', 'Sales in the north grew. In contrast, sales in the south fell.'],
          ['Meanwhile', 'hai đối tượng, không giống cũng không trái ngược', 'Bus use grew. Meanwhile, train use stayed at 500.'],
        ] } },
      ] },
    ],
    exercises: [
      { title: 'Exercise: choose the connector', instructions: 'Điền: which then, After that, Similarly, In contrast. Mỗi cụm dùng một lần.', passage: 'In 2000, around 3 million people visited the city by train, (1) ______ rose to 5 million in 2010. (2) ______, the figure climbed again and reached 6 million in 2020. (3) ______, the number of visitors arriving by plane grew from 1 million to 4 million over the period. (4) ______, coach travel lost half of its passengers.', questions: ['Gap 1', 'Gap 2', 'Gap 3', 'Gap 4'], answers: ['which then', 'After that (same figure, next step in time)', 'Similarly (a different subject, same direction)', 'In contrast (a different subject, opposite direction)'] },
    ],
  },
  write_4: {
    guides: [
      { title: 'Paraphrase đối tượng hay gặp', parts: [
        { table: { head: ['Đề bài', 'Cách viết lại'], rows: [
          ['CO₂ emissions per person', ['the amount of CO₂ emitted by each person', 'carbon dioxide produced per person', 'CO₂ output per person']],
          ['goods transported by rail', ['freight carried by rail', 'the amount of goods moved by rail', 'rail transport']],
          ['modes of transport', ['means of transport', 'types of transport']],
          ['Internet users', ['people who used the Internet', 'people with Internet access']],
        ] } },
        { h: 'Until và by', table: { head: ['Cụm', 'Nghĩa', 'Ví dụ'], rows: [
          ['remained unchanged until + năm', 'giữ nguyên cho tới năm đó', 'It remained unchanged until 1994.'],
          ['by + năm', 'tính đến năm đó, có thể xảy ra sớm hơn', 'It had reached 5 tonnes by 1997.'],
          ['at the end of the period', 'đúng thời điểm cuối', 'It stood at 6 tonnes at the end of the period.'],
        ] } },
      ] },
    ],
  },
  write_6: {
    guides: [
      { title: 'Paraphrase cho đề tiêu thụ và hộ gia đình', parts: [
        { table: { head: ['Đề bài', 'Cách viết lại'], rows: [
          ['food consumption', ['the consumption of food', 'the amount of food consumed']],
          ['per person', ['per capita', 'by each person']],
          ['weekly', ['per week', 'every week']],
          ['households with two cars', ['two-car households', 'households owning two cars']],
        ] }, note: 'Bảng số liệu gọi là “the table”, không gọi là “the table chart”.' },
        { h: 'Khi gần như tất cả cùng một hướng', example: 'Overall, the consumption of most types of food increased, with the exception of meat.' },
      ] },
    ],
  },
}
