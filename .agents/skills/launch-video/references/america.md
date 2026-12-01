# America.gov films

The register of an America.gov film, and where it differs on purpose from the general rules. It
applies to films for America.gov and to nothing else: its calm is a decision made from this
subject, the way a game's film would be loud.

## The register

A government service, used by people who need something done. The feeling wanted is trust: this
is real, it is simple, it works. So the film is quiet, exact and unhurried, and it still has to
clear the bar: two of the frames on `assets/hero-wall.jpg` are from the TSA PreCheck film.

## Its world

America.gov's typeface and colours, with nothing added.

- **Grounds:** white, navy, and a paper so slight it reads as white
  (`linear-gradient(115deg, #fff 4%, #f4f5f3)`). A change of ground is caused by a press: send
  floods navy, a button opens into navy.
- **Type:** Rhymes Display for the wordmark and for headlines; Helvetica Now Text for interface
  type. Both are licensed, which is one reason the repository is private.
- **No texture and no light.** No grain, glow, gradient or shadow that the product does not have.
- **The product is the picture.** A composer, a field, a map, a sheet: each one lifted out and
  filling the frame in turn. This is why a flat ground works here: something always fills it.

## What still applies in full

Everything under "The film is invented" in the skill. In the TSA film:

| | |
| --- | --- |
| Hero frame | The map with real enrollment fees on its pins, filling the frame |
| Device | One value carried through: a ZIP code typed, closed into a pill, set on the map |
| Lines | "Book with the provider." then "Ask about TSA PreCheck." |
| Its move | A control closes around its value and becomes the next thing |
| Scale | The location sheet at 2.25x until it is the whole frame, held 40 frames |

A calm film that drops these is the top row of the slide wall, which was the first cut of this
same film.

## Where it differs from HyperFrames' defaults

HyperFrames lists some habits as "defaults that look generated". Three appear in America.gov
films on purpose. Each was a reviewer's decision, not a licence for other films.

| HyperFrames default | America.gov films | Why, and the limit |
| --- | --- | --- |
| No slow creeping scale; a landed title is dead still | The *frame* creeps 2 to 3.5% under a hold (`drift`, `camera().creep`) | The review asked that no hold be frozen. The camera moves, never a title by itself, and never instead of real motion in the shot. |
| Typing into a prompt box as the opener is a tell | The film opens on the composer | Asking is the product. Any other product opens on what its user does first, or on the result. |
| No click rings | One ring, on the pin the film is about to follow | It marks which pin was chosen among sixteen. |

`first_frame_empty` from `check` is accepted only here, when the film opens by fading up from the
plate. Everywhere else frame 0 is the thumbnail.

## Copy

- Partners are partners: never state the problem as an agency's shortcoming. The announcement
  leads with "New on America.gov" ([announcement.md](announcement.md)).
- Silent, like every film unless sound is asked for.
