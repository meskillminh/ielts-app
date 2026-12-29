// Plays recorded audio from public/audio, made with the free Kokoro voices (see tools/audio).
// Text without a recording falls back to the browser's own voice.
import { speechText } from './bookUtils.js'

// Same text, same file name, however the markdown around it is written
export function audioKey(text) {
  let a = 0xdeadbeef, b = 0x41c6ce57
  for (const ch of text.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '')) {
    const c = ch.codePointAt(0)
    a = Math.imul(a ^ c, 2654435761)
    b = Math.imul(b ^ c, 1597334677)
  }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909)
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909)
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36)
}

// A dialogue line starts with the speaker's name, which is not read aloud
export function turns(script) {
  return script.split('\n').map(l => l.trim()).filter(Boolean).map(line => {
    const [, speaker, words] = line.match(/^(\w+): (.+)/) || [null, '', line]
    return { speaker, words }
  })
}

let player = null
let finish = null

export function stop() {
  player?.pause()
  player = null
  window.speechSynthesis?.cancel()
  const done = finish
  finish = null
  done?.()
}

function browserVoice(text, dialogue, end) {
  if (!('speechSynthesis' in window)) { end(); return }
  const list = dialogue ? turns(speechText(text)) : [{ speaker: '', words: speechText(text) }]
  const speakers = [...new Set(list.map(t => t.speaker))]
  // One utterance per sentence: Chrome cuts off long ones
  const parts = list.flatMap(t => (t.words.match(/[^.!?]+[.!?]*["”]?\s*/g) || [])
    .map(part => ({ part, pitch: speakers.indexOf(t.speaker) % 2 ? 0.75 : 1 })))
  if (!parts.length) end()
  parts.forEach(({ part, pitch }, i) => {
    const u = new SpeechSynthesisUtterance(part)
    u.lang = 'en-US'
    u.rate = 0.9
    u.pitch = pitch
    if (i === parts.length - 1) u.onend = end
    u.onerror = end
    window.speechSynthesis.speak(u)
  })
}

// Starts reading a text and stops whatever was playing. onEnd runs once, when it finishes or is stopped.
export function play(text, { dialogue = false, onEnd } = {}) {
  stop()
  const audio = new Audio(`${import.meta.env.BASE_URL}audio/${audioKey(text)}.mp3`)
  player = audio
  finish = onEnd
  const end = () => { if (player === audio) stop() }
  let failed = false
  const fallback = () => {
    if (failed || player !== audio) return
    failed = true
    browserVoice(text, dialogue, end)
  }
  audio.onended = end
  audio.onerror = fallback
  audio.play().catch(fallback)
}
