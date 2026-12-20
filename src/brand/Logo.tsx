import { useId } from 'react'
import { BRAND } from './brand'
import { LOGO } from './logo'

/**
 * The wordmark. The Arabic name in Ruqaa calligraphy is written in from right
 * to left like a pen stroke; the dots of ة land last, in gold; a slim crescent
 * hangs in the open sky above the sweep. The Latin name sits below, spaced,
 * between two gold hairlines. All on one centre line.
 * Outlines come from scripts/gen-logo.mjs.
 */

const TRACK = 0.42 // extra space between Latin letters, in em
const LATIN_CAP = 0.15 // Latin cap height as a share of the Arabic height

export function Logo({ className = '', latin = true }: { className?: string; latin?: boolean }) {
  const uid = 'logo' + useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const [ax0, ay0, ax1, ay1] = LOGO.ar.box
  const arW = ax1 - ax0
  const arH = ay1 - ay0
  const cx = (ax0 + ax1) / 2

  // Crescent in the empty space above the middle of the word.
  const moon = { x: ax0 + arW * 0.36, y: ay0 + arH * 0.12, r: arH * 0.15 }
  const star = { x: ax0 + arW * 0.6, y: ay0 + arH * 0.02, r: arH * 0.035 }

  // Latin line, centred on the same axis as the Arabic.
  const [, ey0] = LOGO.en.box
  const scale = (arH * LATIN_CAP) / -ey0
  const em = 1000
  let x = 0
  const placed = LOGO.en.glyphs.map((g) => {
    const at = x - g.x0
    x += g.x1 - g.x0 + TRACK * em
    return { d: g.d, at }
  })
  const enW = (x - TRACK * em) * scale
  const capH = -ey0 * scale
  const enBase = ay1 + arH * 0.2 + capH
  const rule = { len: arW * 0.16, gap: arW * 0.06 }

  const half = Math.max(cx - ax0, ax1 - cx, latin ? enW / 2 + rule.gap + rule.len : 0) + arH * 0.06
  const top = Math.min(ay0, moon.y - moon.r) - arH * 0.06
  const bottom = (latin ? enBase : ay1) + arH * 0.06

  return (
    <svg className={`logo ${className}`} viewBox={`${cx - half} ${top} ${half * 2} ${bottom - top}`} role="img" aria-label={`${BRAND.name.en} · ${BRAND.name.ar}`}>
      <defs>
        <mask id={`${uid}-pen`} maskUnits="userSpaceOnUse" x={ax0 - 40} y={ay0 - 40} width={arW + 80} height={arH + 80}>
          <rect className="logo__pen" x={ax0 - 20} y={ay0 - 20} width={arW + 40} height={arH + 40} fill="#fff" />
        </mask>
        <mask id={`${uid}-moon`} maskUnits="userSpaceOnUse" x={moon.x - moon.r - 10} y={moon.y - moon.r - 10} width={moon.r * 2 + 20} height={moon.r * 2 + 20}>
          <circle cx={moon.x} cy={moon.y} r={moon.r} fill="#fff" />
          <circle cx={moon.x + moon.r * 0.38} cy={moon.y - moon.r * 0.22} r={moon.r * 0.88} fill="#000" />
        </mask>
      </defs>

      <g className="logo__sky">
        <rect x={moon.x - moon.r} y={moon.y - moon.r} width={moon.r * 2} height={moon.r * 2} fill="var(--accent)" mask={`url(#${uid}-moon)`} />
        <path
          className="logo__star"
          transform={`translate(${star.x} ${star.y}) scale(${star.r})`}
          d="M0-1C.12-.12.12-.12 1 0 .12.12.12.12 0 1-.12.12-.12.12-1 0-.12-.12-.12-.12 0-1Z"
        />
      </g>

      <path className="logo__ar" d={LOGO.ar.d} mask={`url(#${uid}-pen)`} />
      {LOGO.ar.dots && <path className="logo__dots" d={LOGO.ar.dots} />}

      {latin && (
        <g className="logo__en">
          <g transform={`translate(${cx - enW / 2} ${enBase}) scale(${scale})`}>
            {placed.map((p, i) => (
              <path key={i} d={p.d} transform={`translate(${p.at} 0)`} />
            ))}
          </g>
          <rect className="logo__rule" x={cx - enW / 2 - rule.gap - rule.len} y={enBase - capH / 2 - 3} width={rule.len} height="6" rx="3" />
          <rect className="logo__rule" x={cx + enW / 2 + rule.gap} y={enBase - capH / 2 - 3} width={rule.len} height="6" rx="3" />
        </g>
      )}
    </svg>
  )
}
