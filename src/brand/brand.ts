/**
 * ─────────────────────────────────────────────────────────────
 *  BRAND & THEME: the one file to edit to rename or re-skin the app.
 * ─────────────────────────────────────────────────────────────
 * Name, tagline, colours, fonts and the decorative pattern all come
 * from here. The page title, web-app manifest, theme colour and icon
 * are generated from it at build time (see vite.config.ts).
 *
 * Fonts: change the @fontsource imports in ./fonts.ts to match `fonts`.
 *
 * This file is also read by vite.config.ts in Node, so keep it plain
 * data (no browser APIs, no import.meta).
 */

export interface Brand {
  /** Prefix for saved data on the device. Changing it resets saved games and balances. */
  id: string
  name: { ar: string; en: string }
  tagline: { ar: string; en: string }
  /** For search engines and the install prompt. */
  description: string
  colors: {
    /** Page background. */
    bg: string
    /** Cards, sheets, raised areas. */
    surface: string
    /** Borders, pressed states. */
    line: string
    /** Light "paper": tiles, answer cards. */
    paper: string
    /** Main text colour on `bg`. */
    text: string
    /** Secondary text on `bg`. */
    textDim: string
    /** Dark text on `paper` and on coloured buttons. */
    ink: string
    /** Primary buttons, points, highlights. */
    accent: string
    /** Team colours, also used for the pattern and status colours. */
    team: [string, string, string, string]
    /** Errors, urgent timer, wrong answers. */
    danger: string
    /** Correct answers, confirmations. */
    success: string
  }
  fonts: {
    /** Headlines, numbers, the wordmark. */
    display: string
    /** Everything else. */
    text: string
  }
  /** Decorative band drawn across headers and the timer. */
  pattern: 'sadu' | 'stripes' | 'dots'
}

export const BRAND: Brand = {
  id: 'majlis',
  name: { ar: 'مجلس', en: 'Majlis' },
  tagline: {
    ar: 'تحدي أسئلة وتمثيل وألحان بين الفرق على شاشة واحدة',
    en: 'Trivia, charades and tunes for teams on one screen',
  },
  description: 'A team trivia party game for one shared screen. Arabic and English.',
  colors: {
    bg: '#1a1c4a',
    surface: '#23265e',
    line: '#30347a',
    paper: '#f4ead8',
    text: '#f4ead8',
    textDim: '#b9b2c9',
    ink: '#12133a',
    accent: '#eba53a',
    team: ['#e2493b', '#22b3a6', '#9cc24a', '#a77be0'],
    danger: '#e2493b',
    success: '#9cc24a',
  },
  fonts: {
    display: "'Lalezar', 'Readex Pro Variable', system-ui, sans-serif",
    text: "'Readex Pro Variable', system-ui, -apple-system, 'Segoe UI', sans-serif",
  },
  pattern: 'sadu',
}

/** CSS custom properties for the theme. Applied at startup and baked into index.html. */
export function themeVars(b: Brand = BRAND): Record<string, string> {
  const c = b.colors
  return {
    '--bg': c.bg,
    '--surface': c.surface,
    '--line': c.line,
    '--paper': c.paper,
    '--text': c.text,
    '--text-dim': c.textDim,
    '--ink': c.ink,
    '--accent': c.accent,
    '--danger': c.danger,
    '--success': c.success,
    '--team-1': c.team[0],
    '--team-2': c.team[1],
    '--team-3': c.team[2],
    '--team-4': c.team[3],
    '--display': b.fonts.display,
    '--font': b.fonts.text,
  }
}

/** App icon, generated from the brand colours. Replace with your own SVG if you like. */
export function iconSvg(b: Brand = BRAND): string {
  const c = b.colors
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${c.bg}"/><rect x="6" y="14" width="52" height="36" rx="5" fill="${c.paper}"/><rect x="6" y="14" width="52" height="5" fill="${c.team[0]}"/><rect x="6" y="45" width="52" height="5" fill="${c.team[0]}"/><path d="M6 21h13l-6.5 8zM19 21h13l-6.5 8zM32 21h13l-6.5 8zM45 21h13l-6.5 8zM6 43h13l-6.5-8zM19 43h13l-6.5-8zM32 43h13l-6.5-8zM45 43h13l-6.5-8z" fill="${c.ink}"/></svg>`
}
