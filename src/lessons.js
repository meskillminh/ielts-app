// Every lesson on the site, in menu order
import { allLessons as originalAllLessons } from './data.js'
import { speakingLesson4, speakingLesson5, speakingLesson6, speakingLesson7, extraWritingLesson4 } from './extraLessons.js'
import { writingLessonParaphrase, writingLessonTimeCharts, writingLessonComparison } from './weekLessons.js'
import { writingTask2Lesson, grammarLesson, vocabularyLesson, pronunciationLesson } from './knowledgeLessons.js'
import { readingLessons } from './readingLessons.js'
import { readingLessons2 } from './readingLessons2.js'
import { listeningLessons } from './listeningLessons.js'
import { speakingLessonPeople, writingTask2Lessons } from './peopleAndTask2Lessons.js'
import { speakingLesson8, writingLesson8, lessonAdditions } from './lessonAdditions.js'

export const allLessons = originalAllLessons.map(l => {
  if (l.title.includes('Lesson 4 - Prefer')) return { ...l, ...speakingLesson4, id: l.id };
  if (l.title.includes('Lesson 5 - Places + People')) return { ...l, ...speakingLesson5, id: l.id };
  if (l.title.includes('Lesson 4 - Line Graph')) return { ...l, ...extraWritingLesson4, id: l.id };
  return l;
});
// Speaking lessons 6 & 7 (from updated docs)
if (!allLessons.find(l => l.id === 's6')) allLessons.push(speakingLesson6);
if (!allLessons.find(l => l.id === 's7')) allLessons.push(speakingLesson7);
allLessons.push(speakingLesson8, speakingLessonPeople);
// Writing lessons in document order: L5 Time Charts, L6 Comparison, L7 Task 2, then bonus Paraphrasing
if (!allLessons.find(l => l.id === 'write_6')) allLessons.push(writingLessonTimeCharts);
if (!allLessons.find(l => l.id === 'write_cmp')) allLessons.push(writingLessonComparison);
// Knowledge-enrichment lessons (Task 2, Grammar, Vocabulary, Pronunciation)
if (!allLessons.find(l => l.id === 'write_7')) allLessons.push(writingTask2Lesson);
allLessons.push(writingLesson8, ...writingTask2Lessons);
if (!allLessons.find(l => l.id === 'write_5')) allLessons.push(writingLessonParaphrase);
if (!allLessons.find(l => l.id === 'speak_pron')) allLessons.push(pronunciationLesson);
if (!allLessons.find(l => l.id === 'grammar_1')) allLessons.push(grammarLesson);
if (!allLessons.find(l => l.id === 'vocab_collo')) allLessons.push(vocabularyLesson);
allLessons.push(...readingLessons, ...readingLessons2, ...listeningLessons);
// Sections added to earlier lessons go at the end of each list
for (const l of allLessons) {
  for (const [key, items] of Object.entries(lessonAdditions[l.id] || {})) l[key] = [...(l[key] || []), ...items]
}
