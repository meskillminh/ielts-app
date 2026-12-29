import { useEffect, useMemo, useState } from 'react'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import Icon from './Icon'
import Watercolor, { WatercolorFilter } from './Watercolor'
import { dailyLessons, workbookParts, findEntry } from '../daily/content'

const MODEL = /model answer|speaking sample|speaking script|natural version|short version|natural variation|corrected (answer|version)|structured answer|full practice|^sample \d/i
const PROMPT = /speaking (prompt|question)|follow-up questions/i
const CORRECTIONS = /less natural|original/i

const fmtDate = (d) => d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
const textOf = (node) => (node.value ?? (node.children || []).map(textOf).join(''))

// "Professional English: Credit card strategy" -> a light line above a heavy headline
const headline = (entry) => {
  const title = entry.title.replace(/^\d+\. /, '')
  const cut = title.match(/^(.+?English(?: Workbook)?): (.+)$/)
  if (cut) return { over: cut[1], main: cut[2] }
  return { over: entry.date ? entry.date.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }) : '', main: title }
}
const folio = (entry) => (entry.date
  ? entry.date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
  : entry.title.match(/^\d+/)?.[0] || '')
const edition = dailyLessons[0]?.date.getFullYear()
const RunningHead = () => <p className="book-running">{edition} <strong>Daily Speaking</strong></p>

