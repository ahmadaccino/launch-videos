# The reference films, taken apart

Numbers are measured (`tools/cuts.py`, `refs/<name>/cuts.json`). Look at
`refs/<name>/sheets/overview_*.jpg` beside each entry: one tile a second. "Leave" is what belongs
to that film alone ([art-direction.md](art-direction.md), "Derive, do not copy").

| Film | Length | Hard cuts | Median shot | Shape |
| --- | --- | --- | --- | --- |
| America launch (`refs/america-launch`) | 13 s | 1 | 6.5 s | Journey on one phone |
| TSA PreCheck (`tsa-precheck`) | 22 s | 0 visible | scenes of 4.7 to 7.1 s | Journey: ask, find, act, close |
| Firecrawl (`firecrawl-video`) | 19 s | 5 | 3.4 s | Claim and proof |
| Grok Bot and Allo (`grokbot-video-2`) | 20 s | 4 | 3.0 s | Character and features |
| Venmo (`venmo-video`) | 11 s | 1 | 5.4 s | Burst |
| Synteq (`synteq-video`) | 39 s | 11 | 1.9 s | Problem and turn |
| Gemini TTS (`gemini-video`) | 92 s | 6 | 9.0 s (one shot runs 43.6 s) | Narrated demo |
| ElevenLabs reel (`elevenlabs-reel`) | 158 s | 83 | 1.2 s | Montage |

## America launch: the house reference

One phone on a near-white plate for the whole film. The camera pushes in on the composer while
the question types, pulls back to the whole phone for the answer, and the application form
arrives inside it. One hard cut in 13 seconds.

- **Learn:** the camera is the edit. Typing is watched close; the result is watched wide.
- **Leave:** nothing here is a signature; it is the plainest statement of the house style.

## TSA PreCheck: the house film

White, navy, paper, navy. Through-line: the ZIP code. "Hello, America" becomes the wordmark; the
composer arrives and a question types on in 19 frames; send floods the frame navy; the ZIP field
closes around its digits and is the map's location pill; the map opens from behind the pill; pins
ripple out from the ZIP; the camera whips to one pin; the phone arrives already framed; the camera
moves in until the location sheet fills the frame and holds 40 frames; the Make appointment button
opens out into the sign-off, which holds a little over two seconds.

- **Learn:** every join is caused by the last action (send, the pill, the press). Captured UI and
  drawn UI are indistinguishable because the drawn pieces use measured sizes. Holds were added in
  review because information left too soon.
- **Leave:** the field-to-pill morph on a map, the navy flood, "Hello, America".
- **Source:** `tsa-precheck/src/scenes/*`, frame tables at the top of each scene.

## Firecrawl: claim and proof

Black plate, tight white grotesk, orange numerals. Statement, proof, statement, proof, demo, call
to action, mark: "Introducing Black Friday deals for [agent icons] agents" over a sliding row of
product cards; "3M+ coupon codes tracked" beside a scrolling column of cards with one in focus;
"Check 30,000+ stores in one call." set larger than the frame, arriving word by word; an agent
chat whose answer table fills in; the frame floods orange for "Now in the Firecrawl plugin."; the
mark on white with registration ticks.

- **Learn:** each claim is a number and is followed at once by the thing that proves it. The
  accent colour is saved for the numbers until it takes the whole frame.
- **Leave:** the orange inversion, the icon row inside the headline.

## Grok Bot and Allo: character and features

Near-white plate, green accent, a mascot. The mascot appears, gets a headset, and captions build
around it: "Give your [mascot] a phone", "Its own [number pill] number". Each feature is three or
four words plus one real prop rising from below: a phone with the call banner, a message bubble,
a quote card, a desktop window. It ends on dark green with the partner's mark, then "Connect Allo
to [mascot] Grok Bot".

- **Learn:** a feature list becomes a film when one character receives each feature. Captions stay
  under five words because the prop does the explaining.
- **Leave:** the mascot inside the sentence. Without a character of your own, this arc is a list.

## Venmo: burst

Eleven seconds, one hard cut. White and brand blue. The brand's wedge shape wipes the frame;
"splitting" and "$347" are set larger than the frame; the amount splits into four "$87.00" chips
with faces; photographs float on a cloud plate under "skip the hassle"; a grid of pills ("fast",
"simple", arrows, currency signs) scrolls over a photograph; four interface cards; faces trail
into the wordmark.

- **Learn:** at this length there is no explaining, only one idea (splitting is easy) said five
  ways. Scale is the device: a number bigger than the frame is the headline.
- **Leave:** the wedge wipes. The equivalent is a wipe made from your own mark's geometry.

## Synteq: problem and turn

39 seconds, alternating grounds: white with a scatter of small coloured dots, a red wash at the
turn, dark for the claims, white again. Small calm sentences: "Building is fun." "But deploying
[icon] your code?" over a collage of dashboards; "Developers spend hours dealing with..." over
photographs; the red wash; "With Synteq You Just Build."; source control, a code block, a
terminal; a vertical picker wheel (Health, Runtime, Transit, Storage) with the centre row in the
accent; "Thousands of languages" with the noun swapping; arrow-led lines on dark ("You need. GPUs,
Storage and dedicated..."); "So you can spend less time Managing Infrastructure. More Building.";
footage; the mark.

- **Learn:** a longer film needs a turn the viewer can see, and here it is a change of plate. The
  type never grows; the grounds and the pace change instead.
- **Leave:** the confetti dots and the red wash.

## Gemini TTS: narrated demo

92 seconds, six cuts; one shot runs 43.6 seconds. Black with luminous blue, green and yellow
glows. A dot-sphere orb speaks ("Wait! Did you hear the audio news from Google?"); giant type
("We launched two new text-to-speech models"); a gradient waveform; then the real interface,
operated by a large blue cursor: Create new voice, a modal on a vivid gradient, "Describe it"
typed, Generate voice, three options with captions as each plays, Save voice, settings, the
waveform with its transcript; and oversized staggered words ("you can also / create a voice /
own").

- **Learn:** a demo can run long when sound carries it: the voice explains, the waveform proves
  the audio is real, and the camera never cuts away from the interface, it glides between
  punch-ins. The cursor is big enough to be a character.
- **Leave:** the orb and the glow palette. A silent house film cannot borrow this arc.

## ElevenLabs reel: montage

158 seconds, 83 cuts. A logo sting (the mark settles, its right bar travels and becomes the stem
of the "L"); product chapters, each opened by a wordmark lockup whose bars whip aside to uncover
the name; prompt cards that collapse into icon tiles and reopen as labelled chips; a photo collage
that falls into the two bars of the mark; a dark music passage (a voice pill, a forked wire, track
rows that flash and cool, a tempo card that pushes in until its surface is the frame, a key
picker, a waveform); an agent passage told with one grey sphere; the closing wordmark held 7.5
seconds.

- **Learn:** the vocabulary: blur-resolve entrances, staggers, one object becoming the next, a
  drift under every hold, lockups as chapter cards. Half of its running time is footage and screen
  recordings cut to music.
- **Leave:** the bars, the gradient blob, the grain, the sphere. It is a brand reel, not a feature
  launch: do not take its cutting rhythm into one.
- **Source:** `elevenlabs-reel/src/scenes/*` (Remotion, legacy).
