import type { ReactElement, ReactNode } from 'react'

/*
 * Original silhouettes of famous landmarks (400×300). Drawn from scratch, no
 * photos traced. Only buildings old enough to raise no rights questions.
 * Each sits on the same dusk scene so they read as one family.
 */

const INK = '#15112b'
const GLOW = 'rgb(255 255 255 / 0.13)'
const GROUND = 262

function Scene({ id, sky, sun, children }: { id: string; sky: [string, string, string]; sun: [number, number, number]; children: ReactNode }) {
  return (
    <>
      <defs>
        <linearGradient id={`sky-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={sky[0]} />
          <stop offset="0.6" stopColor={sky[1]} />
          <stop offset="1" stopColor={sky[2]} />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#sky-${id})`} />
      <circle cx={sun[0]} cy={sun[1]} r={sun[2]} fill="#ffe3a3" opacity="0.85" />
      <rect y={GROUND} width="400" height={300 - GROUND} fill={INK} />
      <g fill={INK}>{children}</g>
    </>
  )
}

const DUSK: [string, string, string] = ['#3b2a6b', '#d9637a', '#f6b26b']
const GOLD: [string, string, string] = ['#2f4b7c', '#f08a5d', '#f9d56e']
const ROSE: [string, string, string] = ['#24395c', '#b85c8a', '#f3a7a0']
const TEAL: [string, string, string] = ['#1c3c5a', '#3f8f9a', '#e9c46a']

/** A row of arches (lighter cut-outs) between x0 and x1. */
function arches(x0: number, x1: number, base: number, h: number, w: number, gap: number) {
  const out: ReactElement[] = []
  for (let x = x0; x + w <= x1; x += w + gap) {
    out.push(<path key={`${x}-${base}`} d={`M${x} ${base}V${base - h + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${base}Z`} fill={GLOW} />)
  }
  return out
}

/** Stepped triangular battlements along a top edge. */
function battlements(x0: number, x1: number, y: number, size = 8) {
  let d = `M${x0} ${y}`
  for (let x = x0; x + size <= x1; x += size) d += `l${size / 2} ${-size}l${size / 2} ${size}`
  return <path d={d + 'Z'} />
}

/** An onion dome sitting on y = base. */
const onion = (cx: number, base: number, w: number, h: number) =>
  `M${cx - w * 0.5} ${base}C${cx - w * 0.75} ${base - h * 0.45} ${cx - w * 0.2} ${base - h * 0.7} ${cx} ${base - h}C${cx + w * 0.2} ${base - h * 0.7} ${cx + w * 0.75} ${base - h * 0.45} ${cx + w * 0.5} ${base}Z`

/** Moai in profile, facing right. */
function moai(x: number, H: number, base: number) {
  const p = (dx: number, dy: number) => `${(x + dx * H).toFixed(1)} ${(base - dy * H).toFixed(1)}`
  return `M${p(0, 0)}L${p(0, 0.55)}L${p(0.02, 0.95)}Q${p(0.05, 1)} ${p(0.2, 1)}L${p(0.36, 0.98)}L${p(0.38, 0.8)}L${p(0.33, 0.78)}L${p(0.43, 0.6)}L${p(0.34, 0.58)}L${p(0.36, 0.5)}L${p(0.32, 0.48)}L${p(0.34, 0.4)}L${p(0.3, 0.36)}L${p(0.36, 0.2)}L${p(0.4, 0)}Z`
}

/** Angkor-style corncob tower. */
const prasat = (cx: number, top: number, w: number, base: number) =>
  `M${cx - w / 2} ${base}V${top + w}C${cx - w / 2} ${top + w * 0.5} ${cx - w / 4} ${top + w * 0.15} ${cx} ${top}C${cx + w / 4} ${top + w * 0.15} ${cx + w / 2} ${top + w * 0.5} ${cx + w / 2} ${top + w}V${base}Z`

