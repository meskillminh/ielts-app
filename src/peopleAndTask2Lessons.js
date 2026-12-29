// Speaking 8 (People) and Writing Task 2 lessons 1-3.
// Methods and phrase lists follow the course documents; exercises and model answers are original.
const words = (prefix, rows) => rows.map(([word, type, definition, example], i) => ({ id: `${prefix}_v${i + 1}`, word, type, definition, example }))
const q = (question, template, options) => ({ question, template, options })

export const speakingLessonPeople = {
  id: 's8_people',
  category: 'Speaking',
  title: 'Lesson 8: People (Part 1)',
  summary: [
    'Nhận ra loại câu hỏi trước (Who, What kind, Do you like, How often, Would you like, A or B), vì mỗi loại có một cách mở rộng riêng.',
    'Đừng chỉ nói “He is nice”. Hãy nêu một tính cách cụ thể, rồi thêm lý do hoặc ví dụ.',
    'Câu trả lời tốt dài khoảng 3 câu: trả lời thẳng, giải thích, ví dụ hoặc kết quả.',
  ],
  structures: [
    { id: 's8p_1', name: 'Nói về phẩm chất bạn cần', formula: 'First, I need a … who is … This is because … Besides, someone who is … is also important.', example: 'First, I need a friend who is reliable. This is because I like to know that someone will keep their promises. Besides, someone who is humorous is also important, as we can laugh together.' },
    { id: 's8p_2', name: 'Tả người bằng mệnh đề quan hệ', formula: "She's / He's the one who + V…", example: "My sister is the one who understands me most." },
    { id: 's8p_3', name: 'Tả bản thân', formula: 'I consider myself (to be) a/an + adjective + person', example: 'I consider myself a fairly reserved person.' },
    { id: 's8p_4', name: 'Thay đổi theo thời gian', formula: 'As I grew older, I realised that + clause', example: 'As I grew older, I realised that quality matters more than quantity.' },
    { id: 's8p_5', name: 'Nói về ảnh hưởng', formula: 'S + inspire / motivate / encourage + sb + to V', example: 'My teacher inspired me to study abroad.' },
  ],
  vocabulary: words('s8p', [
    ['get along well with', 'phrase', 'hòa hợp với', 'I get along well with most of my colleagues.'],
    ['have a lot in common', 'phrase', 'có nhiều điểm chung', 'We have a lot in common, especially our taste in music.'],
    ['look up to', 'phrasal verb', 'ngưỡng mộ', 'I have always looked up to my grandfather.'],
    ['rely on', 'phrasal verb', 'dựa vào, tin cậy', 'I can rely on her whenever I have a problem.'],
    ['lend sb a hand', 'idiom', 'giúp ai một tay', 'Our neighbours are always there to lend us a hand.'],
    ['confide in', 'phrasal verb', 'tâm sự với', 'I usually confide in my older sister.'],
    ['set a good example', 'phrase', 'làm gương', 'My father sets a good example for the whole family.'],
    ['bring out the best in me', 'phrase', 'giúp tôi thể hiện điều tốt nhất', 'My best friend brings out the best in me.'],
    ['emotional support', 'noun phrase', 'sự hỗ trợ tinh thần', 'My mother gives me a lot of emotional support.'],
    ['strike up a conversation', 'phrase', 'bắt chuyện', 'She can strike up a conversation with total strangers.'],
    ['open up my social circle', 'phrase', 'mở rộng vòng bạn bè', 'Joining a club really opened up my social circle.'],
    ['spend quality time with', 'phrase', 'dành thời gian ý nghĩa với', 'I try to spend quality time with my family on Sundays.'],
    ['strengthen our friendship', 'phrase', 'làm tình bạn bền chặt hơn', 'That trip strengthened our friendship.'],
    ['trustworthy', 'adjective', 'đáng tin cậy', 'A good friend should be trustworthy.'],
    ['considerate', 'adjective', 'chu đáo, biết nghĩ cho người khác', 'He is considerate and never plays music at night.'],
    ['open-minded', 'adjective', 'cởi mở', 'I enjoy talking to open-minded people.'],
  ]),
  guides: [
    { title: 'Loại câu hỏi và cách mở rộng', parts: [
      { table: { head: ['Câu hỏi', 'Cách trả lời', 'Ví dụ'], rows: [
        ['Who…?', 'người đó + mối quan hệ', "I'd say my cousin Lan. We grew up in the same house."],
        ['What kind of people…?', 'tính cách + giải thích', 'I like people who are honest, because I always know what they think.'],
        ['Do you like…?', 'có hoặc không + lý do', 'Yes, I do, since I can learn something new from everyone.'],
        ['How often…?', 'tần suất + hoạt động', 'About twice a month. We usually have dinner together.'],
        ['What do you admire about…?', 'phẩm chất + ví dụ', 'Her patience. She has never raised her voice at me.'],
        ['Would you like to…?', 'ý kiến + lý do', "I'd love to, because it would open up my social circle."],
        ['A or B?', 'chọn một + so sánh', "I'd go for a few close friends. It's easier to trust them."],
      ] } },
    ] },
    { title: 'Tính từ tả tính cách', parts: [
      { table: { head: ['Nhóm', 'Tính từ'], rows: [
        ['Hòa đồng', ['friendly', 'outgoing / extroverted', 'sociable', 'talkative', 'easy-going']],
        ['Tốt bụng', ['kind-hearted', 'thoughtful', 'considerate', 'generous', 'supportive']],
        ['Đáng tin', ['reliable', 'trustworthy', 'honest']],
        ['Trong công việc', ['hardworking', 'ambitious', 'patient']],
        ['Khác', ['humorous', 'open-minded', 'reserved (kín đáo, ít nói)']],
      ] } },
    ] },
    { title: 'Nói về mối quan hệ và ảnh hưởng', parts: [
      { table: { head: ['Ý', 'Cụm từ'], rows: [
        ['Thân thiết', ['have a close relationship with', 'share similar interests', 'have a lot in common', 'keep in touch with']],
        ['Gặp gỡ', ['meet up / get together', 'make friends with', 'whenever possible', 'spend quality time with']],
        ['Giúp đỡ', ['be always there to lend sb a hand', "ask for sb's advice", 'rely on', 'confide in']],
        ['Ảnh hưởng', ['set a good example', 'inspire me to', 'motivate / encourage me to', 'teach me valuable lessons', 'help me see things differently', 'bring out the best in me']],
      ] } },
    ] },
  ],
  topicSections: [
    { name: 'Friends', questions: [
      q('Do you have many friends?', "I wouldn't say I have a lot of friends, but I have [number] close ones. As I grew older, I realised that [reason].", { number: ['two or three', 'a handful of'], reason: ['quality matters more than quantity', 'it takes time to build trust'] }),
      q('What do you usually do with your friends?', 'We usually [activity] whenever possible. It helps us [result].', { activity: ['meet up for coffee', 'play badminton', 'cook dinner together'], result: ['strengthen our friendship', 'forget about work for a while'] }),
      q('What qualities are important in a friend?', 'First, I need a friend who is [quality 1]. This is because [reason]. Besides, someone who is [quality 2] is also important.', { 'quality 1': ['reliable', 'honest', 'supportive'], reason: ['I want someone I can confide in', 'I know they will keep their promises'], 'quality 2': ['humorous', 'open-minded', 'considerate'] }),
    ] },
    { name: 'Family members', questions: [
      q('Who are you closest to in your family?', "I'm closest to my [person]. She's / He's the one who [reason], so I always [action].", { person: ['mother', 'older brother', 'grandmother'], reason: ['understands me most', 'gives me emotional support'], action: ['ask for her advice', 'confide in him'] }),
      q('How often do you spend time with your family?', 'I try to spend quality time with them [frequency]. We often [activity].', { frequency: ['every evening', 'at least once a week', 'whenever I go back to my hometown'], activity: ['have dinner together', 'watch a film', 'visit our relatives'] }),
    ] },
    { name: 'People you admire', questions: [
      q('Who do you admire most?', "The person I look up to most is [person], because he or she is [quality]. For example, [detail]. That has inspired me to [action].", { person: ['my father', 'my first boss', 'a teacher at my high school'], quality: ['hardworking', 'patient', 'generous'], detail: ['he has worked two jobs for years', 'she always stayed late to help us'], action: ['try harder', 'help other people'] }),
    ] },
    { name: 'Personality', questions: [
      q('How would you describe yourself?', 'I consider myself a fairly [adjective] person. For instance, [example]. However, I can be a bit [other side] when [situation].', { adjective: ['easy-going', 'reserved', 'outgoing'], example: ['I rarely get angry', 'I prefer listening to talking'], 'other side': ['talkative', 'impatient', 'shy'], situation: ["I'm with close friends", "I'm under pressure", 'I meet new people'] }),
    ] },
    { name: 'Meeting new people', questions: [
      q('Do you like meeting new people?', "[Answer]. I find it [adjective] to strike up a conversation with strangers, but it's a great way to [benefit].", { Answer: ['Yes, definitely', 'It depends on my mood', 'Not really, to be honest'], adjective: ['easy', 'a little scary', 'quite exciting'], benefit: ['open up my social circle', 'see things differently'] }),
    ] },
    { name: 'Old and young people', questions: [
      q('Do you enjoy talking to older people?', 'Yes, I do. Older people have [experience], so they can [benefit]. The only problem is that [difference].', { experience: ['a lot of life experience', 'so many stories to tell'], benefit: ['teach me valuable lessons', 'give me useful advice'], difference: ['we sometimes have different opinions', "we don't always share the same interests"] }),
    ] },
    { name: 'Neighbours and colleagues', questions: [
      q('Do you get along well with your neighbours?', "I'd say so. Most of them are [adjective], and they're always there to lend a hand. Last month, for example, [example].", { adjective: ['friendly', 'considerate', 'kind-hearted'], example: ['one of them looked after my cat', 'they helped me carry a new sofa upstairs'] }),
      q('Is it better to work with people you like?', "I think so. When you get along well with your colleagues, [benefit]. Still, [other side].", { benefit: ['it is easier to ask for help', 'even a busy day feels shorter'], 'other side': ['you need to stay professional', 'you can learn a lot from someone different'] }),
    ] },
  ],
  practiceExamples: [
    { question: 'Do you prefer to have a few close friends or many friends?', bands: [
      { band: '5.0', answer: 'I prefer a few close friends. They understand me and they help me when I have problems. If I have many friends, I cannot meet all of them.' },
      { band: '6.5', answer: "I'd definitely go for a few close friends. When I was at school I wanted to know everyone, but as I grew older, I realised that quality matters more than quantity. With two or three people I can really confide in, I never feel that I have to pretend." },
    ] },
    { question: 'Which person in your family are you most similar to?', bands: [
      { band: '5.0', answer: 'I am similar to my mother. We are both quiet and we like cooking. My father is very talkative, so he is different from me.' },
      { band: '6.5', answer: "Probably my mother. We're both rather reserved, and we'd choose a quiet evening at home over a big party any day. We also share similar interests, like gardening and old films, so it's very easy to spend time together. My father, on the other hand, can strike up a conversation with anyone." },
    ] },
    { question: 'Is there a teacher who influenced you?', bands: [
      { band: '6.5', answer: "Yes, my high school literature teacher. She was strict but incredibly patient, and she always found something positive to say about our work. She encouraged me to read in English, which I thought was impossible at the time. Looking back, I think she really brought out the best in me." },
    ] },
    { question: 'Do you talk to your neighbours often?', bands: [
      { band: '5.0', answer: 'Not very often, because I am busy. But they are friendly. Sometimes we say hello in the morning.' },
      { band: '6.5', answer: "Not as often as I'd like to, since most of us leave early and come home late. That said, I get along well with the couple next door. They're very considerate, and we look after each other's plants when one of us is away." },
    ] },
  ],
  homeworkQuestions: [
    'What kind of people do you find it difficult to work with?',
    'Has your personality changed since you were a child?',
    'Would you like to have a famous friend? Why or why not?',
    'What can young people learn from older people?',
    'Who do you usually ask for advice?',
  ],
}

