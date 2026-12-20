import { useEffect, useState } from 'react'
import { Confetti } from '../components/fx'
import { Icon } from '../components/Icon'
import { POWER_ICONS } from '../components/powers'
import { SaduBand } from '../components/SaduBand'
import { Sheet } from '../components/Sheet'
import { teamColor, teamStyle } from '../components/teamColors'
import { useCountdown } from '../components/useCountdown'
import { awardValue, powerAvailable, swapCandidate, type Action } from '../game/logic'
import { useI18n } from '../i18n'
import { packById, questionById } from '../packs'
import { sfx } from '../sound'
import type { GameState, PowerId } from '../types'
import { isPerformer } from '../types'
import { ChoiceView, CluesView, DrawPad, EmojiView, FlagView, OrderView, Peek, TuneView } from './kinds'

interface Props {
  state: GameState
  dispatch: (a: Action) => void
}

export function Question({ state, dispatch }: Props) {
  const { t, pick, num, power, powerDesc } = useI18n()
  const active = state.active!
  const cell = state.cells[active.cell]
  const q = questionById(cell.questionId)!
  const pack = packById(cell.packId)!
  const turnTeam = state.teams[state.turn]
  const performer = isPerformer(q.kind)
  const [pitChooser, setPitChooser] = useState(false)
  const [timeUp, setTimeUp] = useState(false)
  const [splash, setSplash] = useState(cell.golden)
  const [burst, setBurst] = useState(0)
  const [burstColor, setBurstColor] = useState<string[]>([])

  const stage = active.stage
  const revealed = stage === 'answer'
  const mode = stage === 'steal' ? 'steal' : active.on.includes('call') ? 'call' : performer ? 'perform' : 'ask'
  const seconds =
    mode === 'steal'
      ? state.settings.stealSeconds
      : mode === 'call'
        ? state.settings.callSeconds
        : mode === 'perform'
          ? state.settings.performSeconds
          : state.settings.askSeconds
  const timerKey = `${active.cell}-${q.id}-${mode}-${stage === 'brief' ? 'brief' : 'run'}`

  useEffect(() => {
    setTimeUp(false)
  }, [timerKey])

  useEffect(() => {
    if (!cell.golden) return
    sfx.golden()
    const id = setTimeout(() => setSplash(false), 1700)
    return () => clearTimeout(id)
  }, [cell.golden])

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

  // The clock waits during the brief and stops once the answer is shown.
  const { setRunning } = timer
  useEffect(() => {
    if (stage === 'answer' || stage === 'brief') setRunning(false)
  }, [stage, setRunning, timerKey])

  const secsLeft = Math.ceil(timer.remaining / 1000)
  const urgent = secsLeft <= 10 && !revealed
  const shield = active.on.includes('shield')
  const twoTeams = state.teams.length === 2

  const stealLabel = twoTeams ? t('stealFor', { team: state.teams[1 - state.turn].name }) : t('stealForAll')

  const usePower = (id: PowerId) => {
    if (id === 'pit' && !twoTeams) {
      setPitChooser(true)
      return
    }
    sfx.power()
    dispatch({ type: 'power', id })
  }

  const award = (team: number) => {
    if (team >= 0) {
      sfx.correct()
      setBurstColor([teamColor(team).replace(/var\((--[\w-]+)\)/, (_, v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim()), '#f4ead8', '#eba53a'])
      setBurst(Date.now())
      // Let the burst start before the view closes.
      setTimeout(() => dispatch({ type: 'award', team }), 450)
    } else {
      sfx.wrong()
      dispatch({ type: 'award', team })
    }
  }

  const timerColor = mode === 'steal' ? 'var(--lagoon)' : mode === 'call' ? 'var(--saffron)' : 'var(--madder)'
  const pillTeam = stage === 'steal' && twoTeams ? 1 - state.turn : state.turn
  const performPrompt = performer ? t(`kindPrompt_${q.kind}` as 'kindPrompt_act') : ''

  return (
    <div className={`qv stage-${stage} kind-${q.kind} ${cell.golden ? 'is-golden' : ''}`} role="dialog" aria-modal="true" aria-label={pick(pack.name)}>
      <header className="qv__head">
        {stage === 'ask' || stage === 'brief' ? (
          <button className="iconbtn" onClick={() => dispatch({ type: 'cancel' })} aria-label={t('backToBoard')}>
            <Icon name="close" />
          </button>
        ) : (
          <span className="iconbtn-placeholder" />
        )}
        <div className="qv__meta">
          <span className="qv__cat">
            {pack.glyph} {pick(pack.name)}
          </span>
          <span className="qv__pts">
            {num(cell.points * (cell.golden ? 2 : 1))} <small>{t('points')}</small>
          </span>
        </div>
        <span className="pill pill--team" style={teamStyle(pillTeam)}>
          {stage === 'steal' ? t('stealOpen') : turnTeam.name}
        </span>
      </header>

      {stage === 'brief' ? (
        <section className="qv__main brief">
          <p className="brief__title">{t('briefTitle')}</p>
          <p className="muted">{t('briefHint')}</p>
          <p className="brief__prompt">{performPrompt}</p>
          <Peek secret={q.a} taboo={q.taboo} label={t('holdToPeek')} />
          <button className="btn btn--primary btn--xl" onClick={() => dispatch({ type: 'begin' })}>
            {t('startPerform')}
          </button>
        </section>
      ) : (
        <section className="qv__main">
          {performer && (
            <>
              <p className="qv__prompt">{performPrompt}</p>
              {q.kind === 'draw' && !revealed && <DrawPad />}
              {q.kind !== 'draw' && !revealed && (
                <div className="perform-icon" aria-hidden="true">
                  {pack.glyph}
                </div>
              )}
              {stage === 'ask' && <Peek secret={q.a} taboo={q.taboo} label={t('peekAgain')} />}
            </>
          )}

          {!performer && q.kind === 'flag' && (
            <>
              <p className="qv__prompt">{q.q ? pick(q.q) : t('flagPrompt')}</p>
              <FlagView code={q.flag!} full={revealed} />
            </>
          )}

          {!performer && q.kind === 'tune' && (
            <>
              <p className="qv__prompt">{t('tunePrompt')}</p>
              <TuneView tuneId={q.tune!} />
            </>
          )}

          {!performer && q.kind === 'emoji' && (
            <>
              {q.q && <p className="qv__prompt">{pick(q.q)}</p>}
              <EmojiView emoji={q.emoji!} />
            </>
          )}

          {!performer && q.kind === 'clues' && (
            <>
              {q.q && <p className="qv__prompt">{pick(q.q)}</p>}
              <CluesView clues={q.clues ?? []} all={revealed} />
            </>
          )}

          {['text', 'choice', 'order', 'closest', 'image', 'video'].includes(q.kind) && q.q && (
            <p className="qv__q" dir="auto">
              {pick(q.q)}
            </p>
          )}
          {q.kind === 'choice' && q.options && <ChoiceView options={q.options} answer={q.a} revealed={revealed} />}
          {q.kind === 'order' && q.options && <OrderView items={q.options} revealed={revealed} />}
          {q.kind === 'closest' && !revealed && <p className="muted">{t('closestHint')}</p>}
          {q.image && <img className="qv__img" src={q.image} alt="" />}
          {q.video && <video className="qv__img" src={q.video} controls playsInline />}

          {revealed && q.kind !== 'order' && (
            <div className="qv__answer" aria-live="assertive">
              <SaduBand height={16} a="var(--saffron)" />
              <span className="qv__answer-label">{t('answer')}</span>
              <p dir="auto">{pick(q.a)}</p>
            </div>
          )}
        </section>
      )}

      {stage !== 'answer' && stage !== 'brief' && (
        <section className={`timer ${urgent ? 'is-urgent' : ''} ${timeUp ? 'is-up' : ''}`} aria-label={`${secsLeft}`}>
          <div className="timer__row">
            <span className="timer__label">
              {mode === 'steal'
                ? stealLabel
                : mode === 'call'
                  ? t('callActive')
                  : performer
                    ? t('performing', { team: turnTeam.name })
                    : t('answeringNow', { team: turnTeam.name })}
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

      {(stage === 'ask' || stage === 'brief') && (
        <section className="lifelines" style={teamStyle(state.turn)} aria-label={t('powers')}>
          {turnTeam.powers.map((id) => {
            const on = active.on.includes(id)
            const available = powerAvailable(turnTeam, id) && (id !== 'swap' || !!swapCandidate(state, active.cell))
            return (
              <button
                key={id}
                className={`ll ${on ? 'is-on' : ''}`}
                disabled={!available && !on}
                aria-pressed={on}
                onClick={() => available && usePower(id)}
                title={powerDesc(id, state.settings.callSeconds)}
              >
                <Icon name={POWER_ICONS[id]} size={20} />
                <span>{power(id)}</span>
              </button>
            )
          })}
        </section>
      )}

      {(active.on.some((p) => p !== 'call' && p !== 'swap') || active.pitTarget !== null) && !revealed && (
        <div className="qv__flags">
          {active.on.includes('twice') && <span className="pill">{t('twiceActive')}</span>}
          {active.on.includes('double') && <span className="pill pill--gold">{t('doubleOn')}</span>}
          {shield && <span className="pill">{t('shieldOn')}</span>}
          {active.pitTarget !== null && (
            <span className="pill pill--team" style={teamStyle(active.pitTarget)}>
              {t('pitOn', { team: state.teams[active.pitTarget].name })}
            </span>
          )}
        </div>
      )}

      {stage !== 'brief' && (
        <footer className="dock qv__dock">
          {stage === 'ask' &&
            (shield ? (
              <button className="btn btn--primary btn--xl" onClick={() => dispatch({ type: 'reveal' })}>
                {t('showAnswer')}
              </button>
            ) : (
              <div className="row">
                <button className="btn btn--ghost" onClick={() => dispatch({ type: 'steal' })}>
                  {t('wrongSteal')}
                </button>
                <button className="btn btn--primary" onClick={() => dispatch({ type: 'reveal' })}>
                  {t('showAnswer')}
                </button>
              </div>
            ))}
          {stage === 'steal' && (
            <button className="btn btn--primary btn--xl" onClick={() => dispatch({ type: 'reveal' })}>
              {t('showAnswer')}
            </button>
          )}
          {stage === 'answer' && (
            <>
              <p className="dock__label">{q.kind === 'closest' ? t('whoClosest') : t('whoGotIt')}</p>
              <div className="award" data-n={state.teams.length + 1}>
                {state.teams.map((team, i) => (
                  <button key={i} className="btn btn--team" style={teamStyle(i)} onClick={() => award(i)} disabled={burst > 0}>
                    {team.name}
                    <small>+{num(awardValue(state, i))}</small>
                  </button>
                ))}
                <button className="btn btn--ghost" onClick={() => award(-1)} disabled={burst > 0}>
                  {t('nobody')}
                </button>
              </div>
            </>
          )}
        </footer>
      )}

      {splash && (
        <div className="golden-splash" aria-live="assertive">
          <span className="golden-splash__title">{t('golden')}</span>
          <span className="golden-splash__sub">{t('goldenSub')}</span>
        </div>
      )}

      <Confetti fire={burst} colors={burstColor} amount={90} />

      <Sheet open={pitChooser} onClose={() => setPitChooser(false)} title={t('pitWho')}>
        <p className="sheet__text">{powerDesc('pit', 0)}</p>
        <div className="award">
          {state.teams.map((team, i) =>
            i === state.turn ? null : (
              <button
                key={i}
                className="btn btn--team"
                style={teamStyle(i)}
                onClick={() => {
                  sfx.power()
                  dispatch({ type: 'power', id: 'pit', target: i })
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
