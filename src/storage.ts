import { BRAND } from './brand/brand'

const k = (key: string) => `${BRAND.id}.${key}`

/** localStorage under the brand's prefix, never throwing (private mode, sandboxed frames). */
export const store = {
  get(key: string): string | null {
    try {
      return localStorage.getItem(k(key))
    } catch {
      return null
    }
  },
  set(key: string, value: string) {
    try {
      localStorage.setItem(k(key), value)
    } catch {
      /* storage unavailable: the game still works, just without saving */
    }
  },
  remove(key: string) {
    try {
      localStorage.removeItem(k(key))
    } catch {
      /* ignore */
    }
  },
}