export const writingTask2Lessons = [
  {
    id: 't2_1',
    category: 'Writing',
    title: 'Task 2 Lesson 1 - Paraphrase đề bài',
    summary: [
      'Paraphrase là viết lại câu đề với nghĩa giữ nguyên, nhưng dùng từ hoặc cấu trúc khác.',
      'Có 4 cách: từ đồng nghĩa, đổi từ loại, chuyển sang bị động, và dùng chủ ngữ giả. Kết hợp 2 cách là đủ cho một câu.',
      'Thay cả cụm từ, đừng thay từng từ một. Sau khi thay, kiểm tra lại số ít, số nhiều và chia động từ.',
    ],
    structures: [
      { id: 't21_1', name: 'Bị động với động từ khuyết thiếu', formula: 'can / should / must + be + V3', example: 'Governments should ban plastic bags. → Plastic bags should be banned by governments.' },
      { id: 't21_2', name: 'Bị động hiện tại đơn', formula: 'am / is / are + V3', example: 'Many people use smartphones. → Smartphones are used by many people.' },
      { id: 't21_3', name: 'Bị động hiện tại hoàn thành', formula: 'have / has + been + V3', example: 'Technology has changed our lives. → Our lives have been changed by technology.' },
      { id: 't21_4', name: 'Chủ ngữ giả “It”', formula: 'It is + widely believed / often argued / commonly thought + that + clause', example: 'It is widely believed that exercise improves mental health.' },
      { id: 't21_5', name: 'Chủ ngữ giả “There”', formula: 'There is a common belief that + clause', example: 'There is a common belief that city life is stressful.' },
    ],
    vocabulary: words('t21', [
      ['sufficient / adequate', 'adjective', 'đủ (= enough)', 'Many families do not have sufficient income.'],
      ['an excessive number of', 'phrase', 'quá nhiều (đếm được)', 'An excessive number of cars causes traffic jams.'],
      ['a significant number of', 'phrase', 'rất nhiều (= many)', 'A significant number of students work part-time.'],
      ['the authorities', 'noun', 'chính quyền', 'The authorities should improve public transport.'],
      ['detrimental', 'adjective', 'có hại (= bad)', 'Fast food has a detrimental effect on health.'],
      ['beneficial', 'adjective', 'có lợi (= good)', 'Reading is beneficial to young children.'],
      ['tackle', 'verb', 'giải quyết (= solve)', 'We need new ways to tackle pollution.'],
      ['enhance', 'verb', 'cải thiện (= improve)', 'Travel can enhance our understanding of other cultures.'],
      ['utilise', 'verb', 'sử dụng (= use)', 'Schools should utilise technology more often.'],
      ['enter the labour market', 'phrase', 'bước vào thị trường lao động', 'Many graduates enter the labour market every year.'],
      ['financial resources', 'noun phrase', 'nguồn tài chính (= money)', 'Small towns often lack financial resources.'],
      ['public figure', 'noun phrase', 'người của công chúng', 'Public figures have little privacy.'],
    ]),
    guides: [
      { title: 'Cách một: dùng từ đồng nghĩa', parts: [
        { steps: ['Tìm từ khóa trong đề: danh từ, động từ, tính từ quan trọng.', 'Tìm từ hoặc cụm từ đồng nghĩa cho từng từ khóa.', 'Ghép lại thành câu, rồi kiểm tra chia động từ và số ít, số nhiều.'] },
        { h: 'Bảng từ đồng nghĩa hay dùng', table: { head: ['Từ trong đề', 'Có thể thay bằng'], rows: [
          ['people', ['individuals', 'citizens', 'members of society']],
          ['students', ['learners', 'pupils (học sinh phổ thông)', 'undergraduates (sinh viên đại học)']],
          ['workers', ['employees', 'the workforce']],
          ['government', ['the authorities', 'policy-makers']],
          ['job', ['occupation', 'profession', 'employment']],
          ['money', ['financial resources', 'funds']],
          ['famous people', ['celebrities', 'public figures']],
          ['effect', ['impact', 'influence', 'consequence']],
          ['many', ['numerous', 'a significant number of']],
          ['too many', ['an excessive number of']],
          ['enough', ['sufficient', 'adequate']],
          ['important', ['crucial', 'vital', 'essential']],
          ['good', ['beneficial', 'positive']],
          ['bad', ['harmful', 'negative', 'adverse', 'detrimental']],
          ['improve', ['enhance', 'boost']],
          ['change', ['alter', 'transform', 'modify']],
          ['solve', ['address', 'tackle']],
          ['use', ['utilise', 'make use of']],
          ['think', ['believe', 'argue', 'maintain']],
          ['should', ['ought to', 'it is advisable for sb to']],
        ] }, note: '“Consequence” thường mang nghĩa xấu. Nói “get a job” hoặc “find employment”, không nói “obtain a work”.' },
      ] },
      { title: 'Cách hai: đổi từ loại', parts: [
        { table: { head: ['Kiểu đổi', 'Câu gốc', 'Câu mới'], rows: [
          ['Động từ → danh từ', 'Cities grow quickly.', 'The growth of cities is rapid.'],
          ['Tính từ → danh từ', 'Clean water is important.', 'The importance of clean water cannot be ignored.'],
          ['Trạng từ → tính từ', 'Technology develops rapidly.', 'the rapid development of technology'],
        ] } },
        { h: 'Danh từ nên nhớ', table: { head: ['Tính từ', 'Danh từ'], rows: [['important', 'importance'], ['available', 'availability'], ['aware', 'awareness'], ['convenient', 'convenience'], ['popular', 'popularity']] } },
      ] },
      { title: 'Cách ba: chuyển sang bị động', parts: [
        { steps: ['Tìm tân ngữ của câu gốc và đưa lên đầu.', 'Giữ nguyên thì, thêm “be” và V3.', 'Thêm “by + người làm” nếu thông tin đó cần thiết.'] },
        { table: { head: ['Chủ động', 'Bị động'], rows: [
          ['Parents should limit screen time.', 'Screen time should be limited by parents.'],
          ['Schools have introduced new subjects.', 'New subjects have been introduced by schools.'],
          ['Tourists visit the area every year.', 'The area is visited by tourists every year.'],
        ] } },
      ] },
      { title: 'Cách bốn: dùng chủ ngữ giả', parts: [
        { table: { head: ['Thay cho', 'Mẫu câu'], rows: [
          ['Some people think that…', ['It is often argued that…', 'It is commonly believed that…']],
          ['Many people believe that…', ['It is widely believed that…', 'There is a common belief that…']],
          ['It is good to…', ['It is beneficial for sb to…', 'It is advisable for sb to…']],
        ] } },
        { h: 'Kết hợp hai cách', text: 'Đề: Some people think that schools should teach children to cook.\nTừ đồng nghĩa + chủ ngữ giả + bị động: It is often argued that cooking skills should be taught to pupils at school.' },
      ] },
    ],
    commonMistakes: [
      { wrong: 'A significant number of student work.', right: 'A significant number of students work.', rule: 'Sau “a number of” là danh từ số nhiều.' },
      { wrong: 'It is believe that…', right: 'It is believed that…', rule: 'Chủ ngữ giả dùng V3.' },
      { wrong: 'Plastic bags should banned.', right: 'Plastic bags should be banned.', rule: 'Bị động với “should” phải có “be”.' },
      { wrong: 'obtain a work', right: 'get a job / find employment', rule: '“Work” không đếm được khi nghĩa là công việc.' },
      { wrong: 'It is crucial that we improving education.', right: 'It is crucial for us to improve education.', rule: 'It is + adj + for sb + to V.' },
    ],
    exercises: [
      {
        title: 'Exercise 1: Thay cụm từ in trong ngoặc kép',
        instructions: 'Viết lại câu với từ đồng nghĩa.',
        questions: ['“Many people” do not have “enough” time to cook.', 'The “government” should “solve” this problem.', 'Social media has a “bad effect” on “students”.', '“Too many” tourists can “change” a small town.', 'Regular exercise is “good” for “workers”.'],
        answers: ['A significant number of individuals do not have sufficient time to cook.', 'The authorities should address / tackle this problem.', 'Social media has an adverse impact on learners.', 'An excessive number of tourists can transform a small town.', 'Regular exercise is beneficial for employees.'],
      },
      {
        title: 'Exercise 2: Đổi cấu trúc',
        instructions: 'Viết lại câu theo gợi ý trong ngoặc.',
        questions: ['Companies should protect customer data. (bị động)', 'The internet has changed the way we learn. (bị động)', 'Some people think that zoos are cruel. (chủ ngữ giả)', 'Online shopping has become popular quickly. (đổi từ loại: the … popularity of)', 'People throw away millions of bottles every day. (bị động)'],
        answers: ['Customer data should be protected by companies.', 'The way we learn has been changed by the internet.', 'It is often argued that zoos are cruel.', 'The popularity of online shopping has grown quickly.', 'Millions of bottles are thrown away every day.'],
      },
    ],
    homeworkQuestions: [
      'Paraphrase in two ways: “Many people believe that children should learn to swim at school.”',
      'Paraphrase in two ways: “Cars cause serious problems in big cities.”',
      'Paraphrase in two ways: “Employers should give workers more holidays.”',
      'Choose five words from the synonym table and write one sentence for each.',
    ],
  },
  {
    id: 't2_1b',
    category: 'Writing',
    title: 'Task 2 Lesson 1.2 - Viết mở bài',
    summary: [
      'Mở bài chỉ cần 2 câu: câu 1 paraphrase đề, câu 2 trả lời thẳng câu hỏi của đề.',
      'Xác định dạng đề trước, vì câu 2 khác nhau theo từng dạng.',
      'Trong 5–7 phút là phải viết xong mở bài. Đừng đưa lý do chi tiết hay ví dụ vào đây.',
    ],
    structures: [
      { id: 't2b_1', name: 'Vì + câu', formula: 'because / as / since + S + V', example: 'Many firms are moving away because rents are high in big cities.' },
      { id: 't2b_2', name: 'Vì + danh từ', formula: 'because of / due to + noun / V-ing', example: 'Many firms are moving away due to high rents in big cities.' },
      { id: 't2b_3', name: 'Đóng vai trò quan trọng', formula: 'play a / an + crucial / vital / essential + role / part + in + noun / V-ing', example: 'Luck plays an essential part in achieving success.' },
      { id: 't2b_4', name: 'Hai quan điểm trái ngược', formula: 'Some people believe that + A, whereas others argue that + B', example: 'Some people believe that homework is useful, whereas others argue that it causes stress.' },
      { id: 't2b_5', name: 'Như vậy, như thế', formula: 'such + a/an + adj + singular noun / such + adj + plural noun', example: 'Such costly celebrations are often seen as wasteful.' },
    ],
    vocabulary: words('t2b', [
      ['cover the cost', 'phrase', 'chi trả chi phí', 'The state should cover the cost of school meals.'],
      ['pursue higher education', 'phrase', 'theo học bậc cao hơn', 'More young people now pursue higher education.'],
      ['tertiary education', 'noun phrase', 'giáo dục đại học', 'Tertiary education is expensive in some countries.'],
      ['adversely affect', 'phrase', 'ảnh hưởng xấu tới', 'Noise adversely affects our sleep.'],
      ['relocate', 'verb', 'chuyển địa điểm', 'The company relocated to the countryside.'],
      ['rural / urban areas', 'noun phrase', 'nông thôn / thành thị', 'Life in rural areas is usually calmer than in urban areas.'],
      ['be heavily dependent on', 'phrase', 'phụ thuộc nhiều vào', 'We are heavily dependent on our phones.'],
      ['technological devices', 'noun phrase', 'thiết bị công nghệ', 'Children use technological devices every day.'],
      ['leisure time', 'noun phrase', 'thời gian rảnh', 'He spends his leisure time gardening.'],
      ['allocate money to', 'phrase', 'phân bổ tiền cho', 'Families allocate a lot of money to weddings.'],
      ['wasteful', 'adjective', 'lãng phí', 'Large parties can be wasteful.'],
      ['strike a work-life balance', 'phrase', 'cân bằng công việc và cuộc sống', 'Few managers strike a healthy work-life balance.'],
      ['accomplish', 'verb', 'đạt được', 'Only a minority of people accomplish this goal.'],
      ['along with', 'phrase', 'cùng với', 'Cities are growing, along with their problems.'],
    ]),
    guides: [
      { title: 'Mẫu câu theo dạng đề', parts: [
        { text: 'Câu 1 luôn là paraphrase đề. Câu 2 chọn theo bảng dưới đây.' },
        { table: { head: ['Dạng đề', 'Đề hỏi', 'Câu 2'], rows: [
          ['Agree / Disagree', 'To what extent do you agree or disagree?', 'Personally, I completely agree / disagree with this statement, and the reasons will be explained below.'],
          ['Advantages / Disadvantages', 'Do the advantages outweigh the disadvantages?', 'Personally, I believe that the advantages outweigh the disadvantages, and the reasons will be explained below.'],
          ['Positive / Negative', 'Is this a positive or negative development?', 'Personally, I believe that this is a largely positive / negative development, and the reasons will be explained below.'],
          ['Discussion', 'Discuss both views and give your opinion.', 'Personally, I agree with the first / second view, and the reasons will be explained below.'],
          ['Cause / Solution', 'What are the causes? What can be done?', 'This essay will examine the main causes of the problem and suggest some solutions.'],
        ] }, note: 'Khi đã quen, hãy thay “the reasons will be explained below” bằng hai ý chính của bạn, ví dụ “because it saves time and reduces costs”.' },
      ] },
      { title: 'Từ thay thế theo chủ đề', parts: [
        { table: { head: ['Ý', 'Cách nói'], rows: [
          ['học đại học', ['study at university', 'pursue higher education', 'pursue tertiary education']],
          ['khuyến khích ai làm gì', ['encourage sb to V', 'motivate sb to V']],
          ['chuyển đi', ['move', 'relocate']],
          ['nông thôn', ['the countryside', 'rural areas']],
          ['phụ thuộc vào', ['depend on', 'rely on', 'be heavily dependent on']],
          ['thời gian rảnh', ['free time', 'spare time', 'leisure time']],
          ['quan trọng', ['essential', 'vital', 'crucial', 'key']],
          ['lãng phí', ['a waste of money', 'wasteful', 'unnecessary spending']],
          ['cân bằng công việc và cuộc sống', ['achieve / strike / maintain a work-life balance', 'balance professional and personal life']],
          ['đạt được', ['achieve', 'accomplish', 'succeed in + V-ing']],
        ] } },
      ] },
    ],
    commonMistakes: [
      { wrong: 'due to the city is polluted', right: 'because the city is polluted / due to pollution in the city', rule: '“Due to” và “because of” đi với danh từ, không đi với câu.' },
      { wrong: 'I am completely agree.', right: 'I completely agree.', rule: '“Agree” là động từ, không dùng “am”.' },
      { wrong: 'the reasons will be explained bellow', right: 'the reasons will be explained below', rule: 'Chính tả: below có một chữ l.' },
      { wrong: 'others people think', right: 'other people think / others think', rule: '“Others” đứng một mình; “other” đi với danh từ.' },
      { wrong: 'Students are cover by the state.', right: "Students' fees are covered by the state.", rule: 'Bị động cần V3, và người ta chi trả học phí, không “chi trả” học sinh.' },
      { wrong: 'encourage companies move', right: 'encourage companies to move', rule: 'encourage + sb + to V.' },
    ],
    practiceExamples: [
      { question: 'Agree / Disagree: “Public transport should be free for everyone. To what extent do you agree or disagree?”', bands: [
        { band: '5.0', answer: 'Some people think that buses and trains should be free for all people. I completely agree with this idea and I will explain the reasons below.' },
        { band: '6.5', answer: 'It is often argued that all citizens should be able to travel on buses and trains free of charge. Personally, I completely agree with this statement, and the reasons will be explained below.' },
      ] },
      { question: 'Advantages / Disadvantages: “More and more people buy food online. Do the advantages outweigh the disadvantages?”', bands: [
        { band: '6.5', answer: 'An increasing number of consumers now order their groceries over the internet. Personally, I believe that the advantages of this trend outweigh the disadvantages, and the reasons will be explained below.' },
      ] },
      { question: 'Discussion: “Some people think pets are good for children. Others say they are a lot of trouble. Discuss both views and give your opinion.”', bands: [
        { band: '6.5', answer: 'Some people believe that keeping an animal at home is beneficial to young people, whereas others argue that it creates unnecessary work for the family. Personally, I agree with the first view, because pets teach children responsibility and give them emotional support.' },
      ] },
      { question: 'Cause / Solution: “Many young people sleep too little. What are the causes, and what can be done?”', bands: [
        { band: '6.5', answer: 'A significant number of young people do not get sufficient sleep at night. This essay will examine the main causes of this problem and suggest some measures to address it.' },
      ] },
    ],
    exercises: [
      {
        title: 'Exercise 1: Chọn dạng đề',
        instructions: 'Đề thuộc dạng nào: Agree / Disagree, Advantages / Disadvantages, Positive / Negative, Discussion hay Cause / Solution?',
        questions: ['Many towns are closing their libraries. Why is this happening, and what can be done?', 'Some say that sport should be a school subject, while others think it belongs to free time. Discuss both views and give your own opinion.', 'All workers should retire at the same age. To what extent do you agree or disagree?', 'People now read the news on their phones rather than in newspapers. Is this a positive or negative development?', 'Some students take a year off before university. Do the advantages outweigh the disadvantages?'],
        answers: ['Cause / Solution', 'Discussion', 'Agree / Disagree', 'Positive / Negative', 'Advantages / Disadvantages'],
      },
      {
        title: 'Exercise 2: Viết mở bài hoàn chỉnh',
        instructions: 'Viết 2 câu mở bài cho từng đề, rồi so với câu gợi ý.',
        questions: ['Children should help with housework. To what extent do you agree or disagree?', 'Many families now live far away from their relatives. Is this a positive or negative development?', 'Some people prefer to repair old things, while others prefer to buy new ones. Discuss both views and give your opinion.', 'The number of people who live alone is rising. What are the causes, and what problems can it lead to?'],
        answers: ['It is often argued that young people ought to take part in household chores. Personally, I completely agree with this statement, and the reasons will be explained below.', 'In many societies, families are now separated from their relatives by long distances. Personally, I believe that this is a largely negative development, and the reasons will be explained below.', 'Some individuals choose to have broken items fixed, whereas others would rather replace them. Personally, I agree with the first view, and the reasons will be explained below.', 'An increasing number of individuals are choosing to live on their own. This essay will examine the main causes of this trend and the problems that it may create.'],
      },
    ],
    homeworkQuestions: [
      'Education: “Schools should start later in the morning. To what extent do you agree or disagree?”',
      'Technology: “People use maps on their phones and no longer learn to find their own way. Is this a positive or negative development?”',
      'Environment: “Rivers in many countries are becoming dirtier. What are the causes, and what can be done?”',
      'Health: “Some people join a gym to keep fit, while others prefer to exercise outdoors. Discuss both views and give your opinion.”',
      'Work: “Many people change jobs several times. Do the advantages outweigh the disadvantages?”',
      'Culture: “Museums should be free. To what extent do you agree or disagree?”',
    ],
  },
  {
    id: 't2_2',
    category: 'Writing',
    title: 'Task 2 Lesson 2 - Mở rộng ý tưởng',
    summary: [
      'Hai kỹ thuật để đoạn văn dài và thuyết phục hơn: giả thuyết ngược (If-not) và nhượng bộ rồi phản biện (Admittedly…).',
      'Giả thuyết ngược: sau khi nêu lợi ích, nói điều xấu sẽ xảy ra nếu không có nó.',
      'Nhượng bộ: thừa nhận một điểm yếu nhỏ, sau đó chỉ ra vì sao quan điểm của bạn vẫn đúng.',
    ],
    structures: [
      { id: 't22_1', name: 'If-not với Without', formula: 'Without + noun, S + might / could + V, which + consequence', example: 'Without regular practice, learners might forget most new words, which could lead to frustration.' },
      { id: 't22_2', name: 'If-not với If', formula: 'If + S + do not / fail to + V, S + will / might + V', example: 'If cities fail to plant more trees, summers will become even hotter.' },
      { id: 't22_3', name: 'If-not với Otherwise', formula: 'Benefit. Otherwise, + consequence', example: 'Children should learn to manage money early. Otherwise, they may struggle with debt as adults.' },
      { id: 't22_4', name: 'Nhượng bộ và phản biện', formula: 'Admittedly, while + S + might / can + V, I believe that + stronger point + because…', example: 'Admittedly, while uniforms can be uncomfortable, I believe that they are worthwhile because they make pupils feel equal.' },
    ],
    vocabulary: words('t22', [
      ['mutual support', 'noun phrase', 'sự hỗ trợ lẫn nhau', 'Group work encourages mutual support.'],
      ['mutual understanding', 'noun phrase', 'sự thấu hiểu lẫn nhau', 'Travel develops mutual understanding between cultures.'],
      ['mutual respect', 'noun phrase', 'sự tôn trọng lẫn nhau', 'A good team is built on mutual respect.'],
      ['struggle with', 'phrasal verb', 'gặp khó khăn với', 'Many beginners struggle with pronunciation.'],
      ['distracting / distracted / distraction', 'word family', 'gây xao nhãng / bị xao nhãng / sự xao nhãng', 'The noise is distracting, so I get distracted easily.'],
      ['meet daily needs', 'phrase', 'đáp ứng nhu cầu hằng ngày', 'Some students work to meet their daily needs.'],
      ['cover living expenses', 'phrase', 'chi trả sinh hoạt phí', 'A part-time job helps to cover living expenses.'],
      ['be prone to / vulnerable to', 'phrase', 'dễ bị', 'Tired drivers are prone to accidents.'],
      ['suffer from', 'phrasal verb', 'mắc, chịu đựng', 'Many adults suffer from back pain.'],
      ['obesity / diabetes / heart disease', 'noun', 'béo phì / tiểu đường / bệnh tim', 'Poor diet can cause obesity and diabetes.'],
      ['commuting time', 'noun phrase', 'thời gian đi lại', 'Working from home saves commuting time.'],
      ['traffic volume', 'noun phrase', 'lưu lượng giao thông', 'New bus lanes reduced traffic volume.'],
      ['competitive', 'adjective', 'có sức cạnh tranh', 'Foreign languages make workers more competitive.'],
    ]),
    guides: [
      { title: 'Giả thuyết ngược (If-not)', parts: [
        { steps: ['Nêu lợi ích của việc bạn ủng hộ.', 'Hỏi: nếu không có việc đó thì chuyện gì xấu xảy ra?', 'Viết câu với “Without”, “If” hoặc “Otherwise”, rồi thêm hậu quả bằng “which”.'] },
        { h: 'Từ ý tới câu', table: { head: ['Lợi ích', 'Nếu không thì sao', 'Câu hoàn chỉnh'], rows: [
          ['Sleep helps students to concentrate.', 'mệt, điểm kém', 'Without enough sleep, students may find it hard to follow lessons, which can lower their grades.'],
          ['Street lights make people feel safe.', 'sợ ra ngoài buổi tối', 'If streets are left dark, many residents will avoid going out in the evening.'],
          ['Saving money prepares us for problems.', 'phải vay khi có việc gấp', 'People should save a little every month. Otherwise, one illness could force them to borrow money.'],
        ] } },
        { h: 'Lack dùng thế nào', table: { head: ['Từ loại', 'Cấu trúc', 'Ví dụ'], rows: [
          ['động từ', 'S + lack + noun', 'Many villages lack clean water.'],
          ['danh từ', 'a / the lack of + noun', 'A lack of clean water causes disease.'],
        ] }, note: 'Không nói “lack of” khi lack là động từ: “They lack money”, không phải “They lack of money”.' },
      ] },
      { title: 'Nhượng bộ và phản biện (Admittedly)', parts: [
        { steps: ['Tìm một điểm yếu nhỏ của ý bạn chọn.', 'Viết điểm yếu đó sau “Admittedly, while…”, dùng might hoặc can để giảm nhẹ.', 'Viết phần mạnh hơn sau “I believe that…”, kèm lý do hoặc cách khắc phục.'] },
        { h: 'Từ ý tới câu', table: { head: ['Điểm yếu nhỏ', 'Lý do mạnh hơn', 'Câu hoàn chỉnh'], rows: [
          ['Public transport can be slow.', 'rẻ và sạch hơn', 'Admittedly, while buses can be slow, I believe that they are the better choice because they are cheaper and cause less pollution.'],
          ['Learning music takes time.', 'rèn tính kiên nhẫn', 'Admittedly, while learning an instrument takes years, I believe that it is worthwhile because it teaches children patience.'],
          ['Group work can be noisy.', 'đặt quy tắc trước', 'Admittedly, while group work can be distracting, I believe that it is effective if students agree on clear rules beforehand.'],
        ] }, note: '“While” hoặc “although” đã nối hai vế, nên không thêm “but”.' },
      ] },
      { title: 'Xây một đoạn văn với cả hai kỹ thuật', parts: [
        { h: 'Đề và ý chính', text: 'Đề: Schools should have a garden. Ý chính: a garden teaches children about food.' },
        { table: { head: ['Bước', 'Câu'], rows: [
          ['Ý chính', 'A school garden helps children to understand where their food comes from.'],
          ['Giải thích', 'When they plant and water vegetables themselves, they learn how much work is needed to grow a single tomato.'],
          ['If-not', 'Without this experience, many city children might believe that food simply comes from a supermarket, which could make them careless about waste.'],
          ['Nhượng bộ', 'Admittedly, while a garden requires money and space, I believe that even a few boxes on a roof are enough to give pupils this valuable lesson.'],
        ] } },
      ] },
    ],
    commonMistakes: [
      { wrong: 'Although it is expensive, but it is useful.', right: 'Although it is expensive, it is useful.', rule: 'Không dùng “although” cùng với “but”.' },
      { wrong: 'People lack of money.', right: 'People lack money. / There is a lack of money.', rule: 'Động từ “lack” đi thẳng với danh từ.' },
      { wrong: 'I feel distracting.', right: 'I feel distracted.', rule: '-ed cho cảm giác của người, -ing cho tính chất của việc.' },
      { wrong: 'Despite working from home can be lonely, …', right: 'Although working from home can be lonely, …', rule: '“Despite” đi với danh từ hoặc V-ing, không đi với câu.' },
      { wrong: 'spend hours to do homework', right: 'spend hours doing homework', rule: 'spend + time + V-ing.' },
    ],
    exercises: [
      {
        title: 'Exercise 1: Viết tiếp câu If-not',
        instructions: 'Hoàn thành câu để nêu hậu quả.',
        questions: ['Libraries give everyone access to books. Without public libraries, …', 'Breakfast gives us energy. If people skip breakfast, …', 'Workers need short breaks. Otherwise, …', 'Recycling saves natural resources. If households refuse to recycle, …'],
        answers: ['… poorer families might not be able to afford books, which could widen the gap in education.', '… they may feel tired and find it difficult to concentrate at work.', '… they may become exhausted and make more mistakes.', '… more waste will be buried or burned, leading to serious pollution.'],
      },
      {
        title: 'Exercise 2: Nối và viết câu Admittedly',
        instructions: 'Nối ý 1–4 với lý do phù hợp trong danh sách: (a) it saves travel time, (b) it offers fresh air and quiet, (c) it broadens our horizons, (d) it keeps us healthy. Sau đó viết câu hoàn chỉnh với “Admittedly, while…, I believe that…”.',
        questions: ['Online classes can tire your eyes.', 'Life in the countryside can be boring.', 'Travelling abroad is expensive.', 'Cooking at home takes time.'],
        answers: ['a. Admittedly, while online classes can tire your eyes, I believe that they are a good choice because they save travel time.', 'b. Admittedly, while life in the countryside can be boring, I believe that it is better for families because it offers fresh air and quiet.', 'c. Admittedly, while travelling abroad is expensive, I believe that it is worth the money because it broadens our horizons.', 'd. Admittedly, while cooking at home takes time, I believe that it is worthwhile because it keeps us healthy.'],
      },
      {
        title: 'Exercise 3: Hai câu cho một đề',
        instructions: 'Đề: Students should have a part-time job while they are studying. Viết một câu If-not và một câu nhượng bộ.',
        questions: ['If-not', 'Nhượng bộ'],
        answers: ['Without a part-time job, students might not have enough money to cover their living expenses, which could make them dependent on their parents.', 'Admittedly, while working part-time can be tiring, I believe that it is valuable because students gain practical skills, such as time management and communication, that they will need in their future careers.'],
      },
    ],
    homeworkQuestions: [
      'Write an If-not sentence: “Walking to work improves heart health.”',
      'Write an If-not sentence: “Family meals bring parents and children closer.”',
      'Write an Admittedly sentence: living in a big city (polluted and expensive / more jobs and better healthcare).',
      'Write a paragraph of 80–100 words: “Students should wear uniforms to school.” Use both techniques.',
    ],
  },
  {
    id: 't2_3',
    category: 'Writing',
    title: 'Task 2 Lesson 3 - Agree / Disagree',
    summary: [
      'Đề đưa ra một quan điểm và hỏi “To what extent do you agree or disagree?”. Bạn phải nêu rõ mình đồng ý hay không.',
      'Ở mức Band 5.5–6.5, nên chọn hoàn toàn đồng ý hoặc hoàn toàn không đồng ý, vì dễ giữ lập trường từ đầu tới cuối.',
      'Mỗi thân bài có một lý do, triển khai theo TEECC: Topic sentence, Explanation, Example, Counter, Conclusion.',
    ],
    structures: [
      { id: 't23_1', name: 'Mở bài', formula: 'It is often argued that + paraphrase. In my opinion, I completely agree / disagree with this view.', example: 'It is often argued that zoos should be closed. In my opinion, I completely disagree with this view.' },
      { id: 't23_2', name: 'Lý do thứ nhất', formula: 'To begin with, the primary reason why I support this view is that + clause', example: 'To begin with, the primary reason why I support this view is that reading reduces stress.' },
      { id: 't23_3', name: 'Lý do thứ hai', formula: 'Furthermore, another important point to consider is that + clause', example: 'Furthermore, another important point to consider is that libraries bring people together.' },
      { id: 't23_4', name: 'Viết ví dụ', formula: 'For instance, in + country / area, + group of people + specific action', example: 'For instance, in Vietnam, many students practise English with online videos every day.' },
      { id: 't23_5', name: 'Kết bài', formula: 'In conclusion, I strongly believe that + opinion. This is because of + idea 1 + and + idea 2.', example: 'In conclusion, I strongly believe that cities need more parks. This is because of their benefits for health and for the environment.' },
    ],
    vocabulary: words('t23', [
      ['negative consequences', 'noun phrase', 'hậu quả tiêu cực', 'Too much screen time has negative consequences.'],
      ['essential tool', 'noun phrase', 'công cụ thiết yếu', 'A dictionary is an essential tool for learners.'],
      ['career development', 'noun phrase', 'sự phát triển nghề nghiệp', 'Short courses support career development.'],
      ['unlimited access to', 'phrase', 'quyền truy cập không giới hạn', 'Members have unlimited access to the library.'],
      ['digital age', 'noun phrase', 'thời đại số', 'In the digital age, information spreads quickly.'],
      ['computer literacy', 'noun phrase', 'kỹ năng dùng máy tính', 'Most jobs now require computer literacy.'],
      ['become familiar with', 'phrase', 'làm quen với', 'New staff need time to become familiar with the system.'],
      ['acquire skills', 'phrase', 'học được kỹ năng', 'Volunteers acquire useful skills.'],
      ['overhead costs', 'noun phrase', 'chi phí vận hành', 'A smaller office reduces overhead costs.'],
      ['recruit qualified candidates', 'phrase', 'tuyển ứng viên đủ năng lực', 'Firms struggle to recruit qualified candidates.'],
      ['geographical boundaries', 'noun phrase', 'giới hạn địa lý', 'Online work removes geographical boundaries.'],
      ['competitiveness', 'noun', 'năng lực cạnh tranh', 'Training improves the competitiveness of a company.'],
      ['recharge their batteries', 'idiom', 'nạp lại năng lượng', 'Workers need weekends to recharge their batteries.'],
      ['parental supervision', 'noun phrase', 'sự giám sát của cha mẹ', 'Young children need parental supervision online.'],
      ['overall well-being', 'noun phrase', 'sức khỏe và tinh thần nói chung', 'Green spaces improve our overall well-being.'],
    ]),
    guides: [
      { title: 'Các dạng đề từ dễ tới khó', parts: [
        { table: { head: ['Thứ tự', 'Dạng', 'Vì sao'], rows: [
          ['1', 'Agree / Disagree', 'Chỉ cần bảo vệ một quan điểm.'],
          ['2', 'Advantages / Disadvantages', 'Phải phân tích hai mặt của vấn đề.'],
          ['3', 'Discuss both views', 'Phải khách quan với cả hai phía rồi mới nêu ý kiến.'],
          ['4', 'Problem / Solution', 'Cần nhiều từ vựng theo chủ đề.'],
          ['5', 'Two-part question', 'Hai câu hỏi khác nhau, dễ thiếu ý.'],
        ] } },
      ] },
      { title: 'Chọn hướng viết', parts: [
        { table: { head: ['Quan điểm', 'Cách triển khai'], rows: [
          ['Completely agree', 'Cả hai thân bài đều ủng hộ nhận định.'],
          ['Completely disagree', 'Cả hai thân bài đều phản đối nhận định.'],
          ['Partly agree', 'Một thân bài thừa nhận phần đúng, một thân bài nêu phần không đồng ý.'],
        ] } },
      ] },
      { title: 'Cấu trúc 4 đoạn', parts: [
        { table: { head: ['Đoạn', 'Viết gì'], rows: [
          ['Mở bài', 'Câu 1 paraphrase đề. Câu 2 nêu rõ “I completely agree / disagree with this view”.'],
          ['Thân bài 1', 'Lý do thứ nhất, triển khai theo TEECC.'],
          ['Thân bài 2', 'Lý do thứ hai. Nếu thân bài 1 đã dùng If-not thì ở đây nên dùng Admittedly để tránh lặp.'],
          ['Kết bài', 'Nhắc lại quan điểm và tóm tắt hai lý do. Không thêm ý mới.'],
        ] }, note: 'Viết 250 từ trở lên. Khoảng 260–290 từ là vừa.' },
      ] },
      { title: 'TEECC cho một thân bài', parts: [
        { table: { head: ['Chữ', 'Làm gì', 'Mẫu câu'], rows: [
          ['T: Topic sentence', 'Nêu lý do', 'To begin with, the primary reason is that …'],
          ['E: Explanation', 'Giải thích vì sao', ['To be more specific, …', 'This is because …']],
          ['E: Example / Result', 'Ví dụ hoặc kết quả', ['For instance, …', 'As a result, …']],
          ['C: Counter', 'If-not hoặc nhượng bộ', ['Without …, … might …', 'Admittedly, while …, I believe that …']],
          ['C: Conclusion', 'Chốt lại ý', 'Therefore, it is clear that …'],
        ] } },
      ] },
      { title: 'Ba cách tìm ý', parts: [
        { h: 'Theo khía cạnh cuộc sống', table: { head: ['Khía cạnh', 'Tự hỏi'], rows: [
          ['Education', 'Does it improve learning or knowledge?'], ['Health', 'Does it affect physical or mental health?'], ['Money', 'Does it save or cost money?'], ['Time', 'Does it save or waste time?'],
          ['Society', 'Does it benefit or harm society?'], ['Environment', 'Does it protect or damage the environment?'], ['Relationships', 'Does it improve or weaken relationships?'], ['Convenience', "Does it make people's lives easier?"],
        ] } },
        { h: 'Theo người bị ảnh hưởng', list: ['Cá nhân: lối sống, sức khỏe, tương lai.', 'Gia đình và nhà trường: giáo dục, sự phát triển của trẻ.', 'Chính phủ và xã hội: kinh tế, an ninh, văn hóa.'] },
        { h: 'Theo thời gian', list: ['Ngắn hạn: điều này đem lại gì ngay lập tức?', 'Dài hạn: về lâu dài nó dẫn tới điều gì?'] },
        { h: 'Thử với một đề', text: 'Đề: Working from home is better than working in an office.', table: { head: ['Khía cạnh', 'Agree', 'Disagree'], rows: [
          ['Time', 'save commuting time', 'difficult to separate work and rest'],
          ['Money', 'reduce travel costs', 'need to pay for equipment'],
          ['Productivity', 'work in a comfortable place', 'be easily distracted'],
          ['Relationships', 'spend more time with family', 'have fewer chances to meet colleagues'],
        ] } },
      ] },
      { title: 'Kiểm tra trước khi nộp', parts: [
        { list: ['Mở bài đã có “agree” hoặc “disagree” chưa?', 'Đã đủ 4 đoạn chưa: mở bài, hai thân bài, kết bài?', 'Mỗi thân bài có lý do, giải thích và ví dụ chưa?', 'Có từ nối như Furthermore, For example, In conclusion chưa?', 'Động từ có “s / es” đúng chưa? Danh từ số ít, số nhiều đúng chưa?', 'Có từ nào bạn không chắc nghĩa không? Nếu có, đổi sang từ đơn giản hơn.'] },
      ] },
    ],
    practiceExamples: [
      { question: 'Some people believe that every child should learn to play a musical instrument at school. To what extent do you agree or disagree? (Completely agree)', bands: [
        { band: '5.0', answer: 'Some people think that all children should learn music at school. I completely agree with this idea.\n\nFirst, music is good for children because it makes them patient. When they learn the guitar or the piano, they must practise every day. For example, my cousin learned the piano when she was seven, and now she can study for a long time. If children do not learn music, they may give up easily.\n\nSecond, music helps children to make friends. They can play in a group and have fun together. For example, many schools have a music club, and students in the club are very close. Music lessons can be expensive, but schools can share instruments, so it is not a big problem.\n\nIn conclusion, I agree that children should learn an instrument at school because it makes them patient and helps them make friends.' },
        { band: '6.5', answer: 'It is often argued that all pupils should be taught to play a musical instrument at school. In my opinion, I completely agree with this view for several reasons.\n\nTo begin with, the primary reason why I support this view is that music teaches children patience. To be more specific, nobody can play a song well on the first day, so learners have to repeat the same difficult part many times. For instance, in Vietnam, many children who take guitar lessons practise for half an hour every evening before they can perform one short piece. Without this kind of experience, young people might expect quick results in everything and give up as soon as a task becomes hard. Therefore, learning an instrument prepares children for other challenges in life.\n\nFurthermore, another important point to consider is that music brings pupils together. This is because playing in a group requires them to listen to one another and to share responsibility. As a result, even shy students can make friends and become more confident. Admittedly, while instruments and teachers can be costly, I believe that the cost is reasonable because schools can share instruments between classes and use them for many years. It is clear, then, that music lessons benefit the whole school community.\n\nIn conclusion, I strongly believe that every child should have the chance to learn an instrument at school. This is because of the patience that it develops and the friendships that it helps to create.' },
      ] },
      { question: 'Some people believe that every child should learn to play a musical instrument at school. To what extent do you agree or disagree? (Completely disagree)', bands: [
        { band: '6.5', answer: 'It is sometimes suggested that learning a musical instrument should be compulsory for all schoolchildren. In my opinion, I completely disagree with this idea, because it takes time from more necessary subjects and ignores the interests of individual pupils.\n\nTo begin with, the school day is already full. To be more specific, students have to study languages, mathematics and science, and many of them have several hours of homework as well. For example, in large Vietnamese cities, it is common for teenagers to attend extra classes until eight or nine in the evening. If another compulsory subject were added, they would have even less time to rest, which could harm their health. Therefore, schools should not make their timetable any heavier.\n\nFurthermore, not every child enjoys music. This is because children have different talents: some prefer sport, while others would rather draw or write computer programs. As a result, pupils who are forced to play the violin may simply learn to dislike it. Admittedly, while music can help young people to relax, I believe that this is only true when they have chosen it themselves. A better solution would be to offer music as one of several free clubs.\n\nIn conclusion, I strongly believe that instrument lessons should remain optional. This is because of the limited time that students have and the wide range of interests that they bring to school.' },
      ] },
    ],
    exercises: [
      {
        title: 'Exercise 1: Viết một thân bài theo TEECC',
        instructions: 'Đề: Working from home is beneficial for both employees and employers. Viết Body 1 về nhân viên. Mỗi câu trả lời một bước, rồi ghép lại.',
        questions: ['Topic sentence: lợi ích chính là tiết kiệm thời gian và tiền bạc.', 'Explanation: không phải chịu kẹt xe và tốn tiền xăng.', 'Example: nhân viên văn phòng ở thành phố lớn mất 1–2 tiếng mỗi ngày trên đường.', 'Counter (If-not): không có sự linh hoạt này thì họ mệt trước khi bắt đầu làm.', 'Conclusion: cải thiện cân bằng công việc và cuộc sống.'],
        answers: ['To begin with, the main advantage of remote work is that it saves employees both time and money.', 'Instead of sitting in traffic and paying for petrol, they can start work as soon as they are ready.', 'For instance, an office worker in Ho Chi Minh City may spend up to two hours a day on the road, but at home the same time can be used to exercise or rest.', 'Without this flexibility, many employees would already be exhausted before their working day begins.', 'Therefore, remote work clearly improves their work-life balance.'],
      },
      {
        title: 'Exercise 2: Body 2 về người sử dụng lao động',
        instructions: 'Cùng đề trên. Viết 5 câu về lợi ích cho công ty.',
        questions: ['Topic sentence: giảm chi phí vận hành và tuyển được nhiều người giỏi hơn.', 'Explanation: không cần thuê văn phòng lớn, không bị giới hạn địa lý.', 'Result: dùng tiền tiết kiệm để đào tạo nhân viên.', 'Counter (nhượng bộ): quản lý từ xa ban đầu có thể khó.', 'Conclusion: tăng năng lực cạnh tranh.'],
        answers: ["From an employer's perspective, remote work lowers overhead costs and gives access to more talented people.", 'This is because companies no longer need to rent large offices, and they can recruit qualified candidates without geographical boundaries.', 'As a result, the money that is saved can be invested in staff training or new products.', 'Admittedly, while managing a team from a distance might be difficult at first, I believe that video calls and project software have largely solved this problem.', 'Consequently, working from home also makes businesses more competitive.'],
      },
      {
        title: 'Exercise 3: Tìm ý nhanh',
        instructions: 'Tìm hai ý cho mỗi đề trong 3 phút. Dùng một trong ba cách tìm ý.',
        questions: ['Fast food should be taxed more heavily. (Agree)', 'Children should not have homework. (Disagree)', 'Cities should close their centres to cars. (Agree)'],
        answers: ['Individuals: people may choose healthier food. Government: the tax can pay for healthcare.', 'Short term: homework helps pupils to remember the lesson. Long term: it teaches them to work independently.', 'Health: cleaner air. Society: streets become safer and livelier for families and shops.'],
      },
    ],
    homeworkQuestions: [
      'Studying in a group is more effective than studying alone. To what extent do you agree or disagree?',
      'Mobile phones should not be allowed in libraries and shops. To what extent do you agree or disagree?',
      'Famous people should accept that the media will report on their private lives. To what extent do you agree or disagree?',
    ],
  },
]
