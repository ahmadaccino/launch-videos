# Type in motion

Every kind of text animation in the eight films, grouped by what the text is doing, with the
numbers and the way to build each. Read `/hyperframes` `references/motion.md` (titles, holds) and
`references/captions.md` first; this file is what our films add.

Timings are frames at 30 fps. The 60 fps films (Firecrawl, Venmo, Synteq) are converted, so a
half frame here is one of theirs. **Build** names a kit piece (`packages/kit`, shown in
`packages/gallery` scenes `g01-type`, `g05-words`, `g06-scale`, `g08-light`), a recipe (a few
lines of `S.tw`), or a HyperFrames registry item (names as of 0.10.2; search the catalog as
`/hyperframes-registry` describes before relying on one).

A kind is free to use. The sentence it was used on is not: see "Derive, do not copy" in
[art-direction.md](art-direction.md).

## Choosing

| The text is | Reach for | Because |
| --- | --- | --- |
| A statement the film makes | Word by word, or the whole line resolving | It lands at reading speed and then holds still |
| Something a person types | Type on, fast, each character fading | Asking is an action, and typing is fast and smooth |
| Spoken or narrated | Karaoke, timed to the words | The eye follows the voice |
| A number or a one-word claim | Landing from enormous, or a count | Scale is the emphasis; nothing else is needed |
| One of several (a list of options) | A swap in place, a wheel | The sentence stays; only the variable moves |
| A status ("Searching...") | A shimmer through the text | It says work is happening without a spinner |
| The name of a thing on screen | Give the word way to the thing | The object is clearer than its name |
| The product's mark | Built from its own geometry, then held | It is the last thing read |

Size is decided before motion. A line is either the size of the frame, so the type is the shot,
or small inside a world that fills the frame. A medium line centred on an empty ground is a
slide, however it arrives.

A film has a small family of reveals, not one. Two or three quiet ones, each given to the lines
doing the same job (statements slide, claims beside a console switch on, a spoken line lights
up), and one loud one, the film's own move, kept for the turn and the name. No reveal is on more
than three or four lines. Firecrawl has four headlines and slides all four; a film with eleven
lines that melted all eleven got the note "you used the same text reveal animation way too many
times". The family stays in one character ([films.md](films.md), "Motion personality").

## A line arrives

| Kind | How it moves | Seen in | Build |
| --- | --- | --- | --- |
| Whole line resolves | Fade, rise 24 to 32 px, blur 14 px to 0, 14 to 16 f on `out`; often from 0.96 scale | TSA headlines and end line, ElevenLabs | `rise` |
| Word by word, sharpening | Each word fades in while a 4 to 6 px blur clears, 2 to 4 f, 2 f apart; the first word of a caption takes 6 f | Gemini captions | `wordReveal` `blur` |
| Word by word, switched on | Words appear whole on the beat, 2 to 4 f apart; no fade, no travel | Grok Bot captions; Venmo "was never this easy" (with 2 f fades) | `wordReveal` `on` (`fade: 2` for the soft version) |
| Word by word, sliding to a hard stop | Each word switches on 20 to 28 px to the right and slides home over 10 to 17 f on `sharp`; words 4.5 to 7 f apart | Firecrawl, all three headlines | `wordReveal` `slide` |
| Word by word, small rise | 10 px up and a fade over 4 f on `out`, 4.5 to 5 f apart, while the whole block rises 72 px under them (20 f, expo out) | Firecrawl opening line | `wordReveal` `rise`, plus one `S.tw` on the block |
| Words from both sides | First words come 38 px from the right, later ones 48 to 62 px from the left; each fades in a frame, with a 5 to 8 px blur gone in 1.5 f; 4 to 5 f apart | Synteq "But deploying ... your code?" | `wordReveal` `slide` with `fade`; a second call with a negative `offset` for the words that come from the left |
| Letters, staggered | Each letter fades and slides 24 px over 5.5 f, 2 f apart | Grok Bot "allo"; ElevenLabs letters behind its travelling bars (6 f) | `wordReveal` `slide` over `splitChars`, with `fade` |
| Sliding in on a long tail | From outside the frame, blur 10 px to 0 in 12 f, 1.5x settling to 1x over about 40 f | Synteq "Thousands of", Gemini "Wait!" | `S.tw` on x, with `landFrom` |
| Landing from enormous | On screen from its first frame at 2.9x; falls to size in 16 f on a quadratic. The two halves of a word can close a gap as it lands. One word or a number only: on a four-word question it was reviewed as "horrible" | Venmo "split" + "ting" | `landFrom` |
| Scattered letters assembling | Letters jump between spots at twice their size (cuts, not tweens), then snap into a line whose extra spacing closes over 15 f on expo out | Synteq "Building" | Recipe: `synteq-video/compositions/a-hook.html` |
| Out of light | A giant line rises out of a glow into a hard cut (25 f); a closing line comes out of light and is then pushed in on slowly | Gemini "Describe it", Gemini's last line | Recipe: `rise` over a glow plate ([surfaces.md](surfaces.md)) |

