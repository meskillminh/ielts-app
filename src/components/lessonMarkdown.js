// Turns a lesson from src/lessons.js into the markdown that BookEntry lays out as pages
import { toBlocks } from './bookUtils.js'
import { ipaOf } from './sayText.js'
import { getReferenceSections } from './referenceMeta.js'

const ART = {
  speak_1: 'bubbles', speak_2: 'mic', speak_3: 'house', speak_4: 'heart', speak_5: 'mountain', s6: 'book', s7: 'clock',
  write_1: 'chart', write_2: 'mountain', write_3: 'pencil', write_4: 'chart', write_6: 'clock', write_cmp: 'card',
  s8: 'laptop', write_7: 'laptop', write_8: 'chart', read_1: 'globe', read_2: 'bubbles', read_3: 'pencil', read_4: 'clock', read_5: 'heart', read_6: 'book',
  listen_1: 'pencil', listen_2: 'card', listen_3: 'mountain', listen_4: 'clock', s8_people: 'heart', t2_1: 'pencil', t2_1b: 'laptop', t2_2: 'bubbles', t2_3: 'card', write_5: 'pencil', speak_pron: 'mic', grammar_1: 'pencil', vocab_collo: 'book',
}

// Essay lessons: the Task 1 notes about trends don't apply
const TASK2 = /^(write_7|t2_)/

