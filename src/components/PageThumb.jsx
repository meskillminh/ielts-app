import RunningHead from './RunningHead'
import Watercolor from './Watercolor'
import { headline, speechText } from './bookUtils'

// A miniature of an entry's first page, used as its link in a contents grid
export default function PageThumb({ entry, href, onClick, folio, done }) {
  const { over, main } = headline(entry)
  const excerpt = entry.excerpt
    ?? speechText(entry.blocks.map(b => b.body).join(' ').replace(/\(#say\)/g, '').replace(/[|\-:]{2,}|\||\[ \]/g, ' ')).slice(0, 700)
  const Tag = href ? 'a' : 'button'
  return (
    <Tag className={`book-page book-thumb ${excerpt.length < 120 ? 'short' : ''}`} {...(href ? { href } : { type: 'button', onClick })}>
      <RunningHead label={entry.book} />
      <Watercolor title={entry.title} name={entry.art} />
      <h3>{over && <span>{over}</span>}{main}</h3>
      <p className="book-excerpt" aria-hidden="true">{excerpt}</p>
      <p className="book-folio"><strong>{folio}</strong>{done && 'Completed'}</p>
    </Tag>
  )
}
