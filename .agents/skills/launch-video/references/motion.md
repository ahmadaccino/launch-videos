# Motion: what the references do, in numbers

All timings are frames at 30 fps unless marked. Measured, not estimated.

## The three references

| | Length | Shape |
| --- | --- | --- |
| `refs/america-launch` (house reference) | 13 s, 60 fps | One phone on a near-white plate. One hard cut. The camera pushes in on the composer while the question types, pulls back to the whole phone for the answer and the form. |
| `tsa-precheck` (house film) | 22 s, 661 f | Four scenes on plain cuts: ask (160 f), ZIP to map to pin (214 f), location on the phone (142 f), sign-off (145 f). Frame tables are in each scene file. |
| `refs/elevenlabs-reel` | 158 s, 4741 f | 83 hard cuts, median shot 37 f (1.2 s), shortest 3 f. Logo sting in, product chapters behind wordmark lockups, closing wordmark held 7.5 s. |

## Curves (`src/lib/anim.ts`)

| Name | Bezier | For |
| --- | --- | --- |
| `ease.out` | 0.16, 1, 0.3, 1 | Anything arriving. The default. |
| `ease.soft` | 0.33, 1, 0.68, 1 | Softer arrivals, long settles. |
| `ease.inOut` | 0.65, 0, 0.35, 1 | Things already on screen: camera, morphs. |
| `ease.whip` | 0.83, 0, 0.17, 1 | A camera move that snaps to a target. |
| `ease.in` | 0.5, 0, 0.9, 0.4 | Leaving. |

Product transitions use the product's own easing tokens (America: `--ease-drawer`,
`--ease-out-quint`). Interpolate zoom as a ratio, not a difference, or the move speeds up as it closes in.

## Moves and how long they take

| Move | Timing | Seen in |
| --- | --- | --- |
| Entrance (`pop`) | scale 0.86 -> 1 and blur 14 px -> 0 over 7-10 f, `ease.out`. Exit is the same, reversed, 6 f. | Both films, every element |
| Stagger | 1 f apart for chips and labels, 3-4 f for cards, ordered by distance from an origin for a ripple | Tool chips, prompt cards, map pins |
| Type-on, to be felt | A sentence in about 19 f (0.63 s); each character fades over 3 f | TSA composer |
| Type-on, as texture | 4.4 characters a frame | ElevenLabs prompt cards |
| Type-on, watched in a UI | 0.7-1.7 characters a frame | ElevenLabs product fields |
| Press | scale 1 -> 0.92 -> 1 over 9 f, `ease.inOut` | Pin, buttons |
| Submit dip | camera 1 -> 0.985 -> 1 over 10 f | Composer send, ZIP submit |
| Drift under a hold | 2-3.5% of zoom across the hold, linear | Everywhere; nothing is ever frozen |
| Push to read | to the zoom where the block fills the frame, 22 f, `ease.inOut` | Location sheet (2.25x), ElevenLabs editor (1.36x) |
| Tight on a field, then back | 2.7x while typing starts, pull back over 12 f | ElevenLabs Architect prompt |
| Whip to a target | 34 f, `ease.whip`, ends on the thing about to be pressed | Map to the chosen pin |
| Soft wipe | radial or linear gradient mask, 70 px soft edge, 16 f | Car-into-clouds reveal, `.gov` |
| Takeover | label under the fill (8 f), surroundings fall away (6 f), shape opens to the frame (12 f) | Send to navy, Make appointment to sign-off |
| Logo sting | settle 153% -> 100% over 22 f, parts whip in 5 f, letters in 6 f, hold 24 f | ElevenLabs open |
| Lockup whip | 8 f wind-up covering 11% of the distance, 58% in the next 4 f, 14 f settle | ElevenLabs product wordmarks |

## Holds

- Something to read: at least 36 f once it fills the frame. The location sheet holds 40 f.
- A headline: 60-70 f ("What would you like to create?" holds 70 f).
- The end card: at least 67 f. The ElevenLabs reel holds its closing wordmark 225 f.
- A hold that feels long in the timeline is usually right in the film. Count it in pulled frames.

## One thing becomes the next

The strongest joins in every reference are morphs, not cuts or fades:

- TSA: the ZIP field closes around its digits and is the map's location pill; the map opens from
  behind the pill; the send button floods the frame; the Make appointment button opens into the sign-off.
- ElevenLabs: the right bar of the mark travels and becomes the stem of the "L"; prompt cards
  collapse into icon tiles, which fly into a row and open into labelled chips; a collage falls
  into the two bars of the mark; a card pushes in until its surface is the whole frame.

Plan each scene's last frame as the next scene's first plate (a colour, a shape, the wordmark).

## Avoid

- Cross-fading two captures of the same content.
- Hard-edged wipes; any visible mask line.
- Zooming in and straight back out.
- A frozen frame, even for half a second.
- Another brand's surface treatment (gradients, grain, colour) on this brand's film.
