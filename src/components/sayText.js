// Finds what can be heard in a lesson: full English sentences and vocabulary words.
// Used by the page to place the Listen buttons and by tools/audio to know what to record.
import ipa from '../ipa.json' with { type: 'json' }

const VIETNAMESE = /[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽềếểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹáàãèéìíòóõùúý]/i
// Vietnamese names and loan words that belong in an English sentence
const NAMES = /Hà Giang|Hà Nội|Đà Nẵng|Hội An|Đà Lạt|Tết|phở|áo dài|bánh mì|bún chả|cafés?|résumés?/gi
const isVietnamese = (s) => VIETNAMESE.test(s.replace(NAMES, ''))

export const ipaOf = (word) => ipa[word.trim().toLowerCase()]

// Full sentences that are written without a full stop
const OPEN_ENDED = /^(I|It|He|She|We|They|You|There|However|But)(['’]\w+)?,? /

// The English to read aloud in a piece of text, or null when it isn't a full sentence.
// loose: the text is known to be correct English, so a missing full stop is fine
export function sentenceOf(raw, loose) {
  let text = raw.replace(/\s+/g, ' ').trim()
  // A Vietnamese line: only the full English sentences quoted in it, or those that open an exam task
  if (isVietnamese(text.replace(/\([^)]*\)/g, '')) && !text.includes('→')) {
    if (/không/i.test(text)) return null
    const task = text.match(/^Đề( \([^)]*\))?: (?![“"])(.+)/)?.[2].split(/(?<=[.!?]) /)
    const parts = task ? task.slice(0, task.findIndex(isVietnamese)) : [...text.matchAll(/[“']([A-Z][^”]*?[.!?])[”'](?=[ ,.]|$)/g)].map(m => m[1])
    text = parts.join(' ')
  }
  if (/^(not|incorrect|wrong|sai|không nói)\s*[:–-]/i.test(text)) return null
  text = text
    .replace(/\([^)]*\)/g, m => (isVietnamese(m) || /^\([A-Z ]+\)$/.test(m) ? '' : m))
    .replace(/([.!?][”"]?) \((?![a-h]\))[^)]*\)$/, '$1')
    .replace(/^(correct|đúng|ví dụ|đề|đề bài|question|example)\s*:\s*/i, '')
    .replace(/^(\d+|\(?[a-h])[.)]\s+(?=[“"A-Z])/, '')
    .replace(/^…\s*/, '')
  // "Vietnamese sentence → English sentence"
  if (text.includes('→')) text = text.split('→').filter(p => !isVietnamese(p)).pop()?.trim() || ''
  text = text.replace(/\s+/g, ' ').trim()
  const words = text.split(' ').filter(w => /[a-z]/i.test(w)).length
  if (words < 3 || isVietnamese(text)) return null
  if (!/^[“"'‘(]*[A-Z0-9a-z]/.test(text)) return null
  const ends = /[.!?][”"'’)]*$/.test(text) || /[.!?] \(a\) .+\(c\) /.test(text)
  if (!ends && !(words > 3 && OPEN_ENDED.test(text)) && !(loose && /^[A-Z]/.test(text))) return null
  // Templates to fill in, not sentences
  if (/\.\.\.|…| \+ |\+ ?[A-Zst]|➔|\[[^\]]*\]| hay |\/[^\s/]*[ɪʃəθðɜɔ]/.test(text) || /\b(sb|sth|V|X)\b/.test(text) || (words < 7 && /\bA\b.*\bB\b/.test(text))) return null
  if (/_{2,}/.test(text)) {
    if (words < 25) return null
    text = text.replace(/_{2,}/g, 'blank')
  }
  return text
}

export const headingSentence = (heading) => sentenceOf(heading.replace(/^[\d.]+ /, ''))

const textOf = (node) => (node.type === 'break' ? '\n' : node.value ?? (node.children || []).map(textOf).join(''))
const listen = (text) => ({ type: 'link', url: '#listen', children: [], data: { hProperties: { 'data-say': text } } })
const word = (text) => {
  const sound = ipaOf(text)
  return [{ type: 'link', url: '#say', children: [{ type: 'text', value: text }] },
    ...(sound ? [{ type: 'text', value: ` /${sound}/` }] : [])]
}

const WORD_HEAD = /^(word|expression|term|phrase|metric|cụm)( or (phrase|expression))?$/i
const MEANING_HEAD = /^(meaning|nghĩa|what it measures)/i
const WRONG_HEAD = /wrong|original|less natural|câu sai|trong bài nghe/i

// Puts a Listen button after each line of a paragraph or cell that is a full sentence
function addListen(node, loose) {
  const out = []
  let line = []
  const flush = () => {
    const text = sentenceOf(line.map(textOf).join(''), loose)
    out.push(...line)
    if (text) out.push(listen(text))
    line = []
  }
  for (const child of node.children) {
    if (child.type === 'break') { flush(); out.push(child) } else line.push(child)
  }
  flush()
  node.children = out
}

function walk(node) {
  if (node.type === 'blockquote') {
    // Other quotes are model answers, which have one button for the whole text
    if (/^(note|core principle)/i.test(textOf(node).trim())) node.children.forEach(walk)
    return
  }
  if (node.type === 'table') {
    const heads = node.children[0].children.map(c => textOf(c).trim())
    const corrections = heads.some(h => WRONG_HEAD.test(h))
    const vocabulary = WORD_HEAD.test(heads[0]) && MEANING_HEAD.test(heads[1])
    for (const row of node.children.slice(1)) row.children.forEach((c, i) => {
      if (WRONG_HEAD.test(heads[i])) return
      if (i === 0 && vocabulary) {
        const text = textOf(c).trim()
        if (c.children[0]?.type !== 'link' && !isVietnamese(text) && !/…|\.\.\.|\+/.test(text)) c.children = word(text)
      } else addListen(c, corrections)
    })
    return
  }
  if (node.type === 'paragraph') {
    const [first, ...rest] = node.children
    // "**miss the deadline** — trễ hạn" and "**feel stuck**" alone are vocabulary too
    if (first?.type === 'strong' && node.phrase && (!rest.length || /^\s*—/.test(textOf(rest[0]))) && !sentenceOf(textOf(node))) {
      const text = textOf(first).trim()
      if (!isVietnamese(text) && !/^\d+$/.test(text)) { node.children = [...word(text.replace(/…$/, '')), ...rest]; return }
    }
    addListen(node)
    return
  }
  if (node.type === 'listItem') node.children.forEach(c => { c.phrase = true })
  node.children?.forEach(walk)
}

export const remarkSay = () => (tree) => walk(tree)
