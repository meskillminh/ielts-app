// Shared reference-guide section renderer.
// Used by ReferenceGuide (per-lesson, tabbed) and QuickReview (all lessons, stacked).
// Section availability lives in ./referenceMeta (getReferenceSections).

// Lesson data still carries legacy (dark-theme) accent hexes; normalize them to
// the paper-theme meaning colours so text stays legible on white surfaces.
const SPEC_COLORS = {
  '#4f8cff': '#3D4EAE', '#60a5fa': '#3D4EAE', '#3b82f6': '#3D4EAE', '#93c5fd': '#3D4EAE',
  '#a855f7': '#6E56C9', '#8b5cf6': '#6E56C9', '#c084fc': '#6E56C9',
  '#22c55e': '#2E9E6B', '#16a34a': '#2E9E6B', '#34d399': '#2E9E6B', '#86efac': '#2E9E6B',
  '#14b8a6': '#1F8A7A', '#5eead4': '#1F8A7A',
  '#f59e0b': '#B67F2A', '#fbbf24': '#B67F2A', '#eab308': '#A16207', '#f97316': '#C05621',
  '#ef4444': '#C9503C', '#dc2626': '#C9503C', '#fca5a5': '#C9503C',
  '#ec4899': '#BE4B77',
};
const specColor = (c, fallback = '#3D4EAE') => SPEC_COLORS[(c || '').toLowerCase()] || c || fallback;

