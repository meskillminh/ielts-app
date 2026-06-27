import { useState } from 'react';
import { getReferenceSections } from './referenceMeta';
import { ReferenceSection } from './referenceSections';

const ReferenceGuide = ({ data }) => {
  const [activeSection, setActiveSection] = useState(null);

  const sections = getReferenceSections(data);

  if (sections.length === 0) {
    return (
      <div style={{ textAlign: 'center', color: 'var(--text-secondary)', marginTop: '2rem' }}>
        No reference guides available for this lesson yet.
      </div>
    );
  }

  // Auto-set first available section
  const currentSection = sections.find(s => s.id === activeSection) ? activeSection : sections[0].id;

  return (
    <div className="reference-guide">
      <div className="reference-intro">
        <div className="reference-intro-icon">📚</div>
        <div>
          <h3>Quick Reference Guide</h3>
          <p>Master vocabulary, templates, and patterns for this lesson.</p>
        </div>
      </div>

      <div className="reference-tabs">
        {sections.map(s => (
          <button
            key={s.id}
            className={`reference-tab ${currentSection === s.id ? 'active' : ''}`}
            onClick={() => setActiveSection(s.id)}
          >
            <span className="ref-tab-icon">{s.icon}</span>
            <span className="ref-tab-label">{s.label}</span>
          </button>
        ))}
      </div>

      <div className="reference-content">
        <ReferenceSection id={currentSection} data={data} />
      </div>
    </div>
  );
};

export default ReferenceGuide;
