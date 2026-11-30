# TSA PreCheck starts near you

The launch film for the TSA provider finder: 22 seconds, 1920 x 1080, 30 fps, silent.
The render is `out/TSA-PreCheck-Motion.mp4`.

```sh
bun install
bun run studio      # Remotion Studio; the film is the PreCheck-Motion composition
bun run render      # writes out/TSA-PreCheck-Motion.mp4
bun run typecheck
```

## How it is put together

`src/Film.tsx` places four scenes on the timeline. Each scene is its own file and
its own composition under **Scenes** in Studio, so it can be scrubbed alone.

| Scene | What happens |
| --- | --- |
| `S01Ask` | "Hello, America" becomes the America.gov wordmark, the composer arrives and the question types on. Send floods the frame navy. |
| `S02Finder` | The ZIP field takes 20001, closes in around the digits and becomes the map's location pill. The map opens out from behind the pill, pins ripple out, and the camera goes to one pin. The pin is pressed and the map blurs out to white. |
| `S03Location` | A phone fades up with that location selected. The location sheet slides up, the camera moves in and holds on it so the name, address and hours can be read, then goes on to Make appointment. The button is pressed, the phone falls away, and the button opens out into the navy of the sign-off. |
| `S04Signoff` | "Book with the provider." and the wordmark. |

The motion vocabulary in `src/lib/anim.ts` is borrowed from the ElevenLabs reel in
`../elevenlabs-reel`: its easing set, `tw`/`keys` tweens, blur-resolve entrances,
one object turning into the next instead of a cut, and a camera that never sits
still. Product transitions use America's own tokens (`--ease-drawer`,
`--ease-out-quint`).

Each scene ends on the plate the next one starts on, so the scenes meet on plain
cuts and can be retimed independently in `Film.tsx`.

## Where the UI comes from

Every piece of product UI is either a capture of the real thing or drawn from sizes measured off it.

- The composer, the phone map and the location sheet are captures of the real UI.
- The ZIP field, the map pills and the price pins are drawn in code from sizes
  measured off the live components, because they have to animate. The
  **Elements** composition shows them beside captures of the real ones; render it
  with `bunx remotion still src/index.ts Elements out/check/elements.png` after
  changing `src/lib/ui.tsx`.
- Colours and easings in `src/lib/brand.ts` and `src/lib/anim.ts` are America's
  tokens from `packages/ui/styles.css`. Icons in `src/lib/icons.tsx` are generated
  from `@america/ui/icons`. Fonts and the wordmark come from the America repo.

To refresh the captures, run the TSA workbench in the America repo
(`LGATE_TSA=2 LGATE_WORKBENCH=2 bun dev`, port 12870), then `bun run capture`.
It writes `public/v3`: the wide map, the pin coordinates, and the phone with a
location open. The scenario is Washington, DC (ZIP 20001). Fees and hours are
whatever that session returned, not a promise of price or availability, and no
appointment is submitted: the film ends at the provider link.

## Older cuts

`src/legacy/Walkthrough.tsx` is the first cut, a narrated walkthrough with a
soundtrack, registered under **Legacy** in Studio. `public/*.png`, `public/score.wav`,
`score.py` and `motion-score.py` belong to it and to an earlier version of the
motion cut.
