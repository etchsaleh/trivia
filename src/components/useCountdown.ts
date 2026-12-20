import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * A pausable countdown. Changing `resetKey` restarts it from `seconds`.
 * Returns remaining milliseconds.
 */
export function useCountdown(seconds: number, resetKey: string, onDone?: () => void, onSecond?: (s: number) => void) {
  const total = seconds * 1000
  const [remaining, setRemaining] = useState(total)
  const [running, setRunning] = useState(true)
  const endAt = useRef(performance.now() + total)
  const left = useRef(total)
  const lastSecond = useRef(seconds)
  const cbs = useRef({ onDone, onSecond })
  cbs.current = { onDone, onSecond }

  const restart = useCallback(() => {
    left.current = total
    endAt.current = performance.now() + total
    lastSecond.current = seconds
    setRemaining(total)
    setRunning(true)
  }, [total, seconds])

  useEffect(restart, [resetKey, restart])

  useEffect(() => {
    if (!running) return
    endAt.current = performance.now() + left.current
    let raf = 0
    const tick = () => {
      const r = Math.max(0, endAt.current - performance.now())
      left.current = r
      setRemaining(r)
      const sec = Math.ceil(r / 1000)
      if (sec !== lastSecond.current) {
        lastSecond.current = sec
        cbs.current.onSecond?.(sec)
      }
      if (r <= 0) {
        setRunning(false)
        cbs.current.onDone?.()
        return
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [running])

  const toggle = useCallback(() => {
    if (left.current > 0) setRunning((r) => !r)
  }, [])

  return { remaining, total, running, toggle, restart, setRunning }
}
