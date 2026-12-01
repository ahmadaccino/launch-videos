# Motion

Read `/hyperframes` `references/motion.md` first: it is the general craft (ease by role, exits
shorter than entrances, overlap, title entrances, transitions with a cause, how to inspect a move).
This file adds what our references measured and how the kit names it.
Text has its own catalogue in [type.md](type.md); grounds, gradients and light in
[surfaces.md](surfaces.md).

All timings are frames at 30 fps unless marked.

## Eases, by what the thing is doing (`ease` in `@launch/kit`)

| Name | Bezier | For |
| --- | --- | --- |
| `out` | 0.16, 1, 0.3, 1 | Arriving. The default for anything entering. |
| `soft` | 0.33, 1, 0.68, 1 | A gentler arrival; long settles. |
| `inOut` | 0.65, 0, 0.35, 1 | Moving something already on screen: camera, morphs. |
| `whip` | 0.83, 0, 0.17, 1 | A move that snaps to a target. |
| `in` | 0.5, 0, 0.9, 0.4 | Leaving. |
| `travel` | 0.68, 0, 0.2, 1 | One shape carrying into the next: late start, decisive landing. |
| `sharp` | 0.19, 1, 0.22, 1 | A crisp slide that stops hard: type that arrives already sharp. |
| `back` | 0.34, 1.38, 0.64, 1 | A friendly arrival that goes a little past the mark. For objects, not for lines of text. |
| `inHard` | t to the fourth power | An exit that accelerates into a cut. |
| `quadOut` | | Landing from far away: fast, then a long fall into place. |
| `linear` | | Drift only. |
| `steps(n)` | | `n` equal jumps: text typed a character at a time, a picture that updates slower than the film. |

A product transition uses the product's own easing token (America: `quint`, `drawer`). Zoom is
interpolated as a ratio (`zoomLerp`, `camera`), or a push speeds up as it closes in.

## Measured moves

| Move | Timing | Kit | Seen in |
| --- | --- | --- | --- |
| Entrance | scale 0.86 to 1, blur 14 px to 0, 7 to 10 f, `out` | `pop` | TSA, ElevenLabs |
| Exit | the same reversed, 6 f, `inOut` | `popOut` | |
| Text arriving | fade, rise 24 to 32 px, deblur, 14 to 19 f | `rise` | TSA headlines |
| Word by word, sharpening | 4 f a word, 2 f apart, blur 6 px to 0 | `wordReveal` `blur` | Gemini captions |
| Type-on, to be felt | a sentence in 19 f; each character fades over 3 f | `typeOn` | TSA composer |
| Type-on, as texture | 4.4 characters a frame | `typeOn` | ElevenLabs prompt cards |
| Type-on, watched in a UI | 0.7 to 1.7 characters a frame | `typeOn` | ElevenLabs, Gemini |
| Stagger | 1 f for chips and labels, 3 to 4 f for cards; by distance for a ripple | `rippleRank` | chips, cards, map pins |
| Press | scale 1, 0.92, 1 over 9 f | `press` | pin, buttons |
| Submit dip | the frame 1, 0.985, 1 over 10 f | `S.keys` | composer send |
| Push to read | to the zoom where the block fills the frame, 22 f, `inOut` | `camera().to` | TSA sheet (2.25x) |
| Whip to a target | 34 f, ends on the thing about to be pressed | `camera().to` | TSA map to pin |
| Soft wipe | gradient edge 23% of the element wide, 16 to 20 f | `softWipe` | `.gov`, car into clouds |
| Takeover | label under the fill 8 f, surroundings away 6 f, shape opens 12 f | `takeover` | send to navy, button to sign-off |
| Word gives way to an object | the gap opens 12 f, the object pops into it | `inlineSwap` | Firecrawl, Grok Bot, Synteq |
| Number rolling | 30 f, `out` | `count` | claims |
| Lockup whip | 8 f wind-up for 11% of the distance, 58% in the next 4 f, 14 f settle | | ElevenLabs wordmarks |
| Word switched on | whole, 2 to 4 f apart, no travel | `wordReveal` `on` | Grok Bot, Venmo |
| Word sliding to a stop | on at 20 to 28 px, home in 10 to 17 f on `sharp`, 4.5 to 7 f apart | `wordReveal` `slide` | Firecrawl, Synteq |
| Word lit as spoken | 28% to full in 4 f, on the word's frame | `karaoke` | Gemini, ElevenLabs |
| Word swapped in place | out upward 2.5 f, in from below 3.5 f, 30% of its height | `wordSwap` | Synteq |
| Landing from enormous | 2.9x to 1x, 16 f, `quadOut` | `landFrom` | Venmo |
| Exit into a cut | 36 px on `inHard`, 4.5 f (or 15 f) | `whipOut` | Firecrawl |
| Row steps up and dims | 75 px over 17 f on `quint`; to 48% within 2 f | `dimShift` | Firecrawl, Synteq |
| Flood from a point | a 4 px dot to 1100 times in 19 f on `travel`; 95 times in 9 f for a small plate | `flood` | TSA, Firecrawl |
| Radial reveal | radius to full in 16 to 18 f, soft edge | `iris` | Firecrawl, ElevenLabs |
| Shimmer | a highlight 36% of the width crossing in 14 f, linear | `shimmer` | Firecrawl |
| Band of light over a join | 20 to 30 f approach, core through the frame in 5 to 13 f | `lightBand` | Gemini |
| Living ground | lobes travel 2 to 9% of the plate on loops of 3 to 10 s | `lobeDrift` | ElevenLabs, Grok Bot |
| Light rays | 0.1 degrees a frame, a second fan at 0.06 the other way | `spin` | ElevenLabs |
| Grain | a new position every frame, `overlay` at 0.1 to 0.3 | `grainJitter` | ElevenLabs |

