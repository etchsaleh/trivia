import { useState } from 'react'
import { Icon } from '../components/Icon'
import { SaduBand } from '../components/SaduBand'
import { SettingsPanel } from '../components/SettingsPanel'
import { Sheet } from '../components/Sheet'
import { useI18n } from '../i18n'
import { useWallet } from '../store/wallet'
import { Store } from './Store'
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
  const wallet = useWallet()
  const [sheet, setSheet] = useState<'rules' | 'settings' | 'store' | null>(null)

  return (
    <main className="home">
      <div className="home__top">
        <button className="chip" onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}>
          <Icon name="globe" size={18} />
          {t('language')}
        </button>
        <div className="home__right">
          <button className="chip chip--wallet" onClick={() => setSheet('store')}>
            <Icon name="ticket" size={18} />
            {wallet.credits === 1 ? t('gamesLeftOne') : t('gamesLeft', { n: wallet.credits })}
          </button>
          <button className="iconbtn" onClick={() => setSheet('settings')} aria-label={t('settings')}>
            <Icon name="gear" />
          </button>
        </div>
      </div>

      <section className="home__hero">
        <SaduBand height={44} className="home__band" />
        <h1 className="wordmark">
          {[...t('appName')].map((ch, i) => (
            <span key={i} style={{ animationDelay: `${300 + i * 90}ms` }}>
              {ch}
            </span>
          ))}
        </h1>
        <SaduBand height={44} a="var(--lagoon)" className="home__band" />
        <p className="home__tagline">{t('tagline')}</p>
        {wallet.played === 0 && wallet.credits > 0 && <p className="home__free">{t('firstFree')}</p>}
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
        <button className="btn btn--ghost" onClick={() => setSheet('store')}>
          <Icon name="ticket" size={18} />
          {t('getGames')}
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
      <Store open={sheet === 'store'} onClose={() => setSheet(null)} />
      <Sheet open={sheet === 'settings'} onClose={() => setSheet(null)} title={t('settings')}>
        <SettingsPanel settings={settings} onChange={onSettings} />
      </Sheet>
    </main>
  )
}
