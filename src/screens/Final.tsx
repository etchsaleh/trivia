import { useEffect } from 'react'
import { hush, sayHost, sayQuestion } from '../announcer'
import { Icon } from '../components/Icon'
import { Band } from '../components/Band'
import { TimerBar } from '../components/TimerBar'
import { Scoreboard } from '../components/Scoreboard'
import { teamStyle } from '../components/teamColors'
import { useCountdown } from '../components/useCountdown'
import { maxBet, type Action } from '../game/logic'
import { useI18n } from '../i18n'
import { PACKS, questionById } from '../packs'
import { sfx } from '../sound'
import type { GameState } from '../types'

interface Props {
  state: GameState
  dispatch: (a: Action) => void
}

const STEPS = [100, 200]

export function Final({ state, dispatch }: Props) {
  const { t, pick, num, lang } = useI18n()
  const f = state.final!
  const q = questionById(f.questionId)!
  const pack = PACKS.find((p) => p.questions.some((x) => x.id === q.id))!
  const timer = useCountdown(30, `final-${f.stage}`, () => sfx.timeUp())
  const allMarked = f.results.every((r) => r !== null)

  // Announcer: the big intro at the wager, then the question and its answer.
  const announce = state.settings.announcer && lang === 'en'
  useEffect(() => {
    if (!announce) return
    if (f.stage === 'wager') void sayHost('final', lang)
    if (f.stage === 'ask') void sayQuestion('q', q.id, q.q?.en, q.a.en, lang)
    if (f.stage === 'answer') void sayQuestion('a', q.id, q.q?.en, q.a.en, lang)
  }, [announce, f.stage])
  useEffect(() => () => hush(), [])

  return (
    <main className="screen final">
      <header className="board-top">
        <Scoreboard teams={state.teams} turn={-1} />
      </header>

      <section className="final__hero">
        <Band height={22} a="var(--accent)" />
        <h1 className="final__title">{t('finalTitle')}</h1>
        <p className="final__cat">
          {pack.glyph} {t('finalCategory', { cat: pick(pack.name) })}
        </p>
      </section>

      {f.stage === 'wager' && (
        <section className="final__body">
          <p className="muted final__hint">{t('finalHint')}</p>
          <ul className="bets">
            {state.teams.map((team, i) => {
              const max = maxBet(team)
              const bet = f.bets[i]
              return (
                <li key={i} className="bet" style={teamStyle(i)}>
                  <span className="bet__name">{team.name}</span>
                  <div className="bet__ctrl">
                    {[...STEPS].reverse().map((s) => (
                      <button
                        key={-s}
                        className="iconbtn"
                        onClick={() => dispatch({ type: 'finalBet', team: i, bet: bet - s })}
                        disabled={bet <= 0}
                        aria-label={`−${s}`}
                      >
                        −{num(s)}
                      </button>
                    ))}
                    <output className="bet__val">{num(bet)}</output>
                    {STEPS.map((s) => (
                      <button
                        key={s}
                        className="iconbtn"
                        onClick={() => dispatch({ type: 'finalBet', team: i, bet: bet + s })}
                        disabled={bet >= max}
                        aria-label={`+${s}`}
                      >
                        +{num(s)}
                      </button>
                    ))}
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={max}
                    step={50}
                    value={bet}
                    onChange={(e) => dispatch({ type: 'finalBet', team: i, bet: Number(e.target.value) })}
                    aria-label={`${t('bet')} ${team.name}`}
                  />
                </li>
              )
            })}
          </ul>
        </section>
      )}

      {f.stage !== 'wager' && (
        <section className="final__body">
          <p className="qv__q final__q" dir="auto">
            {pick(q.q!)}
          </p>
          {f.stage === 'ask' && (
            <div className="timer">
              <div className="timer__row">
                <span className="timer__label">{t('finalWrite')}</span>
                <span className="timer__num">{num(Math.ceil(timer.remaining / 1000))}</span>
              </div>
              <TimerBar progress={timer.remaining / timer.total} color="var(--accent)" urgent={timer.remaining < 10000} />
            </div>
          )}
          {f.stage === 'answer' && (
            <>
              <div className="qv__answer">
                <Band height={16} a="var(--accent)" />
                <span className="qv__answer-label">{t('answer')}</span>
                <p dir="auto">{pick(q.a)}</p>
              </div>
              <p className="dock__label">{t('markTeams')}</p>
              <ul className="marks">
                {state.teams.map((team, i) => (
                  <li key={i} style={teamStyle(i)}>
                    <span className="marks__name">
                      {team.name} <small>({num(f.bets[i])})</small>
                    </span>
                    <div className="row">
                      <button
                        className={`btn mark ${f.results[i] === true ? 'is-right' : ''}`}
                        aria-pressed={f.results[i] === true}
                        onClick={() => dispatch({ type: 'finalMark', team: i, right: true })}
                      >
                        <Icon name="check" size={18} />
                        {t('right')}
                      </button>
                      <button
                        className={`btn mark ${f.results[i] === false ? 'is-wrong' : ''}`}
                        aria-pressed={f.results[i] === false}
                        onClick={() => dispatch({ type: 'finalMark', team: i, right: false })}
                      >
                        <Icon name="close" size={18} />
                        {t('wrong')}
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      )}

      <footer className="dock">
        {f.stage === 'wager' && (
          <button className="btn btn--primary btn--xl" onClick={() => dispatch({ type: 'finalStart' })}>
            {t('lockBets')}
          </button>
        )}
        {f.stage === 'ask' && (
          <button className="btn btn--primary btn--xl" onClick={() => dispatch({ type: 'finalReveal' })}>
            {t('showAnswer')}
          </button>
        )}
        {f.stage === 'answer' && (
          <button className="btn btn--primary btn--xl" disabled={!allMarked} onClick={() => dispatch({ type: 'finalFinish' })}>
            {t('showResults')}
          </button>
        )}
      </footer>
    </main>
  )
}