A line that builds word by word either keeps its final position while words appear in place
(Firecrawl, Grok Bot captions) or re-centres behind each new word (Gemini captions, Grok Bot's end
card). In place is calmer and reads as a statement; re-centring reads as speech.

## Typing

| Kind | How it moves | Seen in | Build |
| --- | --- | --- | --- |
| Typed, to be felt | A sentence in 16 to 19 f, each character fading over 3 f as the next starts, then a beat before send | TSA question (32 characters) | `typeOn` |
| Typed, to be watched | About a character a frame (37 in 1.4 s); the send button changes at the first character | America launch | `typeOn` |
| Typed, as texture | 4.4 to 6 characters a frame: a soft left-to-right arrival more than typing. Venmo's characters go to 45% in half a frame and to full over 1.5 more | ElevenLabs prompt cards, Venmo headline | `typeOn` |
| Over a captured interface | One cover per character is lifted, so the capture's own text is what appears | TSA composer | `typeOn` with `cover: true` |
| Keyed, with a caret | Text typed between measured marks, in the uneven rhythm of a person; a caret after the last character | Gemini fields, Synteq "You Just Build." over footage | Registry `typewriter`; `gemini-video/assets/gv.js` `GV.type` |
| Retyped | The last word is deleted a character a frame and another typed in its place, about 6 f in all, while the line re-centres over 8 f | Venmo "skip the math" to "skip the hassle" | Recipe: `venmo-video/src/s3.ts`; registry `caret-swap` |
| Code writing itself | Lines gather, one line types, more are inserted under a selection | Synteq build script | Registry `code-typing` |
| Typed by width | A line of monospace is one element whose width grows a character at a time: no element per character | Doom on Vercel, the command in its console | `S.tw(el, {width: ['0ch', '58ch']}, a, b, steps(58))` on an element with `overflow: hidden` |
| A streamed answer | Each line is uncovered left to right behind a 10% feathered edge in 5 to 9 f, linear, lines 4 to 11 f apart | Firecrawl chat | `softWipe` per line (`feather: 10`, `easing: ease.linear`); registry `streaming-text` |
| A bubble growing with its words | Three typing dots pulse, then vanish one by one (9 f); the bubble widens as each word is added. A reply pill opens leftward word by word (12 f) | Grok Bot | Recipe: `grokbot-video-2/src/scenes/scene2-texting.ts`; registry `typing-indicator` |

## Read along, and emphasis

