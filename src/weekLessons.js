// New Writing lessons added this week, sourced from:
//  - "Extra Writing lesson.docx"  -> Lesson 5: Paraphrasing the Introduction
//  - "Lesson 5 - Time Charts Full (2).docx" -> Lesson 6: Time Charts (Bar/Table/Predictions)

export const writingLessonParaphrase = {
  id: 'write_5',
  category: 'Writing',
  title: 'Bonus - Paraphrasing (Mở bài)',
  summary: [
    "Mở bài = viết lại (paraphrase) đề bài bằng từ và cấu trúc khác. TUYỆT ĐỐI không chép lại nguyên văn đề bài.",
    "CÁCH 1 — Đổi cách diễn giải danh từ ghép: [N1 N2] → the [N2] of [N1] (land area → the area of land; a US school → a school in the US).",
    "CÁCH 2 — Dùng từ đồng nghĩa: shows → illustrates/compares/presents; annual → yearly; expenditure → spending; between…and → from…to / over a period of…",
    "CÁCH 3 — Biến đổi cấu trúc/từ loại: Noun→Verb, Active→Passive, Noun phrase→Clause (the contribution of X → how X contributed).",
    "Paraphrase ĐỐI TƯỢNG theo 9 nhóm chủ đề: tuổi, giới tính, chi tiêu, thất nghiệp, doanh thu, bình quân đầu người, giao thông, sản xuất/tiêu thụ, khí thải — xem tab 🔄 Paraphrase Bank.",
    "Quy tắc: 'the number of …' = số ít; men/women chỉ cho người lớn, boys/girls cho trẻ em; luôn giữ NGHĨA gốc khi paraphrase."
  ],
  structures: [
    {
      id: 51,
      name: "Cách 1: Đổi cách diễn giải danh từ ghép (compound noun)",
      formula: "[N1 N2] → the [N2] of [N1]   ·   [a US school] → a school in the US",
      example: "Land area → the area of land · Migrant numbers → the number of migrants · Computer sales → the sales of computers · Crime levels → the levels of crime."
    },
    {
      id: 52,
      name: "Cách 2: Dùng từ đồng nghĩa (synonyms)",
      formula: "shows → illustrates/compares · annual → yearly · expenditure → spending · between…and → from…to / over a period of…",
      example: "“US customers’ average annual expenditure on cell phone… between 2001 and 2010” → “The line chart compares American customers’ average yearly spending on mobile phone… from 2001 to 2010.”"
    },
    {
      id: 53,
      name: "Cách 3: Biến đổi cấu trúc / từ loại",
      formula: "Noun → Verb · Active → Passive · Noun phrase → Clause",
      example: "“the contribution of three sectors to the UK economy in the 20th century” → “how three sectors contributed to the economy of the UK from 1900 to 2000.”"
    },
    {
      id: 54,
      name: "Câu mở bài mẫu (Introduction templates)",
      formula: "The [chart/graph/table] + [illustrates / compares / presents / gives information about] + [đối tượng đã paraphrase] + [thời gian].",
      example: "The line graph shows tourism revenue in three European countries between 1995 and 2015. · The charts show household spending patterns in the UK and New Zealand between 1980 and 2008. · The chart shows the total number of Olympic medals won by twelve different countries."
    }
  ],
  vocabulary: [
    { id: 501, word: "illustrate", pronunciation: "/ˈɪl.ə.streɪt/", definition: "minh họa (paraphrase cho 'show')", example: "The chart illustrates energy consumption in 2018.", type: "verb" },
    { id: 502, word: "compare", pronunciation: "/kəmˈpeər/", definition: "so sánh (dùng khi có 2+ đối tượng)", example: "The line chart compares spending in three countries.", type: "verb" },
    { id: 503, word: "present", pronunciation: "/prɪˈzent/", definition: "trình bày (paraphrase cho 'show')", example: "The table presents data on healthcare spending.", type: "verb" },
    { id: 504, word: "expenditure → spending", pronunciation: "/ɪkˈspen.dɪ.tʃər/", definition: "mức chi tiêu", example: "Annual expenditure = yearly spending.", type: "noun" },
    { id: 505, word: "annual → yearly", pronunciation: "/ˈæn.ju.əl/", definition: "hằng năm (adv: annually = per year)", example: "Annual income rose; yearly income rose.", type: "adj" },
    { id: 506, word: "per capita", pronunciation: "/pər ˈkæp.ɪ.tə/", definition: "bình quân đầu người (= per person)", example: "Per capita income reached $4,500.", type: "phrase" },
    { id: 507, word: "turnover / revenue", pronunciation: "/ˈtɜːn.əʊ.vər/", definition: "doanh thu (= sales)", example: "Turnover from cars = revenue from cars = car sales.", type: "noun" },
    { id: 508, word: "consumption", pronunciation: "/kənˈsʌmp.ʃən/", definition: "sự tiêu thụ (V: be consumed/used)", example: "Electricity consumption rose to 180 kWh.", type: "noun" },
    { id: 509, word: "production / manufacture", pronunciation: "/prəˈdʌk.ʃən/", definition: "sự sản xuất (V: be produced/made)", example: "Steel production doubled.", type: "noun" },
    { id: 510, word: "unemployment rate", pronunciation: "/ˌʌn.ɪmˈplɔɪ.mənt reɪt/", definition: "tỷ lệ thất nghiệp (= proportion of jobless people)", example: "The unemployment rate fell to 12%.", type: "phrase" }
  ],
  paraphraseBank: [
    { object: "📊 ‘Show’ & động từ mở bài", items: ["shows → illustrates", "compares (khi có 2+ đối tượng)", "presents / gives information about", "depicts / provides data on"] },
    { object: "🎂 Nhóm tuổi (Age groups)", items: ["people aged 15 to 20", "people between the ages of 15 and 20", "15- to 20-year-olds", "15- to 20-year-old individuals", "the 15–20 age group"] },
    { object: "💰 Word forms: chi tiêu (spend)", items: ["V: spend / expend", "Adv: per/each/every day…week…year · annually", "Adj: daily / weekly / monthly / yearly (annual)", "N: spending / expenditure"] },
    { object: "🚻 Giới tính (Gender)", items: ["males / females (mọi độ tuổi)", "men / women (chỉ người lớn)", "boys / girls (chỉ trẻ em)", "male/female children (trẻ em)"], note: "Đề nói children / dưới 18 tuổi → KHÔNG dùng men/women." },
    { object: "💸 Chi tiêu (Spending)", items: ["spend / expend on", "spending / expenditure", "daily / weekly / monthly / annual", "per (each/every) day · annually"] },
    { object: "📉 Thất nghiệp (Unemployment)", items: ["the proportion of unemployed people", "jobless / out-of-work people", "the unemployment rate", "people without work"] },
    { object: "🛒 Doanh thu bán hàng (Sales/Revenue)", items: ["sales of = turnover from = revenue from", "sell / sold = earn = gain"] },
    { object: "👤 Bình quân đầu người (Per capita)", items: ["per person = per capita", "annual = yearly (adj)", "annually = per year (adv)"] },
    { object: "🚗 Giao thông (Transport)", items: ["people who use cars", "people driving to work", "car commuters", "people who commute / travel by car", "car users"] },
    { object: "🏭 Sản xuất & Tiêu thụ", items: ["consumption · be consumed / used / drunk / eaten", "production / manufacture · be produced / made / manufactured"] },
    { object: "🌫️ Khí thải (Emissions)", items: ["emission / emissions", "emit (emitted) · release (released)"] }
  ],
  commonMistakes: [
    { wrong: "Copy đề bài word-for-word", right: "Luôn paraphrase mở bài", rule: "Chép lại đề = không được tính điểm phần Introduction" },
    { wrong: "The number of migrants were", right: "The number of migrants was", rule: "'the number of' = chủ ngữ số ít" },
    { wrong: "men / women cho trẻ em", right: "boys / girls hoặc male/female children", rule: "men/women chỉ dùng cho người lớn" },
    { wrong: "the contribution of X to Y (giữ nguyên)", right: "how X contributed to Y", rule: "Noun → Verb để paraphrase mạnh hơn" }
  ],
  practiceExamples: [
    {
      question: "CÁCH 1 (danh từ ghép) — Intro: “The graph below shows bicycle sales in the US in 2011.”",
      bands: [
        { band: "6.5", answer: "The bar chart illustrates the sales of bicycles in the United States in 2011." },
        { band: "7.0", answer: "The bar chart gives information about the sales of bicycles in the US throughout 2011." }
      ]
    },
    {
      question: "CÁCH 2 (từ đồng nghĩa) — “The chart shows the population growth in three major cities between 1990 and 2020.”",
      bands: [
        { band: "5.0", answer: "The chart shows the rise of population in three big cities from 1990 to 2020." },
        { band: "6.5", answer: "The chart illustrates how the population grew in three major cities from 1990 to 2020." },
        { band: "7.0", answer: "The chart compares the way in which the population increased across three major cities over the period from 1990 to 2020." }
      ]
    },
    {
      question: "CÁCH 2 — “The bar chart shows the percentage of students who used public transport in three cities in 2018.”",
      bands: [
        { band: "6.5", answer: "The bar chart illustrates the proportion of students using public transport in three cities in 2018." },
        { band: "7.0", answer: "The bar chart presents the percentage of students who travelled by public transport across three different cities in 2018." }
      ]
    },
    {
      question: "CÁCH 2 — “The table below shows the amount of money spent on food and transportation by households in 2010.”",
      bands: [
        { band: "6.5", answer: "The table illustrates how much money households spent on food and transport in 2010." },
        { band: "7.0", answer: "The table gives information about household expenditure on food and transportation in 2010." }
      ]
    },
    {
      question: "CÁCH 2 — “The table shows annual spending on healthcare and education by the government from 2010 to 2020.”",
      bands: [
        { band: "6.5", answer: "The table illustrates the government's yearly spending on healthcare and education from 2010 to 2020." },
        { band: "7.0", answer: "The table compares how much the government spent each year on healthcare and education between 2010 and 2020." }
      ]
    },
    {
      question: "CÁCH 2 — “The line graph shows changes in the number of tourists visiting France over a ten-year period.”",
      bands: [
        { band: "6.5", answer: "The line graph illustrates how the number of tourists visiting France changed over a decade." },
        { band: "7.0", answer: "The line graph compares how the number of visitors to France fluctuated over a ten-year period." }
      ]
    },
    {
      question: "CÁCH 2 — “The graph shows the average monthly income of workers in different industries in the UK.”",
      bands: [
        { band: "6.5", answer: "The graph illustrates the average monthly earnings of workers across different industries in the UK." },
        { band: "7.0", answer: "The graph compares how much workers in various UK industries earned on average each month." }
      ]
    },
    {
      question: "CÁCH 3 (đổi cấu trúc/từ loại) — “The graph shows the distribution of energy consumption among different sectors in the UK.” (gợi ý: distribution → how … is distributed)",
      bands: [
        { band: "6.5", answer: "The graph shows how energy consumption is distributed among different sectors in the UK." },
        { band: "7.0", answer: "The graph illustrates how energy is consumed across the various sectors of the UK." }
      ]
    },
    {
      question: "CÁCH 3 — “The bar chart illustrates the contribution of tourism to the national economy in 2019.” (contribution → contribute to; national economy → the economy of the country)",
      bands: [
        { band: "7.0", answer: "The bar chart shows how tourism contributed to the economy of the country in 2019." }
      ]
    },
    {
      question: "CÁCH 3 — “The table shows changes in population size in five cities over a 30-year period.” (changes → how … changed; population size → the number of residents)",
      bands: [
        { band: "7.0", answer: "The table illustrates how the number of residents in five cities changed over a period of 30 years." }
      ]
    },
    {
      question: "CÁCH 3 — “The line graph shows the proportion of electricity generated from renewable sources from 1990 to 2020.” (electricity generated → electricity produced; renewable sources → renewable energy)",
      bands: [
        { band: "7.0", answer: "The line graph illustrates the proportion of electricity produced from renewable energy between 1990 and 2020." }
      ]
    },
    {
      question: "ĐỐI TƯỢNG — Giới tính (Gender). Dịch & paraphrase 7 câu (đáp án mẫu).",
      bands: [
        { band: "7.0", answer: "1) The number of female students rose steadily over the period from 2010 to 2020. 2) The proportion of male workers fell slightly in the first five years before rising again. 3) Throughout the period, the number of boys was consistently higher than that of girls. 4) The number of female tourists increased sharply from 2015 to 2019 before declining slightly. 5) The numbers of both male and female students grew in the first half of the period. 6) While the number of male workers rose, the figure for female workers remained relatively stable. 7) The proportion of elderly women declined gradually over time." }
      ]
    },
    {
      question: "ĐỐI TƯỢNG — Chi tiêu (Spending). Viết lại mỗi câu theo 3 cách (đáp án mẫu).",
      bands: [
        { band: "7.0", answer: "“People spent $50 per week on food.” → (1) People's weekly spending on food was $50. (2) Weekly expenditure on food stood at $50 per person. (3) Each week, $50 was spent on food.  |  “Households spent $1,200 per year on electricity.” → (1) Annual household spending on electricity was $1,200. (2) Households' yearly expenditure on electricity reached $1,200. (3) Each year, households spent $1,200 on electricity." }
      ]
    },
    {
      question: "ĐỐI TƯỢNG — Thất nghiệp (Unemployment). Paraphrase (đáp án mẫu).",
      bands: [
        { band: "6.5", answer: "“The proportion of people who were unemployed rose from 15% to 35%.” → The unemployment rate climbed from 15% to 35% over the period." },
        { band: "7.0", answer: "“The unemployment rate fell from 20% in 2010 to 12% in 2020.” → The proportion of people without work declined from 20% in 2010 to 12% in 2020.  ·  “The proportion of jobless people increased sharply from 10% to 30%.” → The percentage of people out of work surged from 10% to 30%." }
      ]
    },
    {
      question: "ĐỐI TƯỢNG — Doanh thu (Sales / Revenue). Paraphrase (đáp án mẫu).",
      bands: [
        { band: "7.0", answer: "“The company sold 2 million units in 2010, rising to 5 million in 2020.” → The company's sales/turnover climbed from 2 million units in 2010 to 5 million in 2020.  ·  “Sales increased sharply from $3 million in 2015 to $9 million in 2018.” → Revenue rose markedly from $3 million in 2015 to $9 million in 2018." }
      ]
    },
    {
      question: "ĐỐI TƯỢNG — Bình quân đầu người & Giao thông (đáp án mẫu).",
      bands: [
        { band: "7.0", answer: "Per capita: Thu nhập bình quân đầu người tăng từ $2,000 lên $4,500 → Per capita income rose from $2,000 to $4,500 over the period.  ·  Transport: “The number of people who use cars increased over the period.” → The number of car users (people who commuted by car) grew over the period." }
      ]
    },
    {
      question: "ĐỐI TƯỢNG — Sản xuất / Tiêu thụ / Khí thải (đáp án mẫu).",
      bands: [
        { band: "7.0", answer: "Consumption: Mức tiêu thụ điện tăng từ 100 lên 180 kWh (2010–2020) → Electricity consumption rose from 100 kWh to 180 kWh between 2010 and 2020 (= the amount of electricity consumed increased…).  ·  Production: Sản lượng thép tăng mạnh từ 2 lên 6 triệu tấn (2010–2018) → Steel production rose sharply from 2 to 6 million tonnes (= the amount of steel produced…).  ·  Emissions: CO2 from transport rose from 20 to 55 million tonnes (2010–2020) → The amount of CO2 emitted/released by the transport sector climbed from 20 to 55 million tonnes." }
      ]
    }
  ],
  homeworkQuestions: [
    "Gender Câu 1: “Số lượng học sinh nữ tăng đều trong giai đoạn từ 2010 đến 2020.” — tự viết rồi đối chiếu đáp án ở tab Practice.",
    "Spending Câu 3: viết lại “Students spent money on transport monthly.” theo 3 cách.",
    "Unemployment Câu 5: paraphrase “The percentage of people without work peaked at 40% in 2015 before declining to 25%.” (4 cách).",
    "Sales Câu 4: “Turnover declined gradually from $12 million in 2010 to $7 million in 2020.” — paraphrase 3 cách.",
    "Production Câu 6: “Trong nửa đầu giai đoạn, lượng hàng hóa được sản xuất tăng từ 400 nghìn lên 700 nghìn đơn vị.”"
  ]
};

