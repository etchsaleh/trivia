import { Icon } from '../components/Icon'
import { POWER_ICONS } from '../components/powers'
import { teamStyle } from '../components/teamColors'
import { shuffle, type Action } from '../game/logic'
import { useI18n } from '../i18n'
import { sfx } from '../sound'
import type { GameState, PowerId } from '../types'
import { POWERS, POWERS_PER_TEAM } from '../types'

interface Props {
  state: GameState
  dispatch: (a: Action) => void
  onBack: () => void
}

export function Draft({ state, dispatch, onBack }: Props) {
  const { t, power, powerDesc, num } = useI18n()
  const ready = state.teams.every((tm) => tm.powers.length === POWERS_PER_TEAM)

  const toggle = (team: number, id: PowerId) => {
    const cur = state.teams[team].powers
    const next = cur.includes(id) ? cur.filter((p) => p !== id) : cur.length < POWERS_PER_TEAM ? [...cur, id] : [...cur.slice(1), id]
    sfx.tap()
    dispatch({ type: 'setPowers', team, powers: next })
  }

  return (
    <main className="screen draft">
      <header className="bar">
        <button className="iconbtn" onClick={onBack} aria-label={t('back')}>
          <Icon name="close" />
        </button>
        <h1 className="bar__title">{t('draftTitle')}</h1>
        <span className="bar__spacer" />
      </header>

      <div className="draft__body">
        <p className="muted">{t('draftHint', { n: POWERS_PER_TEAM })}</p>

        <ul className="power-legend">
          {POWERS.map((id) => (
            <li key={id}>
              <Icon name={POWER_ICONS[id]} size={20} />
              <span>
                <strong>{power(id)}</strong> {powerDesc(id, state.settings.callSeconds)}
              </span>
            </li>
          ))}
        </ul>

        {state.teams.map((team, i) => (
          <section key={i} className="draft-team" style={teamStyle(i)}>
            <header>
              <h2>{team.name}</h2>
              <span className={`draft-team__count ${team.powers.length === POWERS_PER_TEAM ? 'is-full' : ''}`}>
                {t('draftCount', { n: num(team.powers.length), max: num(POWERS_PER_TEAM) })}
              </span>
            </header>
            <div className="draft-team__grid">
              {POWERS.map((id) => {
                const on = team.powers.includes(id)
                return (
                  <button key={id} className={`power-chip ${on ? 'is-on' : ''}`} aria-pressed={on} onClick={() => toggle(i, id)}>
                    <Icon name={POWER_ICONS[id]} size={22} />
                    <span>{power(id)}</span>
                  </button>
                )
              })}
            </div>
          </section>
        ))}
      </div>

      <footer className="dock">
        <button
          className="btn btn--ghost"
          onClick={() => state.teams.forEach((_, i) => dispatch({ type: 'setPowers', team: i, powers: shuffle(POWERS).slice(0, POWERS_PER_TEAM) }))}
        >
          <Icon name="shuffle" size={18} />
          {t('randomize')}
        </button>
        <button className="btn btn--primary btn--xl" disabled={!ready} onClick={() => dispatch({ type: 'confirmDraft' })}>
          {t('chooseCategories')}
        </button>
      </footer>
    </main>
  )
}
