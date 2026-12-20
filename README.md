# Sahra · سهرة

A team trivia party game for one shared screen: a phone passed around, a tablet, or a laptop cast to the TV (landscape puts the question on one side and the controls on the other). Arabic (RTL) and English.

## How a game works

1. Name 2–4 teams. Each team drafts **3 of 6 power-ups**: Call a friend, Two answers, The Pit (a correct answer takes the same points from a rival), Double, Shield (no steals) and Swap (replace the question).
2. Teams take turns picking categories from a catalogue of 30, with search and group filters.
3. The board has six questions per category at 200, 400 and 600 points. One tile is secretly a **star question** worth double.
4. A team opens a question; if they miss, the others can steal. The host shows the answer and taps who got it right.
5. After the board there's a **final wager question**: each team bets points on one last answer.

### Question types

| Kind | How it plays |
| --- | --- |
| `text` | Classic question and answer, no options to choose from |
| `picture` | Guess what a picture shows. A mask can hide most of it (one cropped window, a few uncovered tiles, or black and white) until the answer. Ships with: name the highlighted country on a map, name the city at the dot, landmark silhouettes, black & white flags, flag fragments, country outlines and minimalist film posters |
| `link` | Four cards; name what connects them |
| `clues` | Who am I? Three first-person clues, shown together |
| `emoji` | Emoji rebus: guess the film or saying |
| `tune` | A song or theme hook synthesized in the browser from notes in `src/tunes.ts` (no audio files) |
| `order` | Put four items in the right order |
| `closest` | Each team writes a number; nearest wins |
| `act` / `draw` / `describe` | The performer scans a QR code and the secret appears on their own phone (no account, no server: the word travels inside the link). No phone? Show it on the main screen with press-and-hold |
| `video` | Your own media file |

Copyrighted song or video clips, real logos and real film posters are deliberately not shipped. For logo or poster rounds with real artwork, add `picture` questions with `art: { src: 'q/file.png' }` only for images you own or have licensed.

Writing questions: see [CONTENT_GUIDE.md](CONTENT_GUIDE.md) for the difficulty rubric.

### Secret cards on the performer's phone

The QR code opens `<app address>#card-…`. The phone needs to reach the same address as the main screen, so host the app somewhere public (any static host) or set `VITE_PUBLIC_URL` at build time to the public address. On `localhost` the code will only work for phones that can reach that machine.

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

Packs live in `src/packs/`. Text packs use `pack(...)` with one row per question (see `trivia.ts`); any other kind uses `packQ(...)` with objects (see `pictures.ts`, `music.ts`, `play.ts`, `puzzles.ts`):

```ts
import { pack } from './helpers'

export const cars = pack(
  {
    id: 'cars',            // unique, used in saved history
    glyph: '🚗',
    name: { ar: 'سيارات', en: 'Cars' },
    blurb: { ar: 'ماركات وموديلات', en: 'Makes and models' },
  },
  [
    // [points, question AR, question EN, answer AR, answer EN]
    [200, 'سؤال؟', 'Question?', 'جواب', 'Answer'],
  ],
)
```

Each pack also needs `group` (catalogue filter) and `hue` (card colour). Then add it to the list in `src/packs/index.ts`. In development, the console flags packs with too few questions, picture questions without art, link questions without four items, and similar mistakes. Each pack needs **at least two questions per tier** (200/400/600). More questions per tier mean more games before repeats. Images can go in `public/` and be referenced as `'q/cars-1.jpg'`.

Picture art:
- Flags: add the code to `src/art/flags.ts` (artwork from the MIT-licensed `flag-icons` package). Pick a crop window `[x, y, size]` in percent that is a fair puzzle, not a giveaway: no visible text.
- Country outlines: add the country to `scripts/gen-shapes.mjs` and run `npm run gen:shapes` (Natural Earth, public domain).
- Maps: `art: { map: 'africa', hi: 'Chad' }` highlights a country (Natural Earth name); `art: { map: 'mideast', dot: [lon, lat] }` drops a pin. Regions are in `scripts/gen-maps.mjs` (`npm run gen:maps`).
- Landmarks: original silhouettes in `src/art/landmarks.tsx` (400×300).
- Black and white: add `mask: { mono: true }` to any picture.
- Posters: draw an original minimal SVG in `src/art/posters.tsx` (300×450).

### Announcer clips

The English announcer plays pre-recorded clips (Azure neural voice, Brian HD). Each clip is kept in `voice-src/en/`; the game is served one packed file per question pack in `public/voice/en/`. After adding or editing English questions, run `npm run gen:announcer` with `AZURE_SPEECH_KEY` (and optionally `AZURE_SPEECH_REGION`, default `northeurope`) set. Only new or changed clips are recorded; a question whose text changed stays silent until it is re-recorded. Performer rounds (act, draw, describe) are not read aloud.

## Rebranding

The name, colours, fonts and decorative pattern live in one file: `src/brand/brand.ts`.

- `name`, `tagline`, `description`: shown in the app, the page title, the install manifest and the secret cards.
- `id`: prefix for saved data on the device. Changing it starts everyone fresh.
- `colors`: every colour in the interface comes from these (as CSS variables like `--accent`, `--team-1`).
- `fonts`: family names. Swap the font imports in `src/brand/fonts.ts` to match.
- `pattern`: the woven band style (`sadu`, `stripes` or `dots`).

The icon, theme colour and manifest are generated from the same file at build time.

The logo (`src/brand/Logo.tsx`) is a 3D game title: the Arabic name with one dark rim, a diagonal extrusion, a bevelled glossy face and a glint that sweeps across; if the name ends in ة, its dots become gems. Its colours are `logoColors` and its font is `logoFont` in `brand.ts` (any Google Font). After changing the name or font, run `npm run gen:logo` to regenerate the letter outlines (`src/brand/logo.ts`, shaped with HarfBuzz; fonts under the SIL Open Font License). The app icon is built from the same colours.

## Structure

```
src/
  types.ts            data model
  i18n.tsx            UI strings (AR/EN), language toggle, number formatting
  game/logic.ts       game rules as a pure reducer
  game/useGame.ts     persistence + undo
  packs/              question packs
  screens/            Home, Setup, Draft, Pick, Board, Question, Final, Results, Store
  brand/              name, colours, fonts (rebrand here)
  art/                flag, country-outline and poster artwork
  components/         band, picture, secret card + QR, scoreboard, sheet, countdown, icons
  sound.ts            synthesized sound effects (no audio files)
```
