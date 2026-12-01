# Art direction

How a film gets an idea, a world and a frame worth stopping on, before anything is built. The
evidence is in [films.md](films.md) and on `assets/hero-wall.jpg` in the skill folder; the failure
is on `assets/slide-wall.jpg`. `/hyperframes` `references/story.md`, `look.md` and `spec.md` are the
general craft; this file is how we apply it and what our references add.

## The bar

Look at the hero wall: twenty-four frames from eight films. What they have in common can be seen
without knowing any of the products:

- **One thing in the frame, and it is big.** A number, a word, a face, a control, a map. It fills
  half the frame or more, and often the frame crops it ("$347", "We la", "Check 30,000+").
- **Type is a picture.** A few words at the size of the frame, or a small line with a whole
  world around it. Never a paragraph, never a label on a box.
- **Colour takes a position.** An orange plate, a rainbow, a blue wedge, a red flash, a dark
  emerald. Even the calm frames (the map, the white sheet) fill the frame with one material.
- **The product is a prop.** A call banner, a modal, a composer, a card: lifted out, two to four
  times its real size, sitting in the film's world. Never a whole page at its own scale.
- **There is material.** Photographs, a speckled paper, blurred light, grain, a tilted window,
  depth. Nothing is a flat grey rectangle.
- **No frame needs a caption to explain it.**

Now the slide wall. Top row: a heading and a paragraph beside a device, numbered, four times.
Below: the product's own dark page as the whole world, the machine drawn as boxes with names in
them, a tag riding a line, a number over a progress bar, a title slide for an end card. Every
element in it is real and correctly sourced. None of it is a picture of anything.

## What the eight share

**A new picture every one to four seconds.** Counted from one-tile-a-second sheets:

| Film | Length | Set-ups | A new one every |
| --- | --- | --- | --- |
| Venmo | 11 s | about 10 | 1.1 s |
| Grok Bot | 20 s | about 10 | 2 s |
| Synteq | 39 s | about 20 | 2 s |
| Firecrawl | 19 s | 6 | 3.2 s |
| TSA PreCheck | 22 s | 6 | 3.7 s |
| Doom on Vercel | 26 s | about 9 | 2.9 s, with 5.9 s on its opening |
| America launch | 13 s | 3 | 4.3 s |
| The diagram film on the slide wall | 34 s | 5 | 6.8 s, with two stretches of 7 and 8 s on one set-up |

A set-up is a ground, a subject and a scale. Pushing in on the same boxes is not a new one.

**They are continuous.** Seven of the eight have 1 to 11 hard cuts in 11 to 92 seconds. A scene
does not end; it turns into the next: a field becomes a pill, a full stop becomes the plate, the
camera goes through a letter. Only the ElevenLabs brand reel cuts (83 cuts), because it is a
montage of many products set to music. A feature launch is almost never the montage.

**One thing runs through the whole film.** TSA: the ZIP code, which is typed, becomes the pill,
and sits on the map. Grok Bot: the mascot. Firecrawl: a number in each headline. Venmo: the
brand's wedge. Gemini: the voice, as a sphere and a waveform.

**Type is an actor, and it shares the stage with objects.** A word in a sentence is replaced by
the thing it names: Firecrawl puts the agents' icons inside "for ... agents", Grok Bot puts the
mascot inside "Give your ... a phone", Synteq puts an icon inside "But deploying ... your code?".

**The world belongs to the film.** Firecrawl's is a black stage, one orange and type the size of
the frame; it is not Firecrawl's dashboard. Gemini's is light on black; it is not AI Studio's
grey. Synteq's is paper, photographs of developers and a red flash. Some films keep one ground and
change it once at the turn (Firecrawl, TSA, Grok Bot); some visit a dozen (Synteq, Venmo,
Gemini). What they take from the product's design is its colours and its type: Firecrawl's
orange is its flame's, Venmo's blue and Synteq's red are their wordmarks', TSA's navy and serif
are America.gov's. None of them takes anything else: not the layout, not the page.

