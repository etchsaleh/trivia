import { useEffect, useState } from 'react'
import { useGame } from './game/useGame'
import { Board } from './screens/Board'
import { Home } from './screens/Home'
import { Pick } from './screens/Pick'
import { Results } from './screens/Results'
import { Setup } from './screens/Setup'
import { setSoundEnabled } from './sound'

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
  const [view, setView] = useState<View>('home')

  useEffect(() => setSoundEnabled(state.settings.sound), [state.settings.sound])
  useWakeLock(view === 'game' && state.phase === 'board')

  const goHome = () => setView('home')
  const quit = () => {
    dispatch({ type: 'reset' })
    setView('home')
  }

  if (view === 'home') {
    return (
      <Home
        canResume={state.phase !== 'setup'}
        onNew={() => setView('setup')}
        onResume={() => setView('game')}
        settings={state.settings}
        onSettings={(patch) => dispatch({ type: 'settings', patch })}
      />
    )
  }

  if (view === 'setup' || state.phase === 'setup') {
    return (
      <Setup
        initialNames={state.teams.map((t) => t.name)}
        onBack={goHome}
        onStart={(names) => {
          dispatch({ type: 'start', names })
          setView('game')
        }}
      />
    )
  }

  switch (state.phase) {
    case 'pick':
      return <Pick state={state} dispatch={dispatch} onBack={goHome} />
    case 'board':
      return <Board state={state} dispatch={dispatch} undo={undo} canUndo={canUndo} onQuit={quit} />
    case 'over':
      return <Results state={state} onAgain={() => dispatch({ type: 'start', names: state.teams.map((t) => t.name) })} onHome={quit} />
  }
}
