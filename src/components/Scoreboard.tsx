import { useState } from 'react'
import { useI18n } from '../i18n'
import type { LifelineId, Team } from '../types'
import { Icon, type IconName } from './Icon'
import { Sheet } from './Sheet'
import { teamStyle } from './teamColors'

export const LIFELINE_ICONS: Record<LifelineId, IconName> = { call: 'phone', twice: 'two', pit: 'pit' }

interface Props {
  teams: Team[]
  turn: number
  onAdjust?: (team: number, delta: number) => void
}

export function Scoreboard({ teams, turn, onAdjust }: Props) {
  const { t, num } = useI18n()
  const [editing, setEditing] = useState<number | null>(null)

  return (
    <>
      <ol className="scores" data-n={teams.length}>
        {teams.map((team, i) => (
          <li key={i} className={`score ${i === turn ? 'is-turn' : ''}`} style={teamStyle(i)}>
            <button
              className="score__btn"
              onClick={() => onAdjust && setEditing(i)}
              aria-label={`${team.name}: ${num(team.score)}. ${onAdjust ? t('adjustScore') : ''}`}
            >
              <span className="score__name">{team.name}</span>
              <span className="score__pts">{num(team.score)}</span>
              <span className="score__ll" aria-hidden="true">
                {(Object.keys(LIFELINE_ICONS) as LifelineId[]).map((id) => (
                  <span key={id} className={team.lifelines[id] ? '' : 'is-used'}>
                    <Icon name={LIFELINE_ICONS[id]} size={14} />
                  </span>
                ))}
              </span>
            </button>
          </li>
        ))}
      </ol>

      {onAdjust && (
        <Sheet open={editing !== null} onClose={() => setEditing(null)} title={t('adjustScore')}>
          {editing !== null && (
            <div className="adjust" style={teamStyle(editing)}>
              <p className="adjust__name">{teams[editing].name}</p>
              <p className="adjust__pts">{num(teams[editing].score)}</p>
              <div className="adjust__grid">
                {[-200, -100, 100, 200].map((d) => (
                  <button key={d} className="btn btn--ghost" onClick={() => onAdjust(editing, d)}>
                    {d > 0 ? '+' : '−'}
                    {num(Math.abs(d))}
                  </button>
                ))}
              </div>
            </div>
          )}
        </Sheet>
      )}
    </>
  )
}
