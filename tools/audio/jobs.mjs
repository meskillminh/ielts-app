// Lists every text on the site that has a Listen button and no recording yet, as JSON.
// Also stops when a vocabulary word has no IPA in src/ipa.json.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import remarkGfm from 'remark-gfm'
import remarkParse from 'remark-parse'
import { unified } from 'unified'
import { allLessons } from '../../src/lessons.js'
import { vocabTopics } from '../../src/vocabData.js'
import { lessonEntry } from '../../src/components/lessonMarkdown.js'
import { isModel, speechText, toBlocks, wordOf } from '../../src/components/bookUtils.js'
import { headingSentence, ipaOf, remarkSay, sentenceOf } from '../../src/components/sayText.js'
import { audioKey, turns } from '../../src/components/speech.js'

const root = new URL('../../', import.meta.url)
const jobs = new Map()
const silent = new Set()
const add = (text, kind) => {
  if (!text) return
  const key = audioKey(text)
  if (kind === 'word' && !ipaOf(text)) silent.add(text)
  if (!jobs.has(key)) jobs.set(key, { key, kind, turns: kind === 'script' ? turns(speechText(text)) : [{ speaker: '', words: speechText(text) }] })
}

const markdown = unified().use(remarkParse).use(remarkGfm).use(remarkSay)
const addButtons = (node) => {
  if (node.url === '#listen') add(node.data.hProperties['data-say'], 'answer')
  if (node.url === '#say') add(node.children[0].value, 'word')
  node.children?.forEach(addButtons)
}
const addBlocks = (blocks) => blocks.forEach(b => {
  add(headingSentence(b.heading), 'answer')
  if (b.heading === 'Script') { add(b.body, 'script'); return }
  if (isModel(b)) { add(b.body, 'answer'); return }
  // Quotes in the daily lessons are model answers too
  for (const [q] of b.body.matchAll(/^>.*(?:\n>.*)*/gm)) {
    const text = q.replace(/^> ?/gm, '').trim()
    if (!/^\**(note|core principle)/i.test(text)) add(text, 'answer')
  }
  addButtons(markdown.runSync(markdown.parse(b.body)))
})

for (const l of allLessons) {
  addBlocks(lessonEntry(l).blocks)
  for (const v of l.vocabulary || []) { add(v.word, 'word'); add(sentenceOf(v.example || ''), 'answer') }
  for (const s of l.structures || []) add(sentenceOf(s.example || ''), 'answer')
}
for (const t of vocabTopics) t.words.forEach(w => { add(wordOf(w), 'word'); add(sentenceOf(w.example || ''), 'answer') })
addBlocks(toBlocks(readFileSync(new URL('src/components/Methodology.jsx', root), 'utf8').match(/`([\s\S]+?)`/)[1]))
const daily = new URL('src/daily/', root)
for (const f of ['workbook.md', ...readdirSync(new URL('lessons/', daily)).map(n => `lessons/${n}`)]) {
  if (f.endsWith('.md')) addBlocks(toBlocks(readFileSync(new URL(f, daily), 'utf8').replace(/^#{1,2} /gm, '### ')))
}

const missing = [...jobs.values()].filter(j => process.argv.includes('--all') || !existsSync(new URL(`public/audio/${j.key}.mp3`, root)))
writeFileSync(process.argv[2], JSON.stringify(missing))
console.log(`${jobs.size} texts, ${missing.length} to record`)
if (silent.size) {
  console.log(`Add IPA to src/ipa.json (American, lower-case key) for:\n${[...silent].join('\n')}`)
  process.exitCode = 1
}
