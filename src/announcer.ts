/**
 * The announcer: reads text aloud with the device's built-in speech voices (Web Speech API).
 * No audio files and no service: what voices exist depends on the device and browser.
 */
import type { Lang } from './types'

const synth = () => (typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null)

export const canSpeak = () => !!synth()

/**
 * The only voices the announcer uses, in order of preference: Apple's Samantha, Daniel and Rishi.
 * Arabic has none for now (device Arabic voices sound robotic), so Arabic games stay silent.
 */
const PICKED: Record<Lang, string[]> = {
  en: ['Samantha', 'Daniel', 'Rishi'],
  ar: [],
}

/** The hand-picked voices this device has for a language (may be none). */
export function voicesFor(lang: Lang): SpeechSynthesisVoice[] {
  const s = synth()
  if (!s) return []
  const all = s.getVoices().filter((v) => v.lang.toLowerCase().startsWith(lang))
  const picked = PICKED[lang]
    .map((name) => all.filter((v) => v.name.toLowerCase().startsWith(name.toLowerCase())))
    // Prefer the Enhanced/Premium download of a voice when the device has it.
    .flatMap((group) => group.sort((a, b) => Number(/enhanced|premium/i.test(b.name)) - Number(/enhanced|premium/i.test(a.name))).slice(0, 1))
  return picked
}

/** Whether the announcer can speak this language on this device. */
export const hasVoice = (lang: Lang) => voicesFor(lang).length > 0

/** Voices load late in some browsers: call back when the list changes. */
export function onVoicesChanged(cb: () => void) {
  const s = synth()
  if (!s) return () => {}
  s.addEventListener('voiceschanged', cb)
  return () => s.removeEventListener('voiceschanged', cb)
}

/** Read text aloud, replacing whatever is being read. */
export function speak(text: string, lang: Lang, voiceURI?: string) {
  const s = synth()
  if (!s || !text.trim()) return
  // Speech engines vary a lot between devices: never let one break the game.
  try {
    s.cancel()
    const u = new SpeechSynthesisUtterance(text.replace(/[«»"“”]/g, ''))
    const voices = voicesFor(lang)
    const v = voices.find((x) => x.voiceURI === voiceURI) ?? voices[0]
    if (!v) return
    u.voice = v
    u.lang = v.lang
    u.rate = lang === 'ar' ? 0.95 : 1
    s.speak(u)
  } catch {
    /* no speech on this device */
  }
}

export function hush() {
  synth()?.cancel()
}
