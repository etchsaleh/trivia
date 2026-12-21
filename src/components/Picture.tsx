import { FLAGS } from '../art/flags'
import { LANDMARKS } from '../art/landmarks'
import { MAPS } from '../art/maps'
import { POSTERS } from '../art/posters'
import { SHAPES } from '../art/shapes'
import type { Art, Mask } from '../types'

/** Width / height of each art type. */
function aspect(art: Art): number {
  if ('flag' in art) return 4 / 3
  if ('poster' in art) return 2 / 3
  if ('landmark' in art) return 4 / 3
  if ('map' in art) {
    const m = MAPS[art.map]
    return m ? m.w / m.h : 1
  }
  if ('shape' in art) {
    const s = SHAPES[art.shape]
    return s ? Math.max(0.5, Math.min(2, s.box[2] / s.box[3])) : 1
  }
  if ('src' in art && art.ratio) return art.ratio
  return 4 / 3
}

function ArtView({ art }: { art: Art }) {
  if ('flag' in art) return <div className="art art--flag" dangerouslySetInnerHTML={{ __html: FLAGS[art.flag] ?? '' }} />
  if ('poster' in art) {
    const P = POSTERS[art.poster]
    return (
      <svg className="art art--poster" viewBox="0 0 300 450" preserveAspectRatio="xMidYMid slice">
        {P && <P />}
      </svg>
    )
  }
  if ('landmark' in art) {
    const L = LANDMARKS[art.landmark]
    return (
      <svg className="art art--landmark" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
        {L && <L />}
      </svg>
    )
  }
  if ('map' in art) return <MapView art={art} />
  if ('shape' in art) {
    const s = SHAPES[art.shape]
    if (!s) return null
    const [x, y, w, h] = s.box
    const pad = Math.max(w, h) * 0.06
    return (
      <svg className="art art--shape" viewBox={`${x - pad} ${y - pad} ${w + pad * 2} ${h + pad * 2}`}>
        <path d={s.d} />
      </svg>
    )
  }
  return <img className={`art art--img ${art.contain ? 'art--contain' : ''}`} src={art.src} alt="" draggable={false} />
}

/** A regional map: every country drawn, one highlighted, or a pin at [lon, lat]. */
function MapView({ art }: { art: { map: string; hi?: string; dot?: [number, number] } }) {
  const m = MAPS[art.map]
  if (!m) return null
  let dot: [number, number] | null = null
  if (art.dot) {
    const [lon, lat] = art.dot.map((v) => (v * Math.PI) / 180)
    dot = [m.tx + m.k * lon, m.ty - m.k * Math.log(Math.tan(Math.PI / 4 + lat / 2))]
  }
  return (
    <svg className="art art--map" viewBox={`0 0 ${m.w} ${m.h}`}>
      <rect width={m.w} height={m.h} className="map__sea" />
      {Object.entries(m.countries).map(([name, d]) => (
        <path key={name} d={d} className={name === art.hi ? 'map__land is-hi' : 'map__land'} />
      ))}
      {dot && (
        <g className="map__dot" transform={`translate(${dot[0].toFixed(1)} ${dot[1].toFixed(1)})`}>
          <circle r="22" className="map__pulse" />
          <circle r="10" />
        </g>
      )}
    </svg>
  )
}

/**
 * A picture with an optional mask. Before the answer only the masked part
 * shows; `revealed` animates to the whole picture.
 */
export function Picture({ art, mask, revealed }: { art: Art; mask?: Mask; revealed: boolean }) {
  const ratio = aspect(art)
  let inner: React.CSSProperties | undefined
  if (mask && 'crop' in mask && !revealed) {
    const [x, y, size] = mask.crop
    inner = { transform: `scale(${100 / size}) translate(${-x}%, ${-y}%)` }
  }
  return (
    <div className={`picture ${revealed ? 'is-revealed' : ''} ${'shape' in art ? 'picture--shape' : ''} ${mask && 'mono' in mask && !revealed ? 'is-mono' : ''}`} style={{ aspectRatio: String(ratio), '--ar': ratio } as React.CSSProperties}>
      <div className="picture__inner" style={inner}>
        <ArtView art={art} />
      </div>
      {mask && 'tiles' in mask && (
        <div className="picture__tiles" style={{ gridTemplateColumns: `repeat(${mask.tiles[0]}, 1fr)`, gridTemplateRows: `repeat(${mask.tiles[1]}, 1fr)` }} aria-hidden="true">
          {Array.from({ length: mask.tiles[0] * mask.tiles[1] }, (_, i) => (
            <span key={i} className={mask.show.includes(i) || revealed ? 'is-open' : ''} style={{ transitionDelay: revealed ? `${(i % 7) * 60 + Math.floor(i / 7) * 40}ms` : undefined }} />
          ))}
        </div>
      )}
    </div>
  )
}
