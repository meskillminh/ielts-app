import { useState, useEffect, useCallback } from 'react';
import SpeakButton from './SpeakButton';
import { ipaOf, sentenceOf } from './sayText';

const Flashcard = ({ data }) => {
  // Combine vocabulary and structures for practice
  const vocabItems = data.vocabulary ? data.vocabulary.map(v => ({ type: 'Vocabulary', front: v.word, phonetic: ipaOf(v.word) && `/${ipaOf(v.word)}/`, backDef: v.definition, backEx: v.example })) : [];
  const structItems = data.structures ? data.structures.map(s => ({ type: 'Grammar', front: s.name, phonetic: s.formula, backDef: "Structure formula used for complexity.", backEx: s.example })) : [];

  const items = [...vocabItems, ...structItems];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  // State resets automatically: App remounts this component via `key` when the lesson changes.

  const handleFlip = () => setIsFlipped(f => !f);

  const goTo = useCallback((next) => {
    // Advancing always resets to the front face (spec §5.5)
    setIsFlipped(false);
    setTimeout(() => setCurrentIndex(next), 150);
  }, []);

  const handleNext = (e) => {
    e?.stopPropagation();
    if (currentIndex < items.length - 1) goTo(currentIndex + 1);
  };

  const handlePrev = (e) => {
    e?.stopPropagation();
    if (currentIndex > 0) goTo(currentIndex - 1);
  };

  // Keyboard: ←/→ navigate, Space flips
  useEffect(() => {
    const onKey = (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') { e.preventDefault(); if (currentIndex < items.length - 1) goTo(currentIndex + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); if (currentIndex > 0) goTo(currentIndex - 1); }
      else if (e.key === ' ' || e.code === 'Space') { e.preventDefault(); setIsFlipped(f => !f); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [currentIndex, items.length, goTo]);

  if (items.length === 0) return <div style={{ textAlign: 'center', color: 'var(--text-secondary)', marginTop: '2rem' }}>No flashcards available for this lesson yet.</div>;

  const currentItem = items[currentIndex];
  const example = sentenceOf(currentItem.backEx || '');

  return (
    <div className="flashcard-view">
      <div className="fc-counter" aria-live="polite">{currentIndex + 1} / {items.length}</div>

      <div className="flashcard-scene" onClick={handleFlip}>
        <div className={`flashcard ${isFlipped ? 'is-flipped' : ''}`}>

          {/* Front Face — white card */}
          <div className="flashcard-face flashcard-front">
            <span className="card-type">{currentItem.type}</span>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              <h2 className="card-title" style={{ margin: 0 }}>{currentItem.front}</h2>
              {currentItem.type === 'Vocabulary' && <SpeakButton text={currentItem.front} size={22} />}
            </div>
            {currentItem.phonetic && <div className="card-pronunciation">{currentItem.phonetic}</div>}
            <div className="fc-hint">Click to flip</div>
          </div>

          {/* Back Face — ink fill */}
          <div className="flashcard-face flashcard-back">
            <span className="card-type">Definition &amp; Example</span>
            <div className="card-definition">{currentItem.backDef}</div>
            <div className="card-example">"{currentItem.backEx}"</div>
            {isFlipped && example && <SpeakButton text={example} size={22} />}
          </div>

        </div>
      </div>

      <div className="flashcard-controls">
        <button className="control-btn" onClick={handlePrev} disabled={currentIndex === 0} aria-label="Previous card">
          &#8592;
        </button>
        <button className="control-btn flip-btn" onClick={(e) => { e.stopPropagation(); handleFlip(); }}>
          Flip
        </button>
        <button className="control-btn" onClick={handleNext} disabled={currentIndex === items.length - 1} aria-label="Next card">
          &#8594;
        </button>
      </div>

      <div className="fc-kbd-hint">
        <kbd>←</kbd> <kbd>→</kbd> navigate · <kbd>Space</kbd> flip
      </div>
    </div>
  );
};

export default Flashcard;