| Kind | How it moves | Seen in | Build |
| --- | --- | --- | --- |
| Karaoke | Each word goes from 28% to full in about 4 f, on the frame it is spoken | Gemini captions; ElevenLabs, grey to its accent red | `karaoke` with `times` from the transcript |
| Ink | Faint to full, 4 f a word, 2.5 f apart, nothing moves | Kit, HyperFrames' title default | `wordReveal` `ink` |
| Lit by a sweep | A highlight travels along the caption with the voice instead of stepping word to word | Gemini | `shimmer` on text styled with `shimmerTextCss` |
| Status shimmer | Grey text; a white highlight 36% of its width crosses in 14 f; a second row starts 3 f later | Firecrawl tool rows | `shimmer` + `shimmerTextCss` |
| A paragraph being read | Lit word by word; on the way out the blur climbs from the last line up | Gemini | `karaoke`; a staggered `lift` for the exit |
| Colour settles | It lands in one colour and settles into another: bright blue to navy over 19 f; orange to crimson on a snapped step; a pale tint that snaps to ink when the wipe has passed; dark grey bleaching to pale over 16 f as images crowd in | Venmo, Synteq picker, ElevenLabs product names, ElevenLabs "Make more with less" | `S.tw(el, {color: [a, b]}, from, to)` |
| Gradient fill | A white word takes a green-to-amber gradient over 5 f before it breaks apart | Gemini | `gradientTextCss`, then a tween |
| Weight change | Regular cross-fades to Medium while a field becomes a pill | TSA ZIP digits | `crossfade` on two stacked copies; registry `variable-axis-type` |
| Accent numeral | The number in a headline carries the accent colour and nothing else does | Firecrawl | A `<span>` |

## Changing in place

| Kind | How it moves | Seen in | Build |
| --- | --- | --- | --- |
| Word swap | The old word leaves upward by about 30% of its height and fades (2.5 f); the new one comes up from below (3.5 f, starting 1.5 f later) | Synteq "Thousands of languages, frameworks, runtimes" | `wordSwap` |
| Hard swap | One word of a settled line is replaced on a single frame | Synteq "through" to "the" | `S.at` |
| Picker wheel | Three snapped scroll steps, then only the centre label flips through options, set a size down; a landed label arrives in the accent and settles | Synteq picker, ElevenLabs note and mode wheels, Gemini voice rows (row spacing opens with speed) | Recipe: `synteq-video/compositions/i-picker.html`; registry `number-wheel`, `slot-machine-roll` |
| Reel behind a slot | The word repeated on rows above and below a highlighted slot, arriving outward from the centre, skewed 4 degrees as it settles (8 f) | Synteq "Compute" | Recipe: `synteq-video/compositions/j-thousands.html` |
| Glyph scramble | Characters re-roll every frame from a fixed set and settle after 10 to 11 f; a row can resolve left to right | Venmo read-outs, figures, currency pills | Recipe: `venmo-video/src/s1.ts`; registry `scramble-reveal`, `matrix-decode` |
| Count | A number rolls to its value (30 f on `out`), or steps (116 to 120) | ElevenLabs BPM card; kit | `count`; registry `count-up` |
| Dim and step up | A landed row rises 75 px over 17 f on `quint` and dims to 48% within 2 f, while the next row rises 35 px into place under it | Firecrawl "Now in the" / "Firecrawl plugin" | `dimShift` |
| A stacked list | Each new line enters from 46 to 60 px below in 3.5 f with a pointer arrow, in the accent; earlier lines step up, drop a size and go grey | Synteq "You need. / GPUs / Storage" | `dimShift` + `rise`; `synteq-video/compositions/j-thousands.html` |

Anything that changes in place needs a slot that does not: reserve the width of the widest
option, and set numbers in tabular figures.

## Type and objects

| Kind | How it moves | Seen in | Build |
| --- | --- | --- | --- |
| A word gives way to a thing | The sentence opens a gap (12 f on `inOut`) and the object pops into it. In ElevenLabs the thumbnails grow from zero width over 10 f and push the words apart | Firecrawl icons in "for ... agents", Grok Bot mascot, Synteq stack icon, ElevenLabs "Make more with less" | `inlineSwap` |
| Text parts for an arrival | The two halves of a line slide apart over 21 f while something grows between them from a dot | Grok Bot "Connect Allo to ... Grok Bot" | `inlineSwap`, or `S.tw` on the two blocks |
| The line parts and goes | The halves drift 70 px and 38 px apart over 19 f on expo in, then blur away | Synteq "Building / is fun.", "So you can / spend less time" | Recipe: `synteq-video/compositions/a-hook.html` |
| Punctuation becomes the plate | The full stop pops in as a square (10 to 26 px, 4.5 f), holds, then grows 95 times in 9 f until it is the frame | Firecrawl | `flood`, or `takeover` for a rounded box |
| Letters become a shape | Spread letters collapse into one capsule, which stretches into a line and breaks into dots. A row of dots folds into a spinner | Gemini, Synteq | `morphPath`; recipes in `gemini-video/compositions/s04.html`, `synteq-video/compositions/k-less-time.html` |
| A mark uncovers its name | Two bars whip apart and the name is uncovered behind them. A wordmark unmasks behind an 18% feathered edge in 11 f on `quint` while the lockup slides 165 px to make room | ElevenLabs, Firecrawl | `softWipe` |
| Text around a window | Two words sit either side of a picture window that opens between them | Synteq "Developers / Spend" | Layout, with `iris` or a clip |
| A caption becomes a control | The reply caption turns into the first pill of a list | ElevenLabs speech engine | `crossfade` over a box that changes size |

