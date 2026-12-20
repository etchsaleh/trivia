import { useEffect, useState } from 'react'
import { Icon } from '../components/Icon'
import { SaduBand } from '../components/SaduBand'
import { LIFELINE_ICONS } from '../components/Scoreboard'
import { Sheet } from '../components/Sheet'
import { teamStyle } from '../components/teamColors'
import { useCountdown } from '../components/useCountdown'
import type { Action } from '../game/logic'
import { useI18n } from '../i18n'
import { packById, questionById } from '../packs'
import { sfx } from '../sound'
import type { GameState, LifelineId } from '../types'

interface Props {
  state: GameState
  dispatch: (a: Action) => void
}

export function Question({ state, dispatch }: Props) {
  const { t, pick, num } = useI18n()
  const active = state.active!
  const cell = state.cells[active.cell]
  const q = questionById(cell.questionId)!
  const pack = packById(cell.packId)!
  const turnTeam = state.teams[state.turn]
  const [pitChooser, setPitChooser] = useState(false)
  const [timeUp, setTimeUp] = useState(false)

  const mode = active.stage === 'steal' ? 'steal' : active.call ? 'call' : 'ask'
  const seconds = mode === 'steal' ? state.settings.stealSeconds : mode === 'call' ? state.settings.callSeconds : state.settings.askSeconds
  const timerKey = `${active.cell}-${mode}`

  useEffect(() => setTimeUp(false), [timerKey])

  const timer = useCountdown(
    seconds,
    timerKey,
    () => {
      setTimeUp(true)
      sfx.timeUp()
    },
    (s) => {
      if (s <= 5 && s > 0) sfx.tick()
    },
  )

  // Stop the clock once the answer is shown.
  const { setRunning } = timer
  useEffect(() => {
    if (active.stage === 'answer') setRunning(false)
  }, [active.stage, setRunning])

  const secsLeft = Math.ceil(timer.remaining / 1000)
  const urgent = secsLeft <= 10 && active.stage !== 'answer'

  const stealLabel =
    state.teams.length === 2 ? t('stealFor', { team: state.teams[1 - state.turn].name }) : t('stealForAll')

  const useLifeline = (id: LifelineId) => {
    if (id === 'pit' && state.teams.length > 2) {
      setPitChooser(true)
      return
    }
    sfx.tap()
    dispatch({ type: 'lifeline', id })
  }

  const award = (team: number) => {
    if (team >= 0) sfx.correct()
    else sfx.wrong()
    dispatch({ type: 'award', team })
  }

  const timerColor = mode === 'steal' ? 'var(--lagoon)' : mode === 'call' ? 'var(--saffron)' : 'var(--madder)'

  return (
    <div className={`qv stage-${active.stage}`} role="dialog" aria-modal="true" aria-label={pick(q.q)}>
      <header className="qv__head">
        {active.stage === 'ask' ? (
          <button className="iconbtn" onClick={() => dispatch({ type: 'cancel' })} aria-label={t('backToBoard')}>
            <Icon name="close" />
          </button>
        ) : (
          <span className="iconbtn-placeholder" />
        )}
        <div className="qv__meta">
          <span className="qv__cat">{pick(pack.name)}</span>
          <span className="qv__pts">
            {num(cell.points)} <small>{t('points')}</small>
          </span>
        </div>
        <span className="pill pill--team" style={teamStyle(active.stage === 'steal' && state.teams.length === 2 ? 1 - state.turn : state.turn)}>
          {active.stage === 'steal' ? t('stealOpen') : turnTeam.name}
        </span>
      </header>

      <section className="qv__main">
        <p className="qv__q" dir="auto">
          {pick(q.q)}
        </p>
        {q.image && <img className="qv__img" src={q.image} alt="" />}

        {active.stage === 'answer' && (
          <div className="qv__answer" aria-live="assertive">
            <SaduBand height={16} a="var(--saffron)" />
            <span className="qv__answer-label">{t('answer')}</span>
            <p dir="auto">{pick(q.a)}</p>
          </div>
        )}
      </section>

      {active.stage !== 'answer' && (
        <section className={`timer ${urgent ? 'is-urgent' : ''} ${timeUp ? 'is-up' : ''}`} aria-label={`${secsLeft}`}>
          <div className="timer__row">
            <span className="timer__label">
              {mode === 'steal' ? stealLabel : mode === 'call' ? t('callActive') : t('answeringNow', { team: turnTeam.name })}
            </span>
            <span className="timer__num" aria-live="off">
              {timeUp ? t('timeUp') : num(secsLeft)}
            </span>
          </div>
          <SaduBand height={28} a={timerColor} progress={timer.remaining / timer.total} />
          <div className="timer__ctrl">
            <button className="iconbtn" onClick={timer.toggle} aria-label={timer.running ? t('pause') : t('play')} disabled={timeUp}>
              <Icon name={timer.running ? 'pause' : 'play'} size={18} />
            </button>
            <button className="iconbtn" onClick={timer.restart} aria-label={t('restartTimer')}>
              <Icon name="restart" size={18} />
            </button>
          </div>
        </section>
      )}

      {active.stage === 'ask' && (
        <section className="lifelines" style={teamStyle(state.turn)} aria-label={t('lifelines')}>
          {(['call', 'twice', 'pit'] as LifelineId[]).map((id) => {
            const on = id === 'call' ? active.call : id === 'twice' ? active.twice : active.pitTarget !== null
            const available = turnTeam.lifelines[id]
            return (
              <button
                key={id}
                className={`ll ${on ? 'is-on' : ''}`}
                disabled={!available && !on}
                aria-pressed={on}
                onClick={() => available && useLifeline(id)}
                title={t(`ll_${id}_d` as 'll_call_d', { n: state.settings.callSeconds })}
              >
                <Icon name={LIFELINE_ICONS[id]} size={20} />
                <span>{t(`ll_${id}` as 'll_call')}</span>
              </button>
            )
          })}
        </section>
      )}

      {(active.twice || active.pitTarget !== null) && active.stage !== 'answer' && (
        <div className="qv__flags">
          {active.twice && <span className="pill">{t('twiceActive')}</span>}
          {active.pitTarget !== null && (
            <span className="pill pill--team" style={teamStyle(active.pitTarget)}>
              {t('pitOn', { team: state.teams[active.pitTarget].name, pts: num(cell.points) })}
            </span>
          )}
        </div>
      )}

      <footer className="dock qv__dock">
        {active.stage === 'ask' && (
          <div className="row">
            <button className="btn btn--ghost" onClick={() => dispatch({ type: 'steal' })}>
              {t('wrongSteal')}
            </button>
            <button className="btn btn--primary" onClick={() => dispatch({ type: 'reveal' })}>
              {t('showAnswer')}
            </button>
          </div>
        )}
        {active.stage === 'steal' && (
          <button className="btn btn--primary btn--xl" onClick={() => dispatch({ type: 'reveal' })}>
            {t('showAnswer')}
          </button>
        )}
        {active.stage === 'answer' && (
          <>
            <p className="dock__label">{t('whoGotIt')}</p>
            <div className="award" data-n={state.teams.length + 1}>
              {state.teams.map((team, i) => (
                <button key={i} className="btn btn--team" style={teamStyle(i)} onClick={() => award(i)}>
                  {team.name}
                  <small>+{num(cell.points)}</small>
                </button>
              ))}
              <button className="btn btn--ghost" onClick={() => award(-1)}>
                {t('nobody')}
              </button>
            </div>
          </>
        )}
      </footer>

      <Sheet open={pitChooser} onClose={() => setPitChooser(false)} title={t('pitWho')}>
        <p className="sheet__text">{t('ll_pit_d')}</p>
        <div className="award">
          {state.teams.map((team, i) =>
            i === state.turn ? null : (
              <button
                key={i}
                className="btn btn--team"
                style={teamStyle(i)}
                onClick={() => {
                  sfx.tap()
                  dispatch({ type: 'lifeline', id: 'pit', target: i })
                  setPitChooser(false)
                }}
              >
                {team.name}
              </button>
            ),
          )}
        </div>
      </Sheet>
    </div>
  )
}
