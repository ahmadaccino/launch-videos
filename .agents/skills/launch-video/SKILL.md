---
name: launch-video
description: Art-directs and builds product launch films to the standard of the launch-videos collection, in HyperFrames with the @launch/kit motion library, and writes the announcement post. Use when asked for a launch video, feature demo, product film, motion ad or announcement tweet; when handed reference videos to match or study; when a film looks like a slideshow, a diagram or a presentation and needs an idea, a world and a hero frame; when choosing a film's concept, look, structure, pacing, camera, type or transitions; or when reaching for a text animation, a morph, a camera move, a gradient, glow, grain or light effect, or an end card. Holds the bar (a wall of reference frames), the method for inventing a film's world, breakdowns of nine films, catalogues of text animation and of grounds, gradients and light, the review notes that became rules, the kit, and the checks that prove a film is both true and a film.
---

# Launch video

Work in the `launch-videos` repository (`github.com/ahmadaccino/launch-videos`, locally
`~/Documents/remotion`), one Bun workspace. Films are HyperFrames projects. The `hyperframes`
skills own the render contract, the CLI, story, look and review: read `/hyperframes` first. This
skill adds the bar, the references, the method and the kit, and it never lowers what
`/hyperframes` asks for.

## Two jobs

A launch film is an idea made into pictures, with the real product inside it.

**Invent the film.** The world it happens in, the picture that explains the idea, the words it
says, the frame a viewer would screenshot. None of that is in the product. All of it is made for
the film, out of the subject (what the thing is, where it comes from, what it is like to use),
and it is as bold as the subject can carry. From the product's design the film may take its
typeface and its colours, and nothing more.

**Keep the product true.** Every screen, control, number and claim is the real one.

Neither job excuses the other. The failure this skill exists to stop has happened twice, and both
times the film was true, passed every check, and had no idea in it. Both are on
`assets/slide-wall.jpg` in this skill's folder. The first was slides: a heading beside a device,
four times. The second was a diagram: the product's own dark page as the ground, boxes with
captions for the machine, no line of its own until the end card. **Open that image and
`assets/hero-wall.jpg` before anything else.** The hero wall is twenty-four frames from eight
films: that is the bar.