export const ReferenceSection = ({ id, data }) => {
  switch (id) {
    case 'why':
      return (
        <div className="ref-section">
          <h3 className="ref-title">WHY — Useful Phrases by Category</h3>
          <p className="ref-description">Use these phrases to explain WHY you do something. Mix them up to sound more natural.</p>
          <div className="why-categories">
            {data.whyVocabulary.map((cat, idx) => (
              <div key={idx} className="why-category-card">
                <div className="why-category-header">{cat.category}</div>
                <div className="why-phrases">
                  {cat.phrases.map((p, pIdx) => (
                    <div key={pIdx} className="why-phrase-item">
                      <div className="why-phrase-en">{p.phrase}</div>
                      <div className="why-phrase-vi">{p.meaning}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'expand':
      return (
        <div className="ref-section">
          <h3 className="ref-title">5WH1H — How to Expand Your Answer</h3>
          <p className="ref-description">After your direct answer, use these WH elements to naturally expand your response.</p>
          <div className="expand-table">
            {data.expandTable.map((item, idx) => (
              <div key={idx} className="expand-row">
                <div className="expand-wh">{item.wh}</div>
                <div className="expand-content">
                  <div className="expand-direction">{item.direction}</div>
                  <div className="expand-phrases">
                    {item.phrases.map((ph, phIdx) => (
                      <span key={phIdx} className="expand-phrase-tag">{ph}</span>
                    ))}
                  </div>
                  <div className="expand-example">💡 {item.example}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'templates':
      return (
        <div className="ref-section">
          <h3 className="ref-title">Speaking Templates</h3>
          <p className="ref-description">Fill-in-the-blank templates to build your answers quickly.</p>

          {data.templateBank.itDepends && (
            <div className="template-card">
              <div className="template-title">🔄 "It Depends" Template</div>
              <div className="template-flow">
                <div className="template-step">
                  <span className="step-number">1</span>
                  <span className="step-label">Opening</span>
                  <div className="step-formula">"Well, it really depends on my ___."</div>
                  <div className="step-options">
                    {data.templateBank.itDepends.openers.map((o, i) => (
                      <span key={i} className="option-chip">{o}</span>
                    ))}
                  </div>
                </div>
                <div className="template-step positive">
                  <span className="step-number">2</span>
                  <span className="step-label">Positive Situation</span>
                  <div className="step-formula">"If I ___, I usually ___ because ___."</div>
                  <div className="step-row">
                    <div className="step-col">
                      <div className="step-col-label">Condition A</div>
                      {data.templateBank.itDepends.conditionA.slice(0, 5).map((c, i) => (
                        <span key={i} className="option-chip green">{c}</span>
                      ))}
                    </div>
                    <div className="step-col">
                      <div className="step-col-label">Action A</div>
                      {data.templateBank.itDepends.actionA.slice(0, 5).map((a, i) => (
                        <span key={i} className="option-chip blue">{a}</span>
                      ))}
                    </div>
                    <div className="step-col">
                      <div className="step-col-label">Reason</div>
                      {data.templateBank.itDepends.reasonA.slice(0, 5).map((r, i) => (
                        <span key={i} className="option-chip purple">{r}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="template-step negative">
                  <span className="step-number">3</span>
                  <span className="step-label">Negative Situation</span>
                  <div className="step-formula">"But if I ___, I ___ instead because ___."</div>
                  <div className="step-row">
                    <div className="step-col">
                      <div className="step-col-label">Condition B</div>
                      {data.templateBank.itDepends.conditionB.slice(0, 5).map((c, i) => (
                        <span key={i} className="option-chip red">{c}</span>
                      ))}
                    </div>
                    <div className="step-col">
                      <div className="step-col-label">Action B</div>
                      {data.templateBank.itDepends.actionB.slice(0, 5).map((a, i) => (
                        <span key={i} className="option-chip orange">{a}</span>
                      ))}
                    </div>
                    <div className="step-col">
                      <div className="step-col-label">Reason</div>
                      {data.templateBank.itDepends.reasonB.slice(0, 5).map((r, i) => (
                        <span key={i} className="option-chip yellow">{r}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {data.templateBank.negativeAnswer && (
            <div className="template-card" style={{ marginTop: '2rem' }}>
              <div className="template-title">❌ Negative Answer Template</div>
              <div className="template-flow">
                <div className="template-step">
                  <span className="step-number">1</span>
                  <span className="step-label">Admit</span>
                  <div className="step-options">
                    {data.templateBank.negativeAnswer.openers.map((o, i) => (
                      <span key={i} className="option-chip">{o}</span>
                    ))}
                  </div>
                </div>
                <div className="template-step">
                  <span className="step-number">2</span>
                  <span className="step-label">Reason (Why not)</span>
                  <div className="step-options">
                    {data.templateBank.negativeAnswer.reasons.map((r, i) => (
                      <span key={i} className="option-chip red">{r}</span>
                    ))}
                  </div>
                </div>
                <div className="template-step">
                  <span className="step-number">3</span>
                  <span className="step-label">Alternative</span>
                  <div className="step-options">
                    {data.templateBank.negativeAnswer.alternatives.map((a, i) => (
                      <span key={i} className="option-chip blue">{a}</span>
                    ))}
                  </div>
                </div>
                <div className="template-step">
                  <span className="step-number">4</span>
                  <span className="step-label">Future Plan (Optional)</span>
                  <div className="step-options">
                    {data.templateBank.negativeAnswer.futurePlans.map((f, i) => (
                      <span key={i} className="option-chip green">{f}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {data.templateBank.preferAnswer && (
            <div className="template-card">
              <div className="template-title">⚖️ "Prefer" Answer Template</div>
              <div className="template-flow">
                <div className="template-step">
                  <span className="step-number">1</span>
                  <span className="step-label">Opening</span>
                  <div className="step-options">
                    {data.templateBank.preferAnswer.openers.map((t, i) => (
                      <span key={i} className="option-chip">{t}</span>
                    ))}
                  </div>
                </div>
                <div className="template-step">
                  <span className="step-number">2</span>
                  <span className="step-label">Reason</span>
                  {data.templateBank.preferAnswer.reasonFormulas.map((r, i) => (
                    <div key={i} style={{ marginBottom: '0.75rem' }}>
                      <div className="step-formula">{r.formula}</div>
                      <div className="expand-example">💡 {r.example}</div>
                    </div>
                  ))}
                  <div className="step-row">
                    {data.templateBank.preferAnswer.categories.map((c, i) => (
                      <div key={i} className="step-col">
                        <div className="step-col-label">{c.name}</div>
                        {c.vocab.map((v, vIdx) => (
                          <span key={vIdx} className="option-chip purple">{v}</span>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="template-step">
                  <span className="step-number">3</span>
                  <span className="step-label">Example / Result</span>
                  <div className="step-options">
                    {data.templateBank.preferAnswer.examples.map((t, i) => (
                      <span key={i} className="option-chip blue">{t}</span>
                    ))}
                  </div>
                </div>
                <div className="template-step">
                  <span className="step-number">4</span>
                  <span className="step-label">Acknowledge the Other Side (Optional)</span>
                  <div className="step-options">
                    {data.templateBank.preferAnswer.acknowledgements.map((t, i) => (
                      <span key={i} className="option-chip orange">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {data.templateBank.movePlace && (
            <div className="template-card">
              <div className="template-title">🏙️ "Moving to Another Place" Template</div>
              <div className="template-flow">
                <div className="template-step">
                  <span className="step-number">1</span>
                  <span className="step-label">Opening</span>
                  <div className="step-options">
                    {data.templateBank.movePlace.openers.map((t, i) => (
                      <span key={i} className="option-chip">{t}</span>
                    ))}
                  </div>
                </div>
                <div className="template-step">
                  <span className="step-number">2</span>
                  <span className="step-label">What It Offers</span>
                  <div className="step-formula">"I believe it would offer ___."</div>
                  <div className="step-options">
                    {data.templateBank.movePlace.offerings.map((t, i) => (
                      <span key={i} className="option-chip green">{t}</span>
                    ))}
                  </div>
                </div>
                <div className="template-step">
                  <span className="step-number">3</span>
                  <span className="step-label">Compare</span>
                  <div className="step-formula">"Compared to where I live now, it would be ___,"</div>
                  <div className="step-options">
                    {data.templateBank.movePlace.comparisons.map((t, i) => (
                      <span key={i} className="option-chip blue">{t}</span>
                    ))}
                  </div>
                </div>
                <div className="template-step">
                  <span className="step-number">4</span>
                  <span className="step-label">Result</span>
                  <div className="step-formula">"which would ___."</div>
                  <div className="step-options">
                    {data.templateBank.movePlace.results.map((t, i) => (
                      <span key={i} className="option-chip purple">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      );

    case 'topics':
      return (
        <div className="ref-section">
          <h3 className="ref-title">Topic Guide — Templates & Options</h3>
          <p className="ref-description">Ready-made templates for common Part 1 topics. Fill in the blanks with the options below.</p>
          {data.topicSections.map((section, sIdx) => (
            <div key={sIdx} className="topic-section-card">
              <div className="topic-section-header">{section.name}</div>
              {section.questions.map((q, qIdx) => (
                <div key={qIdx} className="topic-question-card">
                  <div className="topic-question-label">❓ {q.question}</div>
                  <div className="topic-template">{q.template}</div>
                  {q.options && Object.keys(q.options).length > 0 && (
                    <div className="topic-options-grid">
                      {Object.entries(q.options).map(([key, val]) => (
                        <div key={key} className="topic-option-group">
                          <div className="topic-option-label">{key}</div>
                          <div className="topic-option-values">
                            {Array.isArray(val) ? val.map((v, i) => (
                              <span key={i} className="option-chip">{v}</span>
                            )) : typeof val === 'object' ? (
                              <div className="topic-option-detail">
                                {Object.entries(val).map(([k, v]) => (
                                  <div key={k}><strong>{k}:</strong> {v}</div>
                                ))}
                              </div>
                            ) : <span className="option-chip">{String(val)}</span>}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      );

    case 'trends':
      return (
        <div className="ref-section">
          <h3 className="ref-title">Trend Verbs & Nouns — What happened?</h3>
          <p className="ref-description">Choose the right verb and noun to describe the direction of change.</p>
          <div className="trend-grid">
            {Object.entries(data.trendReference).map(([dir, content]) => {
              const icons = { increase: '⬆️', decrease: '⬇️', stable: '➡️', fluctuate: '〰️', peak: '▲', bottom: '▼' };
              const colors = { increase: '#2E9E6B', decrease: '#C9503C', stable: '#3D4EAE', fluctuate: '#B67F2A', peak: '#6E56C9', bottom: '#BE4B77' };
              return (
                <div key={dir} className="trend-card" style={{ borderLeft: `4px solid ${colors[dir] || '#3D4EAE'}` }}>
                  <div className="trend-header" style={{ color: colors[dir] || '#3D4EAE' }}>
                    {icons[dir] || '•'} {dir.toUpperCase()}
                  </div>
                  {content.verbs && (
                    <div className="trend-group">
                      <div className="trend-label">Verbs:</div>
                      <div className="trend-items">
                        {content.verbs.map((v, i) => <span key={i} className="trend-tag">{v}</span>)}
                      </div>
                    </div>
                  )}
                  {content.nouns && (
                    <div className="trend-group">
                      <div className="trend-label">Nouns:</div>
                      <div className="trend-items">
                        {content.nouns.map((n, i) => <span key={i} className="trend-tag">{n}</span>)}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      );

    case 'degree':
      return (
        <div className="ref-section">
          <h3 className="ref-title">Degree — How much did it change?</h3>
          <p className="ref-description">Band 7 rule: Never use the same degree word twice in one paragraph!</p>
          <div className="degree-grid">
            {Object.entries(data.degreeReference).map(([level, content]) => {
              const labels = { veryStrong: '🔴 Very Strong', strong: '🟠 Strong', medium: '🟡 Medium', small: '🟢 Small' };
              const colors = { veryStrong: '#C9503C', strong: '#C05621', medium: '#A16207', small: '#2E9E6B' };
              return (
                <div key={level} className="degree-card" style={{ borderTop: `3px solid ${colors[level] || '#3D4EAE'}` }}>
                  <div className="degree-header" style={{ color: colors[level] || '#3D4EAE' }}>{labels[level] || level}</div>
                  <div className="degree-row">
                    <div className="degree-col">
                      <div className="degree-label">Adjectives:</div>
                      {content.adjectives.map((a, i) => <span key={i} className="degree-tag">{a}</span>)}
                    </div>
                    <div className="degree-col">
                      <div className="degree-label">Adverbs:</div>
                      {content.adverbs.map((a, i) => <span key={i} className="degree-tag">{a}</span>)}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );

    case 'preps':
      return (
        <div className="ref-section">
          <h3 className="ref-title">Prepositions — Numbers & Time</h3>
          <p className="ref-description">⚠️ KEY: "rose TO 50%" (final value) vs "rose BY 20%" (amount of change)</p>
          <div className="prep-grid">
            <div className="prep-card">
              <div className="prep-card-title">📊 For Numbers</div>
              {data.prepositionReference.numbers.map((p, i) => (
                <div key={i} className="prep-item">
                  <span className="prep-keyword">{p.prep}</span>
                  <span className="prep-usage">{p.usage}</span>
                  <span className="prep-meaning">{p.meaning}</span>
                </div>
              ))}
            </div>
            <div className="prep-card">
              <div className="prep-card-title">⏱️ For Time</div>
              {data.prepositionReference.time.map((p, i) => (
                <div key={i} className="prep-item">
                  <span className="prep-keyword">{p.prep}</span>
                  <span className="prep-usage">{p.usage}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 'time':
      return (
        <div className="ref-section">
          <h3 className="ref-title">⏱️ Time Toolbox — How to describe WHEN</h3>
          <p className="ref-description">Never get stuck on time again. Pick the meaning, grab a phrase, drop it into your sentence — every example shows a number + a time phrase.</p>
          <div className="trend-grid">
            {[
              { key: 'point', label: '📍 Point in time', color: '#3D4EAE' },
              { key: 'start', label: '▶️ Start of period', color: '#6E56C9' },
              { key: 'end', label: '🏁 End of period', color: '#B67F2A' },
              { key: 'whole', label: '↔️ Whole period', color: '#2E9E6B' }
            ].map(cat => data.timeReference[cat.key] && (
              <div key={cat.key} className="trend-card" style={{ borderLeft: `4px solid ${cat.color}` }}>
                <div className="trend-header" style={{ color: cat.color }}>{cat.label}</div>
                <div className="trend-group">
                  <div className="trend-items">
                    {data.timeReference[cat.key].map((item, i) => (
                      <span key={i} className="trend-tag">{item.phrase}</span>
                    ))}
                  </div>
                </div>
                <div className="time-examples">
                  {data.timeReference[cat.key].map((item, i) => (
                    <div key={i} className="connector-example">💡 {item.example}</div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'cards':
      return (
        <div className="ref-section">
          <h3 className="ref-title">{data.referenceCards.title}</h3>
          {data.referenceCards.description && <p className="ref-description">{data.referenceCards.description}</p>}
          <div className="trend-grid">
            {data.referenceCards.groups.map((g, idx) => (
              <div key={idx} className="trend-card" style={{ borderLeft: `4px solid ${specColor(g.color)}` }}>
                <div className="trend-header" style={{ color: specColor(g.color) }}>{g.label}</div>
                <div className="trend-group">
                  <div className="trend-items">
                    {g.items.map((it, i) => (
                      <span key={i} className="trend-tag">{it}</span>
                    ))}
                  </div>
                </div>
                {g.example && <div className="connector-example">💡 {g.example}</div>}
                {g.note && <div className="connector-example">⚠️ {g.note}</div>}
              </div>
            ))}
          </div>
        </div>
      );

    case 'paraphrase':
      return (
        <div className="ref-section">
          <h3 className="ref-title">🔄 Paraphrase Bank — Viết lại đối tượng trong bài</h3>
          <p className="ref-description">Mỗi chủ đề có nhiều cách diễn đạt. Chọn một cách khác với đề bài để paraphrase mở bài và thân bài.</p>
          <div className="trend-grid">
            {data.paraphraseBank.map((grp, idx) => (
              <div key={idx} className="trend-card" style={{ borderLeft: '4px solid #6E56C9' }}>
                <div className="trend-header" style={{ color: '#6E56C9' }}>{grp.object}</div>
                <div className="trend-group">
                  <div className="trend-items">
                    {grp.items.map((it, i) => (
                      <span key={i} className="trend-tag">{it}</span>
                    ))}
                  </div>
                </div>
                {grp.note && <div className="connector-example">⚠️ {grp.note}</div>}
              </div>
            ))}
          </div>
        </div>
      );

    case 'connectors':
      return (
        <div className="ref-section">
          <h3 className="ref-title">Connectors — Linking Ideas</h3>
          <p className="ref-description">Use connectors within sentences (comma) and between sentences (full stop).</p>
          <div className="connector-grid">
            <div className="connector-card">
              <div className="connector-card-title">Within a Sentence</div>
              <div className="connector-group">
                <div className="connector-group-label">⏱️ Time</div>
                {data.connectorReference.withinSentence.time.map((c, i) => (
                  <div key={i} className="connector-item">
                    <div className="connector-formula">{c.connector}</div>
                    <div className="connector-example">💡 {c.example}</div>
                  </div>
                ))}
              </div>
              <div className="connector-group">
                <div className="connector-group-label">↔️ Contrast</div>
                {data.connectorReference.withinSentence.contrast.map((c, i) => (
                  <div key={i} className="connector-item">
                    <div className="connector-formula">{c.connector}</div>
                    <div className="connector-example">💡 {c.example}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="connector-card">
              <div className="connector-card-title">Between Sentences</div>
              {Object.entries(data.connectorReference.betweenSentences).map(([type, items]) => (
                <div key={type} className="connector-group">
                  <div className="connector-group-label">{type.charAt(0).toUpperCase() + type.slice(1)}</div>
                  <div className="connector-tags">
                    {items.map((item, i) => (
                      <span key={i} className="connector-tag">{item}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 'essay':
      return (
        <div className="ref-section">
          <h3 className="ref-title">Full Essay Structure (Band 7)</h3>
          <p className="ref-description">Target: {data.essayStructure.target}</p>
          <div className="essay-structure">
            {[
              { label: 'PARAGRAPH 1 — Introduction', content: data.essayStructure.introduction, color: '#3D4EAE' },
              { label: 'PARAGRAPH 2 — Overview', content: data.essayStructure.overview, color: '#6E56C9' },
              { label: 'PARAGRAPH 3 — Body 1', content: data.essayStructure.body1, color: '#2E9E6B' },
              { label: 'PARAGRAPH 4 — Body 2', content: data.essayStructure.body2, color: '#B67F2A' }
            ].map((p, i) => (
              <div key={i} className="essay-para-card" style={{ borderLeft: `4px solid ${p.color}` }}>
                <div className="essay-para-label" style={{ color: p.color }}>{p.label}</div>
                <div className="essay-para-content">{p.content}</div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'mistakes':
      return (
        <div className="ref-section">
          <h3 className="ref-title">Common Mistakes</h3>
          <div className="mistakes-table">
            <div className="mistakes-header">
              <span>❌ Wrong</span>
              <span>✅ Right</span>
              <span>📏 Rule</span>
            </div>
            {data.commonMistakes.map((m, i) => (
              <div key={i} className="mistakes-row">
                <span className="mistake-wrong">{m.wrong}</span>
                <span className="mistake-right">{m.right}</span>
                <span className="mistake-rule">{m.rule}</span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'approx':
      return (
        <div className="ref-section">
          <h3 className="ref-title">Approximation Words</h3>
          <p className="ref-description">When data points are between gridlines, use these words to describe approximate values.</p>
          <div className="approx-grid">
            {data.approximationWords.map((cat, i) => (
              <div key={i} className="approx-card">
                <div className="approx-category">{cat.category}</div>
                <div className="approx-words">
                  {cat.words.map((w, j) => (
                    <span key={j} className="approx-word">{w}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    default:
      return null;
  }
};
