import { useCallback, useEffect, useReducer, useRef } from 'react'
import { packById, questionById } from '../packs'
import { store } from '../storage'
import type { GameState } from '../types'
import { DEFAULT_SETTINGS, initialState, reducer, type Action } from './logic'

const KEY = 'game.v2'
const UNDOABLE = new Set<Action['type']>(['award', 'adjust', 'end', 'finalFinish'])

/** Every pack and question a saved game refers to still exists. */
function fits(s: GameState) {
  return (
    Array.isArray(s.teams) &&
    (s.picks ?? []).every((id) => packById(id)) &&
    (s.cells ?? []).every((c) => packById(c.packId) && questionById(c.questionId)) &&
    (!s.final || !!questionById(s.final.questionId))
  )
}

function load(): GameState {
  try {
    const raw = store.get(KEY)
    if (raw) {
      const s = JSON.parse(raw) as GameState
      const settings = { ...DEFAULT_SETTINGS, ...s.settings }
      // A game saved by an older version can name packs or questions that have since been removed:
      // start fresh (keeping settings) rather than crash on them.
      return fits(s) ? { ...s, settings } : initialState(settings)
    }
  } catch {
    /* corrupted save: start fresh */
  }
  return initialState()
}

/** Game state with persistence to localStorage and a short undo stack. */
export function useGame() {
  const [state, rawDispatch] = useReducer(reducer, undefined, load)
  const history = useRef<GameState[]>([])
  const stateRef = useRef(state)
  stateRef.current = state

  useEffect(() => {
    store.set(KEY, JSON.stringify(state))
  }, [state])

  const dispatch = useCallback((a: Action) => {
    if (UNDOABLE.has(a.type)) {
      history.current = [...history.current.slice(-19), stateRef.current]
    }
    if (a.type === 'reset' || a.type === 'start') history.current = []
    rawDispatch(a)
  }, [])

  const undo = useCallback(() => {
    const prev = history.current.pop()
    if (prev) rawDispatch({ type: 'restore', state: prev })
  }, [])

  return { state, dispatch, undo, canUndo: history.current.length > 0 }
}
