// Content for the Daily Speaking page.
// Add a day: create lessons/YYYY-MM-DD.md with a "# Title" first line and "### " sections (see README.md here).
import workbookRaw from './workbook.md?raw'

const lessonFiles = import.meta.glob('./lessons/*.md', { query: '?raw', import: 'default', eager: true })

const META = { focus: 'Focus', goal: 'Goal', time: 'Suggested practice time' }
const META_LINE = /^\*\*(Date|Focus|Goal|Suggested practice time):\*\*|^\*\*Daily lesson wrap-up/

const plain = (s) => s.replace(/[*_`]/g, '').trim()

// Splits markdown into [{ level, heading, body }] at every ### / #### heading.
function toBlocks(md) {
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

export const dailyLessons = Object.entries(lessonFiles)
  .map(([path, raw]) => {
    const lines = raw.trim().split('\n')
    const id = path.match(/([^/]+)\.md$/)[1]
    const meta = {}
    for (const [key, label] of Object.entries(META)) {
      const line = lines.find(l => l.startsWith(`**${label}:**`))
      if (line) meta[key] = plain(line.slice(label.length + 5))
    }
    return {
      id,
      date: new Date(`${id.slice(0, 10)}T00:00:00`),
      title: plain(lines[0].replace(/^# /, '')),
      ...meta,
      blocks: toBlocks(lines.slice(1).filter(l => !META_LINE.test(l)).join('\n')),
    }
  })
  .sort((a, b) => b.id.localeCompare(a.id))

// "PART IV — PROFESSIONAL ENGLISH" -> "Professional English"
const partTitle = (t) => {
  const s = t.replace(/^PART \w+ — /, '').toLowerCase().replace('english', 'English')
  return s[0].toUpperCase() + s.slice(1)
}

export const workbookParts = []
for (const chunk of workbookRaw.split(/^(?=#{1,2} )/m)) {
  const [head, ...rest] = chunk.split('\n')
  const title = plain(head.replace(/^#+ /, ''))
  if (/^# PART/.test(head)) {
    workbookParts.push({ title: partTitle(title), sections: [] })
  } else if (/^## /.test(head)) {
    if (!workbookParts.length) workbookParts.push({ title: 'About this workbook', sections: [] })
    const num = title.match(/^(\d+)\. /)
    workbookParts[workbookParts.length - 1].sections.push({
      id: num ? `workbook-${num[1]}` : `workbook-${title.toLowerCase().replace(/\W+/g, '-')}`,
      title,
      blocks: toBlocks(rest.join('\n')),
    })
  }
}

export const findEntry = (id) =>
  dailyLessons.find(l => l.id === id) || workbookParts.flatMap(p => p.sections).find(s => s.id === id)
