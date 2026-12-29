// Small watercolour-style spot illustrations, drawn as SVG with a paper-bleed filter.
const wash = (d, fill, o = 0.75) => (
  <>
    <path d={d} fill={fill} opacity={o} />
    <path d={d} fill={fill} opacity={o * 0.5} transform="translate(1.5 2) scale(.985)" />
  </>
)
const ink = { fill: 'none', stroke: '#3B3F4A', strokeWidth: 1.3, strokeLinecap: 'round', strokeLinejoin: 'round', opacity: 0.75 }

const ART = {
  mountain: (
    <>
      {wash('M84 14a11 11 0 1 0 .1 0z', '#F29A4A', 0.8)}
      {wash('M4 82 38 24l16 26 10-14 38 46z', '#8E7CC3', 0.7)}
      {wash('M44 82 74 40l42 42z', '#5E88B5', 0.6)}
      {wash('M0 80c24-9 40 3 62-2s38-5 58 2v14H0z', '#6FA876', 0.75)}
      <path d="M38 24 28 41l8-3 5 5 5-6 6 4zM74 40l-9 13 8-2 5 4 7-3z" fill="#fff" opacity=".85" />
      <path {...ink} d="M4 82 38 24l16 26M54 60l20-20 42 42" />
    </>
  ),
  laptop: (
    <>
      {wash('M26 12h68l5 48H21z', '#8E7CC3', 0.75)}
      {wash('M21 60h78l15 24H6z', '#8C93A1', 0.75)}
      <path d="M27 65h66l3 5H24zM22 72h76l2 4H20z" fill="#3B3F4A" opacity=".55" />
      <path d="M49 78h22l2 5H47z" fill="#D9C8EE" />
      <path {...ink} d="M26 12h68l5 48H21zM21 60h78l15 24H6z" />
    </>
  ),
  bubbles: (
    <>
      {wash('M46 40c20 0 32 9 32 22S64 84 46 84c-5 0-9-.6-13-1.8L18 92l4-15C16 73 14 68 14 62c0-13 12-22 32-22z', '#E8663F', 0.8)}
      {wash('M76 10c20 0 34 10 34 24 0 7-4 13-9 17l5 14-16-8c-4 1-9 1.6-14 1.6-20 0-34-10-34-24.600S56 10 76 10z', '#4FA9D6', 0.72)}
      <path {...ink} d="M76 10c20 0 34 10 34 24 0 7-4 13-9 17l5 14-16-8M46 84c-5 0-9-.6-13-1.800L18 92l4-15" />
    </>
  ),
  book: (
    <>
      {wash('M6 24c18-8 38-6 54 4 16-10 36-12 54-4v58c-18-7-38-5-54 5-16-10-36-12-54-5z', '#E59A4B', 0.8)}
      <path d="M12 22c16-6 33-4 48 5 15-9 32-11 48-5v52c-16-5-33-3-48 6-15-9-32-11-48-6z" fill="#FFFDF6" />
      <path {...ink} d="M60 27v53M12 22c16-6 33-4 48 5 15-9 32-11 48-5v52c-16-5-33-3-48 6-15-9-32-11-48-6zM21 34c10-2 20-1 30 3M21 45c10-2 20-1 30 3M21 56c10-2 20-1 30 3M99 34c-10-2-20-1-30 3M99 45c-10-2-20-1-30 3M99 56c-10-2-20-1-30 3" />
    </>
  ),
  house: (
    <>
      {wash('M8 78c30-8 74-8 104 0v12H8z', '#6FA876', 0.75)}
      {wash('M28 46h64v36H28z', '#F2B63C', 0.7)}
      {wash('M18 48 60 14l42 34-6 5H24z', '#C8473A', 0.8)}
      <path d="M52 58h16v24H52zM34 54h11v11H34zM75 54h11v11H75z" fill="#FFFDF6" opacity=".9" />
      <path {...ink} d="M28 50v32h64V50M18 48 60 14l42 34M52 82V58h16v24M34 54h11v11H34zM75 54h11v11H75z" />
    </>
  ),
  globe: (
    <>
      {wash('M60 12a38 38 0 1 0 .1 0z', '#4FA9D6', 0.75)}
      {wash('M38 26c10-6 20-4 22 4s-10 8-12 16 4 12-2 16-16-6-18-14 2-16 10-22zM74 44c8-4 18-2 20 6s-6 22-14 24-8-8-10-14-2-13 4-16z', '#6FA876', 0.85)}
      <path {...ink} d="M60 12a38 38 0 1 0 .1 0zM60 12c-24 22-24 54 0 76M60 12c24 22 24 54 0 76M23 42h74M25 62h70" />
    </>
  ),
  film: (
    <>
      {wash('M16 40h88v46H16z', '#59606E', 0.85)}
      {wash('M14 26 98 8l3 14-84 18z', '#C8473A', 0.8)}
      <path d="m30 23 11 11 11-2-11-12zM56 17l11 12 11-3-11-11z" fill="#fff" opacity=".85" />
      <path d="M52 52v24l20-12z" fill="#fff" opacity=".9" />
      <path {...ink} d="M16 40h88v46H16zM14 26 98 8l3 14-84 18z" />
    </>
  ),
  heart: (
    <>
      {wash('M60 88C20 62 10 46 14 30 18 14 44 10 60 32 76 10 102 14 106 30c4 16-6 32-46 58z', '#D9536A', 0.78)}
      {wash('M34 24c-8 2-12 9-10 17 4-8 8-12 16-15z', '#fff', 0.6)}
      <path {...ink} d="M60 88C20 62 10 46 14 30 18 14 44 10 60 32" />
    </>
  ),
  card: (
    <>
      {wash('m30 12 76 12-7 46-76-12z', '#4FA9D6', 0.7)}
      {wash('m12 36 77-8 5 47-77 8z', '#8E7CC3', 0.85)}
      <path d="m13 45 77-8 1 9-77 8z" fill="#3B3F4A" opacity=".7" />
      <path d="m22 63 14-1.500 1 9-14 1.500z" fill="#F2C14E" />
      <path {...ink} d="m12 36 77-8 5 47-77 8zM66 66l20-2" />
    </>
  ),
  chart: (
    <>
      {wash('M18 58h16v28H18z', '#4FA9D6', 0.8)}
      {wash('M42 44h16v42H42z', '#6FA876', 0.8)}
      {wash('M66 50h16v36H66z', '#E59A4B', 0.8)}
      {wash('M90 26h16v60H90z', '#E8663F', 0.8)}
      <path {...ink} strokeWidth="2" d="M10 88h102M24 42l26-14 24 8 24-24M88 11l11 0 0 11" />
    </>
  ),
  clock: (
    <>
      {wash('M34 8c-9 0-17 7-17 16l20-13zM86 8c9 0 17 7 17 16L83 11z', '#E59A4B', 0.85)}
      {wash('M60 12a38 38 0 1 0 .1 0z', '#C8473A', 0.8)}
      <circle cx="60" cy="50" r="28" fill="#FFFDF6" />
      <path {...ink} strokeWidth="2.400" d="M60 32v18l13 9M36 80l-8 11M84 80l8 11" />
    </>
  ),
  mic: (
    <>
      {wash('M60 8c11 0 18 8 18 18v22c0 10-7 18-18 18s-18-8-18-18V26c0-10 7-18 18-18z', '#4FA9D6', 0.8)}
      {wash('M52 88h16l8 6H44z', '#8C93A1', 0.9)}
      <path {...ink} strokeWidth="2" d="M32 44c0 20 12 31 28 31s28-11 28-31M60 75v14M46 28h12M46 37h12M46 46h12" />
      <path d="M14 30c-5 9-5 20 0 29M24 35c-3 6-3 13 0 19M106 30c5 9 5 20 0 29M96 35c3 6 3 13 0 19" fill="none" stroke="#E8663F" strokeWidth="3" strokeLinecap="round" opacity=".8" />
    </>
  ),
  pencil: (
    <>
      {wash('M92 10 108 24 44 84 26 90l4-19z', '#F2B63C', 0.85)}
      {wash('M92 10 108 24l-9 9-17-14z', '#D9536A', 0.85)}
      <path d="m30 71 14 13-18 6z" fill="#F3DDBE" />
      <path {...ink} d="M92 10 108 24 44 84 26 90l4-19zM82 19l17 14M30 71l14 13" />
      <path d="m14 28 9 10 17-22" fill="none" stroke="#6FA876" strokeWidth="5" strokeLinecap="round" opacity=".85" />
    </>
  ),
}

