/**
 * Original minimalist "posters": simple shapes that hint at a film without
 * copying any real artwork, logo or title. All drawn in a 300×450 box.
 */
import type { ReactElement } from 'react'

/** Deterministic pseudo-random numbers, so posters look the same every time. */
function rng(seed: number) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646
}

function Matrix() {
  const r = rng(7)
  const glyphs = 'ﾊﾐﾋｰｳｼﾅﾓﾆｻﾜﾂｵﾘｱﾎﾃﾏｹﾒｴｶｷﾑﾕﾗｾﾈｽﾀﾇﾍ012345789Z'
  const cols = Array.from({ length: 15 }, (_, i) => {
    const len = 6 + Math.floor(r() * 14)
    const start = Math.floor(r() * 10)
    return (
      <text key={i} x={10 + i * 19.5} fontFamily="monospace" fontSize="17" fill="#36e26b">
        {Array.from({ length: len }, (_, j) => (
          <tspan key={j} x={10 + i * 19.5} y={(start + j) * 20} opacity={(j + 1) / len}>
            {glyphs[Math.floor(r() * glyphs.length)]}
          </tspan>
        ))}
      </text>
    )
  })
  return (
    <>
      <rect width="300" height="450" fill="#020a04" />
      {cols}
      <g transform="translate(150 380)">
        <g transform="rotate(-25) translate(-62 0)">
          <rect x="-26" y="-12" width="52" height="24" rx="12" fill="#d8262d" />
          <rect x="-26" y="-12" width="26" height="24" rx="12" fill="#ff4f56" />
        </g>
        <g transform="rotate(25) translate(62 0)">
          <rect x="-26" y="-12" width="52" height="24" rx="12" fill="#2251d6" />
          <rect x="0" y="-12" width="26" height="24" rx="12" fill="#4b7bff" />
        </g>
      </g>
    </>
  )
}

