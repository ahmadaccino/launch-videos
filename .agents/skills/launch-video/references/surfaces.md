# Surfaces: grounds, gradients and light

What the nine films sit on, and the light that crosses them: how each surface is made, how it
moves, and how to build one. Read `/hyperframes` `references/look.md` first.

Timings are frames at 30 fps; the 60 fps films are converted. **Build** names a kit piece
(`packages/kit`, shown in `packages/gallery` scenes `g02-shape`, `g07-surface`, `g08-light`), a
recipe, or a HyperFrames registry item (names as of 0.10.2).

The kit's surfaces carry no colour. Every helper takes its colours from the film's world, which
may use the brand's.

## What each film sits on

| Film | Ground | Texture | Gradients and light | The ground changes when |
| --- | --- | --- | --- | --- |
| America launch | One near-white plate (about `#f1f1f1`) | None | None. The only image is inside the phone | Never |
| TSA PreCheck | White; navy; paper (`linear-gradient(115deg, #fff 4%, #f4f5f3)`); navy | None | None. Shadows are the product's own tokens | Something is pressed: send floods navy, the button opens to navy |
| Doom on Vercel | Black; a light plate in the page's ink colour; the page's dark to close | None | A low glow under the opening lines, a bloom at the end of a corridor, a band into the close, all in the game's own fire | The bloom takes the frame and cools into the light plate; the band leaves the dark behind it |
| Firecrawl | Black; orange; white for the mark | None | Gradients only as tools: feathered masks, a shimmer through status text, a radial reveal | The full stop grows into the orange plate |
| Grok Bot | Near-white (`#F7F9FD`, going to pure white during a zoom); dark emerald to close | A 10 px dot grid at 14% on the dark plate | Three radial glows in the corners of the end card, drifting | A hard cut to the end card |
| Venmo | White and brand blue; a sheet of yellow; a sky | Cloud edges roughened with noise | Gradients fixed to the frame inside moving shapes; a sky wash; a soft ring on a click | The brand shape wipes; yellow columns drop in; the sky floods up |
| Synteq | Paper with a twinkling speckle; a red flash; a dark panel | Speckle; photographic plates | The red plate's three radial highlights; blur along the direction of travel | The turn (red, 0.2 s); the claims (dark panel wipes in) |
| Gemini TTS | Black | None | Everything else: corner glows, bands of light over joins, floods on clicks, a hue wheel under the pointer, gradient strokes on the waveform | A click floods it |
| ElevenLabs reel | Paper; one gradient plate per product | Film grain on every gradient plate | A blob, liquid, light leaks, streak plates, two discs | Every chapter |

Three of the nine have a flat ground throughout (America, TSA, Firecrawl), and in every one of
their frames something fills it: type the size of the frame, a map, a control at four times its
size. A flat ground with small things in the middle of it is not a ground, it is an empty frame.
The other six get their material from the subject: sound becomes light (Gemini), a creative
tool becomes gradient and grain (ElevenLabs), a game's fire becomes a bloom and a band (Doom on
Vercel), a sky, a speckled paper, a dark emerald.

## Grounds

