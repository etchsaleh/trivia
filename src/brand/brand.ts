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
  /**
   * Fonts the logo is drawn from (paths in the google/fonts GitHub repo, all
   * SIL Open Font License). Run `npm run gen:logo` after changing these or the name.
   */
  logoFonts: {
    arabic: { file: string; wght?: number }
    latin: { file: string; wght?: number }
  }
}

export const BRAND: Brand = {
  id: 'sahra',
  name: { ar: 'سهرة', en: 'Sahra' },
  tagline: {
    ar: 'تحدي معلومات بين الفرق: خرائط وأعلام ومعالم وأسئلة، على شاشة واحدة',
    en: 'Team trivia night: maps, flags, landmarks and more, on one screen',
  },
  description: 'Sahra: a team trivia game night for one shared screen. Arabic and English.',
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
  logoFonts: {
    arabic: { file: 'ofl/arefruqaa/ArefRuqaa-Bold.ttf' },
    latin: { file: 'ofl/readexpro/ReadexPro[HEXP,wght].ttf', wght: 500 },
  },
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

/** App icon, generated from the brand colours: the logo's crescent and its two star dots. Replace with your own SVG if you like. */
export function iconSvg(b: Brand = BRAND): string {
  const c = b.colors
  const star = (x: number, y: number, r: number) =>
    `<path transform="translate(${x} ${y}) scale(${r})" d="M0-1L.24-.32 1 0 .24.32 0 1-.24.32-1 0-.24-.32Z" fill="${c.accent}"/>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><mask id="m"><rect width="64" height="64" fill="#fff"/><circle cx="40" cy="25" r="17" fill="#000"/></mask><radialGradient id="g"><stop offset="0" stop-color="${c.accent}" stop-opacity=".35"/><stop offset="1" stop-color="${c.accent}" stop-opacity="0"/></radialGradient></defs><rect width="64" height="64" rx="14" fill="${c.bg}"/><circle cx="30" cy="34" r="28" fill="url(#g)"/><circle cx="30" cy="34" r="19" fill="${c.accent}" mask="url(#m)"/>${star(46, 44, 7)}${star(53, 33, 5)}<rect x="10" y="55" width="44" height="3" rx="1.5" fill="${c.team[1]}"/></svg>`
}
