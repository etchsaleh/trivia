import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/lalezar/arabic-400.css'
import '@fontsource/lalezar/latin-400.css'
import '@fontsource-variable/readex-pro/index.css'
import './index.css'
import App from './App'
import { I18nProvider } from './i18n'
import { WalletProvider } from './store/wallet'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <I18nProvider>
      <WalletProvider>
        <App />
      </WalletProvider>
    </I18nProvider>
  </StrictMode>,
)

// Offline support for the hosted build (skipped in dev and in the single-file build).
if (import.meta.env.PROD && import.meta.env.MODE !== 'single' && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => {})
  })
}
