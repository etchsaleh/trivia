import { useId } from 'react'
import { BRAND } from '../brand/brand'

interface Props {
  /** Main pattern colour. */
  a?: string
  /** Second pattern colour. */
  b?: string
  /** Ground colour. */
  ground?: string
  /** Band height in px; the pattern scales with it. */
  height?: number
  /** 0..1: how much of the band is still showing (used by timers). */
  progress?: number
  className?: string
}

/** One tile of each pattern, drawn in a 20×20 box. */
const PATTERNS: Record<typeof BRAND.pattern, (a: string, b: string, ground: string) => React.ReactNode> = {
  // Sadu weaving: facing rows of teeth with a diamond between them.
  sadu: (a, b, ground) => (
    <>
      <rect width="20" height="20" fill={ground} />
      <rect width="20" height="2.4" fill={a} />
      <rect y="17.6" width="20" height="2.4" fill={a} />
      <path d="M0 3.6h10L5 9.2zM10 3.6h10l-5 5.6zM0 16.4h10L5 10.8zM10 16.4h10l-5-5.6z" fill={b} />
      <path d="M10 7.2 12.8 10 10 12.8 7.2 10z" fill={a} />
      <rect x="19.2" y="9.2" width="1.6" height="1.6" fill={a} />
      <rect x="-0.8" y="9.2" width="1.6" height="1.6" fill={a} />
    </>
  ),
  stripes: (a, b, ground) => (
    <>
      <rect width="20" height="20" fill={ground} />
      <path d="M0 20 10 0h5L5 20z" fill={a} />
      <path d="M10 20 20 0v5l-7.5 15z" fill={b} />
    </>
  ),
  dots: (a, b, ground) => (
    <>
      <rect width="20" height="20" fill={ground} />
      <circle cx="5" cy="10" r="3.5" fill={a} />
      <circle cx="15" cy="10" r="2" fill={b} />
    </>
  ),
}

/** The brand's decorative band (see BRAND.pattern). Drawn as an SVG pattern so it stays crisp. */
export function Band({ a = 'var(--team-1)', b = 'var(--ink)', ground = 'var(--paper)', height = 20, progress, className = '' }: Props) {
  const id = useId().replace(/:/g, '')
  const s = height / 20
  // A timer band shrinks by drawing less of the pattern (an attribute change, which every browser
  // repaints; iOS Safari doesn't repaint a CSS clip-path driven by a custom property). It empties
  // toward the start of the reading direction.
  const pct = progress === undefined ? 100 : Math.max(0, Math.min(1, progress)) * 100
  const rtl = typeof document !== 'undefined' && document.documentElement.dir === 'rtl'
  return (
    <svg className={`band ${className}`} width="100%" height={height} aria-hidden="true">
      <defs>
        <pattern id={id} width={20 * s} height={20 * s} patternUnits="userSpaceOnUse">
          <g transform={`scale(${s})`}>{PATTERNS[BRAND.pattern](a, b, ground)}</g>
        </pattern>
      </defs>
      <rect x={rtl ? `${100 - pct}%` : 0} width={`${pct}%`} height="100%" fill={`url(#${id})`} />
    </svg>
  )
}
