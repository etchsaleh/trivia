import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './brand/fonts'
import './index.css'
import App from './App'
import { readCard, SecretCardPage } from './components/SecretCard'
import { I18nProvider } from './i18n'
import { WalletProvider } from './store/wallet'

/** A phone that scanned a performer QR code gets only the secret card, never the game. */
function Root() {
  const [hash, setHash] = useState(location.hash)
  useEffect(() => {
    const on = () => setHash(location.hash)
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  const card = readCard(hash)
  if (card) return <SecretCardPage card={card} />
  return (
    <I18nProvider>
      <WalletProvider>
        <App />
      </WalletProvider>
    </I18nProvider>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)

// Offline support for the hosted build (skipped in dev and in the single-file build).
if (import.meta.env.PROD && import.meta.env.MODE !== 'single' && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => {})
  })
}
