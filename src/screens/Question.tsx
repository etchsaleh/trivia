import { useEffect, useMemo, useRef, useState } from 'react'
import { hasClip, hush, sayHost, sayQuestion } from '../announcer'
import { quip } from '../banter'
import { Band } from '../components/Band'
import { TimerBar } from '../components/TimerBar'
import { Confetti } from '../components/fx'
import { Icon } from '../components/Icon'
import { Picture } from '../components/Picture'
import { POWER_ICONS } from '../components/powers'
import { qrPayload, QR } from '../components/SecretCard'
import { Sheet } from '../components/Sheet'
import { teamColor, teamStyle } from '../components/teamColors'
import { useCountdown } from '../components/useCountdown'
import { awardValue, powerAvailable, STEAL_OK, stealAllowed, stealer, stealQueue, swapCandidate, type Action } from '../game/logic'
import { useI18n } from '../i18n'
import { packById, questionById } from '../packs'
import { playTune, sfx, type TunePlayback } from '../sound'
import { TUNES } from '../tunes'
import type { GameState, PowerId } from '../types'
import { isPerformer } from '../types'
import { CluesView, DrawPad, EmojiView, LinkView, OrderView, Peek, TuneView } from './kinds'

interface Props {
  state: GameState
  dispatch: (a: Action) => void
}

