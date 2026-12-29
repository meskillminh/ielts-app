import { useState, useEffect, lazy, Suspense } from 'react'
import Flashcard from './components/Flashcard'
import Dashboard from './components/Dashboard'
import Icon from './components/Icon'
import RunningHead from './components/RunningHead'
import Watercolor, { WatercolorFilter } from './components/Watercolor'
import { allLessons } from './lessons'
import './index.css'
import './components/DailySpeaking.css'

const LessonBook = lazy(() => import('./components/LessonBook'))
const Methodology = lazy(() => import('./components/Methodology'))
const QuickReview = lazy(() => import('./components/QuickReview'))
const VocabTopics = lazy(() => import('./components/VocabTopics'))
const DailySpeaking = lazy(() => import('./components/DailySpeaking'))

// #daily and #daily/<lesson> are linkable addresses; every other screen has no hash
const dailyHash = () => window.location.hash.match(/^#daily(?:\/(.+))?$/)

// Which lessons each review screen covers
const REVIEW_SPEAKING = ['Speaking']
const REVIEW_READING = ['Reading']
const REVIEW_LISTENING = ['Listening']
const REVIEW_WRITING = ['Writing', 'Foundations']

const todayKey = () => new Date().toISOString().slice(0, 10)

// Consecutive-day streak ending today (or yesterday, so an early visit doesn't zero it)
function computeStreak(days) {
  const set = new Set(days)
  let streak = 0
  const d = new Date()
  if (!set.has(todayKey())) d.setDate(d.getDate() - 1)
  while (set.has(d.toISOString().slice(0, 10))) {
    streak += 1
    d.setDate(d.getDate() - 1)
  }
  return streak
}

function App() {
  // screen: 'dashboard' | 'daily' | 'lesson' | 'vocab' | 'flashcards' | 'methodology' | 'review_speaking' | 'review_writing' | 'review_reading' | 'review_listening'
  const [screen, setScreen] = useState(() => (dailyHash() ? 'daily' : 'dashboard'))
  const [dailyEntry, setDailyEntry] = useState(() => dailyHash()?.[1])
  const [selectedLessonId, setSelectedLessonId] = useState(() => {
    const saved = localStorage.getItem('ielts.lastLesson')
    return allLessons.find(l => l.id === saved) ? saved : allLessons[0].id
  })
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [completed, setCompleted] = useState(() => {
    try { return JSON.parse(localStorage.getItem('ielts.completed') || '{}') } catch { return {} }
  })
  // Record today as a study day on load (drives the streak badge)
  const [studyDays] = useState(() => {
    let days
    try { days = JSON.parse(localStorage.getItem('ielts.studyDays') || '[]') } catch { days = [] }
    if (!days.includes(todayKey())) {
      days = [...days.slice(-364), todayKey()]
      try { localStorage.setItem('ielts.studyDays', JSON.stringify(days)) } catch { /* storage unavailable */ }
    }
    return days
  })

  useEffect(() => {
    try { localStorage.setItem('ielts.completed', JSON.stringify(completed)) } catch { /* storage unavailable */ }
  }, [completed])

  useEffect(() => {
    try { localStorage.setItem('ielts.lastLesson', selectedLessonId) } catch { /* storage unavailable */ }
  }, [selectedLessonId])

  useEffect(() => {
    const onHash = () => {
      const m = dailyHash()
      setDailyEntry(m?.[1])
      setScreen(s => (m ? 'daily' : s === 'daily' ? 'dashboard' : s))
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const leaveDaily = () => {
    if (dailyHash()) window.history.pushState(null, '', window.location.pathname + window.location.search)
  }

  const currentLesson = allLessons.find(l => l.id === selectedLessonId)

  const speakingLessons = allLessons.filter(l => l.category === 'Speaking')
  const writingLessons = allLessons.filter(l => l.category === 'Writing')
  const readingLessons = allLessons.filter(l => l.category === 'Reading')
  const listeningLessons = allLessons.filter(l => l.category === 'Listening')
  const foundationLessons = allLessons.filter(l => l.category === 'Foundations')

  const totalVocab = allLessons.reduce((sum, l) => sum + (l.vocabulary?.length || 0), 0)
  const totalStructures = allLessons.reduce((sum, l) => sum + (l.structures?.length || 0), 0)

  const completedCount = allLessons.filter(l => completed[l.id]).length
  const progressPct = allLessons.length ? Math.round((completedCount / allLessons.length) * 100) : 0
  const toggleComplete = (id) => setCompleted(c => ({ ...c, [id]: c[id] ? false : Date.now() }))

  const streakDays = computeStreak(studyDays)

  const openLesson = (id) => {
    leaveDaily()
    setSelectedLessonId(id)
    setScreen('lesson')
    setIsSidebarOpen(false)
  }

  const goTo = (target) => {
    window.scrollTo(0, 0)
    if (target === 'daily') window.location.hash = 'daily'
    else leaveDaily()
    setScreen(target)
    setIsSidebarOpen(false)
  }

  const renderLessonItem = (lesson) => {
    const isActive = screen === 'lesson' && selectedLessonId === lesson.id
    const isDone = !!completed[lesson.id]
    return (
      <li
        key={lesson.id}
        className={`${isActive ? 'active' : ''} ${isDone ? 'done' : ''}`}
        onClick={() => openLesson(lesson.id)}
      >
        {isDone
          ? <Icon name="check" size={15} className="lesson-check" />
          : <span className="lesson-indicator"></span>}
        {lesson.title}
      </li>
    )
  }

  return (
    <div className="app-layout">
      {/* Mobile Sidebar Toggle */}
      <button
        className="mobile-menu-btn"
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        aria-expanded={isSidebarOpen}
        aria-label={isSidebarOpen ? 'Close menu' : 'Open menu'}
      >
        <Icon name="menu" size={18} /> Menu
      </button>

      {/* Backdrop — dims content and closes sidebar on outside tap (mobile) */}
      <div
        className={`sidebar-backdrop ${isSidebarOpen ? 'open' : ''}`}
        onClick={() => setIsSidebarOpen(false)}
      />

      {/* Sidebar — the spine of navigation */}
      <aside className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <div className="brand" onClick={() => goTo('dashboard')}>
          <span className="brand-mark">6.5</span>
          <span>
            <span className="brand-sub">IELTS Target</span>
            <div className="brand-name">Band 6.5 Prep</div>
          </span>
        </div>

        <button
          type="button"
          className={`nav-item ${screen === 'dashboard' ? 'active' : ''}`}
          onClick={() => goTo('dashboard')}
        >
          <Icon name="target" size={16} /> Dashboard
        </button>
        <button
          type="button"
          className={`nav-item ${screen === 'daily' ? 'active' : ''}`}
          onClick={() => goTo('daily')}
        >
          <Icon name="mic" size={16} /> Daily Speaking
        </button>
        <button
          type="button"
          className={`nav-item ${screen === 'methodology' ? 'active' : ''}`}
          onClick={() => goTo('methodology')}
        >
          <Icon name="bookopen" size={16} /> How to study
        </button>
        <button
          type="button"
          className={`nav-item ${screen === 'review_speaking' ? 'active' : ''}`}
          onClick={() => goTo('review_speaking')}
        >
          <Icon name="mic" size={16} /> Speaking Review
        </button>
        <button
          type="button"
          className={`nav-item ${screen === 'review_writing' ? 'active' : ''}`}
          onClick={() => goTo('review_writing')}
        >
          <Icon name="pen" size={16} /> Writing Review
        </button>
        <button
          type="button"
          className={`nav-item ${screen === 'review_reading' ? 'active' : ''}`}
          onClick={() => goTo('review_reading')}
        >
          <Icon name="bookopen" size={16} /> Reading Review
        </button>
        <button
          type="button"
          className={`nav-item ${screen === 'review_listening' ? 'active' : ''}`}
          onClick={() => goTo('review_listening')}
        >
          <Icon name="speaker" size={16} /> Listening Review
        </button>

        <div className="category-section">
          <h3>
            <span className="category-icon"><Icon name="mic" size={13} /></span> Speaking
          </h3>
          <ul>
            {speakingLessons.map(renderLessonItem)}
          </ul>
        </div>

        <div className="category-section">
          <h3>
            <span className="category-icon"><Icon name="pen" size={13} /></span> Writing
          </h3>
          <ul>
            {writingLessons.map(renderLessonItem)}
          </ul>
        </div>

        <div className="category-section">
          <h3>
            <span className="category-icon"><Icon name="bookopen" size={13} /></span> Reading
          </h3>
          <ul>
            {readingLessons.map(renderLessonItem)}
          </ul>
        </div>

        <div className="category-section">
          <h3>
            <span className="category-icon"><Icon name="speaker" size={13} /></span> Listening
          </h3>
          <ul>
            {listeningLessons.map(renderLessonItem)}
          </ul>
        </div>

        {foundationLessons.length > 0 && (
          <div className="category-section">
            <h3>
              <span className="category-icon"><Icon name="book" size={13} /></span> Grammar &amp; Vocabulary
            </h3>
            <ul>
              {foundationLessons.map(renderLessonItem)}
            </ul>
          </div>
        )}

        {/* Bottom cluster: Vocabulary Bank · Flashcards · course-progress mini-card */}
        <div className="sidebar-bottom">
          <button
            type="button"
            className={`vocab-nav-btn ${screen === 'vocab' ? 'active' : ''}`}
            onClick={() => goTo('vocab')}
          >
            <Icon name="bookmarked" size={16} /> Vocabulary Bank
          </button>
          <button
            type="button"
            className={`vocab-nav-btn ${screen === 'flashcards' ? 'active' : ''}`}
            onClick={() => goTo('flashcards')}
          >
            <Icon name="layers" size={16} /> Flashcards
          </button>

          <div className="progress-mini">
            <div className="progress-mini-label">
              <span>Course progress</span>
              <strong>{completedCount} / {allLessons.length}</strong>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progressPct}%` }} />
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="main-content">
        <WatercolorFilter />
        {screen === 'dashboard' && (
          <Dashboard
            lessons={allLessons}
            completed={completed}
            streakDays={streakDays}
            totalVocab={totalVocab}
            totalStructures={totalStructures}
            resumeLesson={currentLesson}
            onOpenLesson={openLesson}
            onGoTo={goTo}
          />
        )}

        <Suspense fallback={<p>Loading…</p>}>
          {screen === 'daily' && <DailySpeaking entryId={dailyEntry} />}

          {screen === 'methodology' && <Methodology />}
          {screen === 'vocab' && <VocabTopics />}
          {screen === 'review_speaking' && <QuickReview key="speaking" lessons={allLessons} categories={REVIEW_SPEAKING} title="Speaking" art="mic" />}
          {screen === 'review_writing' && <QuickReview key="writing" lessons={allLessons} categories={REVIEW_WRITING} title="Writing" art="pencil" />}
          {screen === 'review_reading' && <QuickReview key="reading" lessons={allLessons} categories={REVIEW_READING} title="Reading" art="globe" />}
          {screen === 'review_listening' && <QuickReview key="listening" lessons={allLessons} categories={REVIEW_LISTENING} title="Listening" art="mic" />}
          {screen === 'lesson' && currentLesson && (
            <LessonBook
              key={currentLesson.id}
              lesson={currentLesson}
              done={!!completed[currentLesson.id]}
              onToggleDone={() => toggleComplete(currentLesson.id)}
            />
          )}
        </Suspense>

        {screen === 'flashcards' && (
          <div className="daily content-area">
            <div className="book-entry">
              <div className="book-page">
                <RunningHead label="Flashcards" />
                <header className="book-title">
                  <Watercolor name="card" />
                  <h1><span>Practise</span>Flashcards</h1>
                  <p className="book-byline">Flip through the words and structures of a lesson. Click the card or press Space.</p>
                  <label className="fc-deck-select">
                    Deck
                    <select value={selectedLessonId} onChange={(e) => setSelectedLessonId(e.target.value)}>
                      {allLessons.map(l => (
                        <option key={l.id} value={l.id}>{l.category} · {l.title}</option>
                      ))}
                    </select>
                  </label>
                </header>
                {currentLesson && <Flashcard key={selectedLessonId} data={currentLesson} />}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
