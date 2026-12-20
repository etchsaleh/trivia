/**
 * The announcer: reads text aloud with the device's built-in speech voices (Web Speech API).
 * No audio files and no service: what voices exist depends on the device and browser.
 */
import type { Lang } from './types'

const synth = () => (typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null)

export const canSpeak = () => !!synth()

/**
 * Hand-picked voices per language, in order of preference. Only these are offered when the
 * device has them (Samantha, Rishi and Daniel ship with Apple devices); other devices fall back
 * to their best voices so the announcer still works there.
 */
const PICKED: Record<Lang, string[]> = {
  en: ['Samantha', 'Daniel', 'Rishi'],
  ar: [],
}

/** Voices for a language, the hand-picked ones only when present. */
export function voicesFor(lang: Lang): SpeechSynthesisVoice[] {
  const s = synth()
  if (!s) return []
  const all = s.getVoices().filter((v) => v.lang.toLowerCase().startsWith(lang))
  const picked = PICKED[lang]
    .map((name) => all.filter((v) => v.name.toLowerCase().startsWith(name.toLowerCase())))
    // Prefer the Enhanced/Premium download of a voice when the device has it.
    .flatMap((group) => group.sort((a, b) => Number(/enhanced|premium/i.test(b.name)) - Number(/enhanced|premium/i.test(a.name))).slice(0, 1))
  if (picked.length) return picked
  const rank = (v: SpeechSynthesisVoice) => (/natural|neural|online|premium|enhanced/i.test(v.name) ? 0 : 1) + (v.localService ? 0.5 : 0)
  return all.sort((a, b) => rank(a) - rank(b))
}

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
    if (v) u.voice = v
    u.lang = v?.lang ?? (lang === 'ar' ? 'ar-SA' : 'en-GB')
    u.rate = lang === 'ar' ? 0.95 : 1
    s.speak(u)
  } catch {
    /* no speech on this device */
  }
}

export function hush() {
  synth()?.cancel()
}