// Lesson text is plain text, so anything markdown would read as formatting is escaped
const esc = (s) => String(s).replace(/([\\*_`[\]<>~|#])/g, '\\$1').replace(/^(\s*)([-+])(?=\s)/gm, '$1\\$2').replace(/^(\s*\d+)([.)])(?=\s)/gm, '$1\\$2')
const cell = (s) => esc(s).replace(/\s*\n\s*/g, ' ')
const lines = (s) => esc(s).split(/\n+/).join('  \n')
const paras = (s) => esc(s).split(/\n+/).join('\n\n')
const bare = (s) => String(s).replace(/\p{Extended_Pictographic}|\u{FE0F}|\u{200D}|\u{20E3}/gu, '').replace(/\s+/g, ' ').trim()
const label = (key) => { const t = key.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/_/g, ' ').replace(/^step(\d)$/, 'step $1').toLowerCase(); return t[0].toUpperCase() + t.slice(1) }

const row = (cells) => `| ${cells.join(' | ')} |`
// Cells are ready-made markdown: pass them through cell() or choices()
const table = (head, rows) => [row(head), row(head.map(() => '---')), ...rows.map(row)].join('\n')
const choices = (list) => list.map(cell).join(' / ')
const list = (items) => items.map(i => `- ${lines(i)}`).join('\n')
const numbered = (items) => items.map((q, i) => `${i + 1}. ${cell(q)}`).join('\n')
const quote = (s) => `*“${cell(s)}”*`

const templates = (t) => {
  const out = []
  if (t.itDepends) {
    const d = t.itDepends
    out.push('### Build an “It depends” answer', table(['Start with', 'Then choose'], [
      ['Well, it really depends on my…', choices(d.openers)],
      ['If I… (situation A)', choices(d.conditionA)],
      ['I usually…', choices(d.actionA)],
      ['Reason for A', choices(d.reasonA)],
      ['But if I… (situation B)', choices(d.conditionB)],
      ['I … instead', choices(d.actionB)],
      ['Reason for B', choices(d.reasonB)],
    ]))
  }
  if (t.negativeAnswer) {
    const n = t.negativeAnswer
    out.push('### Build a negative answer',
      '#### 1. Say you don’t', list(n.openers),
      '#### 2. Give the reason', list(n.reasons),
      '#### 3. Offer what you do instead', list(n.alternatives),
      '#### 4. Add a plan for the future', list(n.futurePlans))
  }
  if (t.preferAnswer) {
    const p = t.preferAnswer
    out.push('### Build a “prefer” answer',
      '#### 1. Open', list(p.openers),
      '#### 2. Give the reason', ...p.reasonFormulas.map(r => `**${cell(r.formula)}**  \n${quote(r.example)}`),
      '#### Words for your reason', table(['About', 'Choose'], p.categories.map(c => [cell(c.name), choices(c.vocab)])),
      '#### 3. Add an example or result', list(p.examples),
      '#### 4. Mention the other side (optional)', list(p.acknowledgements))
  }
  if (t.movePlace) {
    const m = t.movePlace
    out.push('### Talk about moving to another place',
      '#### 1. Open', list(m.openers),
      '#### 2. Say what it offers', '**“I believe it would offer …”**', list(m.offerings),
      '#### 3. Compare', '**“Compared to where I live now, it would be …,”**', list(m.comparisons),
      '#### 4. Give the result', '**“which would …”**', list(m.results))
  }
  return out
}

const optionText = (v) => (Array.isArray(v) ? choices(v)
  : v && typeof v === 'object' ? Object.entries(v).map(([k, x]) => `**${cell(k)}:** ${cell(x)}`).join(' / ') : cell(v))

const TIME = [['point', 'Point in time'], ['start', 'Start of the period'], ['end', 'End of the period'], ['whole', 'Whole period']]

const SECTIONS = {
  why: l => ['### Phrases that answer “Why?”', ...l.whyVocabulary.flatMap(g => [`#### ${bare(g.category)}`,
    table(['Phrase', 'Meaning'], g.phrases.map(p => [cell(p.phrase), cell(p.meaning)]))])],
  expand: l => ['### Expand with 5WH1H', table(['Ask', 'Useful phrases', 'Example'],
    l.expandTable.map(r => [cell(`${r.wh}: ${r.direction}`), choices(r.phrases), cell(r.example)]))],
  templates: l => templates(l.templateBank),
  topics: l => l.topicSections.flatMap(s => [`### ${bare(s.name)}`, ...s.questions.flatMap(q => [
    `#### ${bare(q.question)}`, lines(q.template),
    ...(Object.keys(q.options || {}).length ? [table(['Fill in', 'Options'], Object.entries(q.options).map(([k, v]) => [cell(label(k)), optionText(v)]))] : []),
  ])]),
  trends: l => ['### Verbs and nouns for trends', ...Object.entries(l.trendReference).flatMap(([k, c]) => [`#### ${label(k)}`,
    ...(c.verbs ? [`**Verbs:** ${choices(c.verbs)}`] : []), ...(c.nouns ? [`**Nouns:** ${choices(c.nouns)}`] : [])])],
  degree: l => ['### How much did it change?', 'Band 7 rule: never use the same degree word twice in one paragraph.',
    ...Object.entries(l.degreeReference).flatMap(([k, c]) => [`#### ${label(k)}`, `**Adjectives:** ${choices(c.adjectives)}`, `**Adverbs:** ${choices(c.adverbs)}`])],
  preps: l => ['### Prepositions for numbers and time', '“Rose **to** 50%” gives the final value. “Rose **by** 20%” gives the amount of change.',
    '#### Numbers', table(['Use', 'Meaning'], l.prepositionReference.numbers.map(p => [`${cell(p.prep)}: ${cell(p.usage)}`, cell(p.meaning)])),
    '#### Time', table(['Word', 'Use'], l.prepositionReference.time.map(p => [cell(p.prep), cell(p.usage)]))],
  time: l => ['### Say when it happened', ...TIME.filter(([k]) => l.timeReference[k]).flatMap(([k, name]) => [`#### ${name}`,
    table(['Phrase', 'Example'], l.timeReference[k].map(i => [cell(i.phrase), cell(i.example)]))])],
  paraphrase: l => ['### Paraphrase bank', 'Mỗi chủ đề có nhiều cách diễn đạt. Chọn một cách khác với đề bài để paraphrase mở bài và thân bài.',
    ...l.paraphraseBank.flatMap(g => [`#### ${bare(g.object)}`, list(g.items), ...(g.note ? [quoteNote(g.note)] : [])])],
  cards: l => [`### ${bare(l.referenceCards.title)}`, ...(l.referenceCards.description ? [paras(l.referenceCards.description)] : []),
    ...l.referenceCards.groups.flatMap(g => [`#### ${bare(g.label)}`, list(g.items), ...(g.example ? [quote(g.example)] : []), ...(g.note ? [quoteNote(g.note)] : [])])],
  connectors: l => {
    const { withinSentence: w, betweenSentences: b } = l.connectorReference
    return ['### Connectors that link ideas',
      ...Object.entries(w).flatMap(([k, items]) => [`#### Within a sentence: ${k}`, ...items.map(c => `**${cell(c.connector)}**  \n${quote(c.example)}`)]),
      '#### Between sentences', table(['For', 'Connectors'], Object.entries(b).map(([k, items]) => [label(k), choices(items)]))]
  },
  essay: l => {
    const e = l.essayStructure
    return ['### Full essay structure', `**Target:** ${cell(e.target)}`,
      '#### 1. Introduction', paras(e.introduction), '#### 2. Overview', paras(e.overview),
      '#### 3. Body 1', paras(e.body1), '#### 4. Body 2', paras(e.body2)]
  },
  mistakes: l => ['### Common mistakes', table(['Wrong', 'Right', 'Rule'], l.commonMistakes.map(m => [cell(m.wrong), cell(m.right), cell(m.rule)]))],
  approx: l => ['### Words for approximate numbers', table(['Meaning', 'Words'], l.approximationWords.map(c => [cell(c.category), choices(c.words)]))],
  guides: l => l.guides.flatMap(g => [`### ${bare(g.title)}`, ...g.parts.flatMap(guidePart)]),
}
// One part of a guide: any of a heading, text, steps, list, table, example and note
const guidePart = (p) => [
  p.h && `#### ${bare(p.h)}`, p.text && paras(p.text), p.steps && numbered(p.steps), p.list && list(p.list),
  p.table && table(p.table.head, p.table.rows.map(r => r.map(c => (Array.isArray(c) ? choices(c) : cell(c))))),
  p.example && quote(p.example), p.note && quoteNote(p.note),
].filter(Boolean)
const quoteNote = (s) => `**Note:** ${cell(s)}`

