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
   * Font the Arabic logo is drawn from (a path in the google/fonts GitHub repo,
   * SIL Open Font License). Run `npm run gen:logo` after changing it or the name.
   */
  logoFont: { file: string; wght?: number }
  /** The 3D logo: face gradient (top to bottom), extrusion (top to bottom), gem dots, rim. */
  logoColors: {
    face: [string, string, string]
    bevel: string
    side: [string, string]
    gem: [string, string, string]
    gemSide: string
    rim: string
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
    accent: '#ff5c8a',
    team: ['#e2493b', '#22b3a6', '#9cc24a', '#a77be0'],
    danger: '#e2493b',
    success: '#9cc24a',
  },
  fonts: {
    display: "'Lalezar', 'Readex Pro Variable', system-ui, sans-serif",
    text: "'Readex Pro Variable', system-ui, -apple-system, 'Segoe UI', sans-serif",
  },
  pattern: 'sadu',
  logoFont: { file: 'ofl/kufam/Kufam[wght].ttf', wght: 900 },
  logoColors: {
    face: ['#ffffff', '#9fe8ff', '#3aa6f5'],
    bevel: '#ffffff',
    side: ['#6a3bd1', '#22104f'],
    gem: ['#ffc2d6', '#ff5c8a', '#c41d5a'],
    gemSide: '#7a0f3a',
    rim: '#0e0a2b',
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

/** App icon, generated from the logo colours: the two gem dots of the logo's ة, in 3D. Replace with your own SVG if you like. */
export function iconSvg(b: Brand = BRAND): string {
  const c = b.logoColors
  const gem = (x: number, y: number) =>
    `<rect x="${x}" y="${y + 6}" width="18" height="18" rx="6" fill="${c.rim}" stroke="${c.rim}" stroke-width="6"/>` +
    `<rect x="${x}" y="${y + 4}" width="18" height="18" rx="6" fill="${c.gemSide}"/>` +
    `<rect x="${x}" y="${y - 1}" width="18" height="18" rx="6" fill="${c.gem[0]}"/>` +
    `<rect x="${x}" y="${y}" width="18" height="18" rx="6" fill="url(#g)"/>` +
    `<rect x="${x + 3}" y="${y + 2}" width="12" height="5" rx="2.5" fill="#fff" opacity=".45"/>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.gem[0]}"/><stop offset=".5" stop-color="${c.gem[1]}"/><stop offset="1" stop-color="${c.gem[2]}"/></linearGradient></defs><rect width="64" height="64" rx="14" fill="${b.colors.bg}"/>${gem(10, 20)}${gem(36, 20)}<path transform="translate(50 12) scale(5)" d="M0-1C.1-.1.1-.1 1 0 .1.1.1.1 0 1-.1.1-.1.1-1 0-.1-.1-.1-.1 0-1Z" fill="${c.face[1]}"/></svg>`
}
