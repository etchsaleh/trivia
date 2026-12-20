import { useEffect, useRef, useState } from 'react'
import { BRAND } from '../brand/brand'

export const reducedMotion = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

/** A number that rolls to its new value, with a floating +/- delta. */
export function CountUp({ value, format }: { value: number; format: (n: number) => string }) {
  const [shown, setShown] = useState(value)
  const [delta, setDelta] = useState<{ v: number; key: number } | null>(null)
  const from = useRef(value)

  useEffect(() => {
    const start = from.current
    if (start === value) return
    from.current = value
    setDelta({ v: value - start, key: Date.now() })
    if (reducedMotion()) {
      setShown(value)
      return
    }
    const t0 = performance.now()
    const dur = 900
    let raf = 0
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / dur)
      const e = 1 - Math.pow(1 - p, 3)
      setShown(Math.round(start + (value - start) * e))
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [value])

  return (
    <span className="countup">
      {format(shown)}
      {delta && (
        <span key={delta.key} className={`countup__delta ${delta.v < 0 ? 'is-neg' : ''}`} aria-hidden="true">
          {delta.v > 0 ? '+' : '−'}
          {format(Math.abs(delta.v))}
        </span>
      )}
    </span>
  )
}

const CONFETTI_COLORS = [...BRAND.colors.team, BRAND.colors.accent, BRAND.colors.paper]

/**
 * Burst of Sadu-style triangles and diamonds. Fire by changing `fire`.
 * `colors` lets a team's colour lead the burst.
 */
export function Confetti({ fire, colors = CONFETTI_COLORS, amount = 140 }: { fire: number; colors?: string[]; amount?: number }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!fire || reducedMotion()) return
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    const W = (canvas.width = window.innerWidth * dpr)
    const H = (canvas.height = window.innerHeight * dpr)
    const parts = Array.from({ length: amount }, () => ({
      x: W / 2 + (Math.random() - 0.5) * W * 0.3,
      y: H * 0.55,
      vx: (Math.random() - 0.5) * 26 * dpr,
      vy: (-14 - Math.random() * 22) * dpr,
      r: (6 + Math.random() * 9) * dpr,
      a: Math.random() * Math.PI,
      va: (Math.random() - 0.5) * 0.3,
      c: colors[Math.floor(Math.random() * colors.length)],
      diamond: Math.random() < 0.35,
    }))
    let raf = 0
    const t0 = performance.now()
    const draw = (now: number) => {
      const t = now - t0
      ctx.clearRect(0, 0, W, H)
      for (const p of parts) {
        p.vy += 0.7 * dpr
        p.vx *= 0.985
        p.x += p.vx
        p.y += p.vy
        p.a += p.va
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.a)
        ctx.globalAlpha = Math.max(0, 1 - t / 2600)
        ctx.fillStyle = p.c
        ctx.beginPath()
        if (p.diamond) {
          ctx.moveTo(0, -p.r)
          ctx.lineTo(p.r * 0.7, 0)
          ctx.lineTo(0, p.r)
          ctx.lineTo(-p.r * 0.7, 0)
        } else {
          ctx.moveTo(-p.r, -p.r * 0.6)
          ctx.lineTo(p.r, -p.r * 0.6)
          ctx.lineTo(0, p.r * 0.8)
        }
        ctx.closePath()
        ctx.fill()
        ctx.restore()
      }
      if (t < 2700) raf = requestAnimationFrame(draw)
      else ctx.clearRect(0, 0, W, H)
    }
    raf = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(raf)
  }, [fire, amount, colors])

  return <canvas ref={ref} className="confetti" aria-hidden="true" />
}
