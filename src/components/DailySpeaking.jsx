import { useEffect } from 'react'
import Icon from './Icon'
import BookEntry from './BookEntry'
import PageThumb from './PageThumb'
import Watercolor from './Watercolor'
import { dailyLessons, workbookParts, findEntry } from '../daily/content'

const folio = (entry) => (entry.date
  ? entry.date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
  : entry.title.match(/^\d+/)?.[0] || '')

function Overview() {
  const [latest] = dailyLessons
  const [about, ...parts] = workbookParts
  return (
    <div className="book-overview">
      <div className="book-grid">
        <header className="book-page book-cover">
          <Watercolor title="speaking interview" />
          <p className="book-badge">{latest ? latest.date.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }) : 'Workbook'}</p>
          <h1>Daily <span>Speaking</span></h1>
          <p>Read it, hide it, then say it in your own words</p>
          {latest && <a href={`#daily/${latest.id}`}>Open the latest lesson <Icon name="arrowright" size={17} /></a>}
        </header>
        {[...dailyLessons, ...about.sections].map(e => <PageThumb key={e.id} entry={e} folio={folio(e)} href={`#daily/${e.id}`} />)}
      </div>

      {parts.map(p => (
        <section key={p.title}>
          <h2>{p.title}</h2>
          <div className="book-grid">{p.sections.map(s => <PageThumb key={s.id} entry={s} folio={folio(s)} href={`#daily/${s.id}`} />)}</div>
        </section>
      ))}
    </div>
  )
}

const BACK = <a className="daily-back" href="#daily"><Icon name="arrowleft" size={16} /> Back to the contents</a>

// entryId comes from the address: #daily shows the overview, #daily/<id> one lesson
export default function DailySpeaking({ entryId }) {
  const entry = entryId && findEntry(entryId)
  useEffect(() => { window.scrollTo(0, 0) }, [entryId])
  return (
    <div className="daily content-area" key={entryId}>
      {entry ? <BookEntry entry={entry} back={BACK} /> : <Overview />}
    </div>
  )
}