export const writingLessonTimeCharts = {
  id: 'write_6',
  category: 'Writing',
  title: 'Lesson 5 - Time Charts (Bar/Table/Dự đoán)',
  summary: [
    "Bar chart & table theo thời gian được mô tả như line graph: vẫn là Subject + Trend + Degree + Number + Time.",
    "Paraphrase đối tượng linh hoạt: households owning no car = households without cars = car-free households; single-car households = households owning one car.",
    "Dạng bài có MỐC TƯƠNG LAI (vd dân số đến 2050): bắt buộc dùng cấu trúc dự đoán (predictions) và đúng thì — quá khứ cho năm đã qua, tương lai cho năm dự đoán; KHÔNG dùng hiện tại hoàn thành."
  ],
  structures: [
    {
      id: 61,
      name: "Prediction 1: It is + V3 that…",
      formula: "It is expected / predicted / forecast that + S + will + V + in YEAR.",
      example: "It is expected that the population will increase in 2030."
    },
    {
      id: 62,
      name: "Prediction 2: S + be expected to V",
      formula: "S + be + expected / predicted / forecast + to + V + in YEAR.",
      example: "The population is expected to reach 9 million in 2040."
    },
    {
      id: 63,
      name: "Prediction 3: Future Perfect",
      formula: "By YEAR, S + will have + V3 (already happened by that point).",
      example: "By 2050, emissions will have decreased significantly."
    }
  ],
  vocabulary: [
    { id: 601, word: "the dominant category", pronunciation: "/ˈdɒm.ɪ.nənt ˈkæt.ə.ɡri/", definition: "nhóm chiếm ưu thế / lớn nhất", example: "Single-car households became the dominant category by 2001.", type: "phrase" },
    { id: 602, word: "car-free households", pronunciation: "/kɑː friː ˈhaʊs.həʊldz/", definition: "hộ không có ô tô (= households without a car)", example: "Car-free households were the largest group in 1971.", type: "phrase" },
    { id: 603, word: "it is forecast that", pronunciation: "/ˈfɔː.kɑːst/", definition: "người ta dự báo rằng", example: "It is forecast that car sales will decline.", type: "phrase" },
    { id: 604, word: "be expected to", pronunciation: "/ɪkˈspek.tɪd/", definition: "được kỳ vọng/dự đoán sẽ", example: "Energy use is expected to fall in 10 years.", type: "phrase" },
    { id: 605, word: "with the exception of", pronunciation: "/ɪkˈsep.ʃən/", definition: "ngoại trừ (= except for)", example: "All groups fell, with the exception of the 0–14 cohort.", type: "phrase" },
    { id: 606, word: "remain the dominant", pronunciation: "/rɪˈmeɪn/", definition: "vẫn duy trì là nhóm lớn nhất", example: "The 65+ group is predicted to remain the largest.", type: "phrase" },
    { id: 607, word: "household", pronunciation: "/ˈhaʊs.həʊld/", definition: "hộ gia đình", example: "Two-car households rose to 30%.", type: "noun" },
    { id: 608, word: "cohort / age group", pronunciation: "/ˈkəʊ.hɔːt/", definition: "nhóm (tuổi)", example: "The 65-and-over cohort remained the largest.", type: "noun" }
  ],
  essayStructure: {
    introduction: "Paraphrase đề bài: nêu loại biểu đồ + đối tượng + khoảng thời gian. VD: 'The bar chart compares the proportion of households owning no car, one car or two cars in a European country between 1971 and 2001.'",
    overview: "2 câu, KHÔNG số liệu. Câu 1: xu hướng chung (nhóm nào tăng, nhóm nào giảm). Câu 2: đặc điểm nổi bật — nhóm cao nhất / the dominant category / nhóm đổi ngôi.",
    body1: "Mô tả nhóm chính (vd no car) với số liệu theo từng mốc năm. Dùng Structures 1–3 + Time Toolbox.",
    body2: "Mô tả các nhóm còn lại + so sánh ('Regarding the remaining category…'). Với bài có tương lai: chuyển sang cấu trúc dự đoán đúng thì.",
    target: "150+ words (Task 1)"
  },
  timeReference: {
    point: [
      { phrase: "in + [year]", example: "Car-free households stood at 50% in 1971." },
      { phrase: "by + [year]", example: "The figure had fallen to 30% by 1991." }
    ],
    start: [
      { phrase: "at the start of the period / in [start year]", example: "In 1971, single-car households began at about 35%." },
      { phrase: "initially", example: "Initially, two-car households were the smallest group at under 20%." }
    ],
    end: [
      { phrase: "by the end of the period", example: "By the end of the period, single-car households reached around 45%." },
      { phrase: "in the final year", example: "In the final year, two-car households recovered to roughly 30%." }
    ],
    whole: [
      { phrase: "over the period (from X to Y)", example: "Car-free households fell from 50% to 30% over the period from 1971 to 2001." },
      { phrase: "throughout the period", example: "Two-car households stayed below 30% throughout the period." },
      { phrase: "between [year] and [year]", example: "Single-car households climbed between 1981 and 1991 to nearly 50%." },
      { phrase: "is forecast / by [future year]", example: "By 2050, the 65+ group is forecast to have declined to around 25%." }
    ]
  },
  commonMistakes: [
    { wrong: "households without car", right: "households without a car / car-free households", rule: "danh từ đếm được số ít cần mạo từ; hoặc dùng số nhiều" },
    { wrong: "two car", right: "two cars", rule: "two + danh từ số nhiều" },
    { wrong: "single-car households the dominant category", right: "single-car households became the dominant category", rule: "câu thiếu động từ" },
    { wrong: "the population has increased in 2050 (present perfect cho tương lai)", right: "the population is expected to increase by 2050", rule: "tương lai → dùng cấu trúc dự đoán, không dùng hiện tại hoàn thành" }
  ],
  practiceExamples: [
    {
      question: "BAR CHART — Car ownership among households in a European country, 1971–2001 (no car / one car / two cars).",
      bands: [
        { band: "5.0", answer: "The bar chart shows households with no car, one car and two cars in a European country from 1971 to 2001. Overall, no car went down, but one car and two cars went up. No car was the highest in the first years. In 1971, no car was about 50% and then it went down to 30% in 1991. One car started at 35%, went down a little, then went up to almost 50% in 1991, and went down to 45%. Two cars was the lowest, about 20%, then 30%, then 20%, then 30% again." },
        { band: "6.5", answer: "The bar chart illustrates the proportion of households owning no car, one car and two cars in a European country from 1971 to 2001. Overall, while the percentages of one-car and two-car households increased, the figure for households without a car declined over the years. In addition, car-free households recorded the highest values in the first half of the period, but single-car households became the dominant category by the end. In 1971, the proportion of households without a car started at around 50%, then fell gradually to about 30% in 1991 and remained unchanged until 2001. In contrast, single-car households began at roughly 35%, dipped slightly, then rose significantly to nearly 50% in 1991 before dropping to about 45%. The percentage of two-car households rose from under 20% to 30%, fell to about 20% in 1991, and recovered to around 30%." },
        { band: "7.0", answer: "The bar chart compares the proportion of households owning no car, one car or two cars in a European country between 1971 and 2001. Overall, while the percentages of one-car and two-car households rose over the period, the figure for households without a car fell. It is also clear that car-free households were the largest group in the first half of the period, whereas single-car households became the dominant category by the end. In 1971, around 50% of households owned no car — the highest of any group — but this figure declined steadily to roughly 30% by 1991 and then held steady until 2001. In contrast, single-car households began at about 35%, dipped slightly to 30% by 1981, and subsequently climbed to a peak of nearly 50% in 1991 before easing back to around 45% in the final year. Regarding two-car households, the proportion started at the lowest point of just under 20% in 1971, rose to about 30% in 1981, dropped back to roughly 20% in 1991, and recovered to around 30% by 2001." }
      ]
    },
    {
      question: "LINE GRAPH with PREDICTIONS — % of New Zealand population by age group, 1950–2050 (past + forecast). Figures below are illustrative, to model the prediction grammar.",
      bands: [
        { band: "6.5", answer: "The line graph shows the percentage of the New Zealand population in different age groups from 1950 to 2050. Overall, most age groups are expected to decrease, except for the 0–14 group. The 65-and-over group is predicted to stay the largest. In 1950, the 65+ group was about 40% and it grew until 1990. After that, it is predicted to fall slowly to about 30% in 2050. The 0–14 group is expected to rise a little. The other groups are forecast to decline." },
        { band: "7.0", answer: "The line graph illustrates the projected percentage of New Zealand’s population across several age groups between 1950 and 2050. Overall, most cohorts are expected to shrink as a share of the population, with the notable exception of the 0–14 group, which is forecast to edge upwards. A further striking feature is that the 65-and-over cohort is predicted to remain the largest group throughout, despite a gradual decline after 1990. Between 1950 and 1990, the proportion of people aged 65 and over climbed from roughly 35% to a peak of around 45%. Thereafter, this figure is expected to fall steadily, reaching approximately 30% by 2050. By contrast, the youngest cohort, having declined for much of the past, is forecast to recover slightly, so that by the end of the period it will have risen to around 20%, while the remaining working-age groups are all projected to contract over the same span." }
      ]
    }
  ],
  homeworkQuestions: [
    "TABLE: food consumption per person weekly in a European country in 1992, 2002 and 2012 — write the Introduction + Overview (Vegetables = nhóm cao nhất; meat là ngoại lệ).",
    "Rewrite the Band 5 car-ownership essay above to Band 7 using the Time Toolbox and the dominant-category point."
  ]
};

