import { useEffect, useState } from 'react'
import { QUIP_EVENT, type Quip } from '../adlibs'

/** The host's latest quip, as a caption that drops in at the top and slips away. */
export function HostQuip() {
  const [q, setQ] = useState<Quip | null>(null)
  useEffect(() => {
    const on = (e: Event) => setQ((e as CustomEvent<Quip>).detail)
    window.addEventListener(QUIP_EVENT, on)
    return () => window.removeEventListener(QUIP_EVENT, on)
  }, [])
  useEffect(() => {
    if (!q) return
    const id = setTimeout(() => setQ(null), 3400)
    return () => clearTimeout(id)
  }, [q])
  if (!q) return null
  return (
    <div className="quip" key={q.at} role="status" aria-live="polite">
      <span className="quip__mic" aria-hidden="true">
        🎙️
      </span>
      <span dir="auto">{q.text}</span>
    </div>
  )
}