**The camera tells you what matters.** It moves in on what must be read, holds while it is read,
and moves on to where the next action happens. A press or a cursor causes the next shot.

**Proof is a number or a real result.** "3M+ coupon codes", "30,000+ stores", "$347" split four
ways, fees on map pins, three generated voices to choose from.

**They end on the mark, built, then held.** The flame draws itself, the bars become letters, the
faces run through the wordmark, a pressed button opens into the plate the mark lands on.

**They do not move alike.** Each film picked one way of arriving, one ease family and one use of
blur, and kept to it ([films.md](films.md), "Motion personality").

## The pitch

Before any storyline: what is actually new, as a claim and its proof, in two plain sentences.

> Every player gets their own Linux machine, booted inside one function call. To prove it, it
> runs Doom.

The claim is what changes for the person who uses the thing. The proof is the demonstration the
film shows. Three checks before the pitch is accepted:

- **Is it true?** Every fact in it against a primary source: the product's repository, its
  documentation, and the documentation of anything else it names. A claim about what another
  product cannot do is the kind that turns out false; one did, after a film was built on it.
- **Is it the hard part?** Could the same thing be done an easier way? If it could, the claim is
  something else. Getting Doom to run in a function is easy: compile it. A fresh Linux machine
  for every player, booted inside a function call, is not.
- **Would its maker say it this way to a friend?** If it sounds like an advertisement, it is not
  the pitch yet.

The pitch, cut into lines, is the film's voice, and its claim is on screen within three seconds.
What the references show first:

| Film | On screen by three seconds |
| --- | --- |
| Firecrawl | "Introducing Black Friday deals for ... agents": the claim |
| Venmo | "splitting", then "$347": the claim, then the proof |
| Grok Bot | The mascot, then "Give your ... a phone": the claim |
| Synteq | "Building is fun.": the first half of the problem |
| Gemini | "Wait! Did you hear the audio...": a question |
| TSA PreCheck, America launch | The composer, and a question being typed: the act itself |

None of them opens on a picture the viewer already knows. When the result is familiar (a famous
game running, a chat window), showing it first is not a hook. It is the proof, and it comes
after the claim.

## Inventing the film

Five things are invented for every film. They are written into each of the three storylines
before anything is built, and none of them comes from the product's interface.

### 1. The world: the product's type and colours, then the subject

From the product's design the film may take two things: its **typeface** and its **colours**.
Nothing more: not its layout, its spacing, its radii and borders, its surface greys, its shadows
or the size it draws things at. Those were chosen for an interface read at arm's length; a film
chooses its own for a frame (`/hyperframes` `references/look.md`, "Brand, not layout").

Everything else in the world comes from the subject: the thing itself and the life around it,
not its settings page. Ask:

- What is it **made of**? Pixels, paper, sound, money, a map, a voice, a terminal, a road.
- What **era and culture** does it come from? A 1993 DOS game, a government form, a group chat.
- **Where** is it used, and what is in that place? A desk, an airport, a phone in a hand.
- How does it **move by itself**? How it opens, loads, sends, fails, finishes.
- What would it be as a **physical object**?

The answers are the film's medium, and a look is the rules of one medium, not a palette
(`/hyperframes` `references/spec.md`, "A look built from a medium"): its ground, its ink, what
its accent may touch, how things arrive in it. Motion comes from the same place: paper is cut
and lifted, light blooms, pixels step, a terminal prints.

| Film | Its world is made of | The product appears as |
| --- | --- | --- |
| Firecrawl | A black stage, one orange, type the size of the frame, products as objects on a shelf | One chat thread, large, streaming a real answer |
| Grok Bot | A mascot on near-white, green props that rise to meet it | A call banner on a phone; a chat window the camera enters |
| Venmo | The mark's own wedge, brand blue, a sky | Pills and cards at the size of the frame |
| Synteq | Speckled paper, photographs of developers, a red flash, a dark panel | A panel, an editor, a terminal, each for two seconds |
| Gemini | Light and sound on black: glows, a dot sphere, a waveform | Modals tilted in space on a gradient, with a cursor four times life size |
| ElevenLabs | Gradients with film grain, product photography | Prompt cards, pickers and nodes floating in it |
| TSA PreCheck | America.gov's own paper, navy and serif | A composer, a ZIP field, a map, a sheet, each filling the frame |

