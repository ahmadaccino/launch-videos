# The reference films, taken apart

Each entry says what the film is, **how it moves**, what to learn and what to leave. "Leave"
names a film's material, which stays with it; the mechanism underneath is yours to use
([art-direction.md](art-direction.md), "Translate, do not copy"). Rhythm is
measured (`tools/cuts.py`, `refs/<name>/cuts.json`). Motion comes from the films' own timelines:
the TSA and Doom on Vercel films' source, frame measurements of the ElevenLabs reel and the
America launch, and the frame-matched rebuilds of the other five (their tween values are
measurements of the originals). Open `refs/<name>/sheets/overview_*.jpg` beside each entry: one tile a second.

Each entry ends its motion with a **Type** line and a **Surfaces** line. Every kind of text
animation is catalogued in [type.md](type.md); every ground, gradient and light in
[surfaces.md](surfaces.md).

Times are seconds unless a frame count is given with its frame rate.

## Rhythm

| Film | Length | Hard cuts | Median shot | Shape |
| --- | --- | --- | --- | --- |
| America launch (`refs/america-launch`) | 13 s | 1 | 6.5 s | Journey on one phone |
| TSA PreCheck (`tsa-precheck`) | 22 s | 0 visible | scenes of 4.7 to 7.1 s | Journey: ask, find, act, close |
| Doom on Vercel (`doom-on-vercel`) | 26 s | 0 visible | scenes of 4.0 to 9.5 s | Claim and proof |
| Firecrawl (`firecrawl-video`) | 19 s | 5 | 3.4 s | Claim and proof |
| Grok Bot and Allo (`grokbot-video-2`) | 20 s | 4 | 3.0 s | Character and features |
| Venmo (`venmo-video`) | 11 s | 1 | 5.4 s | Burst |
| Synteq (`synteq-video`) | 39 s | 11 | 1.9 s | Problem and turn |
| Gemini TTS (`gemini-video`) | 92 s | 6 | 9.0 s (one shot runs 43.6 s) | Narrated demo |
| ElevenLabs reel (`elevenlabs-reel`) | 158 s | 83 | 1.2 s | Montage |

## Motion personality

No two of these move alike. That is the point: the way a film moves is a choice made for its
subject, as much as its colour.

| Film | Things arrive by | Ease family | Blur | Camera | What carries a join |
| --- | --- | --- | --- | --- | --- |
| America launch | fading in place | slow in-out | none seen | one push, one pull-back | a match cut on send |
| TSA PreCheck | resolving out of a blur, slightly small | long-tailed out; in-out for camera | on every entrance and exit | pushes, a whip, a creep under holds | an object becoming the next plate |
| Doom on Vercel | by the line's job: sliding to a stop, switching on, rising, sharpening; the game's melt for the turn and the name | sharp out to arrive, in-out for the camera, a hard in to leave | on the quiet arrivals and exits only | backs out as a ratio, then flies a corridor at a steady speed | the game's own wipe; a picture turning into a wall; a bloom that becomes the plate; a band of light |
| Firecrawl | sliding 20 to 110 px, crisp | sharp out (`0.19, 1, 0.22, 1`), expo | only on exits | locked; the type moves | accelerating exits upward; a full stop that becomes the plate |
| Grok Bot | objects popping with a little overshoot; words switching on | quad and cubic, soft back-out | none | locked until a late zoom | props rising from below; text parting |
| Venmo | shapes sweeping, type landing from huge | measured curves, `power2.out` | none | pushes through shapes | the brand shape wiping the frame |
| Synteq | snapping in, sliding | `power3.out`, `expo.out`; `expo.in` to leave | a flick on each arrival; along the direction of travel on whips | rides, whips | whips, a colour flash, a panel wiping over |
| Gemini TTS | blurring in | gentle `power1` to `power3` out | on nearly every join | long glides between punch-ins | blur-outs, zoom-throughs, colour floods |
| ElevenLabs reel | resolving out of a blur | long-tailed out; a whip curve for lockups | entrances, exits, plate changes | pushes and constant drift | cuts on the beat; morphs inside a chapter |

## America launch: the America.gov reference

One phone on a near-white plate for the whole film: the home screen, a question, the answer.

**How it moves**
- Nothing moves for the first 0.9 s. Then one push in on the composer: 1.2 s, slow at both ends,
  to about 2x. It is the only large move in the first third of the film.
- The question types while the camera is close: 37 characters in 1.4 s, slow enough to follow.
  The send button turns navy as soon as there is text. A 0.3 s hold, then send.
