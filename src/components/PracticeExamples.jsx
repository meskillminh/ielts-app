import { useState } from 'react';

// Band badges per spec: 5.0 amber · 6.5 indigo · 7.5+ green (errors red)
const bandColors = {
  '4.0': { bg: 'var(--red-tint)', border: 'var(--red)', text: 'var(--red)', label: 'Band 4.0' },
  '5.0': { bg: 'var(--amber-tint)', border: 'var(--amber)', text: 'var(--amber)', label: 'Band 5.0' },
  '6.5': { bg: 'var(--indigo-tint)', border: 'var(--indigo)', text: 'var(--indigo)', label: 'Band 6.5' },
  '7.0': { bg: 'var(--green-tint)', border: 'var(--green)', text: 'var(--green)', label: 'Band 7.0' },
  'IT DEPENDS': { bg: 'var(--purple-tint)', border: 'var(--purple)', text: 'var(--purple)', label: '🔄 It Depends' },
  'NEGATIVE': { bg: 'var(--red-tint)', border: 'var(--red)', text: 'var(--red)', label: '❌ Negative Answer' },
};

const PracticeExamples = ({ data }) => {
  const [openQuestion, setOpenQuestion] = useState(0);
  const [revealedBands, setRevealedBands] = useState({});

  const examples = data.practiceExamples || [];

  const toggleReveal = (qIdx, bIdx) => {
    const key = `${qIdx}-${bIdx}`;
    setRevealedBands(prev => ({ ...prev, [key]: !prev[key] }));
  };

  if (examples.length === 0) {
    return (
      <div style={{ textAlign: 'center', color: 'var(--text-secondary)', marginTop: '2rem' }}>
        No practice examples available for this lesson yet.
      </div>
    );
  }

  return (
    <div className="practice-examples">
      <div className="practice-intro">
        <div className="practice-intro-icon">🎯</div>
        <div>
          <h3>Band-Level Answer Comparison</h3>
          <p>See how the same question is answered at different band levels. Click to reveal each answer and study the differences.</p>
        </div>
      </div>

      {examples.map((ex, qIdx) => (
        <div key={qIdx} className="practice-question-card">
          <div 
            className={`practice-question-header ${openQuestion === qIdx ? 'open' : ''}`}
            onClick={() => setOpenQuestion(openQuestion === qIdx ? -1 : qIdx)}
          >
            <div className="practice-question-number">Q{qIdx + 1}</div>
            <div className="practice-question-text">{ex.question}</div>
            <div className="practice-question-arrow">{openQuestion === qIdx ? '▼' : '▶'}</div>
          </div>

          {openQuestion === qIdx && (
            <div className="practice-answers-container">
              {[...ex.bands]
                .sort((a, b) => {
                  const score = (v) => (isNaN(parseFloat(v)) ? 99 : parseFloat(v));
                  return score(a.band) - score(b.band);
                })
                .map((b, bIdx) => {
                const key = `${qIdx}-${bIdx}`;
                const isRevealed = revealedBands[key];
                const colors = bandColors[b.band] || bandColors['6.5'];

                return (
                  <div 
                    key={bIdx} 
                    className="practice-answer-block"
                    style={{ 
                      background: colors.bg,
                      borderLeft: `4px solid ${colors.border}`
                    }}
                  >
                    <div className="practice-answer-header" onClick={() => toggleReveal(qIdx, bIdx)}>
                      <span 
                        className="band-badge" 
                        style={{ background: colors.border, color: '#fff' }}
                      >
                        {colors.label}
                      </span>
                      <span className="reveal-btn" style={{ color: colors.text }}>
                        {isRevealed ? 'Hide' : 'Click to reveal'} 
                        <span className="reveal-icon">{isRevealed ? '👁️' : '👁️‍🗨️'}</span>
                      </span>
                    </div>
                    <div className={`practice-answer-text ${isRevealed ? 'revealed' : ''}`}>
                      {isRevealed ? (
                        <p style={{ color: 'var(--text-primary)', lineHeight: '1.8' }}>{b.answer}</p>
                      ) : (
                        <p className="blurred-text">Click "reveal" to see the answer...</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ))}

      {data.homeworkQuestions && data.homeworkQuestions.length > 0 && (
        <div className="homework-section">
          <h3>📝 Homework - Practice These Questions</h3>
          <div className="homework-grid">
            {data.homeworkQuestions.map((q, idx) => (
              <div key={idx} className="homework-item">
                <span className="homework-number">{idx + 1}</span>
                <span>{q}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PracticeExamples;