// Lesson 6 - Comparison charts, sourced from "Lesson 6 - Comparison Full.docx".
// Dùng cho biểu đồ KHÔNG có nhiều năm: 1 năm (Past Simple) hoặc không có năm (Present) -> SO SÁNH thay vì xu hướng.
export const writingLessonComparison = {
  id: 'write_cmp',
  category: 'Writing',
  title: 'Lesson 6 - Comparison (So sánh)',
  summary: [
    "Nhìn đề trước: nhiều năm (2+) → mô tả XU HƯỚNG (tăng/giảm); chỉ 1 năm (quá khứ đơn) hoặc không thấy năm (hiện tại đơn) → SO SÁNH.",
    "5 loại so sánh: so sánh hơn, so sánh tương phản (While/Whereas/Meanwhile), so sánh nhất, so sánh bằng, và so sánh gấp (times / -fold / double).",
    "Số liệu phần trăm (biểu đồ tròn): [đối tượng] + account for / constitute / make up / occupy + X% of the total.",
    "Overview so sánh có 3 yếu tố: (1) Max/Min — ưu tiên Max; (2) điểm chung của các nhóm; (3) độ chênh lệch lớn nhất. Cho 2 câu: 'Overall, ...' rồi 'Additionally, ...'.",
    "Cấu trúc nâng cao: far exceed / greatly surpass, outnumber, the dominant category, standing in stark contrast to, the reverse was true for..."
  ],
  structures: [
    { id: 61, name: "So sánh hơn (comparative)", formula: "A was higher than that of B, with X% and Y% respectively.", example: "The percentage of female teachers was higher than that of male teachers, with 90% and 10% respectively." },
    { id: 62, name: "So sánh tương phản (contrast)", formula: "While / Whereas / Meanwhile / By contrast / As opposed to + mệnh đề.", example: "There were 90% female teachers, whereas the figure for males was only 10%." },
    { id: 63, name: "So sánh nhất (superlative)", formula: "A was the highest / lowest among the given categories, with X% · ranked first / last, with X%.", example: "Dancing recorded the highest participation rate among girls, with around 25%." },
    { id: 64, name: "So sánh bằng (equal)", formula: "A was as high as B · the figures were (nearly) the same / equal / identical, with X%.", example: "The figures for males and females were nearly identical, with about 8% each." },
    { id: 65, name: "So sánh gấp (multiples)", formula: "A was [number] times as high as B · [number]-fold higher · double / treble / triple.", example: "The proportion of girls who danced was over twelve times as high as that of boys." },
    { id: 66, name: "Phần trăm – biểu đồ tròn", formula: "[Đối tượng] + account for / constitute / make up / occupy + X% of the total (+ N).", example: "International students make up 20% of the total student population." }
  ],
  vocabulary: [
    { id: 6601, word: "respectively", pronunciation: "/rɪˈspektɪvli/", definition: "lần lượt là", example: "Male and female rates were 8% and 5% respectively.", type: "adv" },
    { id: 6602, word: "the former / the latter", pronunciation: "/ˈfɔːmə/ /ˈlætə/", definition: "cái trước / cái sau (đã nhắc)", example: "90% for the former and 10% for the latter.", type: "phrase" },
    { id: 6603, word: "far exceed / greatly surpass", pronunciation: "/ɪkˈsiːd/", definition: "vượt xa (con số/lượng)", example: "The number of girls dancing far exceeded that of boys.", type: "verb" },
    { id: 6604, word: "outnumber", pronunciation: "/ˌaʊtˈnʌmbə/", definition: "đông hơn (người/đếm được)", example: "Female participants outnumbered their male counterparts in three out of four activities.", type: "verb" },
    { id: 6605, word: "the dominant / primary category", pronunciation: "/ˈdɒmɪnənt/", definition: "nhóm chiếm ưu thế, chủ yếu", example: "Dancing was the dominant cultural activity among Australian girls.", type: "phrase" },
    { id: 6606, word: "standing in stark contrast to", pronunciation: "/stɑːk ˈkɒntrɑːst/", definition: "ngược lại hoàn toàn với", example: "25% of girls enjoyed dancing, standing in stark contrast to only 2% of boys.", type: "phrase" },
    { id: 6607, word: "the reverse was true for", pronunciation: "/rɪˈvɜːs/", definition: "điều ngược lại đúng với...", example: "The reverse was true for boys, who preferred musical instruments.", type: "phrase" },
    { id: 6608, word: "their male/female counterparts", pronunciation: "/ˈkaʊntəpɑːts/", definition: "những người cùng vai (giới còn lại)", example: "Girls were more active than their male counterparts.", type: "phrase" },
    { id: 6609, word: "account for", pronunciation: "/əˈkaʊnt fɔː/", definition: "chiếm (bao nhiêu %)", example: "Agriculture accounts for 15% of the total land use.", type: "phrase" },
    { id: 6610, word: "as opposed to", pronunciation: "/əˈpəʊzd/", definition: "trái ngược với", example: "90% were women, as opposed to a mere 10% who were men.", type: "phrase" }
  ],
  essayStructure: {
    introduction: "Paraphrase đề bằng 1 trong 2 cách. CÁCH 1 (tìm đơn vị): The [unit: percentage/proportion/number/amount] of + [main subject] + [chi tiết] + [thời gian]. CÁCH 2 (synonyms + word form): household = family; expenditure = spending; show = illustrate = detail. VD: 'The given pie charts detail the percentage of money spent on five household sectors in Japan and Malaysia in 2010.'",
    overview: "2 câu, KHÔNG số liệu. 'Overall, ...' — đối tượng nào trội hơn ở phần lớn các nhóm. 'Additionally, ...' — chọn 1 trong 3: Max/Min của từng đối tượng, điểm chung các nhóm, hoặc nhóm có chênh lệch lớn nhất.",
    body1: "So sánh dữ liệu của 2 đối tượng trong 1–2 nhóm đầu. 'Looking at + nhóm đầu tiên, ...' + dùng cấu trúc so sánh hơn/nhất/gấp.",
    body2: "So sánh các nhóm còn lại: 'Regarding the remaining categories...'. Dùng từ nối tương phản/tương đồng để liên kết.",
    target: "150+ words (Task 1)"
  },
  referenceCards: {
    title: 'Comparison Toolkit — 5 loại so sánh + phần trăm',
    description: 'Chọn đúng cấu trúc cho từng tình huống so sánh. Đừng lặp lại một kiểu so sánh trong cả bài.',
    tabLabel: '📚 Comparison Bank',
    groups: [
      { label: '⬆️ So sánh hơn', color: '#22c55e', items: ['A was higher than that of B', '..., with X% and Y% respectively', '..., with X% for the former and Y% for the latter', 'A, X times as high as that of B', 'A, compared to only Y% of B'], example: 'The percentage of female teachers stood at 90%, nine times as high as that of male teachers.' },
      { label: '↔️ So sánh tương phản', color: '#4f8cff', items: ['While / Whereas + clause', 'Meanwhile / By contrast (đầu câu 2)', 'As opposed to', 'standing in stark contrast to', 'the reverse was true for...'], example: '90% of the staff were women, as opposed to a mere 10% who were men.' },
      { label: '🏆 So sánh nhất', color: '#a855f7', items: ['the highest / lowest among the given categories, with ___', 'held the highest position, with ___', 'ranked first / ranked last, with ___'], example: 'The proportion of male teachers was the lowest among the categories, ranked last with 10%.' },
      { label: '🟰 So sánh bằng', color: '#14b8a6', items: ['A was as high as that of B, with ___', 'the figure for A was equal to that of B', '(nearly) the same / equal / identical, with ___', 'shared the same values, with ___'], example: 'The figures for males and females were nearly identical, with around 8% each.' },
      { label: '✖️ So sánh gấp', color: '#f59e0b', items: ['X times as high / much as Y', '[number]-fold higher than', 'double / treble / triple (v)', 'far exceed / greatly surpass', 'outnumber'], example: 'The proportion of girls involved in dancing was ten-fold higher than the figure for boys.' },
      { label: '🥧 Phần trăm (pie chart)', color: '#ec4899', items: ['account for X% of the total', 'constitute X%', 'make up X%', 'occupy the largest portion, with X%'], example: 'Electronics occupy the largest portion, with 60% of the total sales.' },
      { label: '➗ Phân số & xấp xỉ', color: '#60a5fa', items: ['three-quarters (75%)', 'a half of N (50%)', 'one-third / a third (33%)', 'a quarter of N (25%)', 'a fifth (20%)', 'a tenth (10%)', 'just under / just over', 'approximately / nearly / almost'], example: 'Almost three-quarters (74.7%) of the budget was spent on education.' }
    ]
  },
  commonMistakes: [
    { wrong: "two car households / 90% female teacher", right: "two-car households / female teachers", rule: "danh từ đếm được số nhiều sau số đếm; thêm -s" },
    { wrong: "higher than male teachers", right: "higher than that of male teachers", rule: "so sánh phải dùng 'that of / the figure for' để song song" },
    { wrong: "as high as boys", right: "as high as that of boys", rule: "so sánh bằng cũng cần 'that of' cho danh từ" },
    { wrong: "girls outnumbered than boys", right: "girls outnumbered boys", rule: "outnumber là ngoại động từ, không có 'than'" }
  ],
  practiceExamples: [
    {
      question: "BAR CHART — Percentage of boys and girls (5–14) taking part in cultural activities in Australia, 2003 (drama, dancing, singing, playing musical instruments).",
      bands: [
        { band: "5.0", answer: "The bar chart shows boys and girls from 5 to 14 doing drama, dancing, singing and playing musical instruments in Australia in 2003. Overall, girls did more activities than boys. Dancing was the highest for girls and playing music was the highest for boys. In dancing, girls were about 25% and boys were only 2%. In singing, girls were higher than boys too. But in playing musical instruments, boys were higher than girls." },
        { band: "6.5", answer: "The bar chart compares the proportion of boys and girls aged 5 to 14 participating in four cultural activities — drama, dancing, singing and playing musical instruments — in Australia in 2003. Overall, girls had higher participation rates than boys in most activities, except for playing musical instruments. Additionally, dancing was the most popular activity among females, while playing musical instruments attracted the highest proportion of male participants. Regarding dancing, around 25% of girls took part, standing in stark contrast to only 2% of boys. The reverse was true for musical instruments, where boys outnumbered girls." },
        { band: "7.0", answer: "The bar chart illustrates the proportion of males and females in the 5–14 age group who participated in drama, dancing, singing and playing musical instruments in Australia in 2003. Overall, it is clear that female participants outnumbered their male counterparts in three out of four activities. Additionally, dancing was the dominant cultural activity among Australian girls, whereas playing musical instruments was the most popular pursuit for boys. Looking at the first two activities, the percentage of girls who danced, at roughly 25%, was over twelve times as high as that of boys, who recorded a mere 2%. A similar, though less marked, pattern emerged in drama. By contrast, boys greatly surpassed girls in playing musical instruments, while singing attracted comparable, modest proportions from both genders." }
      ]
    }
  ],
  homeworkQuestions: [
    "PIE CHARTS: percentage of money spent on five household sectors in Japan and Malaysia (2010) — write Introduction (2 cách) + Overview.",
    "Rewrite using 'times / -fold': express that dancing among girls (25%) was far higher than boys (2%).",
    "Practice equal comparison: two categories with the same value — write 3 different sentences (as high as / equal to / identical).",
    "Bar chart comparing three countries (A, B, C) on four subjects — write Body 1 (Country A) and Body 2 (Country B) using contrast connectors."
  ]
};
