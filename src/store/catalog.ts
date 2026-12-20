/**
 * What people can buy. Prices are placeholders to tune before launch.
 * Reference points (Dec 2026): Seen Jeem ~$6.99/game, Mkhmkh 3 KWD/game,
 * HazerFazer from ~$0.85/game in bundles.
 */
export interface Product {
  id: string
  games: number
  /** Price in minor units (halalas for SAR). */
  price: number
  badge?: 'popular' | 'best'
}

export const CURRENCY = 'SAR'

/** Games every new player gets before paying. */
export const FREE_GAMES = 1

export const PRODUCTS: Product[] = [
  { id: 'games-1', games: 1, price: 1499 },
  { id: 'games-3', games: 3, price: 3499 },
  { id: 'games-5', games: 5, price: 4999, badge: 'popular' },
  { id: 'games-10', games: 10, price: 8999, badge: 'best' },
]

export const perGame = (p: Product) => Math.round(p.price / p.games)

/** Saving compared with buying single games, in percent. */
export const saving = (p: Product) => {
  const single = PRODUCTS[0].price
  return Math.round((1 - p.price / (single * p.games)) * 100)
}

export function formatPrice(minor: number, lang: 'ar' | 'en') {
  return new Intl.NumberFormat(lang === 'ar' ? 'ar-SA' : 'en-US', {
    style: 'currency',
    currency: CURRENCY,
    minimumFractionDigits: 2,
  }).format(minor / 100)
}
