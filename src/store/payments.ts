import type { Product } from './catalog'

export type PayMethod = 'applepay' | 'mada' | 'card' | 'stcpay'

export type CheckoutResult = { ok: true; receiptId: string } | { ok: false; reason: 'cancelled' | 'declined' | 'error' }

/**
 * A payment provider. The production one (e.g. Tap Payments, covering mada,
 * KNET, Apple Pay and STC Pay) will:
 *   1. ask our server to create a charge for `product.id` (the server owns the price),
 *   2. send the player to the provider's hosted checkout or Apple Pay sheet,
 *   3. credit the account from the provider's webhook, never from the browser.
 * The browser only ever displays the balance the server returns.
 */
export interface PaymentProvider {
  id: string
  /** True for the demo: the UI shows that no money is taken. */
  demo: boolean
  methods: PayMethod[]
  checkout(product: Product, method: PayMethod): Promise<CheckoutResult>
}

/** Demo checkout: waits a moment and succeeds. No card details are collected. */
export const demoProvider: PaymentProvider = {
  id: 'demo',
  demo: true,
  methods: ['applepay', 'mada', 'stcpay', 'card'],
  checkout: (product) =>
    new Promise((resolve) =>
      setTimeout(() => resolve({ ok: true, receiptId: `demo-${product.id}-${Date.now().toString(36)}` }), 1400),
    ),
}

export const provider: PaymentProvider = demoProvider