A colour taken from the brand has to become something in the film: a plate the size of the
frame, a flood, a numeral, the one accent. A grey that separated two panels in an interface
becomes nothing. The diagram film took all of it: the page's ground, its three surface steps, its
2 px borders, its radii and its small labels, and the result was the product's page with a camera
on it.

### 2. The device: a picture, not a diagram

Whatever the film has to explain, a slide explains it with a layout and a film shows it happen.

| The film has to say | A slide does this | A film does this |
| --- | --- | --- |
| How something travels through a system | Boxes with names, a tag on an arrow | The camera goes through it as a place, each layer filling the frame in its own real material: the byte, the log, the output. Or, for one beat of three or four seconds, it backs out of the running thing through what it runs inside, each layer named on its own edge as it passes |
| A list of features | Bullets, three cards | One character or object that each feature happens to (Grok Bot); one slot whose word changes (Synteq) |
| A number | A stat card | The number as an object the size of the frame, in the accent, earned by the shot before (Firecrawl "30,000+", Venmo "$347") |
| A sequence of steps | "01 / 02 / 03" | One value carried through: typed, then a pill, then on the map (TSA) |
| Where a control lives | A screenshot with a callout | The control lifted out at four times its size on the film's ground; the page left behind |
| The problem | Two columns, before and after | The pain as a pile-up (Synteq's wall of consoles), then one calm line |
| That it is fast or easy | "In seconds" | The real interaction, uncut, at its real speed |
| That it is real | A caption saying so | The product's own output arriving: fees on pins, a streamed answer, frames of the game |
| Who it is for | A persona | Their faces, with the line across them (Synteq) |
| The brand | A logo slide | The mark built from the film's material: a flame that draws itself, bars that become letters |

When a shot is described as "a box labelled X", it is the left-hand column. Find its row and take
the right-hand side, in this subject's material.

### 3. The hero frame

The one frame a viewer would screenshot. It is written first, as one sentence, then built as a
still before any motion. A hero frame:

- says the film's sentence with no caption;
- has one subject filling half the frame or more;
- shows the world whole: its ground, its accent, its type;
- has the product or the proof in it;
- could be the thumbnail.

It usually lands 60 to 80% of the way in, as the payoff. Everything before it is how the film
gets there.

### 4. The lines

Three to seven authored lines, six words or fewer each, one on screen at a time. They are the
pitch, cut into lines, and read alone, in order, they still are: "Every player gets their own
Linux machine", "booted inside one function call", "To prove it, it runs Doom". Or Firecrawl's:
"Introducing Black Friday deals for agents", "3M+ coupon codes tracked", "Check 30,000+ stores
in one call.", "Now in the Firecrawl plugin." They are set as type that acts
([type.md](type.md)). The product's own words stay inside the product.

They are plain: each states a fact the way its maker would say it to a friend. What does not
survive a review:

- a quip, or a line set up to be answered by the next ("X can't." then "Y can.");
- anything at another product's expense, or about what it cannot do;
- a slogan where a fact would go;
- a word the reviewer replaced. When the reviewer gives the words, those are the words.

A film with no line of its own until the end card has nothing to say. A film whose lines sit
beside screenshots and explain them is a presentation. The lines are neither: each one is a shot.

### 5. The film's own move

One transformation, made of the subject's material, that no other film has. Find it in how the
subject moves by itself: a field closing around its value (TSA), a full stop growing into the
plate (Firecrawl), the wedge wiping the frame (Venmo), a band of light over each join (Gemini).
A game has its own screen wipe; a terminal has its cursor; a map has its pan; a camera has its
shutter.

It is rationed: two or three times, at the turn, at the name, and where the subject itself does
it. Put on every line, it is the note "you used the same text reveal animation way too many
times". Everything else arrives by a quieter reveal chosen for what that line is doing
([type.md](type.md), "Choosing").

### Two films by the same method

**Loud: Doom on Vercel** (`doom-on-vercel/`). The pitch: "Every player gets their own Linux machine, booted inside
one function call. To prove it, it runs Doom." The audience is developers in a feed, and the
feeling wanted is "no way, that is real". 25.7 s.

| | |
| --- | --- |
| World | The product's page lends its colours and its typeface, and nothing else. The rest is the subject's: the game's own fire, read out of its palette, as the one accent; the guest's real kernel log and the game's start-up banner as material; frames of one recorded session, played at the pace they arrived |
| Device | The camera backs out of the running game through the five things it is running inside, each named on its own edge as it passes. That whole picture turns and is the first wall of a corridor of frames: the WebSocket, with the key presses going the other way |
| Hero frame | The corridor of frames, a red-to-white light at its far end, and a line coming out of the light: "Every frame crosses a WebSocket" |
| Lines | "Every player gets / their own Linux machine", "booted inside one function call" (over the call itself), "To prove it, / it runs Doom", "It is real Linux", "compiled to WebAssembly", "with an ARM64 CPU inside", "Every frame crosses a WebSocket", "out of one Vercel Function", "The whole function / is 102 lines" |
| Its move | The game's own screen wipe, three times: on one line, on the console as it becomes the game, and on the name |
| Light | The bloom at the end of the corridor, which cools into the light plate, and a band of the same fire into the close. The brief asked for "gradient wipes like the Gemini video"; these are that mechanism in this subject's material |

Its world, device, light and move were there from the first cut. It then took eight rounds of
notes ([feedback.md](feedback.md)) and went from 41 s to 25.7 s. What the notes changed is the
other half of the method:

| | Before | After |
| --- | --- | --- |
| Opening | The game, full frame, for five seconds | The pitch, in three lines, in under six |
| The claim | What another platform cannot do, which was false | What is new for the player |
| Reveals | The film's own move on eleven lines | On one line and the name; six quieter reveals, each by role |
| Holds | Two seconds and more a line | About one second |
| The console passage | 8.3 s | 4 s |
| A line | "Node can't run that" | Cut |

**Calm: TSA PreCheck on America.gov.** Same method, opposite register, because the subject is a
government service and the feeling wanted is trust. World: America.gov's paper, navy and serif,
with nothing added. Device: one value carried through, a ZIP code that is typed, closes into a
pill, and sits on the map. Hero frame: the map with real enrollment fees on its pins, filling
the frame. Lines: "Book with the provider.", "Ask about TSA PreCheck." Its move: a control
closing around its value and becoming the next thing. It is quiet, and it is on the hero wall.

Calm is a decision made from the subject. It is never what is left when nothing was decided.

## Ten questions

Answered in writing for the picked storyline, after its hero frame exists. They test the film;
each answer should be one the other films would give differently.

1. **The sentence and the hero frame.** What does the film say, in one line a person would
   repeat, and which frame says it without the line?
2. **The through-line.** Which single object or value is on screen, in some form, from start to
   end? It is the product's own: a real control, a real number, the mark's geometry.
3. **The arc.** Journey (ask, find, act), claim and proof, problem and turn, character and
   features, narrated demo, burst, or montage? Why that one for this product?
4. **Continuous or cut.** If cut, what sets the rhythm? If continuous, what is each join: which
   object carries the viewer across it?
5. **The world.** What is it made of, and where did that come from in the subject? Which grounds,
   which one accent, and where is the accent the whole frame? Is the ground flat or alive, and
   what causes any light? Is anything of the product's design in it besides its typeface and
   colours? ([surfaces.md](surfaces.md))
6. **The voice.** The lines, in order. Is the type the size of the frame or small in a big world?
   Which word gives way to an object, and how does a line arrive? ([type.md](type.md))
7. **What must be read, and for how long.** Each thing and its hold in frames. If it cannot be
   held long enough, it is not in the film.
8. **The proof.** The real number or real result, and its source.
9. **The motion.** How things arrive (slide, pop, blur in, snap, step), on which ease family,
   with or without blur, and the film's own move. Chosen for the subject's character.
10. **The close.** What becomes the end plate, how the mark is built, and the last line.

## Choosing

| Choice | Take this | When | Not when |
| --- | --- | --- | --- |
| Rhythm | Continuous, one move into the next | One feature, one journey, under about 30 s | Many products or a catalogue |
| | Fast cuts (0.1 to 0.8 s) | A montage with music; a burst of options | Anything the viewer must read |
| Camera | Push in and hold | There is real text or a real result to read | The prop is already frame-filling |
| | Whip to a target | The next action is elsewhere on the same surface | Between unrelated worlds |
| | Locked frame, objects move | Type-led statements; a character acting | A long demo of a real interface |
| Join | Morph (one container becomes the next) | Both sides are the same thing in two states | The two sides are unrelated |
| | Takeover (a shape or colour becomes the plate) | The story turns; the action caused it | More than twice in a film |
| | Blur swap on one stage | The ground stays and the subject changes | The ground also changes |
| | Hard cut | Inside a scene (a punch-in), or a montage | Between worlds in a continuous film |
| Ground | Flat, one colour | Type or one prop fills the frame on it | Small things sit in the middle of it |
| | Alive (light, gradient, grain) | The subject is sound, light, atmosphere, a brand that has it | It is there to fill an empty frame |
| | Photographs or footage | The subject is people or a place | The picture is stock and says nothing |
| Type | Word by word | A sentence that is spoken or read as it lands | A label or a name |
| | Whole line resolving | A headline that states | Long lines |
| | Oversized, cropped by the frame | A number or a single word that is the claim | Anything with more than four words |
| Product | Prop on the film's ground | Showing one action | Showing where something lives |
| | Device | A phone product, or handing off between apps | Desktop interfaces: use the window's own pane |
| Length | 10 to 15 s | One idea | A journey with more than three steps |
| | 18 to 25 s | A journey: ask, find, act, close | |
| | 35 s and up | A narrative with a turn, or a narrated demo | A feed post |

## Translate, do not copy

Every reference has a **mechanism** and a **material**. The mechanism is how the thing works: a
pressed control floods the frame; a word gives way to the object it names; a number is set at
the size of the frame; one character receives each feature. The material is what it is made of:
navy from a send button, a green mascot, an orange numeral.

Mechanisms are the vocabulary, and a film that uses none of them is not being original, it is
being empty: [type.md](type.md), [surfaces.md](surfaces.md) and [motion.md](motion.md) list every
one, with numbers. Use them freely and say what each becomes here, in one line each:

> From *Gemini*, a band of light that climbs through the frame over a join. Here it is the game's
> own fire, red through white, and it leaves the page's dark behind it.

A list of what was *not* taken from a reference ("not the flood, not the glow") is the sign of a
film that took nothing.

What stays behind is material. These belong to one film each: the ElevenLabs bars, its orange
blob and its grain; the ZIP field closing into a map pill, and the navy flood; the Grok Bot
mascot; Firecrawl's orange; Venmo's wedge; Gemini's dot sphere; Synteq's speckle and red flash.

**Vary on purpose.** If the last film opened on typing, held on a phone and ended on a navy
plate, the next one needs a reason to do any of those again.

## The tests

Run on the three storylines before building, and on the sheet after.

1. **The hero test.** Put the hero still next to the hero wall. Would it be picked for it? Would
   anyone screenshot it? If it would sit on the slide wall, the storyline is rewritten.
2. **The slide test.** Describe every planned shot as a stranger would, naming what is in it.
   "A box labelled X", "a heading beside a screenshot", "a tag on a line", "a number with a bar":
   each goes back to the device table.
3. **The swap test.** Put another product's name on the film. Something specific to this subject
   has to break: its world, its move, its hero frame, not only its labels.
4. **The truth test.** List every product screen, number and claim with its source. Anything
   without one is removed or captured. This list covers the product only: the world, the device
   and the wording of the lines are the film's, and need no source.
5. **The collage test.** Count scenes built like a scene in a reference. More than one from the
   same film, or more than two in all, and the film is assembled, not designed.
