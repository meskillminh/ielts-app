import { useEffect, useState } from 'react'
import { vocabTopics } from '../vocabData'
import Icon from './Icon'
import PageThumb from './PageThumb'
import RunningHead from './RunningHead'
import Watercolor from './Watercolor'
import { wordOf } from './bookUtils'
import { play } from './speech'
import { ipaOf, sentenceOf } from './sayText'

const ART = {
  media_and_advertising: 'film', globalization: 'globe', education: 'book', culture_and_traditions: 'house',
  society_and_social_issues: 'bubbles', health: 'heart', environment: 'mountain', work_and_employment: 'card',
  technology: 'laptop', technology_and_innovation: 'chart',
}
const PER_PAGE = 15
const topics = vocabTopics.map(t => ({
  id: t.id,
  title: t.title[0] + t.title.slice(1).toLowerCase(),
  art: ART[t.id],
  book: 'Vocabulary Bank',
  words: t.words,
  excerpt: t.words.map(w => `${wordOf(w)}: ${w.meaning}`).join('. ').slice(0, 700),
}))

const Hear = ({ text }) => text && (
  <button type="button" className="book-hear" title="Listen" aria-label={`Listen: ${text.slice(0, 60)}`} onClick={() => play(text)}><Icon name="speaker" size={15} /></button>
)

function Topic({ topic, onBack }) {
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const words = topic.words.filter(w => !q || [w.word, w.meaning, w.example].some(s => s?.toLowerCase().includes(q)))
  const pages = []
  for (let i = 0; i < words.length; i += PER_PAGE) pages.push(words.slice(i, i + PER_PAGE))
  if (!pages.length) pages.push([])

  return (
    <article className="book-entry">
      <button type="button" className="daily-back" onClick={onBack}><Icon name="arrowleft" size={16} /> Back to the topics</button>
      {pages.map((page, i) => (
        <div className="book-page" key={i}>
          <RunningHead label="Vocabulary Bank" />
          {i === 0 && (
            <>
              <header className="book-title">
                <Watercolor name={topic.art} />
                <h1><span>{topic.words.length} words</span>{topic.title}</h1>
              </header>
              <input className="book-search" type="search" aria-label="Search this topic" placeholder="Search words, meanings or examples"
                value={query} onChange={e => setQuery(e.target.value)} />
            </>
          )}
          {page.length === 0 ? <p className="book-empty">No words match “{query}”.</p> : (
            <table>
              <thead><tr><th>Word</th><th>Meaning</th><th>Example</th></tr></thead>
              <tbody>
                {page.map((w, n) => (
                  <tr key={n}>
                    <td>
                      <button type="button" className="book-say" onClick={() => play(wordOf(w))}><Icon name="speaker" size={15} /><span>{wordOf(w)}</span></button>
                      {ipaOf(wordOf(w)) && <span className="book-ipa">/{ipaOf(wordOf(w))}/</span>} {w.type && `(${w.type})`}
                    </td>
                    <td lang="vi">{w.meaning}</td>
                    <td>{w.example}<Hear text={sentenceOf(w.example || '')} />{w.example_vi && <small lang="vi">{w.example_vi}</small>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <p className="book-folio"><strong>{i + 1}</strong> {topic.title}</p>
        </div>
      ))}
    </article>
  )
}

export default function VocabTopics() {
  const [id, setId] = useState(null)
  useEffect(() => { window.scrollTo(0, 0) }, [id])
  const topic = topics.find(t => t.id === id)
  const total = topics.reduce((n, t) => n + t.words.length, 0)

  return (
    <div className="daily lesson-book content-area">
      {topic ? <Topic key={id} topic={topic} onBack={() => setId(null)} /> : (
        <div className="book-grid">
          <header className="book-page book-cover">
            <Watercolor name="book" />
            <p className="book-badge">{total} words</p>
            <h1>Vocabulary <span>Bank</span></h1>
            <p>Essential words for {topics.length} common IELTS topics</p>
          </header>
          {topics.map((t, i) => <PageThumb key={t.id} entry={t} folio={i + 1} onClick={() => setId(t.id)} />)}
        </div>
      )}
    </div>
  )
}
