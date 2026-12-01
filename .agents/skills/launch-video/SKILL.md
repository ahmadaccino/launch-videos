---
name: launch-video
description: Art-directs and builds product launch films to the standard of the launch-videos collection, in HyperFrames with the @launch/kit motion library, and writes the announcement post. Use when asked for a launch video, feature demo, product film, motion ad or announcement tweet; when handed reference videos to match or study; when choosing a film's structure, pacing, camera, type or transitions; or when reaching for a text animation (word reveal, typing, karaoke, word swap), a morph, a camera move, a gradient, glow, grain or light effect, or an end card. Holds the review rules that set the house style, breakdowns of eight reference films including how each one moves, catalogues of their text animations and of their grounds, gradients and light, the decisions to make before any frame, the kit's pieces and blocks, and the checks that prove a film is right.
---

# Launch video

Work in the `launch-videos` repository (`github.com/ahmadaccino/launch-videos`, locally
`~/Documents/remotion`), one Bun workspace. Films are HyperFrames projects. The `hyperframes`
skills own the render contract, the CLI and general motion craft: read `/hyperframes` first and do
not restate it. This skill owns what is ours: the standard, the references, the decisions and the kit.

| Path | What it is |
| --- | --- |
| `tsa-precheck/` | The house film. Built on the kit; the model for structure and for what "done" means. |
| `packages/kit/` | `@launch/kit`: eases, a frame-authored timeline, motion pieces, blocks, the build, the `lv` command. |
| `packages/gallery/` | Every piece and block in one short scene each. Run it to see a move before using it. |
| `firecrawl-video/`, `gemini-video/`, `grokbot-video-2/`, `synteq-video/`, `venmo-video/` | Other companies' launch films rebuilt frame by frame. References, not templates. |
| `refs/` | Eight reference videos with cut lists and overview contact sheets. |
| `tools/` | Read any video as numbered stills, measure it, compare a render against it. |
| `elevenlabs-reel/` | A brand reel recreated in Remotion. Legacy: study it, do not build on it. |

## Read before you build

| For | Read |
| --- | --- |
| What the films have in common, the decisions to make, and how not to copy | [references/art-direction.md](references/art-direction.md) |
| Each reference film taken apart: structure, how it moves (eases, durations, staggers, camera, joins), what to learn, what to leave | [references/films.md](references/films.md) |
| Timings measured from the films, and where the house differs from HyperFrames' defaults | [references/motion.md](references/motion.md) |
| Every kind of text animation in the films: arriving, typing, read-along, changing in place, type with objects, leaving | [references/type.md](references/type.md) |
| Grounds, gradients, grain and light: how each is made, how it moves, recipes | [references/surfaces.md](references/surfaces.md) |
| The kit: how a scene is written, every piece and block, when to add one | [references/kit.md](references/kit.md) |
| The review notes that became rules | [references/feedback.md](references/feedback.md) |
| Studying or rebuilding a reference with the tools | [references/reference-study.md](references/reference-study.md) |
| The announcement post | [references/announcement.md](references/announcement.md) |

## The rules

Each was a review note on a real film ([references/feedback.md](references/feedback.md)).

1. **It is a film, not a presentation.** One real journey with the camera following it. No step
   headings, numbered slides or side captions.
2. **One object becomes the next.** Never cross-fade two captures of the same thing.
3. **Never approximate the product.** Capture the real UI or draw it from measured sizes. Fonts,
   weights, icons, colours and easings come from the product's repository, verbatim.
4. **Cut what is not the story.** Autocomplete rows and secondary menus are noise.
5. **No wasted move.** Do not zoom in only to zoom back out: arrive already framed.
6. **Hold on what must be read.** Fill the frame with it, at least 1.2 s. The end card at least 2 s.
7. **Typing is fast and smooth.** About 0.6 s a sentence, then a beat before send.
8. **Reveals show no machinery.** No hard wipe edge, no text through a takeover, no gaps at corners.
9. **Silent unless sound is asked for.**
10. **The look is the product's own.** Take a reference's reasoning, never its surface.
11. **Prove it in frames.** Never say a fix is in until the render exists and its frames were looked at.

## Workflow

```
- [ ] 1. Brief           - [ ] 5. Real UI
- [ ] 2. References      - [ ] 6. Build with the kit
- [ ] 3. Direction       - [ ] 7. Prove it
- [ ] 4. Story and spec  - [ ] 8. Render, report, announce
```

**1. Brief.** The feature, the one question a user asks to reach it, the real scenario shown, the
partners, the references named. The film ends where the product hands off.

**2. References.** Look at every named reference as stills before anything else
(`python3 tools/ref.py init <name> <url>`, then its `sheets/`). Find the two or three films in
[references/films.md](references/films.md) that solved a problem this film has, and say which problem.

**3. Direction.** Answer the ten questions in [references/art-direction.md](references/art-direction.md)
in writing. Then run its three tests against the plan. This is the step that keeps a new film from
being a collage of old ones.

**4. Story and spec.** `/hyperframes` `references/story.md` (three storylines that are three
different films; the person picks) and `references/spec.md` (every adjective a number, shots by
frame). A beat sheet in frames; each scene ends on the plate the next one starts on.

**5. Real UI.** `tsa-precheck/scripts/capture-ui.mjs` is the pattern: drive the product, capture at
a high device scale factor with dev overlays hidden and reduced motion on, and write element
rectangles to JSON so the film is laid out from data. Anything that must animate is drawn from
measured sizes.

**6. Build.** `bun packages/kit/src/cli.ts new <name>` from the repository root, `bun install`,
then write scenes as [references/kit.md](references/kit.md) describes. Every film runs the same
commands: `bun run dev`, `build`, `lint`, `check`, `snapshot`, `render`, `diff`. Search the
HyperFrames registry (`/hyperframes-registry`) and the kit before hand-building a move; when a move
is needed by a second film, it goes into the kit.

**7. Prove it.** `bun run check` must pass (lint alone misses script errors). Then look:

```bash
bun run snapshot -- --at 2.4,5.1,9.0            # stills at chosen seconds
bun run render && tools/frames.sh <film>         # every frame, half scale
python3 tools/sheet.py out 300 420 4 --project <film>                       # a passage as a sheet
python3 tools/sheet.py out 300 340 2 --project <film> --crop x,y,w,h --tw 480   # a transition, close
bun run diff -- <reference.mp4> out/<film>.mp4   # when there is something to match
```

Check transitions every second frame and crop into corners and edges. Count holds in frames. On a
house film two `check` warnings are expected and stay: `film_silent` (rule 9) and
`first_frame_empty` when the film opens on a fade from the plate.

**8. Render, report, announce.** Say what changed, the new length and which frames were looked at;
say plainly what was not verified. Apply review notes literally; when a later note takes one back,
restore exactly what was there. Then [references/announcement.md](references/announcement.md).
