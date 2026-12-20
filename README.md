# Majlis · مجلس

A team trivia party game for one shared screen: a phone passed around, a tablet, or a laptop on the TV. Arabic (RTL) and English.

## How a game works

1. Name 2–4 teams. Each team drafts **3 of 6 power-ups**: Call a friend, Two answers, The Pit (a correct answer takes the same points from a rival), Double, Shield (no steals) and Swap (replace the question).
2. Teams take turns picking categories from a catalogue of 26, with search and group filters.
3. The board has six questions per category at 200, 400 and 600 points. One tile is secretly **golden** and worth double.
4. A team opens a question; if they miss, the others can steal. The host shows the answer and taps who got it right.
5. After the board there's a **final wager question**: each team bets points on one last answer.

### Question types

| Kind | How it plays |
| --- | --- |
| `text` | Classic question and answer |
| `choice` | Four options; the right one lights up |
| `flag` | A flag starts zoomed in and slowly pulls back |
| `emoji` | Emoji rebus: guess the film or saying |
| `tune` | A public-domain melody synthesized in the browser (no recordings, nothing to license) |
| `clues` | Clues revealed one at a time |
| `order` | Put four items in the right order |
| `closest` | Each team writes a number; nearest wins |
| `hum` / `act` / `draw` / `describe` | A performer secretly sees the answer (press and hold), then hums, acts, draws on screen, or describes without the banned words |
| `image` / `video` | Your own media file |

Copyrighted song or video clips are deliberately not used. Add `image`/`video` questions only with media you own or have licensed.

## Payments

Players get 1 free game, then buy game bundles (1/3/5/10). Prices are in `src/store/catalog.ts`.
Checkout runs through the `PaymentProvider` interface in `src/store/payments.ts`. Today it uses a **demo provider** that takes no money and collects no card details.
For production, add a small backend that creates charges with the gateway (e.g. Tap Payments: mada, KNET, Apple Pay, STC Pay). It should credit accounts from the gateway's webhook, and also hold the game balance (`src/store/wallet.tsx` keeps it on the device in the demo).

## Develop

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # static site in dist/ (deploy to any static host)
npm run build:single # one self-contained HTML file in dist-single/
```

The `dist/` build includes a web app manifest and a service worker. It can be added to a phone's home screen and works offline after the first visit.

## Adding question packs

Packs live in `src/packs/`. Text packs use `pack(...)` with one row per question; any other kind uses `packQ(...)` with objects (see `flags.ts`, `music.ts`, `play.ts`, `puzzles.ts`):

```ts
import { pack } from './helpers'

export default pack(
  {
    id: 'cars',            // unique, used in saved history
    glyph: '🚗',
    name: { ar: 'سيارات', en: 'Cars' },
    blurb: { ar: 'ماركات وموديلات', en: 'Makes and models' },
  },
  [
    // [points, question AR, question EN, answer AR, answer EN, optional image URL]
    [200, 'سؤال؟', 'Question?', 'جواب', 'Answer'],
  ],
)
```

Each pack also needs `group` (catalogue filter) and `hue` (card colour). Then add it to the list in `src/packs/index.ts`. In development, the console flags packs with too few questions, choice answers missing from the options, and similar mistakes. Each pack needs **at least two questions per tier** (200/400/600). More questions per tier mean more games before repeats. Images can go in `public/` and be referenced as `'q/cars-1.jpg'`.

## Structure

```
src/
  types.ts            data model
  i18n.tsx            UI strings (AR/EN), language toggle, number formatting
  game/logic.ts       game rules as a pure reducer
  game/useGame.ts     persistence + undo
  packs/              question packs
  screens/            Home, Setup, Pick, Board, Question, Results
  components/         Sadu band, scoreboard, sheet, countdown, icons
  sound.ts            synthesized sound effects (no audio files)
```
