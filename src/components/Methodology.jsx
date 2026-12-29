import BookEntry from './BookEntry'
import { toBlocks } from './bookUtils'

const TEXT = `
At Band 5, you likely have enough vocabulary for familiar topics but struggle with fluency (pausing to translate), extending your answers, and using complex sentence structures. This application is designed to help you break through those barriers using the following proven methods:

### 1. The A.R.E. expansion method

**Answer + Reason + Example**

Never give a one-word "Yes" or "No" answer. In Speaking Part 1, always start with a direct Answer, provide a Reason, and give a specific Example. This naturally forces you to use complex sentences (because, although, which).

### 2. "Chunking" (lexical resource)

Instead of learning individual words, you must learn **collocations** and **phrases**. For example, don't just learn the word *"distance"*. Learn the chunk: *"within walking distance of"*. When you learn in chunks, your fluency improves because you retrieve entire phrases from your memory instead of translating word-by-word.

### 3. Spaced repetition (flashcards)

Use the **Flashcards** page daily. By actively forcing yourself to recall the Definition and Example on the back of the card, you transfer this Band 6.5+ vocabulary from your short-term memory into your long-term memory.
`
const entry = { id: 'method', over: 'How to study', title: 'From Band 5 to 6.5+', art: 'book', book: 'Study Guide', blocks: toBlocks(TEXT) }

export default function Methodology() {
  return <div className="daily lesson-book content-area"><BookEntry entry={entry} /></div>
}
