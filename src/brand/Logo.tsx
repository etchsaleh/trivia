import { BRAND } from './brand'
import { LOGO } from './logo'

/**
 * The wordmark: the Arabic name as the hero, a crescent moon rising behind
 * it, the two dots of ة drawn as stars, and the Latin name spaced out below
 * between two woven diamonds. Outlines come from scripts/gen-logo.mjs.
 */

const STAR = 'M0-1L.24-.32 1 0 .24.32 0 1-.24.32-1 0-.24-.32Z'
const TRACK = 300 // extra space between Latin letters, in font units
const EN_SCALE = 0.36

export function Logo({ className = '', latin = true }: { className?: string; latin?: boolean }) {
  const [ax0, ay0, ax1, ay1] = LOGO.ar.box
  const arW = ax1 - ax0
  const cx = (ax0 + ax1) / 2

  // Moon behind the start of the word (the right side: Arabic reads right to left).
  const moon = { x: ax1 - arW * 0.16, y: ay0 - 120, r: 150 }
  const top = Math.min(ay0, moon.y - moon.r) - 40

  // Latin line.
  const g = LOGO.en.glyphs
  let x = 0
  const placed = g.map((gl) => {
    const at = x - gl.x0
    x += gl.x1 - gl.x0 + TRACK
    return { d: gl.d, at }
  })
  const enW = (x - TRACK) * EN_SCALE
  const capH = -LOGO.en.box[1] * EN_SCALE
  const enBase = ay1 + 90 + capH
  const bottom = latin ? enBase + 40 : ay1 + 40
  const left = Math.min(ax0, cx - enW / 2) - 60
  const right = ax1 + 60

  const s = LOGO.ar.stars
  const stars = s
    ? [
        { x: s.x - s.w * 0.12, y: s.top - 70, r: 64, delay: 1.1 },
        { x: s.x + s.w * 0.26, y: s.top - 78, r: 58, delay: 1.3 },
      ]
    : []

  return (
    <svg className={`logo ${className}`} viewBox={`${left} ${top} ${right - left} ${bottom - top}`} role="img" aria-label={`${BRAND.name.en} · ${BRAND.name.ar}`}>
      <defs>
        <mask id="logo-crescent">
          <circle cx={moon.x} cy={moon.y} r={moon.r} fill="#fff" />
          <circle cx={moon.x + moon.r * 0.42} cy={moon.y - moon.r * 0.28} r={moon.r * 0.86} fill="#000" />
        </mask>
        <radialGradient id="logo-glow">
          <stop offset="0" stopColor="var(--accent)" stopOpacity="0.35" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g className="logo__moon">
        <circle cx={moon.x} cy={moon.y} r={moon.r * 2.1} fill="url(#logo-glow)" />
        <rect x={moon.x - moon.r} y={moon.y - moon.r} width={moon.r * 2} height={moon.r * 2} fill="var(--accent)" mask="url(#logo-crescent)" />
      </g>

      <path className="logo__ar" d={LOGO.ar.d} />

      {stars.map((st, i) => (
        <g key={i} transform={`translate(${st.x} ${st.y})`}>
          <path className="logo__star" d={STAR} transform={`scale(${st.r})`} style={{ animationDelay: `${st.delay}s, ${st.delay + 0.6}s` }} />
        </g>
      ))}
      <g transform={`translate(${moon.x - moon.r * 1.6} ${moon.y - moon.r * 0.9})`}>
        <path className="logo__star logo__star--small" d={STAR} transform="scale(26)" style={{ animationDelay: '1.5s, 2.4s' }} />
      </g>

      {latin && (
        <g className="logo__en" transform={`translate(${cx - enW / 2} ${enBase})`}>
          <g transform={`scale(${EN_SCALE})`}>
            {placed.map((p, i) => (
              <path key={i} d={p.d} transform={`translate(${p.at} 0)`} style={{ animationDelay: `${0.9 + i * 0.07}s` }} />
            ))}
          </g>
          {[-70, enW + 70].map((dx) => (
            <path key={dx} className="logo__diamond" d={`M${dx} ${-capH / 2 - 26}l26 26-26 26-26-26Z`} />
          ))}
        </g>
      )}
    </svg>
  )
}
