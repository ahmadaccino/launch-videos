# TSA PreCheck starts near you

The launch film for the TSA provider finder: 22 seconds, 1920 x 1080, 30 fps, silent.
A HyperFrames project; the render is `out/TSA-PreCheck-Motion.mp4`.

```sh
bun install          # once, at the repository root
bun run dev          # build, then the HyperFrames preview
bun run check        # build, then lint + runtime + layout checks
bun run render       # writes out/TSA-PreCheck-Motion.mp4
bun run diff -- ref/remotion-master.mp4 out/TSA-PreCheck-Motion.mp4   # score a render against the reference
bun run typecheck
```

## How it is put together

`src/` is the source. `bun run build` writes `index.html` and `compositions/*.html`, the files
HyperFrames renders; do not edit those by hand.

| File | What it holds |
| --- | --- |
| `src/film.ts` | The film: size, frame rate, the four scenes in order. |
| `src/scenes/<scene>.ts` | A scene's markup and styles, with its frame table. |
| `src/scenes/<scene>.runtime.ts` | The scene's timeline, written in frames with `@launch/kit`. |
| `src/geometry.ts` | Every size, derived from measurements of the live product. Shared by markup and timelines. |
| `src/brand.ts` | America's tokens, fonts and icons. |

| Scene | What happens |
| --- | --- |
| `s01-ask` | "Hello, America" becomes the America.gov wordmark, the composer arrives and the question types on. Send floods the frame navy. |
| `s02-finder` | The ZIP field takes 20001, closes in around the digits and becomes the map's location pill. The map opens out from behind the pill, pins ripple out, and the camera goes to one pin. The pin is pressed and the map blurs out to white. |
| `s03-location` | A phone fades up with that location selected. The location sheet slides up, the camera moves in and holds on it so the name, address and hours can be read, then goes on to Make appointment. The button is pressed, the phone falls away, and the button opens out into the navy of the sign-off. |
| `s04-signoff` | "Book with the provider." and the wordmark. |

Each scene ends on the plate the next one starts on, so the scenes meet on plain cuts and can be
retimed independently in `src/film.ts`.

Simple moves are ordinary tweens on the element (`pop`, `rise`, `typeOn`, `press`, `drift` from
`@launch/kit`). Anything that is a combination of moves, such as the camera or the ZIP field
turning into the pill, is a set of tweened numbers (`S.state`) drawn by one `S.render`.

## Where the UI comes from

Every piece of product UI is either a capture of the real thing or drawn from sizes measured off it.

- The composer, the phone map and the location sheet are captures of the real UI (`assets/`).
- The ZIP field, the map pills and the price pins are drawn in code from sizes measured off the
  live components, because they have to animate.
- Colours and easings are America's tokens from `packages/ui/styles.css`; icons are the paths
  from `@america/ui/icons`; fonts and the wordmark come from the America repo.

To refresh the captures, run the TSA workbench in the America repo
(`LGATE_TSA=2 LGATE_WORKBENCH=2 bun dev`, port 12870), then `bun run capture`. It writes
`assets/v3`: the wide map, the pin coordinates, and the phone with a location open. The scenario
is Washington, DC (ZIP 20001). Fees and hours are whatever that session returned, not a promise of
price or availability, and no appointment is submitted: the film ends at the provider link.

## History

The film was first built in Remotion; `TRANSLATION_NOTES.md` records the move to HyperFrames and
how the two were compared. `launch-video-transcript.md` is the review session that shaped it.