const RULES = [
  [/hik|travel|trip|mountain|weekend/i, 'mountain'],
  [/movie|film/i, 'film'],
  [/emotion|memorable|health|famil|friend/i, 'heart'],
  [/campaign|conversion\b|performance|money|growth/i, 'chart'],
  [/credit card|instalment|zero-fee|\bbanking\b/i, 'card'],
  [/\bwork(place)?\b|\bjob|product|career|technolog/i, 'laptop'],
  [/routine|method|cycle|time|habit/i, 'clock'],
  [/pronunciation|framework|profile|interview/i, 'mic'],
  [/grammar|checklist|correction/i, 'pencil'],
  [/welcome|workbook|book|stud/i, 'book'],
]
// "How to use this workbook" and "Welcome" are about the book, not about work
const pick = (title) => (/workbook|welcome/i.test(title) && !/professional/i.test(title)
  ? 'book'
  : RULES.find(([re]) => re.test(title))?.[1] || 'bubbles')

// Rendered once per screen; every illustration refers to it
export const WatercolorFilter = () => (
  <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
    <filter id="watercolor" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="4" result="noise" />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" result="rough" />
      <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.500 1 0 0 -.28" result="grain" />
      <feComposite in="rough" in2="grain" operator="in" result="pigment" />
      <feComponentTransfer in="rough" result="base"><feFuncA type="linear" slope=".62" /></feComponentTransfer>
      <feMerge><feMergeNode in="base" /><feMergeNode in="pigment" /></feMerge>
    </filter>
  </svg>
)

export default function Watercolor({ title, name, className = '' }) {
  return (
    <svg className={`watercolor ${className}`} viewBox="0 0 120 100" aria-hidden="true" focusable="false">
      <g filter="url(#watercolor)">{ART[name || pick(title)]}</g>
    </svg>
  )
}
