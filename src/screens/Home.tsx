import { useEffect, useState } from 'react'
import { Icon } from '../components/Icon'
import { Band } from '../components/Band'
import { Logo } from '../brand/Logo'
import { SettingsPanel } from '../components/SettingsPanel'
import { Sheet } from '../components/Sheet'
import { useI18n } from '../i18n'
import { useWallet } from '../store/wallet'
import { Store } from './Store'
import { canAutoplay, loadIntro, playIntro, stopIntro } from '../sound'
import type { Settings } from '../types'

interface Props {
  canResume: boolean
  onNew: () => void
  onResume: () => void
  settings: Settings
  onSettings: (patch: Partial<Settings>) => void
}

/** The intro (jingle with the logo) runs once per visit to the site, when it first opens. */
let introShown = false
/** When "يلا نلعب" is sung in the jingle (seconds from its start): the tagline lands on each word. */
const SUNG_AT = [3.95, 4.35]

export function Home({ canResume, onNew, onResume, settings, onSettings }: Props) {
  const { t, rules, lang, setLang } = useI18n()
  const wallet = useWallet()
  const [sheet, setSheet] = useState<'rules' | 'settings' | 'store' | null>(null)
  // 'check': deciding whether sound may start on its own; 'tap': waiting for a tap to start; 'go': home is shown.
  const [intro, setIntro] = useState<'check' | 'tap' | 'go'>(() => (introShown || !settings.sound ? 'go' : 'check'))

  // Tagline word delays: in time with the song when it plays, else just after the logo lands.
  const [sung, setSung] = useState(false)
  const begin = async () => {
    introShown = true
    setSung(await playIntro())
    setIntro('go')
  }

  useEffect(() => {
    if (intro !== 'check') return
    let live = true
    void loadIntro()
    void canAutoplay().then((ok) => {
      if (!live) return
      if (ok) void begin()
      else setIntro('tap')
    })
    return () => {
      live = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Leaving home cuts the jingle short.
  useEffect(() => () => stopIntro(), [])

  if (intro !== 'go')
    return (
      <main className="home home--splash">
        {intro === 'tap' && (
          <button className="splash" onClick={() => void begin()} autoFocus>
            <span className="splash__play">
              <Icon name="play" size={44} />
            </span>
            <span className="splash__label">{t('tapToStart')}</span>
          </button>
        )}
      </main>
    )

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
        <h1 className="wordmark">
          <Logo />
        </h1>
        <p className="home__tagline" lang="ar" dir="rtl">
          {['يلا', 'نلعب'].map((w, i) => (
            <span key={w} style={{ animationDelay: `${sung ? SUNG_AT[i] : 1 + i * 0.3}s` }}>
              {w}
            </span>
          ))}
        </p>
        <Band height={28} a="var(--team-2)" className="home__band" />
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
        <div className="home__links">
          <button className="btn btn--link" onClick={() => setSheet('rules')}>
            <Icon name="help" size={18} />
            {t('howToPlay')}
          </button>
          <span className="home__dot" aria-hidden="true" />
          <button className="btn btn--link" onClick={() => setSheet('store')}>
            <Icon name="ticket" size={18} />
            {t('getGames')}
          </button>
        </div>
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
