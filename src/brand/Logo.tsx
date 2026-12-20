import { useId } from 'react'
import { BRAND } from './brand'
import { LOGO } from './logo'

/**
 * The game title: the Arabic name as a 3D marquee. One dark rim around the
 * whole word, a diagonal extrusion, a bevelled glossy face, the dots of ة as
 * gems, and a light glint that sweeps across now and then.
 * Colours come from BRAND.logoColors; outlines from scripts/gen-logo.mjs.
 */

const STEPS = 12
const SPARKLE = 'M0-1C.1-.1.1-.1 1 0 .1.1.1.1 0 1-.1.1-.1.1-1 0-.1-.1-.1-.1 0-1Z'

export function Logo({ className = '' }: { className?: string }) {
  const id = 'logo' + useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const c = BRAND.logoColors
  const [x0, y0, x1, y1] = LOGO.ar.box
  const W = x1 - x0
  const H = y1 - y0
  const depth = { x: H * 0.035, y: H * 0.13 }
  const rim = H * 0.085
  const motion = typeof matchMedia === 'undefined' || !matchMedia('(prefers-reduced-motion: reduce)').matches
  const hasDots = !!LOGO.ar.dots

  const steps = Array.from({ length: STEPS + 1 }, (_, i) => i)
  const off = (i: number) => `translate(${((i * depth.x) / STEPS).toFixed(1)} ${((i * depth.y) / STEPS).toFixed(1)})`

  const pad = rim + H * 0.1
  const vb = [x0 - pad, y0 - pad, W + pad * 2 + depth.x, H + pad * 2 + depth.y + H * 0.05]

  const solid = (fillWord: string, fillDots: string) => (
    <>
      <use href={`#${id}-w`} fill={fillWord} />
      {hasDots && <use href={`#${id}-d`} fill={fillDots} />}
    </>
  )

  return (
    <svg className={`logo ${className}`} viewBox={vb.map((v) => v.toFixed(1)).join(' ')} role="img" aria-label={`${BRAND.name.ar} · ${BRAND.name.en}`}>
      <defs>
        <path id={`${id}-w`} d={LOGO.ar.d} />
        {hasDots && <path id={`${id}-d`} d={LOGO.ar.dots} />}
        <linearGradient id={`${id}-face`} x1="0" y1={y0} x2="0" y2={y1} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={c.face[0]} />
          <stop offset="0.45" stopColor={c.face[1]} />
          <stop offset="1" stopColor={c.face[2]} />
        </linearGradient>
        <linearGradient id={`${id}-side`} x1="0" y1={y0} x2="0" y2={y1 + depth.y} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={c.side[0]} />
          <stop offset="1" stopColor={c.side[1]} />
        </linearGradient>
        <linearGradient id={`${id}-gem`} x1="0" y1={y0} x2="0" y2={y0 + H * 0.4} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={c.gem[0]} />
          <stop offset="0.45" stopColor={c.gem[1]} />
          <stop offset="1" stopColor={c.gem[2]} />
        </linearGradient>
        <linearGradient id={`${id}-glint`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.8" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`${id}-clip`}>
          <use href={`#${id}-w`} />
          {hasDots && <use href={`#${id}-d`} />}
        </clipPath>
        <filter id={`${id}-blur`} x="-20%" y="-100%" width="140%" height="300%">
          <feGaussianBlur stdDeviation={H * 0.04} />
        </filter>
      </defs>

      <g className="logo__title">
        <ellipse cx={(x0 + x1) / 2 + depth.x} cy={y1 + depth.y + H * 0.03} rx={W * 0.46} ry={H * 0.05} fill="#05030f" opacity="0.6" filter={`url(#${id}-blur)`} />

        {/* One rim around the whole solid */}
        <g stroke={c.rim} strokeWidth={rim} strokeLinejoin="round">
          {steps.map((i) => (
            <g key={i} transform={off(i)}>
              {solid(c.rim, c.rim)}
            </g>
          ))}
        </g>

        {/* Extrusion */}
        {steps.slice(1).map((i) => (
          <g key={i} transform={off(i)}>
            {solid(`url(#${id}-side)`, c.gemSide)}
          </g>
        ))}

        {/* Bevel light, then the face */}
        <g transform={`translate(0 ${-H * 0.014})`}>{solid(c.bevel, c.gem[0])}</g>
        <g transform={`translate(0 ${H * 0.008})`}>{solid(`url(#${id}-face)`, `url(#${id}-gem)`)}</g>

        {/* Gloss band and the sweeping glint */}
        <g clipPath={`url(#${id}-clip)`}>
          <ellipse cx={(x0 + x1) / 2} cy={y0 + H * 0.02} rx={W * 0.62} ry={H * 0.34} fill="#fff" opacity="0.25" />
          {motion && (
            <g transform="skewX(-20)">
              <rect x={x0 - W * 0.3} y={y0 - H * 0.3} width={W * 0.14} height={H * 1.8} fill={`url(#${id}-glint)`}>
                <animateTransform attributeName="transform" type="translate" values={`0 0;${W * 1.7} 0;${W * 1.7} 0`} keyTimes="0;0.22;1" dur="5.5s" begin="1.4s" repeatCount="indefinite" />
              </rect>
            </g>
          )}
        </g>

        <g className="logo__sparkles" fill={c.bevel}>
          <path d={SPARKLE} transform={`translate(${x0 + W * 0.02} ${y0 - H * 0.04}) scale(${H * 0.07})`} />
          <path d={SPARKLE} transform={`translate(${x0 + W * 0.25} ${y0 + H * 0.02}) scale(${H * 0.045})`} />
          <path d={SPARKLE} transform={`translate(${x1 - W * 0.02} ${y0 + H * 0.08}) scale(${H * 0.04})`} />
        </g>
      </g>
    </svg>
  )
}
