import { useEffect, useMemo, useRef, useState } from 'react'
import { Icon } from '../components/Icon'
import { flagSvg } from '../flags'
import { useI18n } from '../i18n'
import { playTune, type TunePlayback } from '../sound'
import { TUNES } from '../tunes'
import type { L } from '../types'

/* ---------- Flag: starts zoomed into a corner, pulls back over time ---------- */
export function FlagView({ code, full }: { code: string; full: boolean }) {
  const { t } = useI18n()
  const [reveal, setReveal] = useState(false)
  // Zoom origin: a random spot, stable for this flag.
  const origin = useMemo(() => `${20 + Math.random() * 60}% ${20 + Math.random() * 60}%`, [])
  const svg = flagSvg(code)
  const done = full || reveal
  return (
    <div className="flag">
      <div className={`flag__frame ${done ? 'is-full' : ''}`}>
        <div className="flag__art" style={{ transformOrigin: origin }} dangerouslySetInnerHTML={{ __html: svg ?? '' }} />
      </div>
      {!done && (
        <button className="btn btn--link" onClick={() => setReveal(true)}>
          <Icon name="eye" size={18} />
          {t('showFlag')}
        </button>
      )}
    </div>
  )
}

/* ---------- Emoji rebus: each symbol drops in ---------- */
export function EmojiView({ emoji }: { emoji: string }) {
  const parts = useMemo(() => {
    const Seg = (Intl as unknown as { Segmenter?: typeof Intl.Segmenter }).Segmenter
    return Seg ? [...new Seg(undefined, { granularity: 'grapheme' }).segment(emoji)].map((s) => s.segment) : [...emoji]
  }, [emoji])
  return (
    <p className="emoji" dir="ltr" aria-label={emoji}>
      {parts.map((p, i) => (
        <span key={i} style={{ animationDelay: `${i * 140}ms` }} className={p.trim() ? '' : 'emoji__gap'}>
          {p}
        </span>
      ))}
    </p>
  )
}

/* ---------- Tune: synthesized melody with a live equalizer ---------- */
export function TuneView({ tuneId }: { tuneId: string }) {
  const { t } = useI18n()
  const tune = TUNES[tuneId]
  const [playing, setPlaying] = useState<'snip' | 'full' | null>(null)
  const pb = useRef<TunePlayback | null>(null)
  const bars = useRef<HTMLDivElement>(null)

  const stop = () => {
    pb.current?.stop()
    pb.current = null
    setPlaying(null)
  }

  const play = (mode: 'snip' | 'full') => {
    stop()
    pb.current = playTune(tune, mode === 'snip' ? 3 : Infinity, () => setPlaying(null))
    if (pb.current) setPlaying(mode)
  }

  useEffect(() => () => pb.current?.stop(), [])

  // Drive the bars from the analyser while playing.
  useEffect(() => {
    if (!playing || !pb.current) return
    const an = pb.current.analyser
    const data = new Uint8Array(an.frequencyBinCount)
    let raf = 0
    const loop = () => {
      an.getByteFrequencyData(data)
      const els = bars.current?.children
      if (els) for (let i = 0; i < els.length; i++) (els[i] as HTMLElement).style.transform = `scaleY(${0.08 + (data[i + 2] / 255) * 0.92})`
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      const els = bars.current?.children
      if (els) for (const el of els) (el as HTMLElement).style.transform = ''
    }
  }, [playing])

  if (!tune) return null
  return (
    <div className={`tune ${playing ? 'is-playing' : ''}`}>
      <button className="tune__disc" onClick={() => (playing ? stop() : play('snip'))} aria-label={playing ? t('stop') : t('playSnippet')}>
        <Icon name={playing ? 'pause' : 'play'} size={44} />
      </button>
      <div className="tune__bars" ref={bars} aria-hidden="true">
        {Array.from({ length: 16 }, (_, i) => (
          <span key={i} />
        ))}
      </div>
      <div className="row tune__btns">
        <button className="btn btn--ghost" onClick={() => play('snip')}>
          {t('playSnippet')}
        </button>
        <button className="btn btn--ghost" onClick={() => play('full')}>
          <Icon name="music" size={18} />
          {t('playFull')}
        </button>
      </div>
    </div>
  )
}

/* ---------- Clues: revealed one at a time ---------- */
export function CluesView({ clues, all }: { clues: L[]; all: boolean }) {
  const { t, pick } = useI18n()
  const [shown, setShown] = useState(1)
  const n = all ? clues.length : shown
  return (
    <div className="clues">
      <ol>
        {clues.slice(0, n).map((c, i) => (
          <li key={i}>
            <span className="clues__n">{t('clueN', { n: i + 1 })}</span>
            {pick(c)}
          </li>
        ))}
      </ol>
      {n < clues.length && (
        <button className="btn btn--ghost" onClick={() => setShown(n + 1)}>
          {t('nextClue')}
        </button>
      )}
    </div>
  )
}

