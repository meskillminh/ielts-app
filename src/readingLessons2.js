// Reading lessons 4-6. Methods and word lists follow the course documents;
// every passage, statement and heading list here is original.
const v = (word, type, definition, example) => ({ id: `r_${word.replace(/\W+/g, '_').toLowerCase()}`, word, type, definition, example })

export const readingLessons2 = [
  {
    id: 'read_4',
    category: 'Reading',
    title: 'Lesson 4 - Luyện đề Passage 1 (Điền từ + T/F/NG)',
    summary: [
      'Passage 1 thường có hai dạng: điền từ (notes hoặc table) và True / False / Not Given. Mục tiêu là làm xong trong 20 phút.',
      'Đáp án của mỗi dạng thường đi theo thứ tự bài đọc. Tìm được câu trước thì biết nên đọc tiếp từ đâu.',
      'Ghi loại từ cần điền cạnh mỗi chỗ trống (danh từ số ít, số nhiều, tính từ, nơi chốn…) trước khi tìm.',
    ],
    structures: [
      { id: 'r4_s1', name: 'Hình dạng, màu sắc', formula: 'be + ADJECTIVE + in shape / in colour', example: 'The leaves are ______ in shape. (oval)' },
      { id: 'r4_s2', name: 'Được dùng để làm gì', formula: 'NOUN + be used to + V / is used as + noun', example: 'The ______ is used to make oil. (seed)' },
      { id: 'r4_s3', name: 'Mốc thời gian trong bảng', formula: 'year – event (passive or active, no full sentence)', example: '1890 – half of the trees were destroyed by a ______ (storm)' },
    ],
    vocabulary: [
      v('native to', 'phrase', 'có nguồn gốc ở', 'This plant is native to Southeast Asia.'),
      v('exclusive', 'adjective', 'độc quyền', 'They were the exclusive sellers of the spice.'),
      v('reveal', 'verb', 'tiết lộ', 'The traders never revealed where it came from.'),
      v('commodity', 'noun', 'hàng hóa', 'Tea was a valuable commodity.'),
      v('monopoly', 'noun', 'thế độc quyền', 'The company had a monopoly over the trade.'),
      v('contagious', 'adjective', 'dễ lây', 'The disease was highly contagious.'),
      v('smuggle', 'verb', 'buôn lậu, đưa lén', 'He smuggled the seeds out of the country.'),
      v('abandon', 'verb', 'từ bỏ', 'She had to abandon her studies.'),
      v('comply with', 'phrasal verb', 'làm theo, tuân theo', "He complied with his father's wish."),
      v('merit', 'noun', 'giá trị, ưu điểm', 'The group believed in the merits of modern art.'),
      v('reputation', 'noun', 'danh tiếng', 'The school had an excellent reputation.'),
      v('commission', 'noun', 'đơn đặt hàng (tác phẩm)', 'She received a commission for a large painting.'),
    ],
    guides: [
      { title: 'Kế hoạch 20 phút', parts: [
        { table: { head: ['Thời gian', 'Việc cần làm'], rows: [
          ['2 phút', 'Đọc tiêu đề, câu đầu mỗi đoạn, rồi đọc yêu cầu của từng dạng câu hỏi.'],
          ['8 phút', 'Làm phần điền từ. Đoán loại từ, quét tìm vị trí, chép đúng từ trong bài.'],
          ['8 phút', 'Làm True / False / Not Given. So từng phần của câu nhận định với bài.'],
          ['2 phút', 'Kiểm tra chính tả, “s”, số từ, và điền hết câu còn trống.'],
        ] } },
      ] },
      { title: 'Ghi chú cạnh câu hỏi', parts: [
        { text: 'Trước khi tìm, hãy viết nhanh loại từ cần điền. Việc này giúp loại ngay những từ không hợp.' },
        { table: { head: ['Chỗ trống', 'Ghi chú', 'Vì sao'], rows: [
          ['the leaves are ______ in shape', 'adj, hình dạng', 'Đứng sau “are”, trước “in shape”.'],
          ['brought to Europe by the ______', 'N, người', 'Sau “by” trong câu bị động.'],
          ['a disease known as the ______', 'N, tên bệnh', '“known as” dẫn tới tên gọi.'],
          ['plants were taken to ______', 'tên nơi chốn', 'Không có mạo từ, sau “to”.'],
          ['destroyed by a ______', 'N, số ít', 'Có mạo từ “a”.'],
        ] } },
        { h: 'Lỗi hay gặp', list: ['Chép sai chính tả tên riêng. Hãy nhìn lại bài khi ghi đáp án.', 'Chọn NOT GIVEN chỉ vì không thấy đúng từ khóa. Bài thường dùng từ đồng nghĩa.', 'Chọn TRUE hoặc FALSE theo hiểu biết của mình, dù bài không nói.', 'Lấy cả cụm danh từ khi đề chỉ cho ONE WORD ONLY.'] },
      ] },
    ],
    exercises: [
      {
        title: 'Practice passage: The story of cork',
        instructions: 'Đặt đồng hồ 20 phút và đọc bài này để làm Exercise 1, 2 và 3.',
        passage: 'Cork is the bark of the cork oak, a tree that is native to the western Mediterranean. The tree has small, dark green leaves with sharp edges, and it can live for more than two hundred years. Unlike most trees, it does not die when its bark is removed. A new layer slowly grows back.\n\nThe Ancient Greeks used cork to make floats for fishing nets, and wealthy Romans wore sandals with cork soles in winter because they kept the feet warm. After the fall of Rome, however, trade became difficult, and in much of northern Europe cork was almost forgotten. Bottles were closed with pieces of cloth or wood instead.\n\nThings changed in the seventeenth century, when glass bottles became stronger and cheaper. Wine makers needed something that would keep air out, and cork was ideal. By the 1750s, farmers in Portugal and Spain were planting oak forests especially for this purpose.\n\nHarvesting cork still requires great skill. The first harvest takes place when the tree is about twenty-five years old, and after that the bark can be cut only once every nine years. Workers use a small axe, and they must be careful not to damage the inner layer. A number is then painted on the trunk to show the year of the harvest. In Portugal these workers are among the best paid in farming.\n\nThe industry faced a serious challenge in the 1990s, when many wine companies began to use plastic stoppers and metal caps. Some people feared that the forests would be cut down and replaced by faster-growing trees. This would have been a disaster for wildlife, since the forests are home to rare eagles.\n\nInstead, producers looked for new markets. Because cork is light and does not burn easily, it is now used for floors and walls, and even in spacecraft. Shoes, bags and furniture made of cork are also sold around the world. Waste is rare: the dust that is left in factories is burned to produce energy.',
        questions: ['What is the passage mainly about: (a) how to grow oak trees at home, (b) the history and uses of cork, or (c) problems of the wine industry?'],
        answers: ['b. The passage moves from the tree to its history, its harvest and its modern uses.'],
      },
      {
        title: 'Exercise 1: Complete the notes',
        instructions: 'Dùng ONE WORD ONLY lấy từ bài đọc.',
        questions: ['The leaves of the cork oak have ______ edges.', 'The Greeks used cork in nets for ______.', 'Romans wore cork ______ to keep their feet warm.', 'After Rome fell, bottles were closed with wood or ______.', 'In the seventeenth century, bottles made of ______ became stronger and cheaper.', 'Workers cut the bark with a small ______.', 'A ______ on the trunk shows when the tree was last harvested.'],
        answers: ['sharp', 'fishing', 'sandals', 'cloth', 'glass', 'axe', 'number'],
      },
      {
        title: 'Exercise 2: True, False or Not Given',
        instructions: 'So câu nhận định với bài đọc, chọn TRUE, FALSE hoặc NOT GIVEN.',
        questions: ['The cork oak dies after its bark has been removed.', 'Cork was widely used in northern Europe after the fall of Rome.', 'The bark of a tree can be harvested every year.', 'Cork workers in Portugal earn more than most other farm workers.', 'Metal caps are cheaper than cork stoppers.', 'Cork forests provide a home for rare birds.'],
        answers: ['FALSE. “it does not die when its bark is removed”.', 'FALSE. It “was almost forgotten” there.', 'FALSE. “only once every nine years”.', 'TRUE. They are “among the best paid in farming”.', 'NOT GIVEN. The passage does not compare prices.', 'TRUE. The forests “are home to rare eagles”.'],
      },
      {
        title: 'Exercise 3: Complete the table',
        instructions: 'Dùng ONE WORD ONLY lấy từ bài đọc cho mỗi chỗ trống.',
        questions: ['1750s – oak forests were planted in Spain and ______', '1990s – wine companies started to use metal caps and stoppers made of ______', 'Today – cork is used in buildings and even in ______', 'Today – ______ from factories is burned to make energy'],
        answers: ['Portugal', 'plastic', 'spacecraft', 'dust'],
      },
    ],
    homeworkQuestions: ['Check every wrong answer. Was the problem the word type, the location or a synonym you did not know?', 'Find a word in the passage that means: “outer cover of a tree”, “perfect for a purpose”, “happening very little”.', 'Write three more True / False / Not Given statements about the passage and explain the answers.'],
  },
  {
    id: 'read_5',
    category: 'Reading',
    title: 'Lesson 5 - Matching Features (Nối thông tin với tên)',
    summary: [
      'Đề cho một danh sách tên (người, thành phố, công ty…) và các câu nhận định. Nhiệm vụ là nối mỗi câu với đúng tên.',
      'Tìm và gạch chân tất cả các tên trong bài trước. Tên nào xuất hiện ít thì làm trước.',
      'Đọc kỹ dòng “NB You may use any letter more than once”. Nếu có dòng này, một tên có thể là đáp án của nhiều câu.',
    ],
    structures: [
      { id: 'r5_s1', name: 'Trích lời', formula: '“…,” says / explains / acknowledges + name, + job title', example: '“It is not without risks,” says Ann Lee, a tour guide.' },
      { id: 'r5_s2', name: 'Nêu quan điểm', formula: 'Name + believes / argues / points out / claims + that + clause', example: 'Dr Lee points out that the project is still new.' },
      { id: 'r5_s3', name: 'Theo ai đó', formula: 'According to + name, + clause / (Name, year)', example: 'According to Lee, sleep improves memory. / Sleep improves memory (Lee, 2015).' },
    ],
    vocabulary: [
      v('personality trait', 'noun phrase', 'nét tính cách', 'Patience is a useful personality trait.'),
      v('introverted', 'adjective', 'hướng nội', 'Introverted people often enjoy quiet places.'),
      v('extroverted', 'adjective', 'hướng ngoại', 'She became more extroverted at university.'),
      v('optimism', 'noun', 'sự lạc quan', 'Optimism can help people recover.'),
      v('cultivate', 'verb', 'nuôi dưỡng, trau dồi', 'You can cultivate good habits slowly.'),
      v('ignorance', 'noun', 'sự thiếu hiểu biết', 'He laughed at his own ignorance.'),
      v('tolerate', 'verb', 'chịu đựng, chấp nhận', 'Beginners must tolerate some mistakes.'),
      v('discipline', 'noun', 'tính kỷ luật', 'Learning an instrument requires discipline.'),
      v('rewarding', 'adjective', 'đáng công, bổ ích', 'Teaching is hard but rewarding.'),
      v('moral obligation', 'noun phrase', 'nghĩa vụ đạo đức', 'She felt a moral obligation to speak out.'),
      v('mitigate', 'verb', 'giảm nhẹ', 'Trees help to mitigate the heat.'),
      v('self-reliance', 'noun', 'sự tự lực', 'The course encourages self-reliance.'),
    ],
    guides: [
      { title: 'Các bước làm bài', parts: [
        { steps: ['Đọc yêu cầu: mỗi chữ cái dùng một lần hay nhiều lần?', 'Quét bài, khoanh mọi tên trong danh sách. Nhớ rằng lần sau bài có thể chỉ ghi họ, “he”, “she” hoặc “the professor”.', 'Bắt đầu với tên xuất hiện ít nhất, vì phần cần đọc ngắn nhất.', 'Đọc kỹ câu có lời nói hoặc ý kiến của người đó, cùng câu trước và câu sau.', 'So ý với từng câu nhận định, đánh dấu câu đã dùng rồi chuyển sang tên tiếp theo.'] },
        { note: 'Câu nhận định không theo thứ tự bài đọc, nên hãy đi theo tên, đừng đi theo số câu hỏi.' },
      ] },
      { title: 'Nhận ra ý được paraphrase', parts: [
        { table: { head: ['Câu nhận định', 'Trong bài có thể viết'], rows: [
          ['should not delay the trip', ['leaving it until later may be too late']],
          ['there are some dangers', ['is not without its risks']],
          ['there is no evidence that', ['no surveys confirm that']],
          ['make more than one trip', ['go for a second time', 'return']],
          ['can be learned', ['people can acquire it']],
          ['people do not know much at first', ['laugh at your own ignorance']],
          ['notice good things', ['pay attention to good fortune']],
        ] } },
      ] },
      { title: 'Không chỉ có tên người', parts: [
        { text: 'Danh sách cũng có thể là thành phố, thời kỳ, công ty hoặc loài vật. Cách làm vẫn vậy: tìm tên trong bài, đọc quanh tên đó, rồi so với từng mô tả. Khi có nhiều mô tả hơn tên, sẽ có mô tả thừa.' },
      ] },
    ],
    exercises: [
      {
        title: 'Exercise 1: Why do we collect things?',
        instructions: 'Nối mỗi câu với đúng người, A–D. NB: một chữ cái có thể dùng nhiều lần.\nA. Ines Calder\nB. Tomas Reyl\nC. Hana Voss\nD. Peter Lindqvist',
        passage: '“Children start to collect at around the age of six,” says Ines Calder, who has studied play for twenty years. “They pick up stones, shells or cards. It is not about money at all. Sorting objects into groups helps them to understand the world.”\n\nMany stop when they become teenagers, but some return to the hobby later. Tomas Reyl, a psychologist, interviewed three hundred adult collectors. Most of them, he found, had begun again after a stressful change, such as moving house or losing a job. A collection gave them something they could control.\n\nNot everyone sees collecting as harmless. Hana Voss, who runs an advice centre, has met people who borrowed money to buy rare toys. “The excitement comes from the search,” she explains. “When the object finally arrives, the feeling disappears, and they start to look for the next one.”\n\nMuseum director Peter Lindqvist takes a brighter view. Without private collectors, he argues, thousands of ordinary objects from the past would have been thrown away. He admits, however, that few collections are interesting to anyone except their owner. Calder agrees that value is personal: a box of old buttons may be worth nothing in a shop, but it can hold the memory of a whole family.',
        questions: ['Collecting can lead some people into debt.', 'Private collections have saved objects that would otherwise be lost.', 'Collecting helps young people to learn.', 'People often start again during a difficult period of life.', 'Looking for an item is more enjoyable than owning it.', 'An object with no market price can still be important to its owner.'],
        answers: ['C. People “borrowed money to buy rare toys”.', 'D. The objects “would have been thrown away”.', 'A. Sorting “helps them to understand the world”.', 'B. “after a stressful change”.', 'C. “The excitement comes from the search”.', 'A. The buttons “may be worth nothing in a shop, but…”. This is why you must check every place where a name appears.'],
      },
      {
        title: 'Exercise 2: Three cities and their bicycles',
        instructions: 'Nối mỗi thành phố với đúng mô tả, A–E. Có hai mô tả thừa.\nA. has a successful system in spite of cold winters\nB. stopped its scheme because of the cost\nC. changed its plans after local people voted\nD. has few cyclists because the city is hilly\nE. lets tourists use its bikes free of charge',
        passage: 'When engineers in Norhaven suggested a network of cycle lanes, many said that nobody would ride in the snow. They were wrong. The lanes are cleared before the roads each morning, and one in three residents now cycles to work, even in January.\n\nMarisol has invested just as much, but with little effect. The old town stands on seven steep hills, and most people still prefer the bus. The council is now testing electric bikes.\n\nIn Eastbrook, the council had agreed to build a new motorway through the centre. A group of parents demanded a public vote, and sixty-four per cent chose a cycle route instead. It opened two years later.',
        questions: ['Norhaven', 'Marisol', 'Eastbrook'],
        answers: ['A. One in three cycles “even in January”.', 'D. “seven steep hills”, and most people prefer the bus.', 'C. The “public vote” replaced the motorway with a cycle route.'],
      },
    ],
    homeworkQuestions: ['Find a news article that quotes at least three people. Write one sentence that paraphrases each person’s opinion.', 'Rewrite the six statements in Exercise 1 with different words, but keep the meaning.', 'Make a list of ten reporting verbs, such as “argue”, “claim” and “point out”.'],
  },
  {
    id: 'read_6',
    category: 'Reading',
    title: 'Lesson 6 - Matching Headings (Nối tiêu đề)',
    summary: [
      'Mỗi đoạn văn cần một tiêu đề nêu đúng ý chính. Số tiêu đề luôn nhiều hơn số đoạn, nên sẽ có tiêu đề thừa.',
      'Đọc danh sách tiêu đề trước, sau đó đọc kỹ câu đầu và câu cuối của từng đoạn.',
      'Tiêu đề là ý đã được paraphrase. Đừng tìm từ giống hệt, hãy tìm những từ liên quan tới từ khóa.',
    ],
    structures: [
      { id: 'r6_s1', name: 'Câu chủ đề', formula: 'Topic sentence (first) + details + closing sentence', example: 'Bees are more important than most people think. They…' },
      { id: 'r6_s2', name: 'Ý chính sau từ chuyển ý', formula: 'General idea. However / But / Yet + MAIN IDEA', example: 'Many love the idea. However, the cost has stopped most cities.' },
      { id: 'r6_s3', name: 'Both, either, neither', formula: 'both A and B / either A or B / neither A nor B', example: 'Neither method guarantees success. (không cách nào trong hai cách)' },
    ],
    vocabulary: [
      v('heading', 'noun', 'tiêu đề', 'Choose the correct heading for each paragraph.'),
      v('topic sentence', 'noun phrase', 'câu chủ đề', 'The topic sentence often comes first.'),
      v('assumption', 'noun', 'giả định', 'The plan is based on a false assumption.'),
      v('fundamental', 'adjective', 'cơ bản, nền tảng', 'There is a fundamental problem with this idea.'),
      v('outcome', 'noun', 'kết quả', 'Nobody expected this outcome.'),
      v('resistance', 'noun', 'sự phản đối', 'At first there was resistance from shopkeepers.'),
      v('prosper', 'verb', 'phát đạt', 'Small cafés prospered after the change.'),
      v('drought', 'noun', 'hạn hán', 'The region suffers from drought every summer.'),
      v('controversial', 'adjective', 'gây tranh cãi', 'The new law is highly controversial.'),
      v('detrimental', 'adjective', 'có hại', 'Noise can be detrimental to health.'),
      v('irrelevant', 'adjective', 'không liên quan', 'For poor farmers, the debate is irrelevant.'),
      v('threat', 'noun', 'mối đe dọa', 'Plastic is a threat to sea life.'),
    ],
    guides: [
      { title: 'Các bước làm bài', parts: [
        { h: 'Bước một: đọc tiêu đề', list: ['Gạch chân từ khóa trong mỗi tiêu đề.', 'Nếu hai tiêu đề gần giống nhau, tìm điểm khác nhỏ nhất, ví dụ một cái nói về hiện tại, một cái nói về tương lai.'] },
        { h: 'Bước hai: đọc đoạn văn', list: ['Đọc kỹ câu đầu và câu cuối.', 'Đọc lướt phần giữa xem có ủng hộ câu đầu không.', 'Nếu câu đầu chỉ dẫn dắt, chú ý phần sau “However”, “But”, “Although”, “Yet”.', 'Tự tóm tắt đoạn bằng vài từ trước khi nhìn lại danh sách.'] },
        { h: 'Bước ba: đối chiếu và loại trừ', list: ['Phân vân giữa hai tiêu đề thì ghi cả hai rồi làm đoạn tiếp theo.', 'Gạch bỏ tiêu đề đã chọn chắc chắn.', 'Cuối cùng quay lại chỗ còn phân vân. Lúc đó thường chỉ còn một đáp án hợp lý.'] },
      ] },
      { title: 'Tìm từ liên quan, không tìm từ giống', parts: [
        { table: { head: ['Từ khóa trong tiêu đề', 'Trong đoạn có thể thấy'], rows: [
          ['impact on the environment', ['pollution', 'drought', 'flood', 'deforestation']],
          ['local opposition', ['residents protested', 'shopkeepers complained', 'demonstrations']],
          ['winners and losers', ['some prospered', 'others were forced to close']],
          ['incorrect beliefs', ['misguided', 'a false assumption', 'this is not the case']],
          ['encouraging results', ['promising', 'increased by half', 'it does work']],
          ['an idea from history', ['goes back a long time', 'centuries ago']],
        ] } },
      ] },
      { title: 'Bẫy hay gặp', parts: [
        { table: { head: ['Bẫy', 'Cách tránh'], rows: [
          ['Tiêu đề có từ giống hệt trong đoạn', 'Kiểm tra xem đó là ý chính hay chỉ là một chi tiết.'],
          ['Tiêu đề đúng nhưng chỉ nói về một câu', 'Tiêu đề phải bao được cả đoạn.'],
          ['Tiêu đề quá rộng', 'So lại với các đoạn khác, có thể nó hợp với đoạn khác hơn.'],
        ] } },
      ] },
    ],
    exercises: [
      {
        title: 'Exercise 1: The return of the night train',
        instructions: 'Chọn tiêu đề đúng (i–vii) cho mỗi đoạn A–E. Có hai tiêu đề thừa.\ni. A problem that money alone cannot solve\nii. Why travellers are changing their minds\niii. A luxury that became ordinary\niv. How cheap flights changed everything\nv. Advice for first-time passengers\nvi. The high price of new trains\nvii. Learning from one success',
        passage: 'A. In the 1880s, a bed on a train was something that only the rich could enjoy. Passengers dressed for dinner and slept between silk sheets. Fifty years later, railway companies were adding simple cabins with six narrow beds, and students, soldiers and families were crossing Europe while they slept.\n\nB. By the year 2000, however, most of these services had disappeared. Budget airlines could carry a passenger from Berlin to Rome in two hours, often for less than the price of a train ticket. One line after another was closed.\n\nC. Now the night train is back in fashion. Many young people feel guilty about flying and look for greener ways to travel. Others simply enjoy waking up in the middle of a city, without queues and security checks.\n\nD. Meeting this demand is not easy. Governments have offered millions, yet trains still have to cross countries with different electrical systems and safety rules, and tracks are often closed at night for repairs. Until countries agree on common rules, extra funds will make little difference.\n\nE. There is one example that gives hope. When Germany stopped its sleeper trains in 2016, Austria bought the old carriages, repaired them and slowly opened new routes. Trains were soon full, and railway managers from several countries have visited Vienna to see how it was done.',
        questions: ['Paragraph A', 'Paragraph B', 'Paragraph C', 'Paragraph D', 'Paragraph E'],
        answers: ['iii. From “only the rich” to “students, soldiers and families”.', 'iv. “Budget airlines” closed the lines.', 'ii. It gives reasons why people now choose the train.', 'i. Millions were offered, “yet” the rules are the real problem. Heading vi mentions price, but the cost of trains is not discussed.', 'vii. Managers visit Vienna “to see how it was done”.'],
      },
      {
        title: 'Exercise 2: Quiet hours in the supermarket',
        instructions: 'Chọn tiêu đề đúng (i–vi) cho mỗi đoạn A–D. Có hai tiêu đề thừa.\ni. Benefits for a wider group\nii. Some customers complain\niii. A simple idea from a parent\niv. Why ordinary shops can be difficult\nv. How to design a new supermarket\nvi. Not enough for everyone',
        passage: 'A. For most of us, a supermarket is only a little boring. For people who are sensitive to noise and light, it can be painful. Music plays, scanners beep, freezers hum, and bright lamps shine on thousands of colourful packets.\n\nB. In 2015 a mother in northern England asked her local store for help. Her son became so upset by the noise that they could never finish their shopping. She suggested that the shop should turn off the music for one hour a week. The manager agreed to try.\n\nC. The staff soon noticed something unexpected. Older customers began to choose the quiet hour, and so did parents with babies and people who had just finished a night shift. Workers themselves said that they went home less tired.\n\nD. Quiet hours are now common, but they are usually early on a weekday morning. Anyone who works or goes to school at that time cannot use them. Campaigners say that shops should reduce noise all day long, instead of offering a single hour.',
        questions: ['Paragraph A', 'Paragraph B', 'Paragraph C', 'Paragraph D'],
        answers: ['iv. It explains why noise and light are “painful” for some people.', 'iii. The mother “suggested” one hour without music.', 'i. Older customers, parents, night workers and staff all gained something.', 'vi. After “but”, the paragraph says who cannot use the hour.'],
      },
    ],
    homeworkQuestions: ['Write your own heading for each paragraph of “The return of the night train”, using no more than five words.', 'Explain why headings v and vi in Exercise 1 are wrong.', 'Choose a short article, cover the title of each section, and guess it from the first and last sentences.'],
  },
]