- Send is a hard cut to a white screen, hidden inside the pull-back: the camera returns to the
  whole phone in 0.6 s, half the time the push took.
- From there the camera is locked. The question lands as a bubble, "Thinking..." sits for about a
  second, and the answer builds in place block by block: text, then form rows a few tenths apart.
- No overshoot and no decoration. Every element fades or settles into its final position.
- **Type:** only what the product itself does: the question typed at about a character a frame,
  the answer filling in block by block.
- **Surfaces:** one near-white plate and the phone's shadow. No gradient, no texture, no light.

- **Learn:** close for the action, wide for the result. A push is slow, a pull-back is quick.
- **Leave:** its quiet, unless the film is for America.gov ([america.md](america.md)).

## TSA PreCheck: the America.gov film

White, navy, paper, navy. Through-line: the ZIP code. 661 frames at 30 fps in four scenes.

**How it moves**
- **Arrivals** resolve out of a blur while growing the last few percent: scale 0.86 to 1 and
  blur 14 px to 0 over 9 to 16 frames on a long-tailed out curve (`0.16, 1, 0.3, 1`). Headlines
  also rise 24 to 32 px. Exits are the same reversed in 10 to 12 frames.
- **Camera:** a creep of 2 to 3.5% under every hold, linear. A dip to 0.985 and back over 10
  frames as something is sent. A push until the location sheet fills the frame: 22 frames,
  in-out, to 2.25x, then a 40-frame hold. A whip across the map to the chosen pin: 34 frames.
  Zoom is always interpolated as a ratio.
- **One thing becomes the next:** the send button floods the frame (a 4 px dot scaled 1100x in
  19 frames on `0.68, 0, 0.2, 1`); the ZIP field closes around its digits in 20 frames (focus
  ring gone by halfway, label lifting off, Regular cross-fading to Medium, chevron arriving in the
  second half) and is the map's pill; the map opens from behind the pill through a rounded
  clip-path in 28 frames; the pressed button's label hides (3 frames), the phone falls away (6),
  and the button opens to the frame (12).
- **Stagger:** the price pins ripple out from the ZIP 1.5 frames apart, by distance. A press is
  1, 0.92, 1 over 9 frames.
- **Product motion keeps the product's curves:** the sheet rises on America's own drawer easing.
- **Type:** whole lines resolving out of a blur; one typed question (32 characters in 19 frames,
  each fading over 3); ZIP digits landing 2.6 frames apart, then changing weight (Regular
  cross-fading to Medium) as their field becomes a pill; ".gov" uncovered behind a feathered
  edge. No word-by-word reveals.
- **Surfaces:** flat plates only (white, navy, a paper gradient too slight to see as one, navy).
  Every change of plate is a flood or an opening caused by a press. No grain, no glow.

- **Learn:** every join is caused by the last action. Holds were added in review because
  information left too soon.
- **Leave:** the field-to-pill morph on a map, the navy flood, "Hello, America".
- **Source:** `tsa-precheck/src/scenes/*`, frame tables at the top of each scene.

## Doom on Vercel: claim and proof

Ours, at the loud end. Black, a light plate, then the page's dark; the game's own fire as the one
accent. 772 frames at 30 fps in four scenes. The pitch: "Every player gets their own Linux
machine, booted inside one function call. To prove it, it runs Doom."

**How it moves**
- **The pitch, in under six seconds.** Three statements, each with its own arrival. The first row
  is on screen from frame 0 and the second slides to a stop under it (words 4 frames apart, 12
  frames each, on `sharp`); both are thrown off upward in 6 frames. The second statement melts
  in. The third resolves out of a blur, two rows 5 frames apart (16 frames, a 28 px rise), and
  lifts away in 9.
- **The game's own wipe is the film's move, three times.** Doom's screen melt, from its source:
  columns two game pixels wide, each starting up to 15 tics late and never more than a tic from
  its neighbour, falling 1, 2, 4, 8, 16 lines and then 8 a tic. On one line (14 frames in, 10
  out), on the console as it becomes the game (27 frames), and on the name (16 frames).
- **The console is real, and fast.** The kernel log prints three lines a frame and whips to each
  of three lines in 8 frames, the line lighting as it stops. Beside each, a claim switches on a
  word at a time, 2 frames apart, and the earlier claims dim to 42%. The command types in 10
  frames by its width; the game's start-up banner prints two lines a frame. Four seconds in all.
- **The camera backs out of the game as a ratio** (60 frames, in-out), so each of the five things
  it runs inside passes the frame's edge at the same pace, named on its own edge. All five hold
  44 frames with the game still playing where they leave it.
