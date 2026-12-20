import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { store } from '../storage'
import { FREE_GAMES, PRODUCTS } from './catalog'
import { provider, type CheckoutResult, type PayMethod } from './payments'

/**
 * The player's game balance. In the demo it lives on this device; in
 * production it comes from the server, which is the only thing allowed to
 * add credits (after a verified payment) or spend them (when a board is built).
 */
interface WalletState {
  credits: number
  played: number
  receipts: { id: string; product: string; at: number }[]
}

interface Wallet extends WalletState {
  /** Spend one game. Returns false if the balance is empty. */
  spend: () => boolean
  buy: (productId: string, method: PayMethod) => Promise<CheckoutResult>
  demo: boolean
}

const KEY = 'majlis.wallet.v1'
const Ctx = createContext<Wallet | null>(null)

function load(): WalletState {
  try {
    const raw = store.get(KEY)
    if (raw) return JSON.parse(raw)
  } catch {
    /* fall through */
  }
  return { credits: FREE_GAMES, played: 0, receipts: [] }
}

export function WalletProvider({ children }: { children: ReactNode }) {
  const [w, setW] = useState<WalletState>(load)
  const ref = useRef(w)
  ref.current = w

  useEffect(() => {
    store.set(KEY, JSON.stringify(w))
  }, [w])

  const spend = useCallback(() => {
    const cur = ref.current
    if (cur.credits < 1) return false
    const next = { ...cur, credits: cur.credits - 1, played: cur.played + 1 }
    ref.current = next
    setW(next)
    return true
  }, [])

  const buy = useCallback(async (productId: string, method: PayMethod) => {
    const product = PRODUCTS.find((p) => p.id === productId)
    if (!product) return { ok: false, reason: 'error' } as const
    const res = await provider.checkout(product, method)
    if (res.ok) {
      setW((cur) => ({
        ...cur,
        credits: cur.credits + product.games,
        receipts: [...cur.receipts, { id: res.receiptId, product: product.id, at: Date.now() }],
      }))
    }
    return res
  }, [])

  return <Ctx.Provider value={{ ...w, spend, buy, demo: provider.demo }}>{children}</Ctx.Provider>
}

export function useWallet() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useWallet outside provider')
  return v
}
