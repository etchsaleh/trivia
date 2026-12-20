import { Band } from './Band'

interface Props {
  /** 0..1: how much time is left. */
  progress: number
  /** The colour of whoever's time it is (a CSS colour or var). */
  color: string
  urgent?: boolean
}

/**
 * The countdown: the same woven band as the home screen, in the colour of whoever's time it is.
 * The time left is the band at full strength; the time used is the same band, faded. It shrinks by
 * changing the fill's width every frame (iOS Safari repaints that reliably), and the band inside
 * keeps the track's full width so the weave stays put. Red and pulsing near the end.
 */
export function TimerBar({ progress, color, urgent }: Props) {
  const p = Math.max(0, Math.min(1, progress))
  return (
    <div className={`tbar ${urgent ? 'is-urgent' : ''}`} style={{ ['--tc' as string]: color }} aria-hidden="true">
      <Band height={28} a="var(--tc)" className="tbar__track" />
      <div className="tbar__fill" style={{ width: `${p * 100}%` }}>
        <span className="tbar__weave" style={{ width: p > 0 ? `${100 / p}%` : '100%' }}>
          <Band height={28} a="var(--tc)" />
        </span>
      </div>
    </div>
  )
}