const bandName = (b) => (b === 'IT DEPENDS' ? 'It depends answer' : b === 'NEGATIVE' ? 'Negative answer' : `Band ${b}`)
const bandOrder = (b) => parseFloat(b.band) || 99

function wholeLesson(l) {
  const out = []
  if (l.summary?.length) out.push('### Key takeaways', list(l.summary))
  if (l.structures?.length) {
    out.push(['Reading', 'Listening'].includes(l.category) ? '### Key patterns' : '### Grammar structures')
    if (l.category === 'Writing' && !TASK2.test(l.id)) out.push('**Sentence slots:** Subject · Trend (verb or noun) · Degree · Number · Time')
    out.push(...l.structures.flatMap(s => [`#### ${bare(s.name)}`, `**${cell(s.formula)}**`, quote(s.example)]))
  }
  out.push(...getReferenceSections(l).flatMap(s => SECTIONS[s.id](l)))
  if (l.vocabulary?.length) {
    out.push('### Target vocabulary', table(['Word', 'Meaning', 'Example'], l.vocabulary.map(v => [
      [`[${cell(v.word)}](#say)`, ipaOf(v.word) && `/${ipaOf(v.word)}/`, v.type && `(${cell(v.type)})`].filter(Boolean).join(' '),
      cell(v.definition), cell(v.example)])))
  }
  out.push(...(l.exercises || []).flatMap(x => [`### ${bare(x.title)}`, lines(x.instructions),
    ...(x.map ? [`![Map for ${bare(x.title)}](#map-${x.map})`] : []), ...(x.audio ? ['#### Script', lines(x.audio)] : []), ...(x.passage ? ['#### Text', paras(x.passage)] : []),
    '#### Questions', numbered(x.questions), '#### Answers', numbered(x.answers)]))
  ;(l.practiceExamples || []).forEach((ex, i) => {
    // A whole writing task is too long for a heading
    if (ex.question.length > 90) out.push(`### Practice task ${i + 1}`, paras(ex.question))
    else out.push(`### ${bare(ex.question)}`)
    out.push(...[...ex.bands].sort((a, b) => bandOrder(a) - bandOrder(b)).flatMap(b => [`#### ${bandName(b.band)}`, paras(b.answer)]))
  })
  if (l.homeworkQuestions?.length) out.push('### Homework questions', numbered(l.homeworkQuestions))
  return out
}

const groupName = (l) => (l.category === 'Foundations' ? 'Grammar & Vocabulary' : l.category)

// sectionIds limits the entry to those reference sections (used by the review screens)
export function lessonEntry(l, sectionIds) {
  const [, over, title] = l.title.match(/^((?:Task 2 )?Lesson [\d.]+|Bonus)\s*[-:]\s*(.+)$/) || [null, groupName(l), l.title]
  const md = sectionIds ? sectionIds.flatMap(id => SECTIONS[id](l)) : wholeLesson(l)
  return { id: l.id, over, title, art: ART[l.id], book: `${groupName(l)} Lessons`, blocks: toBlocks(md.join('\n\n')) }
}
