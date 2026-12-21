import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { Icon } from '../components/Icon'
import { Band } from '../components/Band'
import { Scoreboard } from '../components/Scoreboard'
import { SettingsPanel } from '../components/SettingsPanel'
import { Confirm, Sheet } from '../components/Sheet'
import { teamColor, teamStyle } from '../components/teamColors'
import { PER_TIER, type Action } from '../game/logic'
import { useI18n } from '../i18n'
import { packById } from '../packs'
import { sfx, stopIntro } from '../sound'
import { warmPack } from '../announcer'
import type { GameState } from '../types'
import { TIERS } from '../types'
import { Question } from './Question'

interface Props {
  state: GameState
  dispatch: (a: Action) => void
  undo: () => void
  canUndo: boolean
  onQuit: () => void
}

/** Band colour pairs, cycled across categories so neighbours differ. */
const BANDS: [string, string][] = [
  ['var(--team-1)', 'var(--ink)'],
  ['var(--team-2)', 'var(--ink)'],
  ['var(--accent)', 'var(--team-1)'],
  ['var(--ink)', 'var(--team-2)'],
  ['var(--team-1)', 'var(--accent)'],
  ['var(--team-2)', 'var(--team-1)'],
  ['var(--accent)', 'var(--ink)'],
  ['var(--ink)', 'var(--team-1)'],
]

export function Board({ state, dispatch, undo, canUndo, onQuit }: Props) {
  const { t, pick, num, lang, setLang } = useI18n()
  // Fetch the announcer's clips for this board's packs ahead of time.
  const announce = state.settings.announcer && lang === 'en'
  useEffect(() => {
    if (announce) for (const id of ['host', ...state.picks]) warmPack(id)
  }, [announce, state.picks])
  const [menu, setMenu] = useState(false)
  const [settings, setSettings] = useState(false)
  const [confirm, setConfirm] = useState<'end' | 'quit' | null>(null)
  const perPack = TIERS.length * PER_TIER

  /** Open a question, zooming from the tile where the browser supports view transitions. */
  const open = (cell: number, el: HTMLElement) => {
    stopIntro()
    sfx.open()
    const go = () => dispatch({ type: 'open', cell })
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { finished: Promise<void> } }
    if (!doc.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return go()
    el.style.viewTransitionName = 'qv'
    doc.startViewTransition(() => {
      el.style.viewTransitionName = ''
      flushSync(go)
    })
  }

  const toggleFullscreen = () => {
    if (document.fullscreenElement) void document.exitFullscreen()
    else void document.documentElement.requestFullscreen?.().catch(() => {})
    setMenu(false)
  }

  return (
    <main className="screen board-screen" style={teamStyle(state.turn)}>
      <header className="board-top">
        <Scoreboard teams={state.teams} turn={state.turn} onAdjust={(team, delta) => dispatch({ type: 'adjust', team, delta })} />
        <p className="turn-banner" aria-live="polite" key={`turn-${state.turn}`}>
          <strong>{t('turnOf', { team: state.teams[state.turn].name })}</strong>
          <span>{t('pickQuestion')}</span>
        </p>
        <div className="board-tools">
          <button className="iconbtn" onClick={undo} disabled={!canUndo} aria-label={t('undo')}>
            <Icon name="undo" />
          </button>
          <button className="iconbtn" onClick={() => setMenu(true)} aria-label={t('menu')}>
            <Icon name="menu" />
          </button>
        </div>
      </header>

      <div className="board" data-n={state.picks.length}>
        {state.picks.map((packId, pi) => {
          const pack = packById(packId)!
          const cells = state.cells.slice(pi * perPack, pi * perPack + perPack)
          const [a, b] = BANDS[pi % BANDS.length]
          return (
            <section key={packId} className="cat">
              <header className="cat__head">
                <Band height={14} a={a} b={b} />
                <h2 className="cat__name">
                  <span aria-hidden="true">{pack.glyph}</span> {pick(pack.name)}
                </h2>
              </header>
              <div className="cat__tiles">
                {TIERS.map((_, row) =>
                  Array.from({ length: PER_TIER }, (_, col) => {
                    const idx = pi * perPack + col * TIERS.length + row
                    const c = cells[col * TIERS.length + row]
                    const done = c.result !== null
                    return (
                      <button
                        key={idx}
                        className={`tile ${done ? 'is-done' : ''} ${c.result === -1 ? 'is-void' : ''} ${done && c.golden ? 'is-golden' : ''}`}
                        style={
                          {
                            ['--i' as string]: pi * 3 + row + col,
                            ...(done && c.result! >= 0 ? { ['--won' as string]: teamColor(c.result!) } : {}),
                          } as React.CSSProperties
                        }
                        disabled={done}
                        onClick={(e) => open(idx, e.currentTarget)}
                        aria-label={`${pick(pack.name)} ${num(c.points)}${done ? ` (${c.result! >= 0 ? state.teams[c.result!].name : t('nobody')})` : ''}`}
                      >
                        {num(c.points)}
                      </button>
                    )
                  }),
                )}
              </div>
            </section>
          )
        })}
      </div>

      {state.active && <Question key={`q-${state.active.cell}`} state={state} dispatch={dispatch} />}

      <Sheet open={menu} onClose={() => setMenu(false)} title={t('menu')}>
        <div className="menu">
          <button className="menu__item" onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}>
            <Icon name="globe" />
            {t('language')}
          </button>
          <button className="menu__item" onClick={toggleFullscreen}>
            <Icon name="expand" />
            {t('fullscreen')}
          </button>
          <button
            className="menu__item"
            onClick={() => {
              setMenu(false)
              setSettings(true)
            }}
          >
            <Icon name="gear" />
            {t('settings')}
          </button>
          <button
            className="menu__item"
            onClick={() => {
              setMenu(false)
              setConfirm('end')
            }}
          >
            <Icon name="trophy" />
            {t('endGame')}
          </button>
          <button
            className="menu__item menu__item--danger"
            onClick={() => {
              setMenu(false)
              setConfirm('quit')
            }}
          >
            <Icon name="close" />
            {t('quitToHome')}
          </button>
        </div>
      </Sheet>

      <Sheet open={settings} onClose={() => setSettings(false)} title={t('settings')}>
        <SettingsPanel settings={state.settings} onChange={(patch) => dispatch({ type: 'settings', patch })} />
      </Sheet>

      <Confirm
        open={confirm === 'end'}
        message={t('confirmEnd')}
        confirmLabel={t('endGame')}
        onConfirm={() => dispatch({ type: 'end' })}
        onClose={() => setConfirm(null)}
      />
      <Confirm
        open={confirm === 'quit'}
        message={t('confirmQuit')}
        confirmLabel={t('quitToHome')}
        onConfirm={onQuit}
        onClose={() => setConfirm(null)}
      />
    </main>
  )
}