| Path | What it is |
| --- | --- |
| `assets/hero-wall.jpg`, `assets/slide-wall.jpg` (in this skill's folder) | The bar, and the failure. Look at both first. |
| `tsa-precheck/` | A finished film built on the kit: the model for structure and for proof. Its calm is America.gov's, not a default. |
| `doom-on-vercel/` | A finished film built on the kit, at the loud end, with its review in `references/feedback.md`. |
| `packages/kit/` | `@launch/kit`: eases, a frame-authored timeline, motion pieces, text blocks, surfaces, the build, the `lv` command. |
| `packages/gallery/` | Every piece and block in one short scene each. Run it to see a move before using it. |
| `firecrawl-video/`, `gemini-video/`, `grokbot-video-2/`, `synteq-video/`, `venmo-video/` | Other companies' launch films rebuilt frame by frame. References, not templates. |
| `refs/` | Seven reference videos with cut lists and overview contact sheets. |
| `tools/` | Read any video as numbered stills, measure it, compare a render against it. |
| `elevenlabs-reel/` | A brand reel recreated in Remotion. Legacy: study it, do not build on it. |

## Read before you build

| For | Read |
| --- | --- |
| Inventing the film: the pitch, where a world comes from, turning an explanation into a picture, the hero frame, the lines, the tests, two worked examples | [references/art-direction.md](references/art-direction.md) |
| Nine films taken apart: structure, how each moves, its type and surfaces | [references/films.md](references/films.md) |
| Every kind of text animation in the films | [references/type.md](references/type.md) |
| Grounds, gradients, grain and light: how each is made and moves | [references/surfaces.md](references/surfaces.md) |
| Timings measured from the films, by kit name | [references/motion.md](references/motion.md) |
| The kit: how a scene is written, every piece and block | [references/kit.md](references/kit.md) |
| The review notes that became rules | [references/feedback.md](references/feedback.md) |
| A film for America.gov: its register, and where it differs on purpose | [references/america.md](references/america.md) |
| Studying or rebuilding a reference with the tools | [references/reference-study.md](references/reference-study.md) |
| The announcement post | [references/announcement.md](references/announcement.md) |

## The rules

### The film is invented

1. **An idea you can draw.** One sentence, and one frame that says it without the sentence: the
   hero frame. It is decided first and the film is built towards it.
2. **It opens on the news.** Within the first three seconds the claim, the question or the act
   itself is on screen. A picture the viewer already knows is not a hook, however good it looks:
   when the result is familiar, the news is the claim, and the claim comes first.
3. **A world of its own.** From the product's design the film may take its typeface and its
   colours. Nothing more: not its layout, spacing, borders, surfaces or scale. The ground, the
   material, the light and the composition are made for the film, from the subject: its medium,
   its era, where it is used. Never a dark or pale void with small things floating in it.
4. **Show it happening; never label it.** An explanation becomes a picture of the thing occurring,
   at scale. Boxes with captions, tags on wires and arrows are a diagram, however the camera
   moves. Names on things the camera passes are a beat of three or four seconds, with the real
   thing running inside them; they are never the film.
5. **The film speaks, plainly.** A few authored lines, a few words each, set as type that acts: it
   fills the frame, gives way to an object, is typed, lands. They are the pitch, in the words its
   maker would use to a friend: no quips, no call and response, nothing at another product's
   expense. A caption explaining a screenshot is not a line.
6. **Scale at both ends.** The hero of every shot fills at least 40% of the frame, and at least
   once something is bigger than the frame.
7. **A new picture every two to four seconds.** Not the same layout with a new label.
8. **One move that is this film's alone,** made from the subject's own material, and rationed:
   the turn, the name, and where the subject itself does it. It is never how every line arrives,
   and no reveal of any kind is on more than three or four lines.

### The product is true

9. **Never approximate the product.** Capture the real UI or draw it from measured sizes. Its
   fonts, weights, icons, colours and easings come from its repository, verbatim.
10. **Every claim is checked before it is set in type,** against a primary source, including a
    claim the person hands you. What another product cannot do is checked in that product's own
    documentation, or not said. What the source does not say stays unsaid.
11. **Cut what is not the story.** Autocomplete rows and secondary menus are noise.

### The craft

12. **One object becomes the next.** Never cross-fade two captures of the same thing.
13. **No wasted move.** Do not zoom in only to zoom back out: arrive already framed.
14. **Hold on what must be read, and no longer.** A display line: about one second once it has
    landed, 1.3 s for two rows. Real information the viewer has to take in (an address, a table):
    1.2 s or more, filling the frame. The end card: 2 s or more.
15. **Keep it short.** The opening is under six seconds and no one explanation runs past four.
    A feature film here runs 11 to 26 s. A passage that feels finished is halved, and only what
    is missed goes back.
16. **Typing is fast and smooth.** About 0.6 s a sentence, then a beat before send.
17. **Reveals show no machinery.** No hard wipe edge, no text through a takeover, no gaps at corners.
18. **Silent unless sound is asked for.** A silent film carries its rhythm in the picture.
19. **Prove it in frames.** Never say a fix is in until the render exists and its frames were looked at.

How loud a film is comes from its subject and its audience, never from habit. America.gov films
are calm on purpose ([references/america.md](references/america.md)). A game, a developer tool or
a consumer app is not America.gov.

## Workflow

```
- [ ] 1. Brief            - [ ] 6. Real product
- [ ] 2. See              - [ ] 7. Build with the kit
- [ ] 3. Three worlds     - [ ] 8. Prove it is true, then prove it is a film
- [ ] 4. Hero frames      - [ ] 9. Render, report, announce
- [ ] 5. Direction, spec
```

**1. Brief.** The feature, the real scenario shown, the partners, the references named. Then the
three that set the register: who watches and where (usually muted, in a feed), what they should
feel in the first two seconds, and what they should feel at the end.

The brief ends with **the pitch**: what is actually new, as a claim and its proof, in two plain
sentences. "Every player gets their own Linux machine, booted inside one function call. To prove
it, it runs Doom." Before it is accepted, check every fact in it against a primary source, and
ask whether the same thing could be done an easier way: if it could, the claim is something
else. A film built on the wrong claim is rewritten from its first line, and one was
([references/feedback.md](references/feedback.md)).

**2. See.** Open `assets/hero-wall.jpg` and `assets/slide-wall.jpg`. Look at every named
reference as stills (`python3 tools/ref.py init <name> <url>`, then its `sheets/`). Find the two
or three films in [references/films.md](references/films.md) that solved a problem this film has.

**3. Three worlds.** Write three storylines as `/hyperframes` `references/story.md` §2 asks: three
different films, each with its own world, device and form. Nothing is decided before this step:
not the ground, not the type, not the look. To each storyline add its **hero frame** in one
sentence, **the lines** (every authored word, in order: the pitch, cut into lines) and **its
move**. The three must differ in ground, material and type, not only in structure, and one is
the loudest the subject can carry.
[references/art-direction.md](references/art-direction.md) has the method.

**4. Hero frames.** Build the hero frame of each storyline as a still: a scene with markup and no
timeline, in the starter's `src/scenes/`. `bun run snapshot`, then look at the three beside the
hero wall. A hero frame that would sit on the slide wall means the storyline is rewritten, not
built. Show the person the three stills, each with the pitch and its lines under it, and stop once for
their pick: the words get corrected here, not after the build. If they asked for no stops, take
the boldest one that passes the tests in art-direction.md. Then make two more stills of the
picked film, its first frame and its close, so the world holds from end to end.

**5. Direction and spec.** Answer the ten questions in art-direction.md for the picked film; they
test it, they do not generate it. Write `SPEC.md` as `/hyperframes` `references/spec.md` asks,
with four lines above LOOK: `WORLD`, `HERO`, `LINES`, `MOVE`. A beat sheet in frames.

**6. Real product.** `tsa-precheck/scripts/capture-ui.mjs` is the pattern: drive the product,
capture at a high device scale factor with dev overlays hidden and reduced motion on, and write
element rectangles to JSON so the film is laid out from data. The product goes into the film's
world as a prop, two to four times its real size, on the film's ground.

**7. Build.** `bun packages/kit/src/cli.ts new <name>` from the repository root, `bun install`,
then write scenes as [references/kit.md](references/kit.md) describes. Every film runs the same
commands: `bun run dev`, `build`, `lint`, `check`, `snapshot`, `render`, `diff`. Search the
HyperFrames registry (`/hyperframes-registry`) and the kit before hand-building a move.

**8. Prove it.** First that it is true: `bun run check` must pass (lint alone misses script
errors), then look at frames.

```bash
bun run snapshot -- --at 2.4,5.1,9.0            # stills at chosen seconds
bun run render && tools/frames.sh <film>         # every frame, half scale
python3 tools/sheet.py out 0 <last> <fps> --project <film>                  # the film, one tile a second
python3 tools/sheet.py out 300 340 2 --project <film> --crop x,y,w,h --tw 480   # a transition, close
python3 tools/sheet.py pick 12 80 150 --project <film> --cols 3 --tw 640         # chosen frames
```

`film_silent` is expected (silent unless asked), and so is `line_unread` on a display line held
about a second: `check` wants roughly twice that, and the reviewer cut it. When there is something to match:
`bun run diff -- <reference.mp4> out/<film>.mp4`.

Then that it is a film. On the one-tile-a-second sheet, with both walls open:

| Test | Fails when |
| --- | --- |
| The wall | A row of the sheet belongs on the slide wall. |
| The stranger | A tile can only be described as "a box labelled X", "a tag on a line" or "a heading beside a screenshot" (`/hyperframes` `references/review.md` §2). |
| The hero | The hero of a tile is under 40% of the frame, or the hero frame is not in the film as its still showed it. |
| The new picture | More than three tiles in a row are the same set-up and it is not a hold on something being read. |
| The words | The film's lines, read alone, do not make the claim; or the pictures, with the words covered, do not either. |
| The move | The film's own move cannot be pointed to twice, or can be pointed to more than three times. |
| The same reveal | Any one way of arriving is on more than three or four lines. |
| The hold | A display line is still on screen two seconds after it landed; the opening runs past six seconds, or one explanation past four. |
| The opening | The first three seconds show something the viewer has seen before, and the claim is not on screen. |
| The first frame | Frame 0 is not a thumbnail anyone would stop on. |

A failed test is fixed before the film is reported, the way a failed `check` is. `check` itself
will not catch any of these: the diagram film passed it.

**9. Render, report, announce.** Say what changed, the new length and which frames were looked
at; say plainly what was not verified, and which film tests were close. Apply review notes
literally; when a later note takes one back, restore exactly what was there. Then
[references/announcement.md](references/announcement.md).
