import { useEffect, useMemo, useState } from 'react'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import Icon from './Icon'
import { dailyLessons, workbookParts, findEntry } from '../daily/content'

const MODEL = /model answer|speaking sample|speaking script|natural version|short version|natural variation|corrected (answer|version)|structured answer|full practice|^sample \d/i
const PROMPT = /speaking (prompt|question)|follow-up questions/i
const CORRECTIONS = /less natural|original/i

const fmtDate = (d) => d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
const textOf = (node) => (node.value ?? (node.children || []).map(textOf).join(''))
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
        : <div className="daily-model-text">{children}</div>}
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

  return (
    <article className={`daily-entry ${jumps.length > 1 ? 'has-rail' : ''}`}>
      <a className="daily-back" href="#daily"><Icon name="arrowleft" size={16} /> All daily lessons</a>
      <header>
        <h1>{entry.title}</h1>
        {isDaily && <p>{fmtDate(entry.date)}{entry.time && `, ${entry.time}`}</p>}
        {entry.goal && <p className="daily-goal">{entry.goal}</p>}
      </header>

      <div className="daily-columns">
        <div className="daily-body">
          {entry.blocks.map(b => {
            const Heading = `h${Math.max(2, b.level - 1)}`
            return (
              <section key={b.id} id={b.id} className={`daily-block level-${b.level} ${PROMPT.test(b.heading) ? 'daily-prompt' : ''}`}>
                {b.heading && <Heading>{b.heading}</Heading>}
                {isModel(b) ? <ModelAnswer text={b.body} hidden={hidden}>{md(b.body)}</ModelAnswer> : md(b.body)}
              </section>
            )
          })}
        </div>

        {(hasModel || jumps.length > 1) && (
          <aside className="daily-rail">
            {hasModel && (
              <button type="button" className="daily-toggle" onClick={() => setHidden(h => !h)}>
                {hidden ? 'Show model answers' : 'Hide model answers'}
              </button>
            )}
            {jumps.length > 1 && (
              <nav aria-label="Lesson sections">
                {jumps.map(b => (
                  <button key={b.id} type="button" onClick={() => document.getElementById(b.id)?.scrollIntoView()}>
                    {b.heading.replace(/^[\d.]+ /, '')}
                  </button>
                ))}
              </nav>
            )}
          </aside>
        )}
      </div>
    </article>
  )
}

// The last seven days, marking the ones that have a lesson
function WeekStrip() {
  const now = new Date()
  const days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6 + i)
    return { date, lesson: dailyLessons.find(l => l.date.getTime() === date.getTime()) }
  })
  return (
    <section className="daily-week" aria-label="Last seven days">
      <h2>Last 7 days</h2>
      <ol>
        {days.map(({ date, lesson }) => {
          const inner = (
            <>
              <span>{date.toLocaleDateString('en-GB', { weekday: 'short' })}</span>
              <strong>{date.getDate()}</strong>
            </>
          )
          return (
            <li key={date.getTime()}>
              {lesson
                ? <a href={`#daily/${lesson.id}`} aria-label={`${fmtDate(date)}: ${lesson.title}`}>{inner}</a>
                : <span className="empty">{inner}</span>}
            </li>
          )
        })}
      </ol>
    </section>
  )
}

function Overview() {
  const [latest] = dailyLessons
  const [part, setPart] = useState(0)
  return (
    <div className="daily-overview">
      <header>
        <h1>Daily Speaking</h1>
        <p>Read it, hide it, then say it in your own words.</p>
      </header>

      <div className="daily-top">
        {latest && (
          <section className="daily-hero" aria-label="Latest lesson">
            <p>Latest lesson, {fmtDate(latest.date)}</p>
            <h2>{latest.title}</h2>
            <a href={`#daily/${latest.id}`}>Start practising <Icon name="arrowright" size={17} /></a>
          </section>
        )}
        <WeekStrip />
      </div>

      <section>
        <h2 className="daily-h2">Lessons by day</h2>
        <div className="daily-days">
          {dailyLessons.map(l => (
            <a key={l.id} className="daily-day" href={`#daily/${l.id}`}>
              <span className="daily-day-date">{l.date.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}</span>
              <span className="daily-day-title">{l.title}</span>
              {l.focus && <span className="daily-day-focus">{l.focus}</span>}
            </a>
          ))}
        </div>
      </section>

      <section>
        <h2 className="daily-h2">Workbook</h2>
        <div className="daily-tabs" role="group" aria-label="Workbook parts">
          {workbookParts.map((p, i) => (
            <button key={p.title} type="button" aria-pressed={i === part} onClick={() => setPart(i)}>{p.title}</button>
          ))}
        </div>
        <div className="daily-list">
          {workbookParts[part].sections.map(s => (
            <a key={s.id} href={`#daily/${s.id}`}>{s.title}<Icon name="arrowright" size={17} /></a>
          ))}
        </div>
      </section>
    </div>
  )
}

// entryId comes from the address: #daily shows the overview, #daily/<id> one lesson
export default function DailySpeaking({ entryId }) {
  const entry = entryId && findEntry(entryId)
  useEffect(() => { window.scrollTo(0, 0) }, [entryId])
  return (
    <div className="daily content-area" key={entryId}>
      {entry ? <Entry entry={entry} isDaily={!!entry.date} /> : <Overview />}
    </div>
  )
}
