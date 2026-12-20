import { useEffect } from 'react'
import { SaduBand } from '../components/SaduBand'
import { teamColor, teamStyle } from '../components/teamColors'
import { ranking } from '../game/logic'
import { useI18n } from '../i18n'
import { sfx } from '../sound'
import type { GameState } from '../types'

interface Props {
  state: GameState
  onAgain: () => void
  onHome: () => void
}

export function Results({ state, onAgain, onHome }: Props) {
  const { t, num } = useI18n()
  const order = ranking(state)
  const top = state.teams[order[0]].score
  const winners = order.filter((i) => state.teams[i].score === top)
  const tie = winners.length > 1
  const lead = winners[0]

  useEffect(() => {
    sfx.win()
  }, [])

  return (
    <main className="screen results" style={teamStyle(lead)}>
      <section className="results__hero">
        <SaduBand height={36} a={tie ? 'var(--saffron)' : teamColor(lead)} />
        <p className="results__kicker">{tie ? t('tie') : t('winner')}</p>
        <h1 className="results__name">{winners.map((i) => state.teams[i].name).join(' & ')}</h1>
        <p className="results__score">{num(top)}</p>
        <SaduBand height={36} a={tie ? 'var(--saffron)' : teamColor(lead)} />
      </section>

      <ol className="ranking">
        {order.map((i) => (
          <li key={i} style={teamStyle(i)}>
            <span className="ranking__name">{state.teams[i].name}</span>
            <span className="ranking__pts">{num(state.teams[i].score)}</span>
          </li>
        ))}
      </ol>

      <footer className="dock">
        <button className="btn btn--primary btn--xl" onClick={onAgain}>
          {t('playAgain')}
        </button>
        <button className="btn btn--ghost" onClick={onHome}>
          {t('home')}
        </button>
      </footer>
    </main>
  )
}