/** Resolve `var(--x)` to a concrete colour (canvas confetti needs real colours). */
const resolveVar = (v: string) =>
  v.replace(/var\((--[\w-]+)\)/, (_, name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim())

export function Question({ state, dispatch }: Props) {
  const { t, pick, num, power, powerDesc, lang } = useI18n()
  const active = state.active!
  const cell = state.cells[active.cell]
  const q = questionById(cell.questionId)!
  const pack = packById(cell.packId)!
  const turnTeam = state.teams[state.turn]
  const performer = isPerformer(q.kind)
  const [pitChooser, setPitChooser] = useState(false)
  const [peekHere, setPeekHere] = useState(false)
  const [timeUp, setTimeUp] = useState(false)
  const [splash, setSplash] = useState(cell.golden)
  const [burst, setBurst] = useState(0)
  const [burstColor, setBurstColor] = useState<string[]>([])
  /** Team celebrating a steal: the screen stays while the tune plays. */
  const [stolen, setStolen] = useState<number | null>(null)
  const stealTune = useRef<{ pb: TunePlayback | null; timer: number } | null>(null)
  useEffect(
    () => () => {
      const st = stealTune.current
      if (st) {
        window.clearTimeout(st.timer)
        st.pb?.stop()
      }
    },
    [],
  )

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
  const timerKey = `${active.cell}-${q.id}-${mode}-${stage === 'brief' ? 'brief' : 'run'}-${active.stealIdx ?? 0}`

  useEffect(() => {
    setTimeUp(false)
  }, [timerKey])

  useEffect(() => {
    setPeekHere(false)
  }, [q.id])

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

  const performPrompt = performer ? t(`kindPrompt_${q.kind}` as 'kindPrompt_act') : ''
  const qrLink = useMemo(
    () => (performer ? qrPayload({ lang, kind: q.kind, word: pick(q.a), taboo: q.taboo?.map(pick) }) : ''),
    [performer, lang, q, pick],
  )

  const secsLeft = Math.ceil(timer.remaining / 1000)
  const urgent = secsLeft <= 10 && !revealed
  const shield = active.on.includes('shield')
  const twoTeams = state.teams.length === 2
  // The steal goes round the other teams one at a time, in play order.
  const queue = stealQueue(state)
  const stealIdx = active.stealIdx ?? 0
  const thief = stealer(state)
  const lastThief = stealIdx >= queue.length - 1
  const stealLabel = t('stealFor', { team: state.teams[thief ?? queue[0]].name })

  const canSteal = stealAllowed(state)
  const otherName = state.teams[queue[0]].name
  const locked = active.on[0] === 'swap'

  // A stealing team's time is up: over to the next team after a beat (the last one waits for the reveal).
  useEffect(() => {
    if (!timeUp || stage !== 'steal' || lastThief) return
    const id = setTimeout(() => dispatch({ type: 'stealNext' }), 1400)
    return () => clearTimeout(id)
  }, [timeUp, stage, lastThief, stealIdx, dispatch])

  // Time's up for the first team: the steal opens by itself after a beat.
  useEffect(() => {
    if (!timeUp || stage !== 'ask' || !canSteal) return
    const id = setTimeout(() => dispatch({ type: 'steal' }), 1400)
    return () => clearTimeout(id)
  }, [timeUp, stage, canSteal, dispatch])

  const usePower = (id: PowerId) => {
    if (active.on.includes(id)) {
      sfx.tap()
      dispatch({ type: 'power', id })
      return
    }
    if (id === 'pit' && !twoTeams) {
      setPitChooser(true)
      return
    }
    sfx.power()
    dispatch({ type: 'power', id })
    quip(`pow_${id}`, lang, state.settings)
  }

  const finishSteal = () => {
    const st = stealTune.current
    if (!st || stolen === null) return
    window.clearTimeout(st.timer)
    st.pb?.stop()
    stealTune.current = null
    dispatch({ type: 'award', team: stolen })
  }

  const award = (team: number) => {
    if (team >= 0) {
      setBurstColor([resolveVar(teamColor(team)), resolveVar('var(--paper)'), resolveVar('var(--accent)')])
      setBurst(Date.now())
      // Another team answered the turn team's question: that's a steal. Celebrate until the tune ends.
      if (team !== state.turn && q.kind !== 'closest') {
        hush()
        const pb = playTune(TUNES.havanagila)
        setStolen(team)
        const timer = window.setTimeout(
          () => {
            stealTune.current = null
            dispatch({ type: 'award', team })
          },
          (pb ? pb.duration : 2) * 1000 + 250,
        )
        stealTune.current = { pb, timer }
        return
      }
      sfx.correct()
      // Let the burst start before the view closes.
      setTimeout(() => dispatch({ type: 'award', team }), 450)
    } else {
      sfx.wrong()
      dispatch({ type: 'award', team })
    }
  }

  const timerColor = mode === 'call' ? 'var(--accent)' : teamColor(thief ?? state.turn)
  const pillTeam = thief ?? state.turn
  const art = q.art
  const picturePrompt = !art
    ? t('picturePrompt')
    : 'map' in art
      ? art.dot
        ? t('dotPrompt')
        : t('mapPrompt')
      : 'landmark' in art
        ? t('landmarkPrompt')
        : q.mask && 'mono' in q.mask
          ? t('monoPrompt')
          : t('picturePrompt')
  const defaultPrompt =
    q.kind === 'picture'
      ? picturePrompt
      : q.kind === 'link'
        ? t('linkPrompt')
        : q.kind === 'clues'
          ? t('cluesPrompt')
          : q.kind === 'tune'
            ? t('tunePrompt')
            : ''
  const prompt = q.q ? pick(q.q) : defaultPrompt
  const bigQuestion = ['text', 'order', 'closest', 'video'].includes(q.kind)

  let main
  if (stage === 'brief') {
    main = (
      <section className="qv__main brief">
        <div className="brief__qr">
          <QR text={qrLink} label={t('scanToSee')} />
          <span className="brief__scan">{t('scanToSee')}</span>
        </div>
        <div className="brief__text">
          <p className="brief__title">{t('briefTitle')}</p>
          <p className="muted">{t('briefHint')}</p>
          <p className="brief__prompt">{performPrompt}</p>
          {peekHere ? (
            <Peek secret={q.a} taboo={q.taboo} label={t('holdToPeek')} />
          ) : (
            <button className="btn btn--link" onClick={() => setPeekHere(true)}>
              <Icon name="eye" size={18} />
              {t('noPhone')}
            </button>
          )}
        </div>
      </section>
    )
  } else {
    main = (
      <section className="qv__main">
        {performer ? (
          <>
            <p className="qv__prompt">{performPrompt}</p>
            {q.kind === 'draw' && !revealed && <DrawPad />}
            {q.kind !== 'draw' && !revealed && (
              <div className="perform-icon" aria-hidden="true">
                {pack.glyph}
              </div>
            )}
            {stage === 'ask' && peekHere && <Peek secret={q.a} taboo={q.taboo} label={t('peekAgain')} />}
          </>
        ) : bigQuestion ? (
          prompt && (
            <p className="qv__q" dir="auto">
              {prompt}
            </p>
          )
        ) : (
          prompt && <p className="qv__prompt">{prompt}</p>
        )}

        {q.kind === 'picture' && q.art && <Picture art={q.art} mask={q.mask} revealed={revealed} />}
        {q.kind === 'emoji' && q.emoji && <EmojiView emoji={q.emoji} />}
        {q.kind === 'tune' && q.tune && <TuneView tuneId={q.tune} />}
        {q.kind === 'link' && q.items && <LinkView items={q.items} />}
        {q.kind === 'clues' && q.clues && <CluesView clues={q.clues} />}
        {q.kind === 'order' && q.options && <OrderView items={q.options} revealed={revealed} />}
        {q.kind === 'closest' && !revealed && <p className="muted">{t('closestHint')}</p>}
        {q.video && <video className="qv__img" src={q.video} controls playsInline />}

        {revealed && q.kind !== 'order' && (
          <div className="qv__answer" aria-live="assertive">
            <Band height={16} a="var(--accent)" />
            <span className="qv__answer-label">{t('answer')}</span>
            <p dir="auto">{pick(q.a)}</p>
          </div>
        )}
      </section>
    )
  }

  // Announcer (Brian, English games): the question when it opens, the answer when it is shown,
  // plus host lines for the star question and the steal. Performer secrets are never read.
  const announce = state.settings.announcer && lang === 'en' && !performer
  const readQ = () => sayQuestion('q', q.id, q.q?.en, q.a.en, lang)
  const [canRead, setCanRead] = useState(false)
  useEffect(() => {
    let live = true
    if (announce) void hasClip('q', q.id, q.q?.en, q.a.en, lang).then((ok) => live && setCanRead(ok))
    else setCanRead(false)
    return () => {
      live = false
    }
  }, [announce, q, lang])
  useEffect(() => {
    if (!announce || stage !== 'ask') return
    if (cell.golden) void sayHost('star', lang)
    const id = setTimeout(readQ, cell.golden ? 2800 : 350)
    return () => clearTimeout(id)
  }, [announce, stage === 'ask', q.id])
  useEffect(() => {
    if (announce && stage === 'steal') void sayHost('steal', lang)
  }, [announce, stage])
  useEffect(() => {
    if (announce && revealed && q.kind !== 'order') void sayQuestion('a', q.id, q.q?.en, q.a.en, lang)
  }, [announce, revealed])
  useEffect(() => () => hush(), [])

  return (
    <div
      className={`qv stage-${stage} kind-${q.kind} ${cell.golden ? 'is-golden' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label={pick(pack.name)}
    >
      <header className="qv__head">
        {/* No way back: once a question is open it has to be answered. */}
        <span className="iconbtn-placeholder" />
        <div className="qv__meta">
          <span className="qv__cat">
            {pack.glyph} {pick(pack.name)}
          </span>
          <span className="qv__pts">
            {num(cell.points * (cell.golden ? 2 : 1))} <small>{t('points')}</small>
          </span>
        </div>
        <span className="pill pill--team" style={teamStyle(pillTeam)}>
          {thief !== null ? `${t('stealOpen')} · ${state.teams[thief].name}` : turnTeam.name}
        </span>
      </header>

      <div className="qv__body">
        {main}

        <aside className="qv__side">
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
              <TimerBar progress={timer.remaining / timer.total} color={timerColor} urgent={urgent || timeUp} />
              <div className="timer__ctrl">
                <button className="iconbtn" onClick={timer.toggle} aria-label={timer.running ? t('pause') : t('play')} disabled={timeUp}>
                  <Icon name={timer.running ? 'pause' : 'play'} size={18} />
                </button>
                <button className="iconbtn" onClick={timer.restart} aria-label={t('restartTimer')}>
                  <Icon name="restart" size={18} />
                </button>
                {canRead && (
                  <button className="iconbtn" onClick={readQ} aria-label={t('readAloud')} title={t('readAloud')}>
                    <Icon name="speaker" size={18} />
                  </button>
                )}
              </div>
            </section>
          )}

          {stage !== 'answer' && (
            <section className="lifelines" style={teamStyle(state.turn)} aria-label={t('powers')}>
              {turnTeam.powers.map((id) => {
                const on = active.on.includes(id)
                const available = on
                  ? id !== 'swap'
                  : !locked &&
                    powerAvailable(turnTeam, id) &&
                    (stage !== 'steal' || STEAL_OK.includes(id)) &&
                    (id !== 'swap' || !!swapCandidate(state, active.cell))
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
              <p className="lifelines__hint">{locked ? t('powerLocked') : t('powerOne')}</p>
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

          <footer className="dock qv__dock">
            {stage === 'brief' && (
              <button className="btn btn--primary btn--xl" onClick={() => dispatch({ type: 'begin' })}>
                {t('startPerform')}
              </button>
            )}
            {stage === 'ask' &&
              (canSteal ? (
                <>
                  <p className="dock__label">{t(twoTeams ? 'askFlow' : 'askFlowMany', { team: turnTeam.name, other: otherName })}</p>
                  <button className="btn btn--primary btn--xl" onClick={() => dispatch({ type: 'steal' })}>
                    {t('toSteal', { other: otherName })}
                  </button>
                </>
              ) : (
                <button className="btn btn--primary btn--xl" onClick={() => dispatch({ type: 'reveal' })}>
                  {t('showAnswer')}
                </button>
              ))}
            {stage === 'steal' && (
              <>
                <p className="dock__label">
                  {twoTeams
                    ? t('stealFlow', { other: otherName })
                    : t('stealTurn', { team: state.teams[thief ?? queue[0]].name, n: num(stealIdx + 1), total: num(queue.length) })}
                </p>
                {lastThief ? (
                  <button className="btn btn--primary btn--xl" onClick={() => dispatch({ type: 'reveal' })}>
                    {t('showAnswer')}
                  </button>
                ) : (
                  <button
                    className="btn btn--primary btn--xl"
                    style={teamStyle(queue[stealIdx + 1])}
                    onClick={() => dispatch({ type: 'stealNext' })}
                  >
                    {t('nextSteal', { team: state.teams[queue[stealIdx + 1]].name })}
                  </button>
                )}
              </>
            )}
            {stage === 'answer' && (
              <>
                <p className="dock__label">{q.kind === 'closest' ? t('whoClosest') : t('whoGotIt')}</p>
                {canSteal && <p className="dock__hint">{t('oneRight')}</p>}
                <div className="award" data-n={state.teams.length + 1}>
                  {state.teams.map((team, i) => (
                    <button
                      key={i}
                      className="btn btn--team"
                      style={teamStyle(i)}
                      onClick={() => award(i)}
                      disabled={burst > 0 || stolen !== null}
                    >
                      {team.name}
                      <small>
                        +{num(awardValue(state, i))}
                        {canSteal && i !== state.turn ? ` · ${t('stealTag')}` : ''}
                      </small>
                    </button>
                  ))}
                  <button className="btn btn--ghost" onClick={() => award(-1)} disabled={burst > 0 || stolen !== null}>
                    {t('nobody')}
                  </button>
                </div>
              </>
            )}
          </footer>
        </aside>
      </div>

      {splash && (
        <div className="golden-splash" aria-live="assertive">
          <span className="golden-splash__title">{t('golden')}</span>
          <span className="golden-splash__sub">{t('goldenSub')}</span>
        </div>
      )}

      <Confetti fire={burst} colors={burstColor} amount={90} />

      {stolen !== null && (
        <div className="steal-splash" style={teamStyle(stolen)} aria-live="assertive">
          <span className="steal-splash__title">{t('stolen')}</span>
          <span className="steal-splash__team">{state.teams[stolen].name}</span>
          <span className="steal-splash__pts">+{num(awardValue(state, stolen))}</span>
          <button className="btn btn--ghost steal-splash__skip" onClick={finishSteal}>
            {t('skip')}
          </button>
        </div>
      )}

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
                  quip('pow_pit', lang, state.settings)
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
