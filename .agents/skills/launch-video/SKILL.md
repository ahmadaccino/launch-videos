---
name: launch-video
description: Makes short product launch films in Remotion that follow one real user journey with the camera, in the style of the America.gov TSA PreCheck film, and writes the announcement post that goes with them. Use when asked for a launch video, feature demo, product film, motion ad or announcement tweet for a shipped feature; when handed reference videos to match ("in this style"); or when studying or recreating another company's launch reel frame by frame. Covers the brief, reference study, the beat sheet, capturing real product UI, motion and pacing rules, frame-pull verification, and the review feedback that set the house style.
---

# Launch video

Work in the `launch-videos` repository (`github.com/ahmadaccino/launch-videos`, locally
`~/Documents/remotion`). Paths below are relative to its root.

| Path | Use it for |
| --- | --- |
| `tsa-precheck/` | The house example. Copy its structure; read its `README.md` first. |
| `elevenlabs-reel/` | A top-tier reel recreated frame by frame: where the motion vocabulary comes from. |
| `refs/` | Reference videos, already cut-detected and laid out as contact sheets. |
| `*-video/` | HyperFrames rebuilds of other companies' launch films (Firecrawl, Gemini, Grok, Synteq, Venmo): more references to read, each with its reference video and its own `AGENTS.md`. Not the template for a house film. |
| `tools/` | Read a video as stills, measure it, and check a render against it. |

Load the `remotion-*` skills beside this one for Remotion API questions. The repository is one Bun
workspace: `bun install` at the root, then run a film's scripts from its folder.

## The rules

Each of these was a review note on a real film. The notes themselves, and what was wrong each
time, are in [references/feedback.md](references/feedback.md). Read it before the first render.

1. **It is a film, not a presentation.** One real journey, start to finish, with the camera
   following the interaction. No step headings, numbered slides or side captions. A tap, a
   word or a shape carries the viewer into the next shot.
2. **One object becomes the next.** The field turns into the pill; the button turns into the
   next plate. Never cross-fade two captures of the same thing: both are visible for a moment
   and it reads as a mistake.
3. **Never approximate the product.** Capture the real UI, or draw it from sizes measured off
   the live component, and scale each capture as one piece so padding, radius and button
   proportions survive. Fonts and weights, icons, colours and easings come from the product's
   repository, verbatim.
4. **Cut what is not the story.** Autocomplete rows, secondary dropdowns and anything else the
   product shows in passing are noise in a 20-second film.
5. **Nothing sits still, and no move is wasted.** Keep a slow drift under every hold. Do not
   zoom in only to zoom straight back out: arrive already framed.
6. **Hold on what must be read.** Fill the frame with it and hold at least 1.2 s. Hold the end
   card at least 2 s.
7. **Typing is fast and smooth.** About 0.6 s for a sentence, each letter fading in as the next
   starts, then a beat before send.
8. **Reveals show no machinery.** Soft gradient wipes, never a hard clip edge. No text visible
   through a colour takeover. No gaps beside rounded corners.
9. **Silent unless sound is asked for.**
10. **The look is the product's own.** Borrow motion from references, never their brand
    (ElevenLabs' gradient blobs and film grain stayed out of the America film).
11. **Verify in frames pulled from the render, never in playback.** Do not say something is
    fixed until the file on disk has been re-rendered and looked at. If asked "is it fixed?"
    before that, say it is not rendered yet.

## Workflow

```
- [ ] 1. Brief        - [ ] 5. Build scene by scene
- [ ] 2. References   - [ ] 6. Verify in pulled frames
- [ ] 3. Beat sheet   - [ ] 7. Render and report
- [ ] 4. Real UI      - [ ] 8. Announcement
```

### 1. Brief

Settle these before any code: the feature, the one question a user asks to reach it, the real
scenario shown (place, data, the action it ends on), who the partners are, and which references
the film should sit beside. The film ends where the product hands off; nothing is submitted.

### 2. References

Look at every reference the user names as stills before writing a beat sheet. A wrong genre
costs a full rework (the first TSA cut was "a glorified presentation").

```bash
python3 tools/ref.py init <name> <url>     # download, extract frames, find cuts, build overview sheets
python3 tools/ref.py info --ref <name>     # duration, fps, cut count, shot lengths
```

Read `refs/<name>/sheets/overview_*.jpg`. Note what the camera does, how shots join, and how
long anything is held. `refs/america-launch` is the house reference: 13 s, one phone on a
near-white plate, one hard cut, the camera pushing in on the composer while the question types
and pulling back for the answer. Numbers from every studied reference are in
[references/motion.md](references/motion.md); the measuring tools are in
[references/reference-study.md](references/reference-study.md).

### 3. Beat sheet

Write the film as scenes with frame ranges before building. 15 to 25 s at 30 fps is the range;
the TSA film is 661 frames in four scenes (ask, find, location, sign-off). Each scene ends on
the plate the next one starts on, so scenes meet on plain cuts and retime independently.

### 4. Real UI

Follow `tsa-precheck/scripts/capture-ui.mjs`: drive the product with Playwright at a high
device scale factor, hide dev-only overlays, turn on reduced motion, wait for fonts, and write
the element rectangles to JSON beside the screenshots so the film positions things from data.
Capture states separately when layers must move apart (sheet, blurred backdrop, sharp map).

Anything that has to animate is drawn in code from measured sizes, then proven against a
capture in a side-by-side still (`tsa-precheck/src/lib/Elements.tsx`) before it goes in a scene.

### 5. Build

Start from the TSA project rather than a blank scaffold:

```bash
rsync -a --exclude node_modules --exclude out --exclude '*.py' tsa-precheck/ <new-film>/
```

In the copy, keep `src/lib/anim.ts` (easings, `tw`, `keys`, `pop`, `typedChar`), `src/lib/brand.ts`
(tokens, fonts), `src/lib/icons.tsx`, the fonts (`public/display.woff2`, `public/text.woff2`,
`public/v2/text-regular.woff2`), the wordmarks and the phone bezel (`public/v2/bezel.png`).
Replace the scenes, `src/lib/ui.tsx`, `src/lib/Elements.tsx` and the captures under `public/`;
drop `src/legacy` and its registration in `Root.tsx`. Then:

- One file per scene, each an `Interactive.create` component, placed on a `Track` in `Film.tsx`
  with literal `from` and `durationInFrames`, and registered on its own under **Scenes**.
- Open every scene with a frame table (`0-18  the phone fades up ...`) and keep it true.
- Author in frames. Change a duration in the scene, `Film.tsx`, `Root.tsx` and the README together.
- For a large rework, keep the previous render beside the new one (`-before-rework.mp4`).

### 6. Verify

```bash
tools/render.sh <project> <composition> <start> <end>            # half-scale frames
python3 tools/sheet.py out <start> <end> 4 --project <project>   # contact sheet, frame-labelled
python3 tools/sheet.py out <a> <b> 2 --project <project> --crop x,y,w,h --tw 480   # a transition, close up
```

Look at the sheet. Check transitions every second frame, and crop into corners and edges:
that is where clip lines, stray rectangles and text showing through a fade are found. Count
holds in frames against rule 6.

### 7. Render and report

`bun run render`, then say what changed, the new length, and how it was checked (which frames
were pulled). Say plainly what was not verified. Apply review notes literally, one by one; when
a later note takes one back ("wait, don't decrease the kerning"), restore exactly what was there.

### 8. Announcement

See [references/announcement.md](references/announcement.md): lead with "New on <product>",
state the problem as the user's own questions, never as a partner's shortcoming, stay under
280 characters, and put the try-it link in a reply.