// Groups an entry's blocks into book pages: ### sections, joined while short, split at a sub-heading when long
function toPages(blocks) {
  const sections = []
  for (const b of blocks) {
    if (b.level <= 3 || !sections.length) sections.push([b])
    else sections[sections.length - 1].push(b)
  }
  const size = (bs) => bs.reduce((n, b) => n + b.heading.length + b.body.length, 0)
  const pages = []
  for (const section of sections) {
    let sec = section
    while (size(sec) > 2600 && sec.length > 2) {
      let n = 1
      while (n < sec.length - 1 && size(sec.slice(0, n + 1)) <= 1900) n += 1
      pages.push(sec.slice(0, n))
      sec = sec.slice(n)
    }
    const last = pages[pages.length - 1]
    if (last && size(last) + size(sec) < 1300) last.push(...sec)
    else pages.push([...sec])
  }
  return pages
}
const speechText = (s) => s.replace(/[*_`>#]/g, '').replace(/ \/ /g, ' ').trim()

function ListenButton({ text }) {
  const [playing, setPlaying] = useState(false)
  useEffect(() => () => window.speechSynthesis?.cancel(), [])
  if (!('speechSynthesis' in window)) return null

  const toggle = () => {
    window.speechSynthesis.cancel()
    if (playing) { setPlaying(false); return }
    // One utterance per sentence: Chrome cuts off long ones
    const parts = speechText(text).match(/[^.!?]+[.!?]*["”]?\s*/g) || []
    parts.forEach((part, i) => {
      const u = new SpeechSynthesisUtterance(part)
      u.lang = 'en-GB'
      u.rate = 0.9
      if (i === parts.length - 1) u.onend = () => setPlaying(false)
      u.onerror = () => setPlaying(false)
      window.speechSynthesis.speak(u)
    })
    setPlaying(parts.length > 0)
  }
  return (
    <button type="button" className="daily-listen" onClick={toggle}>
      <Icon name="speaker" size={17} /> {playing ? 'Stop' : 'Listen'}
    </button>
  )
}

function ModelAnswer({ text, hidden, children }) {
  return (
    <div className="daily-model">
      {hidden
        ? <p className="daily-hidden">Hidden. Say your own version first, then show it to compare.</p>
        : <div className={`daily-model-text ${text.length > 180 ? 'drop-cap' : ''}`}>{children}</div>}
      <ListenButton text={text} />
    </div>
  )
}

const loadChecks = () => {
  try { return JSON.parse(localStorage.getItem('ielts.dailyChecks') || '{}') } catch { return {} }
}

function Entry({ entry, isDaily }) {
  const [hidden, setHidden] = useState(false)
  const [checks, setChecks] = useState(loadChecks)

  useEffect(() => {
    try { localStorage.setItem('ielts.dailyChecks', JSON.stringify(checks)) } catch { /* storage unavailable */ }
  }, [checks])

  const components = useMemo(() => ({
    table: ({ node, children }) => {
      const firstHeader = textOf(node).trim().split('\n')[0]
      return (
        <div className="daily-table-wrap">
          <table className={CORRECTIONS.test(firstHeader) ? 'corrections' : ''}>{children}</table>
        </div>
      )
    },
    blockquote: ({ node, children }) => {
      const text = textOf(node).trim()
      if (/^(note|core principle)/i.test(text)) return <aside className="daily-note">{children}</aside>
      return <ModelAnswer text={text} hidden={hidden}>{children}</ModelAnswer>
    },
    input: () => null,
    li: ({ node, className, children }) => {
      if (!className?.includes('task-list-item')) return <li>{children}</li>
      const key = `${entry.id}:${textOf(node).trim()}`
      return (
        <li className="daily-check">
          <label>
            <input
              type="checkbox"
              checked={!!checks[key]}
              onChange={() => setChecks(c => ({ ...c, [key]: !c[key] }))}
            />
            <span>{children}</span>
          </label>
        </li>
      )
    },
  }), [hidden, checks, entry.id])

  const md = (body) => <Markdown remarkPlugins={[remarkGfm]} components={components}>{body}</Markdown>
  const isModel = (b) => MODEL.test(b.heading) && b.body && !/^>/m.test(b.body)
  const hasModel = entry.blocks.some(b => isModel(b) || (/^>/m.test(b.body) && !/^>\s*\**(note|core)/im.test(b.body)))
  const jumps = entry.blocks.filter(b => b.level === 3)
  const pages = toPages(entry.blocks)
  const { over, main } = headline(entry)

  const block = (b) => {
    const Heading = `h${Math.max(2, b.level - 1)}`
    return (
      <section key={b.id} id={b.id} className={`daily-block level-${b.level} ${PROMPT.test(b.heading) ? 'daily-prompt' : ''}`}>
        {b.heading && <Heading>{b.heading}</Heading>}
        {isModel(b) ? <ModelAnswer text={b.body} hidden={hidden}>{md(b.body)}</ModelAnswer> : md(b.body)}
      </section>
    )
  }

  return (
    <article className="book-entry">
      <a className="daily-back" href="#daily"><Icon name="arrowleft" size={16} /> Back to the contents</a>

      {pages.map((page, i) => (
        <div className="book-page" key={page[0].id}>
          <RunningHead />
          {i === 0 && (
            <header className="book-opener">
              <div className="book-title">
                <Watercolor title={entry.title} />
                <h1>{over && <span>{over}</span>}{main}</h1>
                {(entry.time || entry.goal) && (
                  <p className="book-byline">
                    {entry.time && <strong>{entry.time}</strong>}
                    {entry.goal}
                  </p>
                )}
              </div>
              {jumps.length > 3 && (
                <nav className="book-contents" aria-label="In this lesson">
                  {jumps.map(b => (
                    <button key={b.id} type="button" onClick={() => document.getElementById(b.id)?.scrollIntoView()}>
                      {b.heading.replace(/^[\d.]+ /, '')}
                    </button>
                  ))}
                </nav>
              )}
            </header>
          )}
          <div className={`book-columns ${page.length === 1 && /^\|/m.test(page[0].body) ? 'single' : ''}`}>
            {page.map(block)}
          </div>
          <p className="book-folio"><strong>{i + 1}</strong> {isDaily ? fmtDate(entry.date) : main}</p>
        </div>
      ))}

      {hasModel && (
        <button type="button" className="book-toggle" onClick={() => setHidden(h => !h)}>
          {hidden ? 'Show model answers' : 'Hide model answers'}
        </button>
      )}
    </article>
  )
}

// A miniature of the entry's first page, used as its link in the contents
function PageThumb({ entry }) {
  const { over, main } = headline(entry)
  const excerpt = speechText(entry.blocks.map(b => b.body).join(' ').replace(/[|\-:]{2,}|\||\[ \]/g, ' ')).slice(0, 700)
  return (
    <a className="book-page book-thumb" href={`#daily/${entry.id}`}>
      <RunningHead />
      <Watercolor title={entry.title} />
      <h3>{over && <span>{over}</span>}{main}</h3>
      <p className="book-excerpt" aria-hidden="true">{excerpt}</p>
      <p className="book-folio"><strong>{folio(entry)}</strong></p>
    </a>
  )
}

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
        {[...dailyLessons, ...about.sections].map(e => <PageThumb key={e.id} entry={e} />)}
      </div>

      {parts.map(p => (
        <section key={p.title}>
          <h2>{p.title}</h2>
          <div className="book-grid">{p.sections.map(s => <PageThumb key={s.id} entry={s} />)}</div>
        </section>
      ))}
    </div>
  )
}

// entryId comes from the address: #daily shows the overview, #daily/<id> one lesson
export default function DailySpeaking({ entryId }) {
  const entry = entryId && findEntry(entryId)
  useEffect(() => { window.scrollTo(0, 0) }, [entryId])
  return (
    <div className="daily content-area" key={entryId}>
      <WatercolorFilter />
      {entry ? <Entry entry={entry} isDaily={!!entry.date} /> : <Overview />}
    </div>
  )
}