| Surface | Made of | How it moves | Seen in | Build |
| --- | --- | --- | --- | --- |
| Flat plate | One colour, or a gradient so slight it reads as paper | It does not. The frame creeps instead | America, TSA, Firecrawl | CSS |
| Glow | Two to four blurred ellipses, or radial gradients fading to nothing, in the corners of a dark ground | The whole layer wanders about 32 px by 20 px on loops of 6.5 and 8 s, out of step. Gemini's rise and fade over 2 s | Grok Bot end card, Gemini | `lobes` + `lobeDrift` (`amount: 2` to `3`) |
| Light leak | Six ellipses in a container turned 32 degrees, blurred 80 px together | Two of them drift 3 to 4% on loops of 9 and 10 s | ElevenLabs Architect | `lobes` + `lobeDrift` |
| Blob | Five or six warm ellipses stacked off-centre, each blurred 75 to 120 px | It warms up (the inner lobes fade in over 42 f), swells to about 1.1x, then squashes into a lens in 10 f; it turns 11 degrees with a 2 degree wobble; the lobes slide 14 to 40 px on loops of 3 to 4 s | ElevenLabs prompt scene | `lobes` + `lobeDrift`, with `S.tw` on the plate's scale and the lobes' opacity |
| Liquid | Eight ellipses in five tones, blurred 44 px together, then contrast 1.25 on the wrapper so the edges re-form; a thin inner highlight at the rim | Lobes slide past each other by 9% of the plate on loops of 5.4 and 6.5 s, each turning 0.3 degrees a frame | ElevenLabs music card | `lobes` with `harden: 1.25` + `lobeDrift` (`amount: 9`) |
| Streaks | Two conic gradients of about 44 uneven wedges fanned from a point at or beyond the frame's edge, blurred 20 px; the second at 55% and shifted 6% | The fan turns 0.1 degrees a frame, the second one 0.06 the other way; the plate grows 0.15% a frame | ElevenLabs brand plates, in 13 palettes | `streaks` + `spin` |
| Dot grid | Dots of 1.15 px radius every 10 px, at 14% | It sits inside the camera, so it grows with the zoom (1.00 to 1.04) | Grok Bot end card | CSS, below |
| Speckle | About 260 squares on a 12 px grid, each fading in and out on its own period of 0.5 to 2.1 s at no more than 5% | It twinkles: every speck moves to a new cell each cycle | Synteq paper | Recipe: `speckle` in `synteq-video/assets/js/kit.js` |
| Sky wash | One linear gradient three frames tall: clear, pale, then blue | It is pulled up through the frame in 23 f: slow, fast, slow | Venmo | CSS and one `S.tw` on y |
| Cloud | Soft shapes pushed through noise (displacement 110, blur 16) so the edge is lumpy | One bank sweeps up through the frame in 17 f and fades; two rise (17 and 29 f) and then drift | Venmo (procedural in the rebuild) | Recipe: `venmo-video/compositions/s3.html` |
| Discs | Two circles with radial fills; where they overlap, a brighter lens is drawn through a clip | They close on each other and grow from 470 to 5200 px radius in 27 f, so the overlap floods the frame | ElevenLabs music into agents | Recipe: `elevenlabs-reel/src/scenes/S31Music.tsx` |
| Footage | A plate cut from footage, with type, cursor and UI drawn over it as vectors | It plays | Synteq, ElevenLabs | A HyperFrames media clip |
| Placeholder to picture | A card is a gradient tile first and resolves into its photograph over 8 to 10 f | A cross-fade | ElevenLabs collage | `crossfade` |

## Texture

**Grain** is fractal noise (frequency 0.8, two octaves), made grey, centred on mid-grey so it
does not shift the plate's colour, blended as `overlay`, and moved to a new place every frame.

| Overlay opacity | Fine-detail contrast (RMS, 0 to 255) | Like |
| --- | --- | --- |
| 0.1 | 1.9 | ElevenLabs' streak plates (about 1.5 after encoding) |
| 0.2 | 3.6 | Film stock |
| 0.3 | 5.4 | ElevenLabs' gradient blob (about 5.3) |

Build: `grainCss` + `grainJitter`; registry `grain-overlay`. Grain also hides banding: a
full-frame gradient on a dark ground bands under H.264 (`/hyperframes` `references/look.md`), so a
dark living ground wants radial shapes and a trace of grain. Encoding softens grain, so judge it
in the render, never in a still.

## Light that crosses the frame

