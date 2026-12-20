import { useState } from 'react'
import { Icon } from '../components/Icon'
import { SaduBand } from '../components/SaduBand'
import { SettingsPanel } from '../components/SettingsPanel'
import { Sheet } from '../components/Sheet'
import { useI18n } from '../i18n'
import type { Settings } from '../types'

interface Props {
  canResume: boolean
  onNew: () => void
  onResume: () => void
  settings: Settings
  onSettings: (patch: Partial<Settings>) => void
}

export function Home({ canResume, onNew, onResume, settings, onSettings }: Props) {
  const { t, rules, lang, setLang } = useI18n()
  const [sheet, setSheet] = useState<'rules' | 'settings' | null>(null)

  return (
    <main className="home">
      <div className="home__top">
        <button className="chip" onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}>
          <Icon name="globe" size={18} />
          {t('language')}
        </button>
        <button className="iconbtn" onClick={() => setSheet('settings')} aria-label={t('settings')}>
          <Icon name="gear" />
        </button>
      </div>

      <section className="home__hero">
        <SaduBand height={44} className="home__band" />
        <h1 className="wordmark">{t('appName')}</h1>
        <SaduBand height={44} a="var(--lagoon)" className="home__band" />
        <p className="home__tagline">{t('tagline')}</p>
      </section>

      <nav className="home__actions">
        {canResume && (
          <button className="btn btn--primary btn--xl" onClick={onResume}>
            {t('resume')}
          </button>
        )}
        <button className={`btn btn--xl ${canResume ? 'btn--ghost' : 'btn--primary'}`} onClick={onNew}>
          {t('newGame')}
        </button>
        <button className="btn btn--link" onClick={() => setSheet('rules')}>
          <Icon name="help" size={18} />
          {t('howToPlay')}
        </button>
      </nav>

      <Sheet open={sheet === 'rules'} onClose={() => setSheet(null)} title={t('howToPlay')}>
        <ol className="rules">
          {rules.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ol>
      </Sheet>
      <Sheet open={sheet === 'settings'} onClose={() => setSheet(null)} title={t('settings')}>
        <SettingsPanel settings={settings} onChange={onSettings} />
      </Sheet>
    </main>
  )
}
