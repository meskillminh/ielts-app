// Which reference sections a lesson has (used to build tabs / filters).
// Kept separate from the JSX renderer so component files only export components.

export const getReferenceSections = (data) => {
  const sections = [];
  if (data.whyVocabulary && data.whyVocabulary.length > 0) sections.push({ id: 'why', label: 'WHY Phrases', icon: '🎯' });
  if (data.expandTable && data.expandTable.length > 0) sections.push({ id: 'expand', label: '5WH1H Table', icon: '📊' });
  if (data.templateBank) sections.push({ id: 'templates', label: 'Templates', icon: '📋' });
  if (data.topicSections && data.topicSections.length > 0) sections.push({ id: 'topics', label: 'Topic Guide', icon: '💬' });
  if (data.trendReference) sections.push({ id: 'trends', label: 'Trends', icon: '📈' });
  if (data.degreeReference) sections.push({ id: 'degree', label: 'Degree', icon: '🎚️' });
  if (data.prepositionReference) sections.push({ id: 'preps', label: 'Prepositions', icon: '🔤' });
  if (data.timeReference) sections.push({ id: 'time', label: 'Time', icon: '⏱️' });
  if (data.paraphraseBank && data.paraphraseBank.length > 0) sections.push({ id: 'paraphrase', label: 'Paraphrase Bank', icon: '🔄' });
  if (data.referenceCards && data.referenceCards.groups && data.referenceCards.groups.length > 0) sections.push({ id: 'cards', label: (data.referenceCards.tabLabel || 'Bank').replace(/^[^\s]+\s/, ''), icon: '📚' });
  if (data.connectorReference) sections.push({ id: 'connectors', label: 'Connectors', icon: '🔗' });
  if (data.essayStructure) sections.push({ id: 'essay', label: 'Essay Structure', icon: '📝' });
  if (data.commonMistakes) sections.push({ id: 'mistakes', label: 'Common Mistakes', icon: '⚠️' });
  if (data.approximationWords) sections.push({ id: 'approx', label: 'Approximation', icon: '≈' });
  if (data.guides) sections.push({ id: 'guides', label: 'Methods & Phrases', icon: '🧭' });
  return sections;
};
