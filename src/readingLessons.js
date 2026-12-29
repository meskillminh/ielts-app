// Reading lessons 1-3. Methods and word lists follow the course documents;
// every passage and exercise here is original.
const v = (word, type, definition, example) => ({ id: `r_${word.replace(/\W+/g, '_').toLowerCase()}`, word, type, definition, example })

export const readingLessons = [
  {
    id: 'read_1',
    category: 'Reading',
    title: 'Lesson 1 - Reading Skills (Skimming, Scanning, Đoán từ)',
    summary: [
      'Skimming: đọc lướt để nắm ý chính của đoạn. Chỉ đọc danh từ, động từ và tính từ chính.',
      'Scanning: quét nhanh để tìm vị trí thông tin, dựa vào từ khóa trong câu hỏi.',
      'Gặp từ mới thì đừng dừng lại. Hãy đoán nghĩa qua ngữ cảnh, dấu câu, từ nối, tiền tố và hậu tố.',
    ],
    structures: [
      { id: 'r1_s1', name: 'Định nghĩa bằng động từ', formula: 'New word + is / means / refers to + definition', example: 'Erosion refers to the slow removal of soil by wind or water.' },
      { id: 'r1_s2', name: 'Định nghĩa bằng dấu câu', formula: 'New word + dash / colon / comma + definition', example: 'The village relied on barter: the exchange of goods without money.' },
      { id: 'r1_s3', name: 'Định nghĩa bằng ví dụ', formula: 'New word + such as / including / for example + examples', example: 'Rodents such as mice, rats and squirrels are common in this area.' },
    ],
    vocabulary: [
      v('skim', 'verb', 'đọc lướt để lấy ý chính', 'Skim each paragraph before you read the questions in detail.'),
      v('scan', 'verb', 'quét nhanh để tìm một thông tin cụ thể', 'Scan the text for the date 1994.'),
      v('main idea', 'noun phrase', 'ý chính', 'The main idea is often in the first or second sentence.'),
      v('keyword', 'noun', 'từ khóa', 'Underline the keywords in the question first.'),
      v('locate', 'verb', 'xác định vị trí', 'Names and numbers help you locate the answer.'),
      v('context', 'noun', 'ngữ cảnh', 'You can often guess a new word from its context.'),
      v('prefix', 'noun', 'tiền tố', 'The prefix “un-” means “not”.'),
      v('suffix', 'noun', 'hậu tố', 'The suffix “-less” means “without”.'),
    ],
    guides: [
      {
        title: 'Skimming: đọc lấy ý chính',
        parts: [
          { h: '3 bước', steps: ['Đánh dấu các từ chính trong câu: danh từ, động từ, tính từ.', 'Bỏ qua phần phụ: trạng từ, mệnh đề quan hệ, mệnh đề phụ, ví dụ.', 'Đọc phần còn lại và tóm tắt đoạn văn bằng một câu ngắn.'] },
          { h: 'Ví dụ', table: { head: ['Câu gốc', 'Khi skim chỉ cần đọc'], rows: [
            ['Surprisingly, many small farms, which are often run by a single family, have recently started selling vegetables directly to local restaurants.', 'many small farms … started selling vegetables … to local restaurants'],
            ['Although the museum is far from the centre, it attracts large crowds, for example during school holidays.', 'the museum … attracts large crowds'],
          ] } },
        ],
      },
      {
        title: 'Scanning: tìm đúng vị trí',
        parts: [
          { h: 'Hai loại từ khóa', table: { head: ['Loại', 'Gồm những gì', 'Dùng để'], rows: [
            ['Loại 1: khó thay đổi', ['số, năm, ngày tháng', 'tên riêng', 'thuật ngữ'], 'Tìm vị trí trong bài, vì bài đọc thường giữ nguyên những từ này.'],
            ['Loại 2: hay bị paraphrase', ['danh từ thường', 'động từ', 'tính từ'], 'So khớp ý, vì bài đọc thường dùng từ đồng nghĩa.'],
          ] } },
          { h: 'Cách làm', steps: ['Gạch chân từ khóa loại 1 và loại 2 trong câu hỏi.', 'Quét bài để tìm từ khóa loại 1.', 'Đọc kỹ câu đó cùng câu trước và câu sau, rồi so khớp từ khóa loại 2.'] },
        ],
      },
      {
        title: 'Đoán nghĩa từ mới',
        parts: [
          { h: 'Tìm định nghĩa ngay trong câu', table: { head: ['Dấu hiệu', 'Ví dụ'], rows: [
            [['dấu hai chấm', 'dấu gạch ngang', 'dấu phẩy', 'dấu ngoặc đơn'], 'The town has an aqueduct – a bridge that carries water.'],
            [['is', 'mean', 'refer to'], 'Insomnia means being unable to sleep.'],
            [['that is', 'in other words', 'consist of'], 'The device is portable, that is, easy to carry.'],
            [['such as', 'including', 'for example'], 'Citrus fruits, such as lemons and oranges, need warm weather.'],
          ] } },
          { h: 'Dựa vào từ nối', table: { head: ['Quan hệ', 'Từ nối', 'Suy ra'], rows: [
            ['Tương phản', ['but', 'however', 'although', 'while', 'unlike'], 'Từ mới có nghĩa ngược với phần đã hiểu.'],
            ['Tương đồng', ['and', 'similarly', 'likewise', 'also'], 'Từ mới có nghĩa gần với phần đã hiểu.'],
            ['Nguyên nhân, kết quả', ['because', 'so', 'therefore', 'as a result'], 'Từ mới là lý do hoặc hệ quả hợp lý.'],
            ['Diễn đạt lại', ['in other words', 'that is', 'namely'], 'Phần sau giải thích phần trước.'],
          ] } },
          { h: 'Dựa vào từ loại', text: 'Xác định từ mới là danh từ, động từ hay tính từ. Sau đó thử thay bằng một từ đơn giản cùng loại xem câu có hợp lý không.' },
        ],
      },
      {
        title: 'Tiền tố hay gặp',
        parts: [
          { table: { head: ['Tiền tố', 'Nghĩa', 'Ví dụ'], rows: [
            [['un-', 'in- / im- / il- / ir-', 'dis-', 'non-'], 'không, trái nghĩa', ['unusual', 'impossible', 'illegal', 'irregular', 'disagree', 'non-smoker']],
            ['mis-', 'sai', ['misunderstand', 'mislead']],
            ['pre-', 'trước', ['preview', 'prehistoric']],
            ['post-', 'sau', ['postgraduate', 'post-war']],
            ['re-', 'lại', ['rebuild', 'rewrite']],
            ['over-', 'quá mức', ['overcrowded', 'overestimate']],
            ['under-', 'dưới mức, thiếu', ['underpaid', 'underestimate']],
            ['sub-', 'dưới, phụ', ['submarine', 'subtitle']],
            [['super-', 'extra-'], 'vượt trội, vượt ra ngoài', ['superhuman', 'extraordinary']],
            ['inter-', 'giữa các bên', ['international', 'interact']],
            ['trans-', 'xuyên qua, chuyển đổi', ['transatlantic', 'transform']],
            ['co- / com- / con-', 'cùng nhau', ['cooperate', 'combine', 'connect']],
            [['mono-', 'bi-', 'multi-', 'semi-'], 'một, hai, nhiều, một nửa', ['monolingual', 'bilingual', 'multicultural', 'semicircle']],
            [['anti-', 'pro-'], 'chống lại, ủng hộ', ['antivirus', 'pro-democracy']],
          ] } },
        ],
      },
      {
        title: 'Hậu tố hay gặp',
        parts: [
          { h: 'Danh từ chỉ người', table: { head: ['Hậu tố', 'Ví dụ'], rows: [[['-er', '-or'], ['teacher', 'inventor']], ['-ee', ['employee', 'trainee']], ['-ist', ['scientist', 'tourist']], ['-ian', ['musician', 'historian']]] } },
          { h: 'Danh từ trừu tượng', table: { head: ['Hậu tố', 'Ví dụ'], rows: [[['-tion', '-sion'], ['education', 'decision']], ['-ness', ['kindness', 'illness']], ['-ity', ['ability', 'popularity']], ['-ment', ['development', 'agreement']], ['-ship', ['friendship', 'leadership']]] } },
          { h: 'Tính từ', table: { head: ['Hậu tố', 'Nghĩa', 'Ví dụ'], rows: [['-ful', 'có, đầy', ['useful', 'harmful']], ['-less', 'không có', ['homeless', 'careless']], [['-able', '-ible'], 'có thể', ['washable', 'visible']], [['-ous', '-ive', '-al'], 'có tính chất', ['dangerous', 'creative', 'natural']]] } },
          { h: 'Động từ', table: { head: ['Hậu tố', 'Nghĩa', 'Ví dụ'], rows: [[['-ize', '-ify', '-en'], 'làm cho, trở nên', ['modernize', 'simplify', 'widen']]] } },
        ],
      },
    ],
    exercises: [
      {
        title: 'Exercise 1: skim for the main idea',
        instructions: 'Đọc mỗi đoạn trong 20 giây, rồi chọn ý chính.',
        passage: 'A. For years, the river that crosses the town of Harlow Bridge was too dirty for swimming. In 2015 the council closed two old factories and planted trees along both banks. Fish have now returned, and on warm evenings families gather by the water again.\n\nB. Many people believe that a short nap makes them lazy. Yet office workers who rest for about twenty minutes after lunch often report better concentration. Longer naps, however, may leave them feeling heavy and slow.',
        questions: ['Paragraph A is mainly about: (a) why factories are important, (b) how a river was improved, (c) the history of swimming.', 'Paragraph B is mainly about: (a) the benefit of short naps, (b) how to become less lazy, (c) problems with office lunches.'],
        answers: ['b. The river was dirty, then the council acted and people came back.', 'a. The word “Yet” turns the first belief around: short naps can help.'],
      },
      {
        title: 'Exercise 2: scan for details',
        instructions: 'Gạch chân từ khóa loại 1 trước, sau đó mới tìm trong bài.',
        passage: 'The first public bicycle scheme in Lindenberg opened in 2009 with only 120 bikes. Its designer, Marta Olsen, had expected mostly tourists to use it. Instead, seven out of ten riders were local students. By 2018 the scheme had grown to 2,400 bikes, and the city had to build 60 extra parking stations.',
        questions: ['Who designed the scheme?', 'How many bikes were there at the start?', 'Which group used the bikes most?', 'What did the city add as the scheme grew?'],
        answers: ['Marta Olsen', '120', 'local students (“seven out of ten riders”)', '60 (extra) parking stations'],
      },
      {
        title: 'Exercise 3: guess the word',
        instructions: 'Chọn nghĩa đúng của từ trong ngoặc kép.',
        questions: [
          'Unlike her “talkative” sister, Anna hardly says a word. (a) quiet, (b) speaking a lot, (c) clever',
          'The soup was “bland”, so I added salt, garlic and pepper. (a) without much taste, (b) too hot, (c) expensive',
          'He is a “philatelist”, that is, a person who collects stamps. (a) postman, (b) stamp collector, (c) artist',
          'The path was “slippery” because of the ice, and several people fell. (a) long, (b) dark, (c) easy to slide on',
          'Although the first plan was “feasible”, the second one could never work. (a) possible, (b) boring, (c) secret',
          'The hotel is “inaccessible” in winter because snow blocks the only road. (a) very busy, (b) impossible to reach, (c) cheap',
          'She “misjudged” the distance and arrived an hour late. (a) judged wrongly, (b) measured twice, (c) forgot',
          'The old theatre was “demolished”, and a car park now stands in its place. (a) painted, (b) pulled down, (c) sold to tourists',
          'Prices “soared”; in other words, they went up very quickly. (a) stayed the same, (b) fell slowly, (c) rose fast',
          'The desert is “arid”: it gets almost no rain all year. (a) very dry, (b) very cold, (c) full of life',
        ],
        answers: ['b (“Unlike” shows contrast)', 'a (“so” shows the result)', 'b (“that is” gives the definition)', 'c (“because” gives the cause)', 'a (“Although” shows contrast with “could never work”)', 'b (in- = not, -ible = can be)', 'a (mis- = wrongly)', 'b (something new stands there now)', 'c (“in other words” restates it)', 'a (the colon gives the meaning)'],
      },
    ],
    homeworkQuestions: [
      'Choose one short news article in English. Skim it in one minute and write its main idea in one sentence.',
      'Find five new words in the same article. Guess each meaning first, then check a dictionary.',
      'Write two example words for each of these prefixes: mis-, over-, inter-, re-.',
    ],
  },
  {
    id: 'read_2',
    category: 'Reading',
    title: 'Lesson 2 - True / False / Not Given & Yes / No / Not Given',
    summary: [
      'Chỉ dùng thông tin trong bài đọc. Không dùng kiến thức hay suy luận của bản thân.',
      'True / False / Not Given hỏi về sự thật (facts). Yes / No / Not Given hỏi về quan điểm của tác giả. Cách làm giống nhau.',
      'Đáp án thường theo đúng thứ tự của bài, nên hãy đọc hai câu hỏi liền nhau cùng một lúc.',
    ],
    structures: [
      { id: 'r2_s1', name: 'TRUE / YES', formula: 'Statement = passage (same meaning, different words)', example: 'Passage: The shop shuts at six. Statement: The shop closes at 6 p.m. Answer: TRUE.' },
      { id: 'r2_s2', name: 'FALSE / NO', formula: 'Statement contradicts the passage', example: 'Passage: Entry is free for all visitors. Statement: Adults must pay to enter. Answer: FALSE.' },
      { id: 'r2_s3', name: 'NOT GIVEN', formula: 'The passage does not say, or the statement adds something new', example: 'Passage: The museum opened in 1990. Statement: The museum is the oldest in the city. Answer: NOT GIVEN.' },
    ],
    vocabulary: [
      v('contradict', 'verb', 'mâu thuẫn, trái với', 'The statement contradicts the second paragraph.'),
      v('statement', 'noun', 'câu nhận định', 'Read each statement carefully.'),
      v('claim', 'noun/verb', 'khẳng định, quan điểm', 'The writer claims that homework is useful.'),
      v('the majority of', 'phrase', 'phần lớn', 'The majority of visitors come in summer.'),
      v('rarely', 'adverb', 'hiếm khi', 'Snow rarely falls here.'),
      v('be likely to', 'phrase', 'có khả năng', 'Demand is likely to rise.'),
      v('entirely', 'adverb', 'hoàn toàn', 'The house is made entirely of wood.'),
      v('according to', 'phrase', 'theo như', 'According to the passage, the river is safe.'),
    ],
    guides: [
      {
        title: 'Làm bài trong 3 bước',
        parts: [
          { steps: ['Gạch chân từ khóa: loại 1 (số, tên riêng, thuật ngữ) để tìm vị trí, loại 2 (danh từ, động từ, tính từ) để so khớp.', 'Quét bài để tìm câu chứa thông tin, rồi đọc cả câu trước và câu sau.', 'So sánh từng phần của câu nhận định với bài đọc, sau đó mới chọn đáp án.'] },
          { h: 'Phân biệt FALSE và NOT GIVEN', table: { head: ['Tự hỏi', 'Nếu có'], rows: [
            ['Bài đọc có nói điều ngược lại không?', 'FALSE / NO'],
            ['Bài đọc có nhắc tới chủ đề nhưng thiếu chi tiết trong câu hỏi không?', 'NOT GIVEN'],
            ['Câu nhận định có rộng hơn, so sánh thêm hoặc thêm lý do mà bài không nói không?', 'NOT GIVEN'],
          ] } },
        ],
      },
      {
        title: 'Những từ dễ mất điểm',
        parts: [
          { table: { head: ['Nhóm', 'Từ cần chú ý', 'Vì sao'], rows: [
            ['Số lượng', ['only', 'most', 'all', 'some', 'a few'], '“Some” trong bài không có nghĩa là “all” trong câu hỏi.'],
            ['Tần suất', ['always', 'usually', 'often', 'rarely', 'never'], '“Usually” không giống “always”.'],
            ['Khả năng', ['likely', 'possibly', 'may', 'certainly'], '“May” là có thể, không phải chắc chắn.'],
            ['So sánh', ['more than', 'the most', 'as … as'], 'Bài phải có đủ hai bên để so sánh.'],
            ['Thời gian', ['before', 'after', 'until', 'no longer'], 'Dễ bị đảo thứ tự sự việc.'],
          ] } },
        ],
      },
    ],
    exercises: [
      {
        title: 'Exercise 1: True, False or Not Given',
        instructions: 'Dựa vào bài đọc, chọn TRUE, FALSE hoặc NOT GIVEN.',
        passage: 'The Night Library\n\nIn 2012 a small library in the port town of Velden began to stay open until 2 a.m. The idea came from Ruth Hagen, a librarian who had noticed that many dock workers finished their shifts after midnight and had nowhere quiet to go.\n\nAt first only a few people came. Within two years, however, the library was receiving around 90 visitors a night, and most of them were under thirty. Some read or studied, while others simply enjoyed a warm place to sit.\n\nThe late hours are usually staffed by volunteers, although a paid librarian is always present at weekends. Hot drinks are sold at a low price, and the money is used to buy new books. Food is not allowed in the reading rooms.\n\nSeveral other towns have since asked Hagen for advice. She tells them that a late library may not succeed everywhere, because it depends on the working hours of local people.',
        questions: ['Ruth Hagen worked as a librarian.', 'The night library was popular from the very beginning.', 'Most night visitors were younger than thirty.', 'Dock workers borrowed more books than students did.', 'A paid librarian is on duty every night of the week.', 'Money from selling drinks is spent on books.', 'Hagen believes that late opening will work in any town.', 'The library plans to stop selling hot drinks.'],
        answers: ['TRUE. “Ruth Hagen, a librarian”.', 'FALSE. “At first only a few people came.”', 'TRUE. “most of them were under thirty”.', 'NOT GIVEN. The passage does not compare what they borrowed.', 'FALSE. Volunteers usually staff the late hours; a paid librarian is always there only “at weekends”.', 'TRUE. “the money is used to buy new books”.', 'FALSE. It “may not succeed everywhere”.', 'NOT GIVEN. There is nothing about future plans for drinks.'],
      },
      {
        title: 'Exercise 2: Yes, No or Not Given',
        instructions: 'Câu nhận định có đúng với quan điểm của người viết không? Chọn YES, NO hoặc NOT GIVEN.',
        passage: 'It is often said that children should learn to type instead of learning to write by hand. I find this argument weak. Typing is certainly useful, and schools are right to teach it. Handwriting, however, makes a child slow down and think about each word, and that is a benefit no keyboard can offer.\n\nThis does not mean that children need to write beautifully. Hours spent copying perfect letters are, in my view, a waste of time. What matters is that they can write clearly and comfortably.',
        questions: ['Schools should teach children how to type.', 'Typing brings all the same benefits as handwriting.', 'Children ought to spend a long time practising beautiful letters.', 'Children enjoy typing more than writing by hand.'],
        answers: ['YES. “schools are right to teach it”.', 'NO. Handwriting has “a benefit no keyboard can offer”.', 'NO. The writer calls this “a waste of time”.', 'NOT GIVEN. The writer does not say what children enjoy.'],
      },
    ],
    homeworkQuestions: ['Write three statements about “The Night Library”: one TRUE, one FALSE and one NOT GIVEN. Explain each answer.', 'Look back at every question you got wrong. Was it a quantity, frequency or probability word?'],
  },
  {
    id: 'read_3',
    category: 'Reading',
    title: 'Lesson 3 - Gap-filling / Completion',
    summary: [
      'Dạng điền từ gồm: notes, summary, table và sentence completion. Có bài tự tìm từ trong đoạn văn, có bài chọn từ trong danh sách.',
      'Luôn đọc giới hạn số từ trước. Viết quá số từ cho phép là mất điểm.',
      'Đoán loại từ cần điền (danh từ, động từ, tính từ, số) trước khi tìm trong bài.',
    ],
    structures: [
      { id: 'r3_s1', name: 'Sau mạo từ hoặc tính từ', formula: 'a / an / the / adjective + NOUN', example: 'The town built a new ______. (bridge)' },
      { id: 'r3_s2', name: 'Sau động từ khuyết thiếu hoặc “to”', formula: 'can / should / to + VERB (base form)', example: 'Visitors should ______ early. (arrive)' },
      { id: 'r3_s3', name: 'Sau động từ “be”', formula: 'be + ADJECTIVE / V3 / V-ing / NOUN', example: 'The leaves are ______ in the sun. (dried)' },
    ],
    vocabulary: [
      v('gap', 'noun', 'chỗ trống', 'Read the words before and after the gap.'),
      v('summary', 'noun', 'bản tóm tắt', 'The summary covers only two paragraphs.'),
      v('word limit', 'noun phrase', 'giới hạn số từ', 'Check the word limit before you start.'),
      v('singular / plural', 'adjective', 'số ít / số nhiều', '“A” tells you the noun is singular.'),
      v('synonym', 'noun', 'từ đồng nghĩa', '“Rapid” is a synonym of “fast”.'),
      v('spelling', 'noun', 'chính tả', 'A spelling mistake loses the mark.'),
      v('complete', 'verb', 'hoàn thành', 'Complete the notes below.'),
      v('grammatically correct', 'phrase', 'đúng ngữ pháp', 'The finished sentence must be grammatically correct.'),
    ],
    guides: [
      {
        title: 'Analyse, Find, Answer',
        parts: [
          { h: '1. Analyse (phân tích)', list: ['Đọc giới hạn số từ.', 'Gạch chân từ khóa quanh chỗ trống.', 'Đoán từ loại, số ít hay số nhiều, thì của động từ.'] },
          { h: '2. Find (tìm)', list: ['Quét bài để tìm từ khóa loại 1.', 'Khi thấy vị trí, ghi số câu hỏi bên cạnh để dễ kiểm tra lại.', 'Đọc kỹ câu đó và các từ đồng nghĩa.'] },
          { h: '3. Answer (trả lời)', list: ['Chép đúng từ trong bài, không đổi dạng từ.', 'Đếm lại số từ, kiểm tra “s” và chính tả.', 'Nếu có danh sách từ cho sẵn, chọn từ đồng nghĩa với từ trong bài.'] },
        ],
      },
      {
        title: 'Hiểu đúng giới hạn số từ',
        parts: [
          { table: { head: ['Yêu cầu', 'Được viết'], rows: [
            ['ONE WORD ONLY', 'đúng 1 từ'],
            ['NO MORE THAN TWO WORDS', '1 hoặc 2 từ'],
            ['NO MORE THAN TWO WORDS AND/OR A NUMBER', '1–2 từ, hoặc 1 số, hoặc 1–2 từ kèm 1 số'],
          ] }, note: 'Từ có gạch nối như “part-time” được tính là một từ.' },
          { h: 'Các dạng bài', table: { head: ['Dạng', 'Mẹo'], rows: [
            ['Notes', 'Thường thiếu động từ và mạo từ. Dựa vào tiêu đề để tìm đoạn.'],
            ['Summary', 'Đọc cả đoạn tóm tắt trước để hiểu ý. Đáp án thường nằm trong một phần của bài.'],
            ['Table', 'Đọc tên cột và tên hàng để biết loại thông tin cần điền.'],
            ['Sentences', 'Câu sau khi điền phải đúng ngữ pháp.'],
          ] } },
        ],
      },
    ],
    exercises: [
      {
        title: 'Exercise 1: complete the sentences and notes',
        instructions: 'Dùng ONE WORD AND/OR A NUMBER lấy từ bài đọc cho mỗi chỗ trống.',
        passage: 'Salt from the Sea\n\nOn the island of Torvik, salt has been made in the same way for almost 300 years. Each spring, workers open wooden gates and let seawater flow into wide, shallow pools. The sun heats the water and the wind carries the moisture away, so the salt slowly becomes thicker.\n\nAfter about six weeks, a white layer forms on the bottom of the pools. Workers collect it by hand with long rakes, because machines would damage the clay floor. The salt is then left in small hills to dry before it is packed into cotton bags.\n\nIn the 1970s cheap factory salt almost destroyed the business, and only four families continued. Today chefs are willing to pay high prices for Torvik salt because of its delicate flavour, and tourists come each summer to watch the harvest.',
        questions: ['Seawater enters the pools through gates made of wood every ______.', 'Machines are not used because they could harm the ______ floor.', 'Tools used to collect the salt: long ______', 'Time needed before a layer appears: about ______ weeks', 'Bags are made of ______.', 'Number of families that continued in the 1970s: ______', 'Chefs like the salt because it has a delicate ______.'],
        answers: ['spring', 'clay', 'rakes (plural, because the passage says “long rakes”)', 'six / 6', 'cotton', 'four / 4', 'flavour'],
      },
      {
        title: 'Exercise 2: complete the summary from a list',
        instructions: 'Chọn từ trong danh sách: rarely, traditional, wealthy, visitors, competition, automatic. Có hai từ thừa.',
        questions: ['Torvik salt is still produced by a ______ method.', 'In the 1970s the business suffered because of ______ from cheaper factory salt.', 'The work is not ______, because the salt is gathered by hand.', 'Every summer the harvest attracts ______ to the island.'],
        answers: ['traditional (“in the same way for almost 300 years”)', 'competition (“cheap factory salt almost destroyed the business”)', 'automatic (“by hand”)', 'visitors (“tourists come each summer”)'],
      },
    ],
    homeworkQuestions: ['Write a summary of “Salt from the Sea” in three sentences. Remove one word from each sentence and ask a friend to fill the gaps.', 'For each gap in Exercise 1, name the word type you expected before you looked for the answer.'],
  },
]
