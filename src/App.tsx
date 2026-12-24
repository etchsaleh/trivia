import { useEffect, useRef, useState } from 'react'
import { useGame } from './game/useGame'
import { useI18n } from './i18n'
import { Board } from './screens/Board'
import { Draft } from './screens/Draft'
import { Final } from './screens/Final'
import { Home } from './screens/Home'
import { Pick } from './screens/Pick'
import { Results } from './screens/Results'
import { Setup } from './screens/Setup'
import { Store } from './screens/Store'
import { sayHost } from './announcer'
import { momentAfterPlay, quip } from './banter'
import { HostQuip } from './components/HostQuip'
import { setSoundEnabled } from './sound'
import { useWallet } from './store/wallet'

type View = 'home' | 'setup' | 'game'

/** Keep the screen awake while a game is on (phones dim after ~30s). */
function useWakeLock(on: boolean) {
  useEffect(() => {
    if (!on || !('wakeLock' in navigator)) return
    let lock: WakeLockSentinel | null = null
    const acquire = () => {
      navigator.wakeLock.request('screen').then((l) => (lock = l)).catch(() => {})
    }
    acquire()
    const onVis = () => document.visibilityState === 'visible' && acquire()
    document.addEventListener('visibilitychange', onVis)
    return () => {
      document.removeEventListener('visibilitychange', onVis)
      void lock?.release()
    }
  }, [on])
}

export default function App() {
  const { state, dispatch, undo, canUndo } = useGame()
  const wallet = useWallet()
  const { t, lang } = useI18n()
  const [view, setView] = useState<View>('home')
  const [store, setStore] = useState(false)

  useEffect(() => {
    setSoundEnabled(state.settings.sound)
  }, [state.settings.sound])
  // Each screen starts at the top.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [view, state.phase])
  useWakeLock(view === 'game' && (state.phase === 'board' || state.phase === 'final'))

  // After each question, the host may have something to say about it.
  const plays = state.log?.length ?? 0
  const seen = useRef(plays)
  useEffect(() => {
    const grew = plays > seen.current
    seen.current = plays
    if (!grew || view !== 'game' || state.phase !== 'board') return
    const m = momentAfterPlay(state)
    // A beat after the board comes back, so it lands as a reaction.
    if (m) {
      const id = setTimeout(() => quip(m, lang, state.settings), 500)
      return () => clearTimeout(id)
    }
  }, [plays])

  const goHome = () => setView('home')
  const quit = () => {
    dispatch({ type: 'reset' })
    setView('home')
  }

  /** Building the board is where a game is paid for. */
  const startBoard = () => {
    if (!state.paid && !wallet.spend()) {
      setStore(true)
      return
    }
    dispatch({ type: 'buildBoard' })
    if (state.settings.announcer && lang === 'en') void sayHost('welcome', lang)
  }

  let screen
  if (view === 'home') {
    screen = (
      <Home
        canResume={state.phase !== 'setup'}
        onNew={() => setView('setup')}
        onResume={() => setView('game')}
        settings={state.settings}
        onSettings={(patch) => dispatch({ type: 'settings', patch })}
      />
    )
  } else if (view === 'setup' || state.phase === 'setup') {
    screen = (
      <Setup
        initialNames={state.teams.map((tm) => tm.name)}
        onBack={goHome}
        onStart={(names) => {
          dispatch({ type: 'start', names })
          setView('game')
        }}
      />
    )
  } else {
    switch (state.phase) {
      case 'draft':
        screen = <Draft state={state} dispatch={dispatch} onBack={goHome} />
        break
      case 'pick':
        screen = <Pick state={state} dispatch={dispatch} onBack={goHome} onStart={startBoard} credits={wallet.credits} />
        break
      case 'board':
        screen = <Board state={state} dispatch={dispatch} undo={undo} canUndo={canUndo} onQuit={quit} />
        break
      case 'final':
        screen = <Final state={state} dispatch={dispatch} />
        break
      case 'over':
        screen = <Results state={state} onAgain={() => dispatch({ type: 'start', names: state.teams.map((tm) => tm.name) })} onHome={quit} />
        break
    }
  }

  return (
    <>
      {screen}
      <HostQuip />
      <Store open={store} onClose={() => setStore(false)} reason={t('outOfGames')} onBought={startBoard} />
    </>
  )
}
