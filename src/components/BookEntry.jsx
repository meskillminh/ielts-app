import { useEffect, useMemo, useState } from 'react'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import Icon from './Icon'
import Watercolor from './Watercolor'
import PracticeMap from './PracticeMap'
import RunningHead from './RunningHead'
import { fmtDate, headline, isModel, toPages } from './bookUtils'
import { play, stop } from './speech'
import { headingSentence, remarkSay } from './sayText'

const PROMPT = /speaking (prompt|question)|follow-up questions|homework/i
const CORRECTIONS = /less natural|original|^wrong/i

const textOf = (node) => (node.value ?? (node.children || []).map(textOf).join(''))

// small: only the speaker icon, placed after a sentence
function ListenButton({ text, dialogue, small }) {
  const [playing, setPlaying] = useState(false)
  useEffect(() => () => stop(), [])

  const toggle = () => {
    if (playing) { stop(); return }
    play(text, { dialogue, onEnd: () => setPlaying(false) })
    setPlaying(true)
  }
  if (small) {
    return (
      <button type="button" className="book-hear" aria-pressed={playing} title={playing ? 'Stop' : 'Listen'}
        aria-label={`${playing ? 'Stop' : 'Listen'}: ${text.slice(0, 60)}`} onClick={toggle}>
        <Icon name="speaker" size={15} />
      </button>
    )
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

export default function BookEntry({ entry, back, action, opener = true }) {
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
    // [word](#say) is a word that can be heard. remarkSay adds #listen after each full sentence
    a: ({ href, children, 'data-say': say }) => (href === '#listen' ? <ListenButton text={say} small /> : href === '#say'
      ? <button type="button" className="book-say" onClick={() => play(String(children))}><Icon name="speaker" size={15} /><span>{children}</span></button>
      : <a href={href}>{children}</a>),
    img: ({ src, alt }) => <PracticeMap name={src.replace('#map-', '')} title={alt} />,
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

  const md = (body) => <Markdown remarkPlugins={[remarkGfm, remarkSay]} components={components}>{body}</Markdown>
  const hasModel = entry.blocks.some(b => isModel(b) || (/^>/m.test(b.body) && !/^>\s*\**(note|core)/im.test(b.body)))
  const jumps = entry.blocks.filter(b => b.level === 3)
  const pages = toPages(entry.blocks)
  const { over, main } = headline(entry)

  // Inside a text that has one Listen button for the whole, its sentences don't get their own
  const whole = (body) => <Markdown remarkPlugins={[remarkGfm]} components={components}>{body}</Markdown>

  const block = (b) => {
    const question = headingSentence(b.heading)
    const Heading = `h${Math.max(2, b.level - 1)}`
    return (
      <section key={b.id} id={`${entry.id}-${b.id}`} className={`daily-block level-${b.level} ${PROMPT.test(b.heading) ? 'daily-prompt' : ''}`}>
        {b.heading && b.heading !== 'Script' && <Heading>{b.heading}{question && <ListenButton text={question} small />}</Heading>}
        {b.heading === 'Script' ? <><ListenButton text={b.body} dialogue /><details className="book-answers"><summary>Show the script</summary>{whole(b.body)}</details></>
          : b.heading === 'Answers' ? <details className="book-answers"><summary>Check your answers</summary>{md(b.body)}</details>
          : isModel(b) ? <ModelAnswer text={b.body} hidden={hidden}>{whole(b.body)}</ModelAnswer> : md(b.body)}
      </section>
    )
  }

  return (
    <article className="book-entry">
      {back}

      {pages.map((page, i) => (
        <div className="book-page" key={page[0].id}>
          <RunningHead label={entry.book} />
          {opener && i === 0 && (
            <header className="book-opener">
              <div className="book-title">
                <Watercolor title={entry.title} name={entry.art} />
                <h1>{over && <span>{over}</span>}{main}</h1>
                {(entry.time || entry.goal) && (
                  <p className="book-byline">
                    {entry.time && <strong>{entry.time}</strong>}
                    {entry.goal}
                  </p>
                )}
                {action}
              </div>
              {jumps.length > 3 && (
                <nav className="book-contents" aria-label="In this lesson">
                  {jumps.map(b => (
                    <button key={b.id} type="button" onClick={() => document.getElementById(`${entry.id}-${b.id}`)?.scrollIntoView()}>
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
          <p className="book-folio"><strong>{i + 1}</strong> {entry.date ? fmtDate(entry.date) : main}</p>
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
