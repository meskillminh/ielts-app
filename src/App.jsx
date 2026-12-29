import { useState, useEffect, useRef, lazy, Suspense } from 'react'
import Summary from './components/Summary'
import Flashcard from './components/Flashcard'
import Methodology from './components/Methodology'
import PracticeExamples from './components/PracticeExamples'
import ReferenceGuide from './components/ReferenceGuide'
import Dashboard from './components/Dashboard'
import Icon from './components/Icon'
import { allLessons as originalAllLessons } from './data'
import { speakingLesson4, speakingLesson5, speakingLesson6, speakingLesson7, extraWritingLesson4 } from './extraLessons'
import { writingLessonParaphrase, writingLessonTimeCharts, writingLessonComparison } from './weekLessons'
import { writingTask2Lesson, grammarLesson, vocabularyLesson, pronunciationLesson } from './knowledgeLessons'
import VocabTopics from './components/VocabTopics'
import QuickReview from './components/QuickReview'
import { vocabTopics } from './vocabData'
import './index.css'
import './components/DailySpeaking.css'

const DailySpeaking = lazy(() => import('./components/DailySpeaking'))

// #daily and #daily/<lesson> are linkable addresses; every other screen has no hash
const dailyHash = () => window.location.hash.match(/^#daily(?:\/(.+))?$/)

const allLessons = originalAllLessons.map(l => {
  if (l.title.includes('Lesson 4 - Prefer')) return { ...l, ...speakingLesson4, id: l.id };
  if (l.title.includes('Lesson 5 - Places + People')) return { ...l, ...speakingLesson5, id: l.id };
  if (l.title.includes('Lesson 4 - Line Graph')) return { ...l, ...extraWritingLesson4, id: l.id };
  return l;
});
// Speaking lessons 6 & 7 (from updated docs)
if (!allLessons.find(l => l.id === 's6')) allLessons.push(speakingLesson6);
if (!allLessons.find(l => l.id === 's7')) allLessons.push(speakingLesson7);
// Writing lessons in document order: L5 Time Charts, L6 Comparison, L7 Task 2, then bonus Paraphrasing
if (!allLessons.find(l => l.id === 'write_6')) allLessons.push(writingLessonTimeCharts);
if (!allLessons.find(l => l.id === 'write_cmp')) allLessons.push(writingLessonComparison);
// Knowledge-enrichment lessons (Task 2, Grammar, Vocabulary, Pronunciation)
if (!allLessons.find(l => l.id === 'write_7')) allLessons.push(writingTask2Lesson);
if (!allLessons.find(l => l.id === 'write_5')) allLessons.push(writingLessonParaphrase);
if (!allLessons.find(l => l.id === 'speak_pron')) allLessons.push(pronunciationLesson);
if (!allLessons.find(l => l.id === 'grammar_1')) allLessons.push(grammarLesson);
if (!allLessons.find(l => l.id === 'vocab_collo')) allLessons.push(vocabularyLesson);

// Lesson-scoped tab pills (spec §5.3)
const LESSON_TABS = [
  { id: 'summary', label: 'Lesson Summary', icon: 'clipboard' },
  { id: 'reference', label: 'Reference Guide', icon: 'book' },
  { id: 'practice', label: 'Practice', icon: 'target' },
]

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
  // screen: 'dashboard' | 'daily' | 'lesson' | 'vocab' | 'flashcards' | 'methodology' | 'review_speaking' | 'review_writing'
  const [screen, setScreen] = useState(() => (dailyHash() ? 'daily' : 'dashboard'))
  const [dailyEntry, setDailyEntry] = useState(() => dailyHash()?.[1])
  const [lessonTab, setLessonTab] = useState('summary')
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
  const tablistRef = useRef(null)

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
  const foundationLessons = allLessons.filter(l => l.category === 'Foundations')

  const totalVocab = allLessons.reduce((sum, l) => sum + (l.vocabulary?.length || 0), 0)
  const totalStructures = allLessons.reduce((sum, l) => sum + (l.structures?.length || 0), 0)

  const completedCount = allLessons.filter(l => completed[l.id]).length
  const progressPct = allLessons.length ? Math.round((completedCount / allLessons.length) * 100) : 0
  const toggleComplete = (id) => setCompleted(c => ({ ...c, [id]: c[id] ? false : Date.now() }))

  const streakDays = computeStreak(studyDays)

  const openLesson = (id, tab) => {
    leaveDaily()
    setSelectedLessonId(id)
    setScreen('lesson')
    if (tab) setLessonTab(tab)
    setIsSidebarOpen(false)
  }

  const goTo = (target) => {
    if (target === 'daily') window.location.hash = 'daily'
    else leaveDaily()
    setScreen(target)
    setIsSidebarOpen(false)
  }

  // Roving arrow-key navigation across lesson tabs
  const onTabKeyDown = (e) => {
    const idx = LESSON_TABS.findIndex(t => t.id === lessonTab)
    let next
    if (e.key === 'ArrowRight') next = (idx + 1) % LESSON_TABS.length
    else if (e.key === 'ArrowLeft') next = (idx - 1 + LESSON_TABS.length) % LESSON_TABS.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = LESSON_TABS.length - 1
    else return
    e.preventDefault()
    const nextId = LESSON_TABS[next].id
    setLessonTab(nextId)
    const btn = tablistRef.current?.querySelector(`#tab-${nextId}`)
    if (btn) btn.focus()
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

  const skillBadgeClass = currentLesson?.category === 'Writing'
    ? 'writing'
    : currentLesson?.category === 'Foundations' ? 'purple' : ''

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
        {screen === 'dashboard' && (
          <Dashboard
            lessons={allLessons}
            completed={completed}
            streakDays={streakDays}
            totalVocab={totalVocab}
            totalStructures={totalStructures}
            resumeLesson={currentLesson}
            onResume={(id) => openLesson(id, 'summary')}
            onOpenVocab={() => goTo('vocab')}
            onOpenFlashcards={() => goTo('flashcards')}
            onOpenMethodology={() => goTo('methodology')}
          />
        )}

        {screen === 'daily' && (
          <Suspense fallback={<p>Loading…</p>}>
            <DailySpeaking entryId={dailyEntry} />
          </Suspense>
        )}

        {screen === 'methodology' && (
          <>
            <header>
              <div className="header-badge purple"><Icon name="bookopen" size={13} /> Study Guide</div>
              <h1>Learning Method</h1>
              <p>How to efficiently jump from Band 5 to Band 6.5+</p>
            </header>
            <div className="content-area"><Methodology /></div>
          </>
        )}

        {screen === 'vocab' && (
          <>
            <header>
              <div className="header-badge vocab"><Icon name="bookmarked" size={13} /> Vocabulary</div>
              <h1>Vocabulary Bank</h1>
              <p>Master essential vocabulary across {vocabTopics.length} common IELTS topics</p>
            </header>
            <div className="content-area"><VocabTopics /></div>
          </>
        )}

        {screen === 'flashcards' && (
          <>
            <header>
              <div className="header-badge"><Icon name="layers" size={13} /> Flashcards</div>
              <h1>Flashcards</h1>
              <p>Flip through the words and structures of a lesson — click the card or press Space</p>
            </header>
            <div className="content-area">
              <div className="flashcard-view" style={{ marginBottom: '1.4rem' }}>
                <label className="fc-deck-select">
                  Deck
                  <select
                    value={selectedLessonId}
                    onChange={(e) => setSelectedLessonId(e.target.value)}
                    aria-label="Choose a lesson deck"
                  >
                    {allLessons.map(l => (
                      <option key={l.id} value={l.id}>{l.category} · {l.title}</option>
                    ))}
                  </select>
                </label>
              </div>
              {currentLesson && <Flashcard key={selectedLessonId} data={currentLesson} />}
            </div>
          </>
        )}

        {screen === 'review_speaking' && (
          <div className="content-area">
            <QuickReview lessons={allLessons} categories={['Speaking']} heading="Speaking — Quick Review" />
          </div>
        )}
        {screen === 'review_writing' && (
          <div className="content-area">
            <QuickReview lessons={allLessons} categories={['Writing', 'Foundations']} heading="Writing — Quick Review" />
          </div>
        )}

        {screen === 'lesson' && currentLesson && (
          <>
            <header>
              <div className={`header-badge ${skillBadgeClass}`}>
                <Icon name={currentLesson.category === 'Speaking' ? 'mic' : currentLesson.category === 'Writing' ? 'pen' : 'book'} size={13} />
                {' '}{currentLesson.category}
              </div>
              <h1>{currentLesson.title}</h1>
              <p>{currentLesson.category} · Band 6.5+ target</p>

              <div className="header-progress">
                <div className="progress-row">
                  <span className="progress-label">Course progress · {completedCount} / {allLessons.length} lessons</span>
                  <button
                    type="button"
                    className={`mark-complete-btn ${completed[selectedLessonId] ? 'done' : ''}`}
                    aria-pressed={!!completed[selectedLessonId]}
                    onClick={() => toggleComplete(selectedLessonId)}
                  >
                    <Icon name="check" size={15} /> {completed[selectedLessonId] ? 'Completed' : 'Mark complete'}
                  </button>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${progressPct}%` }} />
                </div>
              </div>
            </header>

            <div className="tabs" role="tablist" aria-label="Lesson sections" ref={tablistRef} onKeyDown={onTabKeyDown}>
              {LESSON_TABS.map(tab => (
                <button
                  key={tab.id}
                  id={`tab-${tab.id}`}
                  role="tab"
                  aria-selected={lessonTab === tab.id}
                  aria-controls="lesson-panel"
                  tabIndex={lessonTab === tab.id ? 0 : -1}
                  className={`tab-btn ${lessonTab === tab.id ? 'active' : ''}`}
                  onClick={() => setLessonTab(tab.id)}
                >
                  <span className="tab-icon"><Icon name={tab.icon} size={16} /></span> {tab.label}
                </button>
              ))}
            </div>

            <div className="content-area" id="lesson-panel" role="tabpanel" aria-labelledby={`tab-${lessonTab}`} key={lessonTab}>
              {lessonTab === 'summary' && <Summary data={currentLesson} />}
              {lessonTab === 'reference' && <ReferenceGuide data={currentLesson} />}
              {lessonTab === 'practice' && <PracticeExamples data={currentLesson} />}
            </div>
          </>
        )}
      </main>
    </div>
  )
}

export default App
