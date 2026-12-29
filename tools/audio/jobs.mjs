// Lists every text on the site that has a Listen button and no recording yet, as JSON
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { allLessons } from '../../src/lessons.js'
import { vocabTopics } from '../../src/vocabData.js'
import { lessonEntry } from '../../src/components/lessonMarkdown.js'
import { isModel, speechText, toBlocks, wordOf } from '../../src/components/bookUtils.js'
import { audioKey, turns } from '../../src/components/speech.js'

const root = new URL('../../', import.meta.url)
const jobs = new Map()
const add = (text, kind) => {
  const key = audioKey(text)
  if (!jobs.has(key)) jobs.set(key, { key, kind, turns: kind === 'script' ? turns(speechText(text)) : [{ speaker: '', words: speechText(text) }] })
}

const addBlocks = (blocks) => blocks.forEach(b => {
  if (b.heading === 'Script') add(b.body, 'script')
  else if (isModel(b)) add(b.body, 'answer')
  // Quotes in the daily lessons are model answers too
  else for (const [q] of b.body.matchAll(/^>.*(?:\n>.*)*/gm)) {
    const text = q.replace(/^> ?/gm, '').trim()
    if (!/^\**(note|core principle)/i.test(text)) add(text, 'answer')
  }
})

for (const l of allLessons) {
  addBlocks(lessonEntry(l).blocks)
  for (const v of l.vocabulary || []) add(v.word, 'word')
}
for (const t of vocabTopics) t.words.forEach(w => add(wordOf(w), 'word'))
const daily = new URL('src/daily/', root)
for (const f of ['workbook.md', ...readdirSync(new URL('lessons/', daily)).map(n => `lessons/${n}`)]) {
  if (f.endsWith('.md')) addBlocks(toBlocks(readFileSync(new URL(f, daily), 'utf8').replace(/^#{1,2} /gm, '### ')))
}

const missing = [...jobs.values()].filter(j => process.argv.includes('--all') || !existsSync(new URL(`public/audio/${j.key}.mp3`, root)))
writeFileSync(process.argv[2], JSON.stringify(missing))
console.log(`${jobs.size} texts, ${missing.length} to record`)
