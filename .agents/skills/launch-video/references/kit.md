# The kit

`@launch/kit` (`packages/kit`) is the shared library. `packages/gallery` shows every piece and
block: `cd packages/gallery && bun run dev`, or read `src/scenes/g0*.ts`. The kit holds moves, not
looks: nothing in it has a colour, a font or a shape until a film gives it one.

## How a film is written

```
<film>/
  package.json            scripts (the same in every film) and the "launch" settings
  STORYLINES.md, SPEC.md  three worlds, then the picked one as numbers
  src/film.ts             size, frame rate, scenes in order
  src/world.ts            the film's world: ground, ink, the one accent, the display face
  src/product.ts          the product's own tokens, for drawing the product only
  src/geometry.ts         sizes measured off the product, shared by markup and timelines
  src/scenes/s01-x.ts          markup and styles, with a frame table in the header comment
  src/scenes/s01-x.runtime.ts  the timeline, in frames
  assets/                 captures, fonts, vendor scripts
  ref/                    what the film is matched against
  index.html, compositions/    built from src/ by `bun run build`: do not edit
```

A new film (`bun packages/kit/src/cli.ts new <name>`) starts as three stills, `hero-a`, `hero-b`
and `hero-c`: the hero frame of each storyline, with nothing moving. `bun run snapshot -- --at 1,3,5`
writes them. They are replaced by the film's scenes once a storyline is picked. A still is a
scene whose timeline is one line: `createScene('hero-a', 30).done(60)`.

`world.ts` and `product.ts` are separate on purpose. The film's world may use the product's
typeface and colours; the rest of the product's design (spacing, radii, borders, surfaces) only
ever styles the product. (`tsa-precheck` has one `brand.ts`, because
an America.gov film's world is America.gov's own.)

A scene's timeline (`tsa-precheck/src/scenes/s04-signoff.runtime.ts`):

```ts
import {createScene, drift, lift, pop, rise} from '@launch/kit';

const S = createScene('s04-signoff', 30);
rise(S, '#s04-line', {at: 0, dur: 16, y: 24, scale: 0.96});   // frames, not seconds
lift(S, '#s04-line', {at: 44, dur: 12, y: -36, scale: 1.03});
drift(S, '#s04-group', {from: 54, to: 145, amount: 0.035});
pop(S, '#s04-mark', {at: 54, dur: 16, from: 0.9, blur: 12});
S.done(145);                                                   // registers the timeline
```

| Call | Use |
| --- | --- |
| `S.tw(target, {prop: [from, to]}, a, b, ease)` | One move from frame `a` to `b`. Outside the range the property holds the nearer end. |
| `S.keys(target, prop, frames, values, ease)` | One property through several keyframes. |
| `S.at(frame, target, vars)` / `S.init(target, vars)` | A cut at a frame / a starting state. |
| `S.state({...})` + `S.render(fn)` | Numbers that tweens drive and one function draws: for anything that is a combination of moves (a camera, a control turning into another, a value two elements share). |
| `S.$(selector)` | The element, or an error naming the scene. |

Use a direct tween when one move owns the property. Use `state` and `render` when two or more do
(`tsa-precheck/src/scenes/s02-finder.runtime.ts` is the worked example). Element ids are prefixed
with the scene id; a runtime file imports only `@launch/kit` and plain data modules.

## Pieces

Each is one move. The gallery (`g01` to `g08`) shows every one.

**Arriving and leaving**

| Piece | What it does |
| --- | --- |
| `pop` / `popOut` | Arrive out of a blur growing the last few percent; leave the same way. |
| `rise` / `lift` | Text arriving from below; text leaving upward. |
| `landFrom` | Type on screen from its first frame, far too big, falling to size. |
| `whipOut` | Leave accelerating, straight into a cut. |
| `dimShift` | A landed line steps up and dims as the next arrives under it. |
| `typeOn` | One element per character, each fading as the next starts. `cover: true` lifts covers off captured text. |
| `press` | Dip and recover. |
| `drift` | The creep under a hold. |
| `crossfade` | Two stacked elements. Never two captures of the same thing. |
| `count` | A number rolling in place. |
| `steps(n)` | An ease in `n` equal jumps, for text typed by width and for stepped pictures. |

**Staging and shape**

