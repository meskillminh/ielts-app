// Shared helpers for screens laid out as book pages
export const plain = (s) => s.replace(/[*_`]/g, '').trim()


// Splits markdown into [{ level, heading, body }] at every ### / #### heading.
export function toBlocks(md) {
  const blocks = [{ level: 0, heading: '', body: '' }]
  for (const line of md.split('\n')) {
    const m = line.match(/^(#{3,5}) (.+)/)
    if (m) blocks.push({ level: m[1].length, heading: plain(m[2]), body: '' })
    else blocks[blocks.length - 1].body += line + '\n'
  }
  return blocks
    .map((b, i) => ({ ...b, id: `s${i}`, body: b.body.trim() }))
    .filter(b => b.heading || b.body)
}

export const fmtDate = (d) => d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
export const speechText = (s) => s.replace(/\\(?=[^\w\s])/g, '').replace(/[*_`>#]/g, '').replace(/ \/ /g, ' ').trim()


// "Professional English: Credit card strategy" -> a light line above a heavy headline
export const headline = (entry) => {
  const title = entry.title.replace(/^\d+\. /, '')
  if (entry.over) return { over: entry.over, main: title }
  const cut = title.match(/^(.+?English(?: Workbook)?): (.+)$/)
  if (cut) return { over: cut[1], main: cut[2] }
  return { over: entry.date ? entry.date.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }) : '', main: title }
}

// Groups an entry's blocks into book pages: ### sections, joined while short, split at a sub-heading when long
export function toPages(blocks) {
  const sections = []
  for (const b of blocks) {
    if (b.level <= 3 || !sections.length) sections.push([b])
    else sections[sections.length - 1].push(b)
  }
  const size = (bs) => bs.reduce((n, b) => n + b.heading.length + b.body.length, 0)
  const pages = []
  for (const section of sections) {
    let sec = section
    while (size(sec) > 2600 && sec.length > 2) {
      let n = 1
      while (n < sec.length - 1 && size(sec.slice(0, n + 1)) <= 1900) n += 1
      pages.push(sec.slice(0, n))
      sec = sec.slice(n)
    }
    const last = pages[pages.length - 1]
    if (last && size(last) + size(sec) < 1300) last.push(...sec)
    else pages.push([...sec])
  }
  return pages
}

// A block whose whole text is a model answer, shown with a Listen button
const MODEL = /model answer|speaking sample|speaking script|natural version|short version|natural variation|corrected (answer|version)|structured answer|full practice|^sample \d|^band [\d.]+|^(it depends|negative) answer$/i
export const isModel = (b) => MODEL.test(b.heading) && b.body && !/^>/m.test(b.body)

// Vocabulary Bank words: some in the data start with stray capitals, as in "N media" or "NG poverty"
export const wordOf = (w) => w.word.replace(/^([A-Z]+\s+)+(?=[a-z])/, '').trim()