- **One picture becomes the next.** That whole frame turns 90 degrees in 24 frames and is the
  first wall of a corridor. The camera accelerates away for 24 frames, then travels at a steady
  110 px a frame. The panels on both walls are later frames of the same session, coming up out of
  the dark as a wave runs down the corridor; the key presses, as the browser sends them, go the
  other way at one and a half times the speed.
- **The bloom.** A point of light at the far end grows to 150 px over 36 frames, then takes the
  frame in 22 on a cubic: white at its core through cream, yellow, orange and red. The next line
  is masked by the same radius, so it is in the dark until the light reaches it. The light cools
  into the light plate in 8 frames.
- **The band.** Two bands of the same fire climb through the frame in about 30 frames, and the
  page's dark follows the lower shoulder up.
- **The game plays at the pace its frames arrived,** about twelve a second, from one recorded
  session. It is never smoothed.
- **Type:** ten lines and seven ways of arriving, none on more than three lines. Lit words carry
  one gradient of the game's fire across the phrase. Holds are about one second.
- **Surfaces:** black; a low glow of blurred lobes under the opening lines; the bloom; a light
  plate in the page's ink colour; the band; the page's dark for the close.

- **Learn:** the pitch first, as plain statements. A world made of the subject's own material,
  with the product lending only colours and a typeface. The loud move kept for three moments. A
  reference's mechanism in this subject's material: the brief asked for "gradient wipes like the
  Gemini video", and got the game's fire.
- **Leave:** the melt, the fire, the corridor of frames.
- **Weakest:** the first six seconds are three type cards on one black ground, and frame 0 is
  half a sentence.
- **Source:** `doom-on-vercel/src/scenes/*`; its own moves are in `doom-on-vercel/src/lib/fx.ts`.
  Its review is in [feedback.md](feedback.md).

## Firecrawl: claim and proof

Black plate, tight white grotesk, orange numerals; statement, proof, statement, proof, demo,
call to action, mark.

**How it moves**
- **Slides, not pops.** Across the film the animated properties are opacity, y and x; scale is
  almost never used. Words arrive already sharp.
- **Headlines** rise as a block (72 px in 0.7 s, expo out) while their words switch on one at a
  time. In "Check 30,000+ stores in one call." each word slides in from the right, 20 to 28 px
  over 0.3 to 0.6 s on `0.19, 1, 0.22, 1`, 0.15 to 0.2 s apart.
- **Exits accelerate.** A headline leaves upward in 0.13 s as a whip, or 36 px over 0.5 s on
  `power4.in`, straight into a clean cut. Arrivals decelerate hard; exits never ease out.
- **The carousel** is one continuous driver: product cards projected on a vertical cylinder,
  fading in radially (0.6 s), one card growing into the hero over 1.1 s (`power3.out`) while the
  scroll decelerates.
- **The chat** streams: the user's bubble fades and slides up, the response card rises, a shimmer
  sweeps the tool rows (0.5 s), every line reveals behind a soft feathered edge, and the whole
  thread scrolls 242 px in 1.3 s on `0.56, 0, 0.34, 1`.
- **The full stop becomes the plate.** In "Now in the Firecrawl plugin." the period pops in as a
  square, then grows exponentially until it is the next frame (0.3 s).
- **The mark** draws itself: the flame's path morphs for 0.9 s while the wordmark unmasks behind
  a feathered edge in 0.4 s and the lockup slides left to make room.
- **Type:** words switched on and slid to a hard stop; a landed row that steps up and dims to 48%
  as the next arrives under it; grey status text with a highlight passing through; streamed lines;
  accent colour on numerals only.
- **Surfaces:** black, with gradients used only as tools (feathered masks, the shimmer, a radial
  reveal of the carousel from 120 to 900 px). The one colour event is the full stop becoming an
  orange plate.

- **Learn:** each claim is a number followed at once by its proof. Crisp slides with hard
  deceleration read as confident and technical; the accent colour is saved until it takes the frame.
- **Leave:** the orange inversion, the icon row inside the headline, the period takeover.

## Grok Bot and Allo: character and features

Near-white plate, green accent, a mascot that every caption is built around.

**How it moves**
- **It is character animation.** The mascot pops from a dot, blinks, and turns its head in 2.5D
  as the headphones wrap on (18 frames at 30 fps). Its motion is acting, not UI motion.
- **Pops overshoot a little.** The partner's icon goes 186, 250, 210, 206 px: a 21% overshoot
  that settles in about 25 frames (a soft back-out). Words do not pop: they switch on whole at
  measured frames, two to four frames apart; letters of the partner's name stagger over 12 frames.
