# doom-on-vercel

Launch film for [ahmadaccino/doom-on-vercel](https://github.com/ahmadaccino/doom-on-vercel): 1920 x 1080, 30 fps, 25.7 s, silent.
`bun run dev | check | render`; edit `src/`, never `index.html` or `compositions/`.

## Shape

Claim and proof. `s01` every player gets their own Linux machine, booted inside one function call; to prove it, it runs Doom;
`s03` the guest's console in four seconds, then the game's own wipe; `s04` the game, everything it
runs inside, and its frames leaving over the WebSocket; `s05` the function's length and the name.

## What is real

- `assets/game/atlas.png`: 252 frames of one session. `scripts/capture.mjs` serves the project's own
  `api/play.js` and drives it over WebSocket as `public/game.js` does; `capture/take.input.json` is the key
  script, `capture/take.meta.json` the arrival time of every frame. The film plays them at that cadence.
- `capture/guest-console.txt`: kernel log and Doom's start-up from the same guest (`scripts/probe.mjs`).
- The engine was built with `scripts/build-engine-mac.sh` (the project's script with a local zig), and the
  IWAD is the shareware `DOOM1.WAD` v1.9 (sha1 `5b2e249b…bc1d`). To use another IWAD, re-run the capture.

## The film's own moves (`src/lib/fx.ts`)

- `melt`: Doom's screen wipe (`f_wipe.c`) on any element, in 12 px columns. Kept for the page, the console, "booted inside one function call" and the name; every other line uses a kit reveal chosen by its role.
- `frameAt` / `showFrame`: the recorded session as a function of time.