export const POSTERS: Record<string, () => ReactElement> = {
  // A fin cutting the surface.
  jaws: () => (
    <>
      <defs>
        <linearGradient id="jw" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2c48d" />
          <stop offset=".52" stopColor="#e98a5b" />
          <stop offset=".52" stopColor="#1d5f86" />
          <stop offset="1" stopColor="#06203a" />
        </linearGradient>
      </defs>
      <rect width="300" height="450" fill="url(#jw)" />
      <circle cx="210" cy="150" r="40" fill="#fff3d6" opacity=".85" />
      <path d="M118 236c18-40 40-70 72-92-6 34-4 62 10 92z" fill="#2b3a46" />
      <path d="M40 240q20-8 40 0t40 0 40 0 40 0 40 0 40 0" stroke="#bfe6f3" strokeWidth="3" fill="none" opacity=".8" />
      <path d="M90 300q140 40 150 110-60-30-150-40-40-30 0-70z" fill="#041626" opacity=".55" />
    </>
  ),
  // Round glasses and a lightning bolt.
  glasses: () => (
    <>
      <rect width="300" height="450" fill="#5c1717" />
      <path d="M154 70l-40 82h30l-22 70 60-98h-32l24-54z" fill="#f2c14e" />
      <g fill="none" stroke="#1c1c1c" strokeWidth="9">
        <circle cx="102" cy="300" r="44" />
        <circle cx="198" cy="300" r="44" />
        <path d="M146 296q4-14 8 0M58 290 22 278M242 290l36-12" />
      </g>
      <circle cx="102" cy="300" r="39" fill="#ffffff" opacity=".07" />
      <circle cx="198" cy="300" r="39" fill="#ffffff" opacity=".07" />
    </>
  ),
  // A small house lifted by balloons.
  balloons: () => {
    const r = rng(3)
    const colors = ['#ef476f', '#ffd166', '#06d6a0', '#118ab2', '#f78c6b', '#c77dff', '#ff9f1c']
    const balls = Array.from({ length: 34 }, () => ({ x: 150 + (r() - 0.5) * 170, y: 120 + (r() - 0.5) * 140, c: colors[Math.floor(r() * colors.length)], s: 16 + r() * 10 }))
    return (
      <>
        <rect width="300" height="450" fill="#9fd8f0" />
        <ellipse cx="70" cy="380" rx="70" ry="16" fill="#fff" opacity=".7" />
        <ellipse cx="240" cy="70" rx="50" ry="12" fill="#fff" opacity=".7" />
        <g stroke="#fff" strokeWidth="1" opacity=".8">
          {balls.map((b, i) => (
            <line key={i} x1={b.x} y1={b.y + b.s} x2="150" y2="300" />
          ))}
        </g>
        {balls.map((b, i) => (
          <ellipse key={i} cx={b.x} cy={b.y} rx={b.s} ry={b.s * 1.15} fill={b.c} />
        ))}
        <path d="M118 300h64v46h-64z" fill="#f4e1c1" />
        <path d="M110 302l40-34 40 34z" fill="#8a5a44" />
        <rect x="142" y="318" width="16" height="28" fill="#6b4ca5" />
        <rect x="124" y="310" width="12" height="12" fill="#9fd8f0" />
      </>
    )
  },
  matrix: Matrix,
  // A spinning top on a table.
  top: () => (
    <>
      <rect width="300" height="450" fill="#2d3440" />
      <rect y="320" width="300" height="130" fill="#5a3d2b" />
      <rect y="320" width="300" height="6" fill="#7a553c" />
      <g transform="rotate(8 150 260)">
        <rect x="146" y="150" width="8" height="40" rx="3" fill="#c9cfd6" />
        <path d="M100 196q50-26 100 0l-50 120z" fill="#aeb6bf" />
        <path d="M100 196q50-26 100 0q-50 14-100 0z" fill="#e3e7eb" />
      </g>
      <g fill="none" stroke="#e3e7eb" strokeWidth="2" opacity=".5">
        <path d="M70 230q80 34 160 0" />
        <path d="M84 256q66 26 132 0" />
      </g>
      <ellipse cx="160" cy="322" rx="30" ry="5" fill="#000" opacity=".3" />
    </>
  ),
  // A ship's bow rising, an iceberg, a cold night.
  ship: () => {
    const r = rng(11)
    return (
      <>
        <rect width="300" height="450" fill="#0b1630" />
        {Array.from({ length: 40 }, (_, i) => (
          <circle key={i} cx={r() * 300} cy={r() * 230} r={r() * 1.4 + 0.3} fill="#fff" opacity={r() * 0.8 + 0.2} />
        ))}
        <path d="M0 300l70-110 60 110z" fill="#dbe9f5" />
        <path d="M70 190l20 40-20 70z" fill="#a9c3dc" />
        <rect y="300" width="300" height="150" fill="#06101f" />
        <g transform="rotate(-24 230 330)">
          <path d="M120 300h190v40H150z" fill="#111" />
          <rect x="190" y="270" width="18" height="30" fill="#d38b2c" />
          <rect x="230" y="270" width="18" height="30" fill="#d38b2c" />
          <rect x="190" y="270" width="18" height="7" fill="#111" />
          <rect x="230" y="270" width="18" height="7" fill="#111" />
          <g fill="#f8d77a">
            {[160, 180, 200, 220, 240, 260, 280].map((x) => (
              <circle key={x} cx={x} cy="318" r="2.4" />
            ))}
          </g>
        </g>
      </>
    )
  },
  // Two fire trails on a road, and a speed.
  fire: () => (
    <>
      <rect width="300" height="450" fill="#140d1f" />
      <rect y="0" width="300" height="190" fill="#2b1d4a" />
      <path d="M0 190h300v260H0z" fill="#1d1b22" />
      <path d="M118 190 40 450h32l60-260zM182 190l78 260h-32l-60-260z" fill="#ff7a1a" />
      <path d="M122 190 56 450h10l60-260zM178 190l66 260h-10l-60-260z" fill="#ffd34d" />
      <text x="150" y="130" textAnchor="middle" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="92" fill="#ff7a1a" opacity=".95">
        88
      </text>
    </>
  ),
  // A glowing ring around darkness, and a tiny craft.
  ring: () => (
    <>
      <rect width="300" height="450" fill="#000" />
      <defs>
        <radialGradient id="gl">
          <stop offset=".55" stopColor="#000" />
          <stop offset=".62" stopColor="#ffd9a0" />
          <stop offset=".75" stopColor="#ff8a2a" stopOpacity=".6" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="150" cy="200" r="130" fill="url(#gl)" />
      <ellipse cx="150" cy="205" rx="150" ry="16" fill="#ffcf8a" opacity=".85" />
      <circle cx="150" cy="200" r="72" fill="#000" />
      <path d="M78 202q72-10 144 0" stroke="#ffe7c2" strokeWidth="5" fill="none" />
      <g transform="translate(70 380)">
        <rect x="-8" y="-3" width="16" height="6" fill="#ccc" />
        <rect x="-22" y="-1" width="14" height="2" fill="#888" />
        <rect x="8" y="-1" width="14" height="2" fill="#888" />
      </g>
    </>
  ),
  // A lifeboat on a vast ocean, with a striped tail hanging over the side.
  boat: () => (
    <>
      <rect width="300" height="450" fill="#0f3f63" />
      <rect width="300" height="200" fill="#123a66" />
      <circle cx="210" cy="90" r="46" fill="#f8f1d8" />
      <path d="M0 200q30-6 60 0t60 0 60 0 60 0 60 0v250H0z" fill="#0b4d74" />
      <path d="M90 250h120l-16 30h-88z" fill="#e8742c" />
      <rect x="96" y="244" width="108" height="8" fill="#f4a24c" />
      <path d="M190 254q20 6 14 32-4 18 8 24" stroke="#f08a24" strokeWidth="9" fill="none" strokeLinecap="round" />
      <path d="M195 262l9 2M200 276l9 0M201 290l9-2" stroke="#1a1a1a" strokeWidth="3" />
      <path d="M60 330q90 20 180 0" stroke="#fff" opacity=".15" strokeWidth="3" fill="none" />
    </>
  ),
  // A red balloon floating by a storm drain.
  drain: () => (
    <>
      <rect width="300" height="450" fill="#d9d9d9" />
      <rect y="300" width="300" height="150" fill="#7d7d7d" />
      <rect x="0" y="296" width="300" height="8" fill="#5c5c5c" />
      <path d="M90 304h120v30H90z" fill="#111" />
      <g stroke="#555" strokeWidth="4">
        {[105, 125, 145, 165, 185].map((x) => (
          <line key={x} x1={x} y1="306" x2={x} y2="332" />
        ))}
      </g>
      <path d="M150 300q-6-60 4-140" stroke="#444" strokeWidth="1.5" fill="none" />
      <ellipse cx="156" cy="132" rx="36" ry="42" fill="#d0141b" />
      <path d="M150 174l6 8 6-8z" fill="#a90f15" />
      <ellipse cx="142" cy="116" rx="8" ry="12" fill="#fff" opacity=".35" />
      <path d="M0 360q150 10 300 0" stroke="#fff" opacity=".2" strokeWidth="2" />
    </>
  ),
}
