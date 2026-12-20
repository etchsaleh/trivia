import { FLAGS } from '../art/flags'
import { POSTERS } from '../art/posters'
import { SHAPES } from '../art/shapes'
import type { Art, Mask } from '../types'

/** Width / height of each art type. */
function aspect(art: Art): number {
  if ('flag' in art) return 4 / 3
  if ('poster' in art) return 2 / 3
  if ('shape' in art) {
    const s = SHAPES[art.shape]
    return s ? Math.max(0.5, Math.min(2, s.box[2] / s.box[3])) : 1
  }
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
  return <img className="art art--img" src={art.src} alt="" draggable={false} />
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
    <div className={`picture ${revealed ? 'is-revealed' : ''} ${'shape' in art ? 'picture--shape' : ''}`} style={{ aspectRatio: String(ratio), '--ar': ratio } as React.CSSProperties}>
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
