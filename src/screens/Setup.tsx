import { useState } from 'react'
import { Icon } from '../components/Icon'
import { teamStyle } from '../components/teamColors'
import { MAX_TEAMS, MIN_TEAMS } from '../game/logic'
import { useI18n } from '../i18n'

interface Props {
  initialNames?: string[]
  onBack: () => void
  onStart: (names: string[]) => void
}

/** A default name ("Team 2", "الفريق ٢") from a past game: left blank so it follows the current language. */
const isDefaultName = (n: string) => /^(team|الفريق)\s*[0-9٠-٩]+$/i.test(n.trim())

export function Setup({ initialNames, onBack, onStart }: Props) {
  const { t } = useI18n()
  const [names, setNames] = useState<string[]>(initialNames?.length ? initialNames.map((n) => (isDefaultName(n) ? '' : n)) : ['', ''])

  const label = (i: number) => t('teamN', { n: i + 1 })
  const finalNames = names.map((n, i) => n.trim() || label(i))

  return (
    <main className="screen setup">
      <header className="bar">
        <button className="iconbtn" onClick={onBack} aria-label={t('back')}>
          <Icon name="close" />
        </button>
        <h1 className="bar__title">{t('teamsTitle')}</h1>
        <span className="bar__spacer" />
      </header>

      <div className="setup__body">
        <p className="muted">{t('teamsHint')}</p>
        <ul className="teams-form">
          {names.map((n, i) => (
            <li key={i} className="team-field" style={teamStyle(i)}>
              <span className="team-field__swatch" aria-hidden="true" />
              <input
                value={n}
                maxLength={18}
                placeholder={label(i)}
                aria-label={label(i)}
                enterKeyHint="next"
                onChange={(e) => setNames(names.map((x, j) => (j === i ? e.target.value : x)))}
              />
              {names.length > MIN_TEAMS && (
                <button
                  className="iconbtn"
                  onClick={() => setNames(names.filter((_, j) => j !== i))}
                  aria-label={`${t('removeTeam')}: ${finalNames[i]}`}
                >
                  <Icon name="minus" />
                </button>
              )}
            </li>
          ))}
        </ul>
        {names.length < MAX_TEAMS && (
          <button className="btn btn--ghost" onClick={() => setNames([...names, ''])}>
            <Icon name="plus" size={18} />
            {t('addTeam')}
          </button>
        )}
      </div>

      <footer className="dock">
        <button className="btn btn--primary btn--xl" onClick={() => onStart(finalNames)}>
          {t('chooseCategories')}
        </button>
      </footer>
    </main>
  )
}
