import { useState, useMemo } from 'react';
import { getReferenceSections } from './referenceMeta';
import { ReferenceSection } from './referenceSections';

// One scrollable page that merges reference-guide content for a set of lessons,
// with quick search and a section-type filter. Used as separate Speaking / Writing tabs.
// Props:
//   lessons     - full lesson list
//   categories  - which lesson categories this tab covers (e.g. ['Speaking'])
//   heading     - page title
const QuickReview = ({ lessons, categories = [], heading = 'Quick Review' }) => {
  const [query, setQuery] = useState('');
  const [subCategory, setSubCategory] = useState('All');
  const [sectionType, setSectionType] = useState('all');
  const [collapsed, setCollapsed] = useState({});

  // Lessons in scope (matching categories) that actually have reference content
  const reviewable = useMemo(
    () => lessons
      .filter(l => categories.length === 0 || categories.includes(l.category))
      .map(l => ({ lesson: l, sections: getReferenceSections(l) }))
      .filter(x => x.sections.length > 0),
    [lessons, categories]
  );

  // Sub-category chips only matter if this tab spans more than one category
  const subCategories = useMemo(() => {
    const present = Array.from(new Set(reviewable.map(x => x.lesson.category)));
    return present.length > 1 ? ['All', ...present] : [];
  }, [reviewable]);

  // Union of section types across in-scope lessons (for the section-type filter)
  const sectionTypes = useMemo(() => {
    const seen = new Map();
    reviewable.forEach(x => x.sections.forEach(s => { if (!seen.has(s.id)) seen.set(s.id, s); }));
    return [{ id: 'all', label: 'All sections', icon: '✦' }, ...Array.from(seen.values())];
  }, [reviewable]);

  const q = query.trim().toLowerCase();

  const filtered = reviewable
    .filter(x => subCategories.length === 0 || subCategory === 'All' || x.lesson.category === subCategory)
    .map(x => {
      const secs = sectionType === 'all' ? x.sections : x.sections.filter(s => s.id === sectionType);
      return { ...x, secs };
    })
    .filter(x => x.secs.length > 0)
    .filter(x => {
      if (!q) return true;
      const hay = (x.lesson.title + ' ' + x.lesson.category + ' ' + x.secs.map(s => s.label).join(' ')).toLowerCase();
      return hay.includes(q);
    });

  const toggle = (id) => setCollapsed(c => ({ ...c, [id]: !c[id] }));
  const collapseAll = () => setCollapsed(Object.fromEntries(filtered.map(x => [x.lesson.id, true])));
  const expandAll = () => setCollapsed({});

  // Meaning colours per spec: Speaking indigo · Writing amber · Foundations purple
  const catColor = (cat) => ({ Speaking: '#3D4EAE', Writing: '#B67F2A', Foundations: '#6E56C9' }[cat] || '#3D4EAE');

  return (
    <div className="quick-review">
      <div className="reference-intro">
        <div className="reference-intro-icon">⚡</div>
        <div>
          <h3>{heading}</h3>
          <p>Every lesson's templates, banks and toolboxes on one page. Search or filter, then scan.</p>
        </div>
      </div>

      {/* Toolbar */}
      <div className="qr-toolbar">
        <input
          className="qr-search"
          type="text"
          placeholder="🔎 Search lessons or sections…"
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
        {subCategories.length > 0 && (
          <div className="qr-chip-row">
            {subCategories.map(c => (
              <button key={c} className={`qr-chip ${subCategory === c ? 'active' : ''}`} onClick={() => setSubCategory(c)}>{c}</button>
            ))}
          </div>
        )}
        <div className="qr-chip-row">
          {sectionTypes.map(s => (
            <button key={s.id} className={`qr-chip ${sectionType === s.id ? 'active' : ''}`} onClick={() => setSectionType(s.id)}>
              {s.icon} {s.label}
            </button>
          ))}
        </div>
        <div className="qr-actions">
          <button className="qr-mini" onClick={expandAll}>Expand all</button>
          <button className="qr-mini" onClick={collapseAll}>Collapse all</button>
        </div>
      </div>

      {/* Table of contents */}
      {filtered.length > 0 && (
        <div className="qr-toc">
          {filtered.map(x => (
            <a key={x.lesson.id} href={`#qr-${x.lesson.id}`} className="qr-toc-link" style={{ borderColor: catColor(x.lesson.category) }}>
              {x.lesson.title}
            </a>
          ))}
        </div>
      )}

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', color: 'var(--text-secondary)', marginTop: '2rem' }}>
          No matching reference content. Try clearing the search or filters.
        </div>
      )}

      {/* Lesson blocks */}
      {filtered.map(({ lesson, secs }) => {
        const isCollapsed = !!collapsed[lesson.id];
        return (
          <section key={lesson.id} id={`qr-${lesson.id}`} className="qr-lesson">
            <header className="qr-lesson-head" onClick={() => toggle(lesson.id)} style={{ borderLeft: `5px solid ${catColor(lesson.category)}` }}>
              <span className="qr-cat-badge" style={{ background: catColor(lesson.category) }}>{lesson.category}</span>
              <h2 className="qr-lesson-title">{lesson.title}</h2>
              <span className="qr-count">{secs.length} {secs.length === 1 ? 'section' : 'sections'}</span>
              <span className="qr-toggle">{isCollapsed ? '▶' : '▼'}</span>
            </header>
            {!isCollapsed && (
              <div className="qr-lesson-body">
                {secs.map(s => (
                  <div key={s.id} className="qr-section-block">
                    <ReferenceSection id={s.id} data={lesson} />
                  </div>
                ))}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
};

export default QuickReview;
