import { useEffect, useMemo, useState } from 'react'
import { Icon } from '../components/Icon'
import { teamStyle } from '../components/teamColors'
import { categoriesNeeded, categoriesPerTeam, freshCount, loadUsed, pickingTeam, type Action } from '../game/logic'
import { useI18n } from '../i18n'
import { GROUPS, PACKS } from '../packs'
import { loadIntro, sfx } from '../sound'
import type { GameState, GroupId } from '../types'

interface Props {
  state: GameState
  dispatch: (a: Action) => void
  onBack: () => void
  onStart: () => void
  credits: number
}

export function Pick({ state, dispatch, onBack, onStart, credits }: Props) {
  useEffect(() => void loadIntro(), [])
  const { t, pick, kindLabel, lang } = useI18n()
  const used = useMemo(loadUsed, [])
  const [group, setGroup] = useState<GroupId | 'all'>('all')
  const [query, setQuery] = useState('')
  const need = categoriesNeeded(state.teams.length)
  const done = state.picks.length >= need
  const picker = pickingTeam(state)

  const q = query.trim().toLowerCase()
  const list = PACKS.filter(
    (p) =>
      (group === 'all' || p.group === group) &&
      (!q || [p.name.ar, p.name.en, p.blurb.ar, p.blurb.en, kindLabel(p.kind)].some((s) => s.toLowerCase().includes(q))),
  )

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

      <div className={`pick__prompt ${done ? 'is-done' : ''}`} aria-live="polite" key={done ? 'done' : picker}>
        <strong>{done ? t('pickDone') : t('pickTurn', { team: state.teams[picker].name })}</strong>
        <span className="muted">{t('pickEach', { n: categoriesPerTeam(state.teams.length) })}</span>
      </div>

      <div className="pick__filters">
        <label className="search">
          <Icon name="search" size={18} />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('search')} aria-label={t('search')} />
        </label>
        <div className="chips" role="tablist">
          {[{ id: 'all' as const, glyph: '✦', name: { ar: t('allGroups'), en: t('allGroups') } }, ...GROUPS].map((g) => (
            <button key={g.id} role="tab" aria-selected={group === g.id} className={`chip ${group === g.id ? 'is-on' : ''}`} onClick={() => setGroup(g.id)}>
              <span aria-hidden="true">{g.glyph}</span>
              {g.name[lang]}
            </button>
          ))}
        </div>
      </div>

      <ul className="packs">
        {list.map((p) => {
          const at = state.picks.indexOf(p.id)
          const owner = at >= 0 ? at % state.teams.length : -1
          const fresh = freshCount(p.id, used)
          return (
            <li key={p.id}>
              <button
                className={`pack ${owner >= 0 ? 'is-picked' : ''}`}
                style={{ ...(owner >= 0 ? teamStyle(owner) : {}), ['--hue' as string]: p.hue }}
                disabled={owner >= 0 || done}
                aria-pressed={owner >= 0}
                onClick={() => {
                  sfx.tap()
                  dispatch({ type: 'pick', packId: p.id })
                }}
              >
                <span className="pack__art" aria-hidden="true">
                  <span className="pack__glyph">{p.glyph}</span>
                </span>
                <span className="pack__kind">{kindLabel(p.kind)}</span>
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
        {list.length === 0 && <li className="packs__empty muted">{t('noResults')}</li>}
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
        <button className="btn btn--primary btn--xl" disabled={!done} onClick={onStart}>
          {state.paid || credits < 1 ? t('startGame') : t('startGameCost')}
        </button>
      </footer>
    </main>
  )
}
