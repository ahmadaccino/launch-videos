# Review feedback that became rules

Quotes are the reviewer's, spelling tidied. Each note is a rule now; do not relearn it.

## The note that came twice

The same note arrived on two films, a different way each time. Both films were true to the
product and passed every check. `assets/slide-wall.jpg` shows them.

| Film | Note | What was wrong | Rule |
| --- | --- | --- | --- |
| TSA PreCheck, first cut | "thats not at all close to the example i gave u ... u made a glorified presentation" | Numbered steps, a heading and a caption beside a device, the same layout four times. | The film follows the interaction; nothing is explained beside a screenshot. |
| DOOM on a Durable Object, first build | "the result is really unimaginative. its like a glorified powerpoint. it doesnt have the cool effects, art direction" | The film took its whole look from the demo page's stylesheet (a `#111111` ground, small labels), drew the machine as boxes with captions, had no line of its own before the end card, and spent 12 of its 34 seconds on one diagram. It had followed every rule then in this skill: "the look is the product's own", "everything on screen comes from the product", "silent", and a test that asked for a source for every element. | Two jobs: invent the film, keep the product true. The world, the device, the hero frame, the lines and the film's own move are made for the film from its subject; only the product's screens, numbers and claims need a source. Three worlds, then three hero frames as stills, before anything moves. A film test after `check`. |

| After the DOOM build | "we should not rely on the products design. maybe font and colors but not more than that" | The first build had taken the page's layout, surfaces, borders and scale along with its colours and type. | From the product's design the film may take its typeface and its colours. Nothing more. |

What the second note changed in this skill: restraint had been written down as if it were the
standard, because the first film reviewed was for a government service. It is one register
([america.md](america.md)). The standard is the hero wall.

## From the TSA PreCheck film

15 review rounds, a 27 s presentation to a 22 s film. The full session, round by round, is in
`tsa-precheck/launch-video-transcript.md`.

### Genre

| Note | What was wrong | Rule |
| --- | --- | --- |
| "thats not at all close to the example i gave u ... u made a glorified presentation" | Numbered steps, headings and captions beside screenshots. | Follow the interaction with the camera. Let a tap, a word or a shape carry into the next shot. Study the references as stills first. |
| "the transition from the zip code input to the zip code pill is atrociously bad and obvious" | Two different screenshots cross-faded: two sets of digits competing. | One control morphs into the next: the box closes around the digits, the label lifts away, the chevron arrives. |
| "no need to start zoomed in on the iphone and then zoom out because right after that we zoom in regardless ... it should animate in and already at the position/zoom it is when we fully zoom out" | A redundant camera move. | Arrive already framed. Blur-fade to white, then fade the next subject up, ease out. |

### Product fidelity

| Note | What was wrong | Rule |
| --- | --- | --- |
| "ensure the font styles are the same as what we use ... any icons we use should be sourced from the icons we use ... the checkmarks for example is pretty off" | Medium where the product uses Regular; a text glyph for a drawn icon. | Read the weight off the live component. Embed the product's own SVG paths. |
| "the prompt input padding and height and style and stuff does NOT match the real one ... the arrow up submit button should also be sized correctly" | A hand-built approximation. | Capture the real component and scale the capture as one piece. |
| "the zip code input should use the same design as the real one in terms of the rounding, spacing, padding, text size, label" | Same. | Same, for every control that appears. |
| "the fonts for these two elements as well as the text styling is wrong. also the spacing/design of the hours dropdown is wrong ... the size of the pill is not right i think it needs more width" | Pills drawn by eye. | Measure (size, weight, tracking, height, padding, gap) into JSON and draw from the numbers. |
| "'Compare Enrollment Fees' should be sans as its smaller" / "its too large for the pill that its in" | Display face on small text; type not scaled to its container. | Small text is the UI sans at the weight of the element it sits in, with equal side padding. |
| "behind the sheet is like a grey or low opacity white straight rectangle which fills the gap ... between the border radius corners of the sheet and the sides of the screen" | A partial backdrop capture. | Capture the full-frame layer that sits behind a rounded element. |

### Edit

| Note | What was wrong | Rule |
| --- | --- | --- |
| "showing the dropdown in it is unnecessary" / "the autocomplete type ahead thing ... no need for that in the intro" | Product behaviour that is not the story. | Cut it. Mask it if it comes with a capture. |
| "remove all sound" | A score nobody asked for. | Silent unless asked. |

### Motion

| Note | What was wrong | Rule |
| --- | --- | --- |
| "the typing ... should be smoothly animated and typed way faster" | 1.5 s of typing, letters popping. | About 0.6 s, each letter fading in as the next starts. Keep the beat before send. |
| "i can clearly see the line thats used to do the wipe animation ... it should be a fade wipe so it appears in and ease out" | A hard clip edge. | Soft gradient mask, eased out. |
| "the animation from make appointment to the blue screen is really bad. you see the text during the fade out" | Label visible during a colour takeover. | The label goes under the button's own fill, the surroundings fall away, then the button opens out. |
| "we should do an ease out fade up on the text" | Text appearing flat. | Text arrives: fade and rise, eased out. |
| "wait dont decrease the kerning its fine" | A note withdrawn. | Restore exactly what was there. |