| Kind | Made of | How it moves | Seen in | Build |
| --- | --- | --- | --- | --- |
| Band of light | A wide soft band: near-white core, coloured shoulders falling to nothing | It approaches from below for 20 to 30 f, then its core goes through the frame in 5 to 13 f, still accelerating. Six times, each over a change of scene | Gemini | `bandCss` + `lightBand` |
| Flood from a point | A dot on the control that was pressed | TSA: a 4 px dot grows 1100 times in 19 f on `travel`. Firecrawl: 95 times in 9 f, geometrically. Gemini: green fills the ground and flashes to white in 4 to 8 f | TSA, Firecrawl, Gemini | `flood` |
| Columns | Four solid columns | Each grows the full height in 8.5 f, decelerating, alternately from the top and the bottom, 1 f apart; the sheet then drains to white over 13 f | Venmo | `S.tw` on height, one call a column |
| Flash | A full plate for a few frames | In and out on cuts, 6 f. One line keeps rising across both cuts with a vertical blur of 16 px clearing over 7.5 f | Synteq's red | `S.at` on a plate |
| Shimmer | One highlight 36% of the element wide | It crosses left to right in 14 f, linear | Firecrawl tool rows | `shimmerCss` or `shimmerTextCss` + `shimmer` |
| Click ring | A blurred copy of the pressed control's own fill | 1x to 1.22x at 70% in 2.5 f, then to 1.6x fading over 6 f | Venmo | `S.tw` on a copy with `filter: blur(18px)` |
| Hue wheel | A radial gradient of six hues centred just under a button | On hover the hues turn through the spectrum in about 17 f; the outline and outer glow change colour with them; the button then opens into the next card | Gemini "Replicate voice" | Recipe: `gemini-video/compositions/s12.html` |
| Radial reveal | A soft-edged circular mask | Radius 120 to 900 px in 18 f (Firecrawl's carousel); a circle wipe over 16 f (ElevenLabs) | Firecrawl, ElevenLabs | `iris` |
| Feathered wipe | A linear mask whose edge is 10 to 23% of the element wide | 5 to 20 f | TSA ".gov" (23%), Firecrawl wordmark (18%) and streamed lines (10%) | `softWipe` |
| White-out | White rising over everything, or the ground itself going to pure white | Venmo thins out into cloud; Grok Bot's ground goes to white during a zoom so no edge of the window shows | Venmo, Grok Bot | `S.tw` on opacity or background colour |
| Light that follows a voice | 41 capsules with a green-to-amber gradient stroke and a rim highlight; a sphere of dots; a field of 4,200 dots with a warm band | Heights ripple outward from the centre with the voice; a glow along the bottom rises while a voice plays | Gemini, ElevenLabs | Loudness and band levels for every frame, computed once from the soundtrack (`gemini-video/tools/audio_env.py`), so it stays deterministic; `GV.wave` and `GV.sphere` in `gemini-video/assets/gv.js` |

## Gradients inside things

- **Fixed to the frame, not to the shape.** Venmo's wedges are filled from gradients defined in
  frame coordinates (`gradientUnits="userSpaceOnUse"`), so moving polygons uncover one continuous
  field instead of each carrying its own.
- **Text.** A word filled with a gradient that moves through it (`gradientTextCss`), or a
  highlight passing through grey text (`shimmerTextCss`). Gemini turns a white word green-to-amber
  over 5 f.
- **Strokes.** Gemini's waveform bars share one gradient across the whole row, so colour belongs
  to the position on screen, not to the bar.
- **A gradient that follows a value.** Gemini's sphere mixes three stops from blue-teal to
  yellow-green as the voice changes (`mixRgb`).
- **A ground that changes colour.** ElevenLabs goes charcoal, soft grey, paper inside one scene
  (`S.tw` on `backgroundColor`).
- **Stops that drift.** `gradientDrift` moves a gradient's centre and angle through CSS variables
  while no element changes place.
- **A vignette to hold a glow.** Gemini masks a glow with a radial gradient so it stays in its
  corner.

## Blur as a surface

- **Depth of field.** Unselected rows are blurred; the chosen one is sharp and grows over 12 f
  (Gemini).
- **Blur along the direction of travel.** An SVG `feGaussianBlur` with `stdDeviation="0 N"`
  blurs vertically only. Synteq sets N from speed (0.22 of the px moved that frame, above 6 px),
  or keys it 16 to 0 over 7.5 f, or uses a single 13 px frame when a layout jumps.
- **Blur as the join.** Everything blurs and fades over 4 to 8 f before a cut (Gemini), or the
  subject changes inside a blur while the ground stays (TSA, ElevenLabs): `lift`, `popOut`, `pop`.

## Rules

1. **The ground is chosen for the film.** It can be one of the brand's colours at the size of the
   frame (Firecrawl's orange, America.gov's navy). It is never there because the product's page
   has that background ([art-direction.md](art-direction.md), "The world"). Flat is a choice that
   then needs scale to carry the frame; alive is a choice that needs a reason in the subject.
2. **The ground is slower than anything on it.** Loops of 3 to 10 s, travel of 2 to 9% of the
   plate. A loop must not visibly repeat inside a shot.
3. **Light has a cause.** A press floods, a voice moves the waveform, a join gets the band, work
   in progress gets the shimmer, a shot is a flash. Look for the causes the subject offers and
   use them at the size of the frame: at least one colour or light event that fills it.
4. **It stays deterministic.** Positions are functions of the frame (`seeded`, sines of the frame
   number). Never `Math.random()` or the clock.
5. **Check the cost.** Blur the container once instead of each lobe where the look allows, and
   watch the render time: large blurs on full-frame layers are the slowest thing in a film.
6. **Text over a living ground still has to read** at its worst frame. `bun run check` samples
   contrast through the film.
7. **Signatures stay where they are:** ElevenLabs' blob and grain, Gemini's orb and palette,
   Venmo's wedge, Synteq's speckle and red flash. The kind of surface is free to use.

## Recipes

A glow with a trace of grain. Markup and styles in the scene file, motion in its runtime file:

```ts
// src/scenes/s02-x.ts
import {css, grainCss, html, lobes} from '@launch/kit/build';

html`
  ${lobes('s02-glow', [
    {color: brand.accent, x: 10, y: 82, w: 60, h: 70},   // centre and size, in % of the plate
    {color: brand.deep, x: 94, y: 8, w: 46, h: 50},
  ], {blur: 100, ground: brand.ink})}
  <div id="s02-grain"></div>
`;
css`
  #s02-grain { position: absolute; inset: 0; background-image: ${grainCss()}; mix-blend-mode: overlay; opacity: 0.12; }
`;

// src/scenes/s02-x.runtime.ts
lobeDrift(S, S.$('#s02-glow'), {from: 0, to: 180, amount: 3});
grainJitter(S, S.$('#s02-grain'), {from: 0, to: 180});
```

The others follow the same split:

```ts
// liquid: more lobes, less blur, hardened
lobes('s03-liquid', eightLobes, {blur: 44, ground: brand.mid, harden: 1.25});
lobeDrift(S, S.$('#s03-liquid'), {from: 0, to: 120, amount: 9});

// light rays from below the bottom-left corner
streaks('s04-rays', {palette: brand.rays, focus: [8, 112], seed: 'launch'});
spin(S, S.$('#s04-rays'), {from: 0, to: 90});

// a band of light over a join (the frame is 1080 px high)
css`#s05-band { ${bandCss({core: '#fff', shoulder: brand.accentSoft, height: 620})} }`;
lightBand(S, '#s05-band', {at: 96, from: 1200, to: -760});

// a highlight through status text, and through a row
css`#s06-status { ${shimmerTextCss(brand.muted, brand.ink)} }  #s06-row-light { ${shimmerCss('rgba(255,255,255,0.3)')} }`;
shimmer(S, S.$('#s06-status'), {at: 16});

// the pressed control floods the frame: a 4 px dot placed on it
flood(S, '#s01-dot', {at: 141, size: 1100});

// a panel revealed through a soft circle, from a point inside it
iris(S, S.$('#s07-panel'), {at: 30, x: 360, y: 220, radius: 430});

// a word with a gradient moving through it
css`#s08-word { ${gradientTextCss(`linear-gradient(90deg, ${brand.ink}, ${brand.accent}, ${brand.ink})`)} background-size: 220% 100%; }`;
S.tw('#s08-word', {backgroundPosition: ['0% 50%', '100% 50%']}, 10, 60, ease.inOut);
```

Two that need no helper:

```css
/* a dot grid: put it inside the camera's world so it scales with the zoom */
.grid { background: radial-gradient(circle, rgba(63, 216, 146, 0.14) 1.15px, transparent 1.6px) 0 0 / 10px 10px; }
```

```html
<!-- blur along the direction of travel: key stdDeviation's second number with the speed -->
<svg width="0" height="0"><filter id="s09-vblur" x="-10%" y="-80%" width="120%" height="260%">
  <feGaussianBlur in="SourceGraphic" stdDeviation="0 0" /></filter></svg>
<div style="filter: url(#s09-vblur)">...</div>
```

In the registry, for whole effects rather than pieces: `mesh-gradient-bg`, `flowing-gradient`,
`aurora`, `blob`, `vfx-liquid-background`, `light-leak`, `light-sweep-pass`, `lens-flare`,
`grain-overlay`. Search the catalog before building (`/hyperframes-registry`), and give whatever
you install the product's colours.
