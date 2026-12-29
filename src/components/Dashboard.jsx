import { useMemo } from 'react'
import Icon from './Icon'
import PageThumb from './PageThumb'
import RunningHead from './RunningHead'
import Watercolor from './Watercolor'
import { lessonEntry } from './lessonMarkdown'

const GROUPS = [['Speaking', 'Speaking'], ['Writing', 'Writing'], ['Reading', 'Reading'], ['Listening', 'Listening'], ['Foundations', 'Grammar & Vocabulary']]

function greeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 18) return 'Good afternoon'
  return 'Good evening'
}

const fmtDay = (ts) => {
  const days = Math.round((new Date().setHours(0, 0, 0, 0) - new Date(ts).setHours(0, 0, 0, 0)) / 86400000)
  if (days <= 0) return 'today'
  if (days === 1) return 'yesterday'
  return new Date(ts).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
}

export default function Dashboard({ lessons, completed, streakDays, totalVocab, totalStructures, resumeLesson, onOpenLesson, onGoTo }) {
  const groups = useMemo(() => GROUPS.map(([category, name]) => ({
    name, items: lessons.filter(l => l.category === category).map(l => ({ lesson: l, entry: lessonEntry(l) })),
  })), [lessons])
  const isDone = (l) => !!completed[l.id]
  const doneCount = lessons.filter(isDone).length
  const recent = lessons
    .filter(l => typeof completed[l.id] === 'number')
    .sort((a, b) => completed[b.id] - completed[a.id])
    .slice(0, 5)

  const tools = [
    { id: 'daily', over: 'Every day', title: 'Daily Speaking', art: 'mic', excerpt: 'Read it, hide it, then say it in your own words.' },
    { id: 'vocab', over: 'Topic words', title: 'Vocabulary Bank', art: 'book', excerpt: 'Essential words for common IELTS topics, with meanings and examples.' },
    { id: 'flashcards', over: 'Practise', title: 'Flashcards', art: 'card', excerpt: 'Flip through the words and structures of a lesson.' },
    { id: 'methodology', over: 'How to study', title: 'From Band 5 to 6.5+', art: 'clock', excerpt: 'Expand your answers, learn in chunks, and review often.' },
  ]

  return (
    <div className="daily content-area">
      <div className="book-overview">
        <div className="book-grid">
          <header className="book-page book-cover">
            <Watercolor name="bubbles" />
            <p className="book-badge">{greeting()}!</p>
            <h1>Band 6.5 <span>Prep</span></h1>
            <p>Your IELTS study guide for all four skills</p>
            {resumeLesson && (
              <button type="button" className="book-cta" onClick={() => onOpenLesson(resumeLesson.id)}>
                <span>Resume {resumeLesson.title}</span> <Icon name="arrowright" size={17} />
              </button>
            )}
          </header>

          <section className="book-page book-sheet wide" aria-label="Your progress">
            <RunningHead label="Your Progress" />
            <dl className="book-stats">
              <div><dt>Lessons done</dt><dd>{doneCount}<small> / {lessons.length}</small></dd></div>
              <div><dt>Day streak</dt><dd>{streakDays}</dd></div>
              <div><dt>Lesson words</dt><dd>{totalVocab}</dd></div>
              <div><dt>Structures</dt><dd>{totalStructures}</dd></div>
            </dl>
          </section>

          <section className="book-page book-sheet" aria-label="Progress by skill">
            <h2>By skill</h2>
            {groups.map(({ name, items }) => {
              const done = items.filter(x => isDone(x.lesson)).length
              return (
                <div className="book-skill" key={name}>
                  <p>{name} <strong>{done} / {items.length}</strong></p>
                  <div className="progress-track"><div className="progress-fill" style={{ width: `${(done / items.length) * 100}%` }} /></div>
                </div>
              )
            })}
          </section>

          <section className="book-page book-sheet" aria-label="Recently completed">
            <h2>Recently done</h2>
            {recent.length
              ? <ul>{recent.map(l => <li key={l.id}><strong>{l.title}</strong> {fmtDay(completed[l.id])}</li>)}</ul>
              : <p>No lessons completed yet. Open a lesson and mark it complete to see it here.</p>}
          </section>
        </div>

        <section>
          <h2>Practise</h2>
          <div className="book-grid">
            {tools.map(t => <PageThumb key={t.id} entry={{ ...t, book: 'Practice' }} onClick={() => onGoTo(t.id)} />)}
          </div>
        </section>

        {groups.map(({ name, items }) => (
          <section key={name}>
            <h2>{name} lessons</h2>
            <div className="book-grid">
              {items.map(({ lesson, entry }, i) => (
                <PageThumb key={lesson.id} entry={entry} folio={i + 1} done={isDone(lesson)} onClick={() => onOpenLesson(lesson.id)} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
