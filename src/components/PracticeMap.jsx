// Simple plans for the Listening map exercises. North is at the top of the park.
const text = { fontFamily: 'inherit', fontSize: 15, fill: '#23262F', textAnchor: 'middle' }
const Label = ({ x, y, children }) => <text x={x} y={y} {...text}>{children}</text>
const Letter = ({ x, y, children }) => (
  <g>
    <circle cx={x} cy={y} r="17" fill="#fff" stroke="#23262F" strokeWidth="1.6" />
    <text x={x} y={y + 6} {...text} fontSize="17" fontWeight="700">{children}</text>
  </g>
)
const letters = (list) => list.map(([l, x, y]) => <Letter key={l} x={x} y={y}>{l}</Letter>)

const MAPS = {
  park: (
    <>
      <rect x="20" y="20" width="560" height="390" fill="#EAF3E6" stroke="#6FA876" strokeWidth="2" />
      <path d="M20 34c90-16 150 14 280 2s190-14 280 4v28c-90-16-160 10-290 6S110 54 20 66z" fill="#BBD6EA" />
      <Label x={300} y={58}>River</Label>
      <path d="M300 410V246M20 310H580" stroke="#E3CFA6" strokeWidth="18" fill="none" />
      <ellipse cx="300" cy="195" rx="84" ry="48" fill="#BBD6EA" />
      <Label x={300} y={200}>Lake</Label>
      <rect x="405" y="250" width="86" height="38" fill="#D9C3E8" />
      <Label x={448} y={274}>Old Mill</Label>
      <Label x={300} y={432}>South Gate (you are here)</Label>
      <Label x={64} y={344}>West Gate</Label>
      <Label x={538} y={344}>Car park</Label>
      <path d="M548 128v-34m-7 9 7-10 7 10" stroke="#23262F" strokeWidth="2" fill="none" />
      <Label x={548} y={146}>N</Label>
      {letters([['A', 235, 358], ['B', 365, 358], ['C', 62, 276], ['D', 448, 205], ['E', 145, 195], ['F', 300, 112], ['G', 490, 100], ['H', 62, 100]])}
    </>
  ),
  office: (
    <>
      <rect x="40" y="30" width="520" height="340" fill="#F4EBDA" stroke="#23262F" strokeWidth="2.5" />
      <path d="M40 160H560M40 220H280V370M320 370V220H560M145 30V160M250 30V160M350 30V160M455 30V160M160 220V370M440 220V370" stroke="#23262F" strokeWidth="2" fill="none" />
      <rect x="351" y="31" width="103" height="128" fill="#CFE3C8" />
      <Label x={402} y={100}>Courtyard</Label>
      <Label x={300} y={196}>Main corridor</Label>
      <Label x={220} y={300}>Reception</Label>
      <path d="M284 370H316" stroke="#fff" strokeWidth="5" />
      <Label x={300} y={400}>Main entrance (you are here)</Label>
      {letters([['A', 92, 95], ['B', 197, 95], ['C', 300, 95], ['D', 508, 95], ['E', 100, 295], ['F', 380, 295], ['G', 500, 295]])}
    </>
  ),
}

export default function PracticeMap({ name, title }) {
  return <svg className="practice-map" viewBox="0 0 600 445" role="img" aria-label={title}>{MAPS[name]}</svg>
}
