import { useMemo } from 'react'
import { Icon } from '../components/Icon'
import { teamStyle } from '../components/teamColors'
import { categoriesNeeded, categoriesPerTeam, freshCount, loadUsed, pickingTeam, type Action } from '../game/logic'
import { useI18n } from '../i18n'
import { PACKS } from '../packs'
import type { GameState } from '../types'

interface Props {
  state: GameState
  dispatch: (a: Action) => void
  onBack: () => void
}

export function Pick({ state, dispatch, onBack }: Props) {
  const { t, pick } = useI18n()
  const used = useMemo(loadUsed, [])
  const need = categoriesNeeded(state.teams.length)
  const done = state.picks.length >= need
  const picker = pickingTeam(state)

  return (
    <main className="screen pick" style={teamStyle(picker)}>
      <header className="bar">
        <button className="iconbtn" onClick={onBack} aria-label={t('back')}>
          <Icon name="close" />
        </button>
        <h1 className="bar__title">{t('pickTitle')}</h1>
        <span className="bar__count">
          {state.picks.length}/{need}
        </span>
      </header>

      <div className={`pick__prompt ${done ? 'is-done' : ''}`} aria-live="polite">
        <strong>{done ? t('pickDone') : t('pickTurn', { team: state.teams[picker].name })}</strong>
        <span className="muted">{t('pickEach', { n: categoriesPerTeam(state.teams.length) })}</span>
      </div>

      <ul className="packs">
        {PACKS.map((p) => {
          const at = state.picks.indexOf(p.id)
          const owner = at >= 0 ? at % state.teams.length : -1
          const fresh = freshCount(p.id, used)
          return (
            <li key={p.id}>
              <button
                className={`pack ${owner >= 0 ? 'is-picked' : ''}`}
                style={owner >= 0 ? teamStyle(owner) : undefined}
                disabled={owner >= 0 || done}
                aria-pressed={owner >= 0}
                onClick={() => dispatch({ type: 'pick', packId: p.id })}
              >
                <span className="pack__glyph" aria-hidden="true">
                  {p.glyph}
                </span>
                <span className="pack__name">{pick(p.name)}</span>
                <span className="pack__blurb">{pick(p.blurb)}</span>
                {owner >= 0 ? (
                  <span className="pack__owner">
                    <Icon name="check" size={16} />
                    {state.teams[owner].name}
                  </span>
                ) : (
                  <span className="pack__fresh">{fresh > 0 ? t('freshLeft', { n: fresh }) : t('noneFresh')}</span>
                )}
              </button>
            </li>
          )
        })}
      </ul>

      <footer className="dock">
        <div className="row">
          <button className="btn btn--ghost" onClick={() => dispatch({ type: 'unpick' })} disabled={state.picks.length === 0}>
            <Icon name="undo" size={18} />
            {t('undoPick')}
          </button>
          {!done && (
            <button className="btn btn--ghost" onClick={() => dispatch({ type: 'randomFill' })}>
              <Icon name="shuffle" size={18} />
              {t('randomFill')}
            </button>
          )}
        </div>
        <button className="btn btn--primary btn--xl" disabled={!done} onClick={() => dispatch({ type: 'buildBoard' })}>
          {t('startGame')}
        </button>
      </footer>
    </main>
  )
}