### Pacing

| Note | What was wrong | Rule |
| --- | --- | --- |
| "before going to make an appointment we should briefly hold on the sheet so we can see the info that it shows" | The camera left before the name, address and hours could be read. | Move in until the information fills the frame and hold about 1.3 s, still drifting, before the next action. |
| "also at the end we should hold on that longer" | A 0.7 s end card. | Hold the closing lockup a little over 2 s. |

### Process

| Note | What happened | Rule |
| --- | --- | --- |
| "is it fixed? show me the latest video" | The file on disk was still the old render. | Say so. Never report a fix before the re-render exists and its frames have been looked at. |
| "we should see what we can borrow from this example for this entire ad" | A better reference arrived mid-project. | Borrow its motion (morphs, blur-resolve entrances, drift, staggers), not its look. Keep the previous cut. |

## From the Doom on Vercel film

The film is `doom-on-vercel/`. Eight rounds of notes took a 41 s first cut to a 25.7 s film the
reviewer called "not bad". The brief had
asked for "awesome and crazy special effects", "really cool text animations, gradient wipes like
the gemini video", and "DO NOT make it a boring slideshow".

### Story

| Note | What was wrong | Rule |
| --- | --- | --- |
| "the first 5 seconds are useless people know what doom looks like" | The film opened on the game, full frame, for five seconds: the result first. The result was the one picture every viewer had already seen. | Open on the news. When the result looks like something the viewer knows, the news is the claim, and the claim comes first. |
| "we gotta give people context and explain how crazy this is" | It showed that the thing works before saying why that is remarkable. | The viewer is told what is new before being shown that it runs. |
| "wait isnt the arm64 thing false then?" | The opening line said what another platform cannot do. The reviewer had supplied the claim; it was set in type unchecked, and that platform's own documentation said otherwise. Every line of the film was rewritten. | Every claim is checked against a primary source before it is on screen, including one the person hands you. What another product cannot do is checked in that product's documentation, or not said. |
| "what is actually groundbreaking about this project then?" | Nobody had asked until forty seconds of film existed. | The brief ends with the pitch: what is actually new, as a claim and its proof, in two plain sentences, tested by asking whether the same thing could be done an easier way. The one that was kept: "Every player gets their own Linux machine, booted inside one function call. To prove it, it runs Doom." |

### Copy

| Note | What was wrong | Rule |
| --- | --- | --- |
| "'node cant run that' is so cringe man" | A quip at another technology's expense, set up to be answered by the hero's name. | Lines are plain statements, in the words the maker would use to a friend. No punchlines, no call and response, nothing at another product's expense. |
| "instead of 'Why not doom?' we should be like 'so can vercel functions run doom?'" | | When the reviewer gives the words, those are the words. |

### Motion

| Note | What was wrong | Rule |
| --- | --- | --- |
| "you used the same text reveal animation WAYYYY too many times" | The film's own move, the game's screen melt, was on eleven lines. | The film's own move is kept for two or three moments: the turn, the name, and where the subject itself does it. Every other line gets a reveal chosen for what that line is doing, and no reveal is on more than three or four lines. |
| "the text animations so why not doom is horrible" | A four-word question landing from 2.6 times its size. | Landing from enormous is for one word or a number that is the whole shot. A sentence resolves, or arrives by the word. |

### Pacing

| Note | What was wrong | Rule |
| --- | --- | --- |
| "the time the text holds is way too long a lot of the times" | Lines were held for a general reading time (0.5 s plus 0.3 s a word): 2.3 s for seven words. | A display line holds about one second once it has landed, 1.3 s when it is two rows. Real information the viewer has to take in still gets 1.2 s or more, and the end card 2 s or more. |
| "the first 8 seconds could be compressed ... the animation thats from 8 seconds to 16 seconds rn should be 4 seconds" | An 8.8 s opening and an 8.3 s passage of console output. | The opening is under six seconds and no one explanation runs past four. A passage that feels finished is halved, and only what is missed goes back. |

### What held up

None of these was touched by a note, from the first cut to the last:

- **Its world.** The product lends the film its colours and its typeface, and nothing else. The accent is the game's
  own fire, read out of its palette. The material is real: the guest's kernel log, the game's
  start-up banner, frames of one recorded session played at the pace they arrived.
- **Its device.** The camera backs out of the running game through the five things it is running
  inside, each named on its own edge as it passes. That whole picture then turns and is the first
  wall of a corridor of frames: the WebSocket, with the key presses going the other way.
- **Its light.** A bloom at the far end of the corridor, red through white, that the next line
  comes out of and that cools into the light plate. A band of the same fire into the close.
- **Its own move.** The game's screen wipe, on the console as it becomes the game, and on the name.