/* ---------- Order: shuffled cards; the answer shows the right order ---------- */
export function OrderView({ items, revealed }: { items: L[]; revealed: boolean }) {
  const { pick, num, t } = useI18n()
  const shuffled = useMemo(() => {
    const idx = items.map((_, i) => i)
    // Make sure the shown order is never already correct.
    do idx.sort(() => Math.random() - 0.5)
    while (idx.every((v, i) => v === i) && items.length > 1)
    return idx
  }, [items])
  return (
    <div className="order">
      <ol className={revealed ? 'is-revealed' : ''}>
        {(revealed ? items.map((_, i) => i) : shuffled).map((i, pos) => (
          <li key={i} style={{ animationDelay: `${pos * 90}ms` }}>
            {revealed && <span className="order__n">{num(pos + 1)}</span>}
            {pick(items[i])}
          </li>
        ))}
      </ol>
      {!revealed && <p className="muted order__hint">{t('orderHint')}</p>}
    </div>
  )
}

/* ---------- Multiple choice ---------- */
const LETTERS = { ar: ['أ', 'ب', 'ج', 'د'], en: ['A', 'B', 'C', 'D'] }
export function ChoiceView({ options, answer, revealed }: { options: L[]; answer: L; revealed: boolean }) {
  const { pick, lang } = useI18n()
  return (
    <ul className={`choices ${revealed ? 'is-revealed' : ''}`}>
      {options.map((o, i) => (
        <li key={i} className={revealed && o.en === answer.en ? 'is-right' : ''} style={{ animationDelay: `${i * 80}ms` }}>
          <span className="choices__l">{LETTERS[lang][i]}</span>
          {pick(o)}
        </li>
      ))}
    </ul>
  )
}

/* ---------- Performer: press and hold to see the secret ---------- */
export function Peek({ secret, taboo, label }: { secret: L; taboo?: L[]; label: string }) {
  const { t, pick } = useI18n()
  const [open, setOpen] = useState(false)
  const show = () => setOpen(true)
  const hide = () => setOpen(false)
  return (
    <div className={`peek ${open ? 'is-open' : ''}`}>
      <button
        className="peek__btn"
        onPointerDown={show}
        onPointerUp={hide}
        onPointerLeave={hide}
        onPointerCancel={hide}
        onKeyDown={(e) => (e.key === ' ' || e.key === 'Enter') && show()}
        onKeyUp={hide}
        onContextMenu={(e) => e.preventDefault()}
        aria-label={label}
      >
        {open ? (
          <>
            <span className="peek__secret" dir="auto">
              {pick(secret)}
            </span>
            {taboo && (
              <span className="peek__taboo">
                <small>{t('bannedWords')}</small>
                {taboo.map((w) => (
                  <s key={w.en}>{pick(w)}</s>
                ))}
              </span>
            )}
          </>
        ) : (
          <>
            <Icon name="eye" size={32} />
            <span>{label}</span>
          </>
        )}
      </button>
    </div>
  )
}

/* ---------- Drawing pad ---------- */
const INKS = ['#12133a', '#e2493b', '#22b3a6', '#eba53a']
export function DrawPad() {
  const { t } = useI18n()
  const ref = useRef<HTMLCanvasElement>(null)
  const [ink, setInk] = useState(INKS[0])
  const last = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => {
    const c = ref.current
    if (!c) return
    const fit = () => {
      const r = c.getBoundingClientRect()
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      if (c.width === Math.round(r.width * dpr)) return
      c.width = Math.round(r.width * dpr)
      c.height = Math.round(r.height * dpr)
      const ctx = c.getContext('2d')!
      ctx.scale(dpr, dpr)
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(c)
    return () => ro.disconnect()
  }, [])

  const pos = (e: React.PointerEvent) => {
    const r = ref.current!.getBoundingClientRect()
    return { x: e.clientX - r.left, y: e.clientY - r.top }
  }
  const line = (a: { x: number; y: number }, b: { x: number; y: number }) => {
    const ctx = ref.current!.getContext('2d')!
    ctx.strokeStyle = ink
    ctx.lineWidth = 5
    ctx.beginPath()
    ctx.moveTo(a.x, a.y)
    ctx.lineTo(b.x, b.y)
    ctx.stroke()
  }

  return (
    <div className="draw">
      <canvas
        ref={ref}
        className="draw__pad"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId)
          last.current = pos(e)
          line(last.current, { x: last.current.x + 0.1, y: last.current.y })
        }}
        onPointerMove={(e) => {
          if (!last.current) return
          const p = pos(e)
          line(last.current, p)
          last.current = p
        }}
        onPointerUp={() => (last.current = null)}
        onPointerCancel={() => (last.current = null)}
      />
      <div className="draw__tools">
        {INKS.map((c) => (
          <button key={c} className={`draw__ink ${c === ink ? 'is-on' : ''}`} style={{ background: c }} onClick={() => setInk(c)} aria-label={c} aria-pressed={c === ink} />
        ))}
        <button
          className="iconbtn"
          onClick={() => {
            const c = ref.current!
            c.getContext('2d')!.clearRect(0, 0, c.width, c.height)
          }}
          aria-label={t('clearCanvas')}
        >
          <Icon name="eraser" />
        </button>
      </div>
    </div>
  )
}
