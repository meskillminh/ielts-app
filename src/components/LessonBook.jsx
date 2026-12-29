import { useEffect, useMemo } from 'react'
import BookEntry from './BookEntry'
import Icon from './Icon'
import { lessonEntry } from './lessonMarkdown'

export default function LessonBook({ lesson, done, onToggleDone }) {
  useEffect(() => { window.scrollTo(0, 0) }, [])
  const entry = useMemo(() => lessonEntry(lesson), [lesson])

  return (
    <div className="daily lesson-book content-area">
      <BookEntry
        entry={entry}
        action={(
          <button type="button" className="book-done" aria-pressed={done} onClick={onToggleDone}>
            <Icon name="check" size={16} /> {done ? 'Completed' : 'Mark complete'}
          </button>
        )}
      />
    </div>
  )
}
