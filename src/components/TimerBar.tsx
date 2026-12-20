import { Band } from './Band'

interface Props {
  /** 0..1: how much time is left. */
  progress: number
  /** The colour of whoever's time it is (a CSS colour or var). */
  color: string
  urgent?: boolean
}

/**
 * The countdown: a rounded track with the brand's woven band inside, toned to the team's colour.
 * It shrinks by changing the fill's width (iOS Safari repaints that reliably), and the band inside
 * keeps the track's full width so the weave stays put as it shrinks. Red and pulsing near the end.
 */
export function TimerBar({ progress, color, urgent }: Props) {
  const p = Math.max(0, Math.min(1, progress))
  return (
    <div className={`tbar ${urgent ? 'is-urgent' : ''}`} style={{ ['--tc' as string]: color }} aria-hidden="true">
      <div className="tbar__fill" style={{ width: `${p * 100}%` }}>
        <span className="tbar__weave" style={{ width: p > 0 ? `${100 / p}%` : '100%' }}>
          <Band height={22} a="var(--tc-a)" b="var(--tc-b)" ground="var(--tc-g)" />
        </span>
      </div>
    </div>
  )
}