- **Text makes room.** "Connect Allo to" and "Grok Bot" slide apart over 21 frames while the
  mascot grows between them from a dot.
- **The ease family is gentle:** out-quad, in-out-quad and out-cubic do nearly all of it. Nothing
  snaps the way Firecrawl or Synteq do.
- **The camera is locked** while captions and props work (props rise from below), then zooms into
  a chat thread with the sidebar sliding away in 4 frames, and creeps 1.00 to 1.04 over the two
  seconds of the end card.
- **Type:** words switched on with the beat, 2 to 4 frames apart, and switched off the same way;
  text that parts for an object; chat bubbles that widen as words are added, after typing dots.
- **Surfaces:** a near-white plate that goes to pure white during the zoom; a dark emerald end
  card lit by three radial glows that drift about 30 px on 6 to 8 s loops, under a 10 px dot
  grid that scales with the camera.

- **Learn:** a feature list becomes a film when one character receives each feature. Soft eases
  and small overshoot make it friendly.
- **Leave:** the mascot inside the sentence. Without a character of your own, this arc is a list.

## Venmo: burst

Eleven seconds, one hard cut, white and brand blue.

**How it moves**
- **Geometry does the editing.** The brand's wedge is animated as polygons with measured
  vertices: a bowtie splits into a column, a flap folds over its waist, the column turns into a
  bar, the bar into the blades of a star, and the camera pushes through until the blades are the
  whole field. Scenes change because the shape changed.
- **Type lands from enormous.** A word arrives zoomed far in and falls to its resting size on
  `power2.out`, then the camera pushes back in. A number slams in, is tiled over in yellow and
  spreads into four shares; the yellow then drains to white.
- **Curves are measured, not chosen:** most moves replay per-frame samples of the original
  (custom eases fitted through them).
- **The cursor acts:** a share swells on hover; a click is a quick dip with a soft ring.
- **Follow the leader:** a string of faces runs one path, each two frames behind the one in
  front, fast down the diagonal and slower round the bend, while the wordmark comes up behind.
- Pills slide in opposing rows; picture strips wipe over them; the camera pushes into the last
  strip until it fills the frame; the badge swells from a dot, leans and snaps back.
- **Type:** a word landing from 2.9x in two halves that close a gap, bright blue settling to navy;
  glyphs that re-roll every frame and settle on an amount; the last word of a headline deleted
  and retyped; a headline typed at six characters a frame.
- **Surfaces:** gradients fixed to the frame inside the moving wedges; four yellow columns that
  drop in a frame apart and drain to white; a sky gradient three frames tall pulled up through
  the frame, with soft lumpy clouds; a blurred copy of a pill as its click ring.

- **Learn:** at this length one idea is said five ways, and scale is the device. A brand shape
  can be the transition.
- **Leave:** the wedge wipes. The equivalent is a wipe made from your own mark's geometry.

## Synteq: problem and turn

39 seconds on alternating grounds: speckled paper, a red flash at the turn, dark for the claims.

**How it moves**
- **Sharp both ways.** Arrivals use `power3.out` and `expo.out`; exits use `expo.in` and
  `power2.in`. The type stays small throughout.
- **Whips carry motion blur** along their direction (a horizontal or vertical blur that peaks
  mid-move) into a collage, down a column of cards, between worlds.
- **The pointer is an actor:** it circles the focused card while the camera rides down the list,
  lands on a button and presses it, drags a stack of icons into a folder leaving a trail.
- **Interfaces perform:** a panel slides up, a build script types itself, a terminal opens and
  runs the command.
- **A picker wheel** takes three snapped scroll steps, then its centre label flips through
  options while a dark panel wipes in over it, carrying a ring of marks.
- **A change of cadence:** for about six seconds of the dark claims the film updates on a 16 fps
  grid, a stepped, stop-motion feel against the smooth 60 fps around it. One noun swaps in place
  ("languages", "frameworks", "runtimes.").
- **Small transformations with meaning:** a row of dots folds into a spinner; seven dots open
  around the swimmer and blink out one by one before the wordmark lands.
- **Type:** the widest range of the references. Letters scattered at twice their size that snap into
  a line; words arriving from both sides with a flick of blur; one noun swapped in place; a
  picker wheel; a stacked list where the newest line is in the accent and older ones go grey;
  typing over footage with a caret.
- **Surfaces:** paper with a speckle that twinkles; a red plate with three radial highlights,
  on screen for 0.2 s at the turn; photographic plates under vector type; blur along the
  direction of travel, set from the speed of the move.