| Piece | What it does |
| --- | --- |
| `camera` | A world element, a focus point and a zoom: `.to(a, b, {x, y, zoom})`, `.creep(a, b, amount)`, `.project(x, y)`. |
| `takeover` | A rounded box opens until it is the frame. |
| `flood` | A dot on the pressed control grows until its colour is the frame. |
| `softWipe` | A reveal behind a feathered straight edge. |
| `iris` | A reveal through a soft-edged circle growing from a point. |
| `drawOn` | A path stroked on (`pathLength="1"`). |
| `morphPath` | Between paths that share one command structure. For unrelated shapes, GSAP MorphSVGPlugin. |
| `rippleRank` | The order a ripple from a point reaches a set of points. |

**Surfaces** (markup and CSS from `@launch/kit/build`, motion from `@launch/kit`; [surfaces.md](surfaces.md))

| Build helper | Runtime piece | What it is |
| --- | --- | --- |
| `lobes(id, specs, {blur, ground, harden})` | `lobeDrift` | Blurred ellipses over a ground: a glow, a blob, or (hardened) liquid. Each lobe wanders on its own loop. |
| `streaks(id, {palette, focus, seed})`, `streaksCss` | `spin` | Light rays: two blurred conic fans turning against each other. |
| `grainCss({frequency, contrast})` | `grainJitter` | Film grain as a background image, stepped every frame. |
| `bandCss({core, shoulder, height})` | `lightBand` | A band of light that climbs through the frame over a join. |
| `shimmerCss(highlight)`, `shimmerTextCss(base, lit)` | `shimmer` | One highlight passing over a row, or through a line of text. |
| `gradientTextCss(gradient)` | `S.tw` on `backgroundPosition` | Text filled with a gradient. |
| CSS that reads `--gx`, `--gy`, `--ga` | `gradientDrift` | A gradient whose centre and angle move while nothing changes place. |

## Blocks

A few pieces arranged into one recognisable beat ([type.md](type.md) for when to use which).

| Block | What it is | Markup helper |
| --- | --- | --- |
| `wordReveal` | A line arriving piece by piece. Styles: `blur` (sharpening), `rise`, `ink` (faint to full), `on` (switched on with the beat), `slide` (switched on, sliding to a hard stop; `offset`, `fade`). Works on words or characters. | `splitWords(text, idPrefix)`, `splitChars` |
| `karaoke` | Words lighting up as they are said; `times` takes the frame of each word. | `splitWords` |
| `wordSwap` | One word of a line replaced in place, as many times as there are options. | stack the options in one slot |
| `inlineSwap` | A sentence opens a gap and an object arrives in it. | wrap the object in a slot `<span>` |
| `endCard` | The mark, then the line, then the hold. | |

`@launch/kit/build` also has `html`, `css`, `splitChars`, `style` and `escapeHtml` for writing
markup from data.

## The same commands in every film

```bash
bun run dev        # build, then the HyperFrames preview
bun run build      # src/ to index.html and compositions/
bun run lint       # the contract, fast
bun run check      # lint + runtime + layout + contrast: the gate
bun run snapshot   # stills (-- --at 1.5,4 | --range 2,4 | --composition <id>)
bun run render     # to the film's "launch.out"
bun run diff       # against the film's "launch.ref" (-- --at ... for a project, or pass two videos)
```

`"launch"` in a film's `package.json` sets its HyperFrames release, frame rate, output, reference
and build command. A new film: `bun packages/kit/src/cli.ts new <name>` at the repository root.

## What the build and the timeline refuse

Three mistakes that cost an afternoon each are now errors:

- **An element with a scene's own id** (`<div id="s04-wire">` inside scene `s04-wire`). The scene
  script finds the host instead of the element, and the scene renders empty. `bun run build` fails.
- **The same id twice in the film.** `bun run build` fails and names both places.
- **A tween on a state value that was never declared** (`S.tw(st, {zoom: ...})` with no `zoom` in
  `S.state({...})`). It used to set the number and redraw nothing; the scene script now throws,
  and `bun run check` shows it.

`bun run build` also deletes the built composition of a scene that has left the film.

Two more that are not errors yet:

- An effect that clones text (columns, echoes, trails) puts `data-layout-ignore` on the clones'
  parent, or `check`'s layout audit reads every copy as its own text and takes minutes.
- A tween by selector reaches only elements that exist when it is written. Cut or clone first,
  then write the tweens.

## Adding to the kit

- A move goes in when a second film needs it. Until then it lives in the film.
- It takes frames and has defaults from measurement, every one an argument.
- It carries no colour, font or copy.
- It gets a scene in `packages/gallery`, and `bun run check` there must pass.
- A whole named effect (a chart, a glitch, a caption style) is more likely in the HyperFrames
  registry: search it first (`/hyperframes-registry`).