Keep the type's own spacing when a line parts: Grok Bot anchors the left block on its right edge
and the right block on its left edge, so the words never re-space while they move.

## A line leaves

| Kind | How it moves | Seen in | Build |
| --- | --- | --- | --- |
| Blur out, upward | Fade, rise 30 to 36 px, blur to 10 to 12 px. 10 to 12 f in TSA; 4 to 8 f in Gemini, always before a cut | TSA, Gemini, ElevenLabs | `lift` |
| Accelerate into the cut | 36 px up on `inHard` over 4.5 f, or over 15 f for a longer wind-up. No fade: the cut takes it | Firecrawl | `whipOut` |
| Switched off, word by word | The line nudges up 14 px (4 f), then its words go off 2 to 3 f apart | Grok Bot | `S.at` |
| Thrown off | The whole line travels 480 px up in 5 f | Grok Bot "Its own number" | `whipOut` with `y: -480` |
| Sink back and blur | 1x to 0.84x over 48 f on expo in, a blur to 13 px in the last 6 f | Synteq | `S.tw` on scale, then `lift` |
| Tracking opens | Letter spacing 0 to 200 px over 20 f, exponentially, as the camera passes | Gemini | `S.tw(el, {letterSpacing: ['0px', '200px']}, a, b, ease.inHard)` |
| Through a letter | The word grows slowly for most of a second, then the camera goes through the counter of its "o" in about 20 f; white floods in around the counter | Gemini "own" | `camera` centred on the counter; `gemini-video/compositions/s11.html` |
| Wiped by its own edges | The left edge pushes in, then both edges run off; or words are wiped from the left once the camera has passed them | Venmo, Gemini | A clip-path tween; `softWipe` for a soft edge |
| Whipped, rows at different speeds | Two rows leave left, the top one twice as far (760 px against 390 px in 8.5 f) | Synteq "all working / together on" | Two `whipOut` calls |

Exits are shorter than entrances. A display line stays about one second after it has landed,
1.3 s when it is two rows ([motion.md](motion.md), "Holds"): long enough to be read once at this
size, and no longer.

## Setting type so it can move

- **Split when the film is built.** `splitWords(text, idPrefix)` and `splitChars` write one
  element per word or character into the markup; nothing is created at render time. Give them
  `display: inline-block`, or transforms will not apply.
- **Place by ink, not by box.** To line type up with an object or a reference, measure the ink
  edge of the first glyph and the baseline. Synteq's `Kit.at(el, inkLeft, baseline)`
  (`synteq-video/assets/js/kit.js`) does this with `measureText`.
- **A landed line is still.** Blur is removed at the end of every kit entrance (`filter: none`), so
  type lands crisp. After that the line does not move; on an America.gov film only the frame creeps.
- **Letters are for names.** Sentences move by the word or the line. Per-letter motion on a
  sentence reads slowly and looks like a preset.
- **One accent, used on meaning.** The number, the swapped word, the newest line. Never on a word
  chosen for rhythm.

## Kinds seen once, kept as recipes

These appear in one film each, so they are not kit pieces: the scatter-and-assemble, the retype,
the glyph scramble, the reel behind a slot, tracking that opens, the zoom through a letter. Build
one from the source named in its row, with numbers of your own. If a second film needs it, it goes
into the kit with a gallery scene ([kit.md](kit.md), "Adding to the kit").