- **Learn:** a longer film needs a turn the viewer can see, and changes of ground and cadence
  carry it while the type stays small.
- **Leave:** the speckle, the red flash, the stepped section.

## Gemini TTS: narrated demo

92 seconds, six cuts, black with luminous glows. Sound carries it.

**How it moves**
- **Blur is the join.** Lines blur in over 8 to 12 frames (at 30 fps) and everything blurs and
  fades out over 4 to 8 frames before a cut. Captions leave bottom-up.
- **Captions are karaoke:** words go from grey to white as they are spoken. The waveform (about
  forty rounded bars) and the dot sphere move with the audio.
- **A big cursor performs every action:** it flies in from off-screen over half a second, lands,
  the control changes on hover, and the click causes the next thing in the same frames (a modal
  slides away, the ground floods green).
- **Long glides.** A modal rises from below tilted in perspective and the camera pans down it
  continuously; a group of controls drifts up for nearly four seconds. One shot runs 43.6 s.
- **Zoom through a letter:** "own" scales slowly for most of a second, then the camera goes
  through the "o" in about 20 frames with blur.
- **Colour floods and glows:** a click fills the ground with green and flashes to white in 4 to
  8 frames; aurora glows rise and fade over two seconds; a button widens under a rainbow sweep; a
  progress pill becomes a dotted waveform.
- **Depth of field:** unselected list rows are blurred; the selected one scales up in 12 frames.
- Eases are mild (`power1.out` to `power3.out`). The final line blurs in and scales up slowly
  for 1.7 s; the last card holds about 3.5 s.
- **Type:** captions that light word by word with the voice (28% to full in 0.12 s); a sentence
  that travels across the frame, blurring in while it moves; letter spacing that opens
  exponentially as the camera passes; a white word that takes a gradient; letters that collapse
  into a capsule, a line, then dots.
- **Surfaces:** black, and all the light is made: corner glows from radial gradients; a wide band
  of light that climbs through the frame over six of the joins; a hue wheel that turns under the
  pointer; one gradient shared by all the waveform's bars; blur as depth of field.

- **Learn:** a demo can run long when a voice explains it, the waveform proves the audio is real,
  and the camera glides instead of cutting.
- **Leave:** the orb and the glow palette. A silent film cannot borrow this arc.

## ElevenLabs reel: montage

158 seconds, 83 cuts, many products, cut to music.

**How it moves**
- **The logo sting** (2 s): the mark settles from 153% to 100% over 22 frames, its bars fly apart
  in 5, the right bar becomes the stem of the "L" while letters appear behind the travelling bars
  in 6 frames; it holds 24 frames and blurs out in 9.
- **Lockups whip:** two bars start centred, wind up for 8 frames (11% of the distance), cover 58%
  in the next 4, and settle for 14, uncovering the name; the product name wipes on pale and snaps
  to ink.
- **Prompt cards** pop in 3 to 4 frames apart (7-frame blur-resolve), type at 4.4 characters a
  frame, drift as they settle, then collapse into icon tiles in 6 frames; the tiles fly to a row
  in 5 frames and open into labelled chips over 9.
- **A collage** drifts with parallax (near cards 30 to 40 px a frame, far ones 24), each card
  resolving from a gradient into its photograph over 8 to 10 frames, then the board falls into
  the two bars of the mark in 14 frames.
- **Pushes:** 1.36x on an interface over 22 frames; a card that pushes in until its liquid
  surface is the whole frame (23 frames) and later pulls back to a pill; a soft-edged circle
  wipe over 16 frames.
- **Drift everywhere:** a 3.5% creep on settled layouts; gradient plates that never stop moving.
- **The end montage** cuts every 7 to 9 frames before the closing wordmark holds 7.5 s.
- **Type:** letters uncovered behind travelling bars; a product name that wipes on pale and snaps
  to ink; prompts typed at 4.4 characters a frame; words pushed apart by thumbnails growing
  between them, bleaching from dark to pale; a spoken caption going grey to red word by word.
- **Surfaces:** the richest here. A blob of blurred lobes that warms, swells and squashes
  into a lens; liquid (the same lobes, less blur, hardened with contrast); streak plates from two
  blurred conic fans turning against each other; film grain over every gradient.

- **Learn:** the vocabulary: blur-resolve entrances, staggers, one object becoming the next,
  lockups as chapter cards.
- **Leave:** the bars, the gradient blob, the grain, the sphere. It is a brand reel: do not take
  its cutting rhythm into a feature launch.
- **Source:** `elevenlabs-reel/src/scenes/*` (Remotion, legacy).
