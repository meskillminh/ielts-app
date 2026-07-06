import Icon from './Icon'

const SKILL_META = {
  Speaking: { color: 'speaking', icon: 'mic' },
  Writing: { color: 'writing', icon: 'pen' },
  Foundations: { color: 'foundations', icon: 'book' },
}

function greeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 18) return 'Good afternoon'
  return 'Good evening'
}

const Dashboard = ({
  lessons,
  completed,
  streakDays,
  totalVocab,
  totalStructures,
  resumeLesson,
  onResume,
  onOpenVocab,
  onOpenFlashcards,
  onOpenMethodology,
}) => {
  const completedCount = lessons.filter(l => completed[l.id]).length
  const progressPct = lessons.length ? Math.round((completedCount / lessons.length) * 100) : 0

  const categories = ['Speaking', 'Writing', 'Foundations']
  const skillRows = categories
    .map(cat => {
      const catLessons = lessons.filter(l => l.category === cat)
      if (!catLessons.length) return null
      const done = catLessons.filter(l => completed[l.id]).length
      return { cat, done, total: catLessons.length, pct: Math.round((done / catLessons.length) * 100) }
    })
    .filter(Boolean)

  // Recent completions (timestamped entries only), newest first
  const recent = lessons
    .filter(l => typeof completed[l.id] === 'number')
    .sort((a, b) => completed[b.id] - completed[a.id])
    .slice(0, 5)

  const fmtDay = ts => {
    const d = new Date(ts)
    const today = new Date()
    const diff = Math.floor((today.setHours(0, 0, 0, 0) - new Date(d).setHours(0, 0, 0, 0)) / 86400000)
    if (diff <= 0) return 'today'
    if (diff === 1) return 'yesterday'
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
  }

  return (
    <div className="dashboard">
      <div className="dash-greeting-row">
        <div className="dash-greeting">
          <h1>{greeting()}, learner</h1>
          <p>Here's where your IELTS preparation stands.</p>
        </div>
        <span className="streak-badge">
          <Icon name="zap" size={14} /> {streakDays}-day streak
        </span>
      </div>

      {resumeLesson && (
        <section className="continue-hero" aria-label="Continue where you left off">
          <div className="continue-hero-info">
            <div className="continue-overline">Continue where you left off</div>
            <div className="continue-title">{resumeLesson.title}</div>
            <div className="continue-meta">
              {resumeLesson.category} · {completedCount} of {lessons.length} lessons complete
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progressPct}%` }} />
            </div>
          </div>
          <button type="button" className="resume-btn" onClick={() => onResume(resumeLesson.id)}>
            Resume <Icon name="arrowright" size={16} />
          </button>
        </section>
      )}

      <div className="stat-tiles">
        <div className="stat-tile">
          <div className="stat-tile-value indigo">
            {completedCount}<span className="suffix">/ {lessons.length}</span>
          </div>
          <div className="stat-tile-label">Lessons done</div>
        </div>
        <div className="stat-tile">
          <div className="stat-tile-value green">{totalVocab}</div>
          <div className="stat-tile-label">Vocabulary words</div>
        </div>
        <div className="stat-tile">
          <div className="stat-tile-value purple">{totalStructures}</div>
          <div className="stat-tile-label">Sentence structures</div>
        </div>
        <div className="stat-tile">
          <div className="stat-tile-value amber">
            {progressPct}<span className="suffix">%</span>
          </div>
          <div className="stat-tile-label">Course progress</div>
        </div>
      </div>

      <div className="dash-panels">
        <section className="dash-panel" aria-label="Skill progress">
          <h2 className="dash-panel-title">Skill progress</h2>
          {skillRows.map(({ cat, done, total, pct }) => (
            <div className="skill-row" key={cat}>
              <div className="skill-row-head">
                <span className="skill-name">
                  <Icon name={SKILL_META[cat].icon} size={14} /> {cat}
                </span>
                <span className="skill-pct">{done} / {total} · {pct}%</span>
              </div>
              <div className="progress-track">
                <div className={`progress-fill ${SKILL_META[cat].color}`} style={{ width: `${pct}%` }} />
              </div>
            </div>
          ))}
        </section>

        <section className="dash-panel green" aria-label="Recent activity">
          <h2 className="dash-panel-title">Recently completed</h2>
          <div className="activity-feed">
            {recent.length ? (
              recent.map(l => (
                <div className="activity-item" key={l.id}>
                  <span className={`activity-dot ${l.category === 'Writing' ? 'amber' : l.category === 'Foundations' ? 'purple' : ''}`} />
                  <span>
                    Completed <strong>{l.title}</strong> · {fmtDay(completed[l.id])}
                  </span>
                </div>
              ))
            ) : (
              <div className="activity-empty">
                No lessons completed yet — open a lesson and mark it complete to see your activity here.
              </div>
            )}
          </div>
        </section>
      </div>

      <div className="dash-quick-links">
        <button type="button" className="quick-link-card" onClick={onOpenVocab}>
          <span className="quick-link-icon green"><Icon name="bookmarked" size={17} /></span>
          <span>Vocabulary Bank<span className="quick-link-sub">Topic-grouped word store</span></span>
        </button>
        <button type="button" className="quick-link-card" onClick={onOpenFlashcards}>
          <span className="quick-link-icon indigo"><Icon name="layers" size={17} /></span>
          <span>Flashcards<span className="quick-link-sub">Review words &amp; structures</span></span>
        </button>
        <button type="button" className="quick-link-card" onClick={onOpenMethodology}>
          <span className="quick-link-icon purple"><Icon name="bookopen" size={17} /></span>
          <span>How to study<span className="quick-link-sub">Band 5 → 6.5+ strategy</span></span>
        </button>
      </div>
    </div>
  )
}

export default Dashboard
