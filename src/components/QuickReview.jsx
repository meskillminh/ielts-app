import { useMemo, useState } from 'react'
import BookEntry from './BookEntry'
import RunningHead from './RunningHead'
import Watercolor from './Watercolor'
import { getReferenceSections } from './referenceMeta'
import { lessonEntry } from './lessonMarkdown'

function Chips({ label, options, value, onChange }) {
  return (
    <div className="book-chips" role="group" aria-label={label}>
      {options.map(o => (
        <button key={o.id} type="button" aria-pressed={value === o.id} onClick={() => onChange(o.id)}>{o.label}</button>
      ))}
    </div>
  )
}

// Every lesson's templates, tables and phrase banks, with search and filters.
// categories: which lesson categories this screen covers
export default function QuickReview({ lessons, categories, title, art }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [type, setType] = useState('all')
  const [closed, setClosed] = useState({})

  const reviewable = useMemo(() => lessons
    .filter(l => categories.includes(l.category))
    .map(l => ({ lesson: l, sections: getReferenceSections(l) }))
    .filter(x => x.sections.length > 0), [lessons, categories])

  const types = useMemo(() => {
    const seen = new Map(reviewable.flatMap(x => x.sections).map(s => [s.id, s.id === 'cards' ? 'Phrase banks' : s.label]))
    return [{ id: 'all', label: 'All sections' }, ...[...seen].map(([id, label]) => ({ id, label }))]
  }, [reviewable])

  const q = query.trim().toLowerCase()
  const shown = useMemo(() => reviewable
    .filter(x => category === 'all' || x.lesson.category === category)
    .map(x => ({ ...x, sections: type === 'all' ? x.sections : x.sections.filter(s => s.id === type) }))
    .filter(x => x.sections.length > 0)
    .map(x => ({ ...x, entry: lessonEntry(x.lesson, x.sections.map(s => s.id)) }))
    .filter(x => !q || [x.lesson.title, x.lesson.category, ...x.sections.map(s => s.label), ...x.entry.blocks.flatMap(b => [b.heading, b.body])]
      .join(' ').toLowerCase().includes(q)), [reviewable, category, type, q])

  return (
    <div className="daily lesson-book content-area">
      <div className="book-entry">
        <div className="book-page">
          <RunningHead label={`${title} Review`} />
          <header className="book-title">
            <Watercolor name={art} />
            <h1><span>{title}</span>Quick review</h1>
            <p className="book-byline">Every lesson’s templates, tables and phrase banks in one place.</p>
          </header>
          <input className="book-search" type="search" aria-label="Search the review" placeholder="Search lessons, sections or phrases"
            value={query} onChange={e => setQuery(e.target.value)} />
          {categories.length > 1 && (
            <Chips label="Lesson group" value={category} onChange={setCategory}
              options={[{ id: 'all', label: 'All lessons' }, ...categories.map(c => ({ id: c, label: c === 'Foundations' ? 'Grammar & Vocabulary' : c }))]} />
          )}
          <Chips label="Section type" value={type} onChange={setType} options={types} />
          <nav className="book-contents" aria-label="Lessons in this review">
            {shown.map(x => (
              <button key={x.lesson.id} type="button" onClick={() => document.getElementById(`qr-${x.lesson.id}`)?.scrollIntoView()}>{x.lesson.title}</button>
            ))}
          </nav>
          {shown.length === 0 && <p className="book-empty">Nothing matches. Try another word or clear the filters.</p>}
          {shown.length > 0 && (
            <div className="book-actions">
              <button type="button" className="daily-listen" onClick={() => setClosed({})}>Open all</button>
              <button type="button" className="daily-listen" onClick={() => setClosed(Object.fromEntries(shown.map(x => [x.lesson.id, true])))}>Close all</button>
            </div>
          )}
        </div>

        {shown.map(({ lesson, entry }) => (
          <section key={lesson.id} id={`qr-${lesson.id}`} className="book-part">
            <h2>
              <button type="button" aria-expanded={!closed[lesson.id]} onClick={() => setClosed(c => ({ ...c, [lesson.id]: !c[lesson.id] }))}>
                <span><small>{entry.over}</small> {entry.title}</span>
                <em>{closed[lesson.id] ? 'Open' : 'Close'}</em>
              </button>
            </h2>
            {!closed[lesson.id] && <BookEntry entry={entry} opener={false} />}
          </section>
        ))}
      </div>
    </div>
  )
}
