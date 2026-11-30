# Motion

Read `/hyperframes` `references/motion.md` first: it is the general craft (ease by role, exits
shorter than entrances, overlap, title entrances, transitions with a cause, how to inspect a move).
This file adds what our references measured, how the kit names it, and where the house differs.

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
| `linear` | | Drift only. |

A product transition uses the product's own easing token (America: `quint`, `drawer`). Zoom is
interpolated as a ratio (`zoomLerp`, `camera`), or a push speeds up as it closes in.

## Measured moves

| Move | Timing | Kit | Seen in |
| --- | --- | --- | --- |
| Entrance | scale 0.86 to 1, blur 14 px to 0, 7 to 10 f, `out` | `pop` | TSA, ElevenLabs |
| Exit | the same reversed, 6 f, `inOut` | `popOut` | |
| Text arriving | fade, rise 24 to 32 px, deblur, 14 to 19 f | `rise` | TSA headlines |
| Word by word | 4 f a word, 2 f apart, blur 6 px to 0 | `wordReveal` | Firecrawl, Synteq |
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

## Holds

- Something to read: at least 36 f once it fills the frame. HyperFrames' rule of thumb agrees:
  about 0.5 s plus 0.3 s a word.
- A headline: 60 to 70 f.
- The end card: at least 67 f. Firecrawl holds its mark 2.3 s, ElevenLabs 7.5 s.
- A hold that feels long in the timeline is usually right in the film. Count it in pulled frames.

## Where the house differs from HyperFrames' defaults

HyperFrames lists some habits as "defaults that look generated". Three of them appear in the house
film on purpose. Each is a decision a reviewer made, not a licence:

| HyperFrames default | House | Why, and the limit |
| --- | --- | --- |
| No slow creeping scale; a landed title is dead still | The *frame* creeps 2 to 3.5% under a hold (`drift`, `camera().creep`) | The review asked that no hold be frozen. It is the camera that moves, never a title sliding on its own, and never instead of real motion in the shot. |
| Typing into a prompt box as the opener is a tell | America films open on the composer | Asking is the product. For any other product, open on what its user actually does first. |
| No click rings | One ring, on the pin the film is about to follow | It marks which pin was chosen among sixteen. Do not reach for it elsewhere. |

When a reviewer's note and a default disagree, the note wins for that film and is written into
[feedback.md](feedback.md).

## Avoid

- Cross-fading two captures of the same content.
- A hard-edged wipe, or any visible mask line.
- Zooming in and straight back out.
- The same entrance on every element: vary by role (a headline rises, a prop pops, a result fills in).
- Another film's surface treatment on this film.