export const LANDMARKS: Record<string, () => ReactElement> = {
  eiffel: () => (
    <Scene id="eiffel" sky={DUSK} sun={[300, 200, 34]}>
      <path d="M199 12h2l1 26h-4Z" />
      <path d="M196 36h8l4 50 6 50 10 46 16 40 22 40h-26Q200 200 164 262h-26l22-40 16-40 10-46 6-50Z" />
      <rect x="192" y="84" width="16" height="5" />
      <rect x="180" y="133" width="40" height="7" />
      <rect x="165" y="179" width="70" height="8" />
    </Scene>
  ),

  pisa: () => (
    <Scene id="pisa" sky={GOLD} sun={[90, 120, 30]}>
      <g transform="rotate(5 200 262)">
        <rect x="186" y="44" width="28" height="30" rx="3" />
        <rect x="176" y="70" width="48" height="192" rx="3" />
        {[96, 122, 148, 174, 200, 226].map((y) => (
          <rect key={y} x="172" y={y} width="56" height="5" />
        ))}
        {[96, 122, 148, 174, 200, 226, 252].map((y) => (
          <g key={`a${y}`}>{arches(181, 222, y - 3, 18, 7, 5)}</g>
        ))}
      </g>
      <path d="M40 262V236l30-14 30 14v26Z" />
      <path d="M300 262v-20h70v20Z" />
    </Scene>
  ),

  liberty: () => {
    const rays = [-160, -132, -106, -80, -54, -28].map((a) => {
      const r = (a * Math.PI) / 180
      const [cx, cy] = [200, 98]
      const tip = [cx + Math.cos(r) * 20, cy + Math.sin(r) * 20]
      const l = [cx + Math.cos(r - 0.25) * 8, cy + Math.sin(r - 0.25) * 8]
      const rr = [cx + Math.cos(r + 0.25) * 8, cy + Math.sin(r + 0.25) * 8]
      return `M${l.join(' ')}L${tip.join(' ')}L${rr.join(' ')}Z`
    })
    return (
      <Scene id="liberty" sky={TEAL} sun={[310, 90, 26]}>
        <path d="M110 262l40-24h100l40 24Z" />
        <path d="M168 238l4-58h56l4 58Z" />
        <rect x="164" y="173" width="72" height="8" />
        <path d="M182 174l4-46q2-18 10-24h10q8 8 9 22l3 48Z" />
        <circle cx="200" cy="98" r="9" />
        <path d={rays.join('')} />
        <path d="M188 118l-12-64h9l12 60Z" />
        <rect x="172" y="44" width="15" height="11" rx="2" />
        <ellipse cx="179.5" cy="35" rx="5" ry="9" fill="#ffcf5c" />
        <rect x="212" y="124" width="14" height="20" rx="2" transform="rotate(-14 219 134)" />
      </Scene>
    )
  },

  taj: () => (
    <Scene id="taj" sky={ROSE} sun={[200, 60, 0]}>
      <rect x="92" y="232" width="216" height="30" />
      <path d="M140 232v-72h120v72Z" />
      <path d="M186 232v-46q14-22 28 0v46Z" fill={GLOW} />
      {arches(148, 180, 228, 24, 10, 6)}
      {arches(222, 256, 228, 24, 10, 6)}
      <rect x="168" y="146" width="64" height="16" />
      <path d={onion(200, 150, 64, 78)} />
      <rect x="199" y="56" width="2" height="18" />
      <circle cx="200" cy="58" r="3" />
      <path d={onion(152, 162, 22, 26)} />
      <path d={onion(248, 162, 22, 26)} />
      {[106, 294].map((x) => (
        <g key={x}>
          <rect x={x - 4} y="124" width="8" height="108" />
          <path d={onion(x, 126, 12, 14)} />
          {[150, 180, 208].map((y) => (
            <rect key={y} x={x - 7} y={y} width="14" height="4" />
          ))}
        </g>
      ))}
    </Scene>
  ),

  bigben: () => (
    <Scene id="bigben" sky={DUSK} sun={[90, 210, 30]}>
      <rect x="176" y="96" width="40" height="166" />
      <rect x="172" y="96" width="48" height="42" />
      <circle cx="196" cy="117" r="14" fill="#f6d98b" />
      <path d="M196 117l0-9M196 117l6 4" stroke={INK} strokeWidth="2" />
      <rect x="179" y="70" width="34" height="27" />
      {arches(183, 212, 94, 18, 5, 4)}
      <path d="M174 72l22-50 22 50Z" />
      <path d="M172 74l4-16 4 16ZM212 74l4-16 4 16Z" />
      <path d="M216 262v-50h168v50Z" />
      {battlements(216, 384, 212, 7)}
      <path d="M300 214v-28h18v28Z" />
      {battlements(300, 318, 186, 6)}
      {arches(226, 296, 250, 22, 6, 6)}
      {arches(326, 380, 250, 22, 6, 6)}
    </Scene>
  ),

  colosseum: () => (
    <Scene id="colosseum" sky={GOLD} sun={[320, 70, 26]}>
      <path d="M48 262V118q80-14 170-12 50 2 84 10v26l18 4v30l16 6v80Z" />
      {arches(58, 328, 256, 34, 15, 7)}
      {arches(58, 314, 212, 30, 15, 7)}
      {arches(58, 296, 170, 26, 15, 7)}
      {Array.from({ length: 11 }, (_, i) => (
        <rect key={i} x={64 + i * 22} y="124" width="8" height="10" fill={GLOW} />
      ))}
    </Scene>
  ),

  stonehenge: () => (
    <Scene id="stonehenge" sky={ROSE} sun={[200, 168, 30]}>
      <rect x="66" y="172" width="26" height="90" rx="4" />
      <rect x="108" y="166" width="27" height="96" rx="4" />
      <rect x="60" y="153" width="80" height="16" rx="4" />
      <rect x="160" y="150" width="30" height="112" rx="4" />
      <rect x="208" y="148" width="30" height="114" rx="4" />
      <rect x="152" y="133" width="92" height="18" rx="4" />
      <rect x="262" y="176" width="24" height="86" rx="4" transform="rotate(6 274 262)" />
      <rect x="300" y="172" width="26" height="90" rx="4" />
      <rect x="338" y="180" width="24" height="82" rx="4" />
      <rect x="294" y="158" width="74" height="15" rx="4" />
      <ellipse cx="120" cy="260" rx="36" ry="7" />
    </Scene>
  ),

  basil: () => (
    <Scene id="basil" sky={TEAL} sun={[70, 80, 22]}>
      <rect x="96" y="210" width="208" height="52" />
      <rect x="186" y="118" width="28" height="144" />
      <path d="M180 122l20-88 20 88Z" />
      <path d={onion(200, 36, 10, 14)} />
      {[
        [120, 150, 28],
        [154, 128, 24],
        [246, 128, 24],
        [280, 150, 28],
      ].map(([cx, top, w]) => (
        <g key={cx}>
          <rect x={cx - w / 2} y={top + 28} width={w} height={GROUND - top - 28} />
          <rect x={cx - w / 2 - 3} y={top + 26} width={w + 6} height="5" />
          <path d={onion(cx, top + 27, w * 1.3, 40)} />
          <rect x={cx - 1} y={top - 22} width="2" height="10" />
        </g>
      ))}
      {arches(104, 300, 258, 26, 10, 8)}
    </Scene>
  ),

  angkor: () => {
    const temple = (
      <>
        <rect x="66" y="204" width="268" height="16" />
        <rect x="86" y="190" width="228" height="16" />
        <path d={prasat(200, 64, 40, 192)} />
        <path d={prasat(148, 104, 32, 192)} />
        <path d={prasat(252, 104, 32, 192)} />
        <path d={prasat(108, 134, 26, 192)} />
        <path d={prasat(292, 134, 26, 192)} />
      </>
    )
    return (
      <Scene id="angkor" sky={GOLD} sun={[200, 120, 0]}>
        {temple}
        <rect y="220" width="400" height="80" fill="#2a3b63" />
        <g transform="translate(0 440) scale(1 -1)" opacity="0.4">
          {temple}
        </g>
        <rect y="290" width="400" height="10" />
      </Scene>
    )
  },

  moai: () => (
    <Scene id="moai" sky={DUSK} sun={[330, 210, 34]}>
      <rect y="236" width="400" height="30" fill="#2b2f5c" />
      <rect x="66" y="246" width="280" height="16" />
      <path d={moai(92, 150, 248)} />
      <path d={moai(170, 172, 248)} />
      <path d={moai(258, 140, 248)} />
    </Scene>
  ),

  masmak: () => (
    <Scene id="masmak" sky={GOLD} sun={[60, 90, 24]}>
      <rect x="96" y="172" width="208" height="90" />
      {battlements(96, 304, 172)}
      <rect x="168" y="140" width="64" height="122" />
      {battlements(168, 232, 140)}
      <path d="M68 262l6-142h46l6 142Z" />
      {battlements(74, 120, 120)}
      <path d="M274 262l6-142h46l6 142Z" />
      {battlements(280, 326, 120)}
      <rect x="187" y="214" width="26" height="48" fill={GLOW} />
      {[86, 100, 292, 306].map((x) => (
        <path key={x} d={`M${x} 150l4-8 4 8Z`} fill={GLOW} />
      ))}
      {[180, 194, 208].map((x) => (
        <path key={x} d={`M${x} 166l4-8 4 8Z`} fill={GLOW} />
      ))}
    </Scene>
  ),
}