## Holds

Counted from the frame a line has landed to the frame it starts to leave.

| What | Hold | Measured |
| --- | --- | --- |
| A display line, one row | About 30 f | Firecrawl "Check 30,000+ stores in one call." 1.0 s; TSA "Book with the provider." 0.9 s; Doom on Vercel 1.0 to 1.1 s |
| A display line, two rows | About 40 f | Firecrawl "Now in the / Firecrawl plugin." 1.3 s; Doom on Vercel "The whole function / is 102 lines" 1.3 s |
| Real information to take in (an address and hours, a table) | 36 f or more, filling the frame | TSA location sheet, 40 f |
| Names the camera has passed, all on screen together | About 45 f | Doom on Vercel's five layers |
| The end card | 60 to 72 f | Firecrawl 2.3 s, Doom on Vercel 2.4 s, TSA a little over 2 s |

These are about half of `/hyperframes`' reading time (0.5 s plus 0.3 s a word). A first cut held
its lines for that long and the note was "the time the text holds is way too long"
([feedback.md](feedback.md)). `check` warns `line_unread` on a display line held one second; the
warning is expected and stays.

The same goes for whole passages: an opening under six seconds, no one explanation over four.

## America.gov films

Three habits that `/hyperframes` lists as "defaults that look generated" appear in America.gov
films on purpose: the frame creeping under a hold, opening on the composer, and one click ring.
They belong to that register and are set out in [america.md](america.md). They are not defaults
for any other film.

## Avoid

- Cross-fading two captures of the same content.
- A hard-edged wipe, or any visible mask line.
- Zooming in and straight back out.
- The same entrance on every element: vary by role (a headline rises, a prop pops, a result fills in).
- Another film's material on this film. Its mechanism is yours to use ([art-direction.md](art-direction.md), "Translate, do not copy").
- Restraint by default. A film that arrives, pops and rises politely on a flat ground, with nothing at the size of the frame, has made no decisions.
