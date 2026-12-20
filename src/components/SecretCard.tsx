import qrcode from 'qrcode-generator'
import { useMemo, useState } from 'react'
import { BRAND } from '../brand/brand'
import { Logo } from '../brand/Logo'
import type { Kind, Lang } from '../types'
import { Band } from './Band'

/**
 * Performer secrets travel to the actor's phone inside a link: the main
 * screen shows a QR code for `<app url>#card-<base64url>`, and the phone opens
 * the app, which shows only the card. No server needed. The encoding keeps the
 * link short (a sparser, easier-to-scan QR code) and the word unreadable at a
 * glance.
 */
export interface CardData {
  lang: Lang
  kind: Kind
  word: string
  taboo?: string[]
}

const PREFIX = '#card-'

const toB64 = (s: string) => btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
const fromB64 = (b: string) => new TextDecoder().decode(Uint8Array.from(atob(b.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0)))

/** Where phones should open the app. Set VITE_PUBLIC_URL when the app is hosted somewhere other than where it runs. */
export function publicUrl(): string {
  const env = import.meta.env.VITE_PUBLIC_URL as string | undefined
  if (env) return env
  return location.href.split('#')[0]
}

/**
 * True when phones can open this app's address: a public https site (or
 * VITE_PUBLIC_URL is set). Previews, local files and localhost are not.
 */
export function canLinkToCard(): boolean {
  if (import.meta.env.VITE_PUBLIC_URL) return true
  if (typeof location === 'undefined' || location.protocol !== 'https:') return false
  return !/(^|\.)(claude\.ai|claudeusercontent\.com|localhost)$/.test(location.hostname)
}

/** The secret as plain text: any phone camera can read it, no website needed. */
export function cardText(d: CardData): string {
  const tx = CARD_TEXT[d.lang]
  const lines = [`${BRAND.name[d.lang]} · ${tx.title}`, tx.prompt[d.kind] ?? '', '', `👉  ${d.word}  👈`]
  if (d.taboo?.length) lines.push('', `${tx.banned}: ${d.taboo.join('، ')}`)
  return lines.join('\n')
}

/** What the QR code on the main screen holds. */
export const qrPayload = (d: CardData) => (canLinkToCard() ? cardUrl(d) : cardText(d))

// Short keys keep the QR code small.
export const cardUrl = (d: CardData) => `${publicUrl()}${PREFIX}${toB64(JSON.stringify({ l: d.lang, k: d.kind, w: d.word, x: d.taboo }))}`

export function readCard(hash: string): CardData | null {
  if (!hash.startsWith(PREFIX)) return null
  try {
    const o = JSON.parse(fromB64(hash.slice(PREFIX.length)))
    if (typeof o.w !== 'string') return null
    return { lang: o.l === 'en' ? 'en' : 'ar', kind: o.k, word: o.w, taboo: Array.isArray(o.x) ? o.x : undefined }
  } catch {
    return null
  }
}

/** QR code as crisp SVG. */
export function QR({ text, label }: { text: string; label: string }) {
  const { path, n } = useMemo(() => {
    const qr = qrcode(0, 'L')
    qr.addData(text, 'Byte')
    qr.make()
    const n = qr.getModuleCount()
    let d = ''
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (qr.isDark(r, c)) d += `M${c} ${r}h1v1h-1z`
    return { path: d, n }
  }, [text])
  return (
    <svg className="qr" viewBox={`-2 -2 ${n + 4} ${n + 4}`} role="img" aria-label={label} shapeRendering="crispEdges">
      <rect x="-2" y="-2" width={n + 4} height={n + 4} fill="#fff" />
      <path d={path} fill="#000" />
    </svg>
  )
}

const CARD_TEXT = {
  ar: {
    title: 'كلمتك السرية',
    show: 'اضغط لعرض الكلمة',
    banned: 'ممنوع تقول',
    close: 'لا تُري أحدًا هذه الشاشة. اضغط على الكلمة لإخفائها.',
    prompt: { act: 'مثّلها بدون كلام أو أصوات', draw: 'ارسمها بدون حروف أو أرقام', describe: 'صِفها بدون الكلمات الممنوعة' } as Partial<Record<Kind, string>>,
  },
  en: {
    title: 'Your secret word',
    show: 'Tap to show the word',
    banned: "Don't say",
    close: "Don't show this screen to anyone. Tap the word to hide it.",
    prompt: { act: 'Act it out, no talking or sounds', draw: 'Draw it, no letters or numbers', describe: 'Describe it without the banned words' } as Partial<Record<Kind, string>>,
  },
}

/** The page a performer sees on their own phone. */
export function SecretCardPage({ card }: { card: CardData }) {
  const [hidden, setHidden] = useState(false)
  const tx = CARD_TEXT[card.lang]
  return (
    <main className="card-page" dir={card.lang === 'ar' ? 'rtl' : 'ltr'} lang={card.lang}>
      <Band height={26} />
      <Logo className="card-page__logo" />
      <p className="card-page__title">{tx.title}</p>
      {tx.prompt[card.kind] && <p className="card-page__prompt">{tx.prompt[card.kind]}</p>}
      <button className={`card-page__word ${hidden ? 'is-hidden' : ''}`} onClick={() => setHidden(!hidden)}>
        {hidden ? tx.show : card.word}
      </button>
      {!hidden && card.taboo && card.taboo.length > 0 && (
        <div className="card-page__taboo">
          <span>{tx.banned}</span>
          {card.taboo.map((w) => (
            <s key={w}>{w}</s>
          ))}
        </div>
      )}
      <p className="card-page__note">{hidden ? '' : tx.close}</p>
      <Band height={26} a="var(--team-2)" />
    </main>
  )
}
