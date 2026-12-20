# Majlis · مجلس

A team trivia party game for one shared screen: a phone passed around, a tablet, or a laptop on the TV. Arabic (RTL) and English.

## How a game works

1. Name 2–4 teams.
2. Teams take turns picking categories (3 each with 2 teams, 2 each with 3–4 teams).
3. The board shows each category with six questions: two each at 200, 400 and 600 points.
4. The team whose turn it is opens a question. A timer runs (60s by default).
5. If they get it wrong, the host opens the steal and other teams get a shorter timer (20s).
6. The host reveals the answer and taps who got it right, or Nobody. The turn passes to the next team.
7. Each team has three lifelines, each usable once per game:
   - **Call a friend**: switches the timer to a 30s call countdown.
   - **Two answers**: the team may give two answers.
   - **The Pit**: if the team answers correctly, the same points are taken from a rival.
8. When the board is empty, the results screen shows the winner.

The host can also undo the last award, adjust scores by tapping a team's score, change timers, and end the game early. Games save automatically: refreshing or closing the tab resumes where you left off. Questions already played on a device are skipped in later games, until reset in Settings.

## Develop

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # static site in dist/ (deploy to any static host)
npm run build:single # one self-contained HTML file in dist-single/
```

The `dist/` build includes a web app manifest and a service worker. It can be added to a phone's home screen and works offline after the first visit.

## Adding question packs

Packs live in `src/packs/`, one file per pack:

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

Then add it to the list in `src/packs/index.ts`. Each pack needs **at least two questions per tier** (200/400/600). More questions per tier mean more games before repeats. Images can go in `public/` and be referenced as `'q/cars-1.jpg'`.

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
