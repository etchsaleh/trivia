import { useId } from 'react'

interface Props {
  /** Stripe and diamond colour. */
  a?: string
  /** Teeth colour. */
  b?: string
  /** Ground colour. */
  ground?: string
  /** Band height in px; the pattern scales with it. */
  height?: number
  /** 0..1: how much of the band is still woven (used by the timer). */
  progress?: number
  className?: string
}

/**
 * A strip of Sadu-style weaving: facing rows of teeth with a diamond
 * between them, edged by solid stripes. Drawn as an SVG pattern so it
 * stays crisp at any size.
 */
export function SaduBand({
  a = 'var(--madder)',
  b = 'var(--ink)',
  ground = 'var(--wool)',
  height = 20,
  progress,
  className = '',
}: Props) {
  const id = useId().replace(/:/g, '')
  const s = height / 20
  const style =
    progress === undefined
      ? undefined
      : ({ ['--p' as string]: `${Math.max(0, Math.min(1, progress)) * 100}%` } as React.CSSProperties)
  return (
    <svg
      className={`sadu ${progress !== undefined ? 'sadu--progress' : ''} ${className}`}
      width="100%"
      height={height}
      aria-hidden="true"
      style={style}
    >
      <defs>
        <pattern id={id} width={20 * s} height={20 * s} patternUnits="userSpaceOnUse">
          <g transform={`scale(${s})`}>
            <rect width="20" height="20" fill={ground} />
            <rect width="20" height="2.4" fill={a} />
            <rect y="17.6" width="20" height="2.4" fill={a} />
            <path d="M0 3.6h10L5 9.2zM10 3.6h10l-5 5.6zM0 16.4h10L5 10.8zM10 16.4h10l-5-5.6z" fill={b} />
            <path d="M10 7.2 12.8 10 10 12.8 7.2 10z" fill={a} />
            <rect x="19.2" y="9.2" width="1.6" height="1.6" fill={a} />
            <rect x="-0.8" y="9.2" width="1.6" height="1.6" fill={a} />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}
