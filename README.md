# launch-videos

Launch films built in HyperFrames, the reference videos they were measured against, and the
tooling and agent skill for making the next one.

## Films

Every film is a HyperFrames project with the same scripts (`bun run dev`, `build`, `lint`,
`check`, `snapshot`, `render`, `diff`). `elevenlabs-reel` is the exception: it is still Remotion.

| Film | What it is | Render |
| --- | --- | --- |
| `tsa-precheck/` | **The house film.** America.gov's TSA PreCheck provider-finder film: 22 s, silent, real product UI. Built on `@launch/kit`. | `out/TSA-PreCheck-Motion.mp4` |
| `doom-on-vercel/` | The launch film for Doom on Vercel: 25.7 s, silent, real gameplay and console output from one recorded session. Built on `@launch/kit`. | `out/doom-on-vercel.mp4` |
| `firecrawl-video/` | Firecrawl's Black Friday deal-search launch film, rebuilt against `ref/source.mp4` (19 s, 60 fps). | `out/firecrawl-launch.mp4` |
| `gemini-video/` | Google AI Studio's Gemini TTS launch film, rebuilt frame by frame against `ref/source.mp4` (92 s). | `out/gemini-video.mp4` |
| `grokbot-video-2/` | The Grok Bot and Allo launch video, rebuilt against `ref/reference.mp4` (20 s). | `out/grokbot-allo.mp4` |
| `synteq-video/` | The Synteq launch film, rebuilt frame-matched against `ref/film.mp4` (38.9 s, 60 fps). | `out/synteq.mp4` |
| `venmo-video/` | A Venmo film rebuilt against `ref/source.mp4` (10.7 s, 60 fps). | `out/venmo.mp4` |
| `elevenlabs-reel/` | Frame-matched recreation of the ElevenLabs brand reel (158 s). **Legacy Remotion**, not yet ported; kept as a reference. | `out/reel-check.mp4` |

## Everything else

| Path | What it is |
| --- | --- |
| `packages/kit/` | `@launch/kit`: eases, a frame-authored timeline, motion pieces, text blocks, surfaces (gradients, grain, light), the HyperFrames build, and the `lv` command every film's scripts call. |
| `packages/gallery/` | Every piece and block of the kit in one short scene each: its examples and its render test. |
| `refs/` | Seven reference videos with metadata, cut lists, overview contact sheets and motion tracks. |
| `tools/` | Download a reference, read it as contact sheets, measure it to the pixel, track it, compare a render against it, and import a film folder. |
| `.agents/skills/launch-video/` | The skill: the standard, the film breakdowns (how each one moves), catalogues of text animation and of grounds, gradients and light, the art-direction decisions and the kit. Start there. |
| `.agents/skills/hyperframes*`, `media-use`, `reverse-any-video`, `style-sampling`, `remotion-to-hyperframes` | HyperFrames' own skills (`heygen-com/hyperframes`, pinned in `skills-lock.json`). |
| `.agents/skills/remotion-*` | Remotion's skills, kept only while `elevenlabs-reel` is Remotion. |

## Setup

The repository is one Bun workspace: a single `bun.lock` and package store at the root, and
each film sees only its own dependencies.

```bash
brew install ffmpeg yt-dlp                     # and bun
pip install -r tools/requirements.txt          # opencv-python, numpy, pillow
bun install                                    # once, at the root
cd tsa-precheck && bun run dev                 # the same scripts in every film
bun run --filter venmo-video render            # or run a film's script from the root
```

Reference frames are not committed. After cloning, rebuild the ones you need:

```bash
python3 tools/ref.py frames --ref elevenlabs-reel
```

## A new film

Read `.agents/skills/launch-video/SKILL.md`. In short: write the pitch and check it, look at the
references as stills, write three worlds and build the hero frame of each as a still, pick one,
capture the real product, build scene by scene on the kit, and prove it in frames.

```bash
bun packages/kit/src/cli.ts new <name> && bun install     # a starter: three hero-frame stills
cd <name> && bun run dev
python3 tools/ref.py init <ref-name> <url>                 # add a reference to study
bun run render && ../tools/frames.sh <name>                # then tools/sheet.py out ... --project <name>
```

## Adding or refreshing a film

```bash
tools/import.sh ~/Documents/<film-folder>      # copy a film made elsewhere in, and add it to the workspace
bun install
```

It copies sources, assets, reference videos and finished renders, and leaves behind what is
rebuilt. Then give it the shared scripts and a `launch` block like the other films'. The five
films imported so far have since been restructured here: re-importing one from its old folder
would overwrite that.

## Keep this repository private

It holds other people's material: the reference films (ElevenLabs, Firecrawl, Gemini, Grok Bot,
Synteq, Venmo) and assets taken from them, and America.gov's licensed fonts (Rhymes Display,
Helvetica Now Text) and product captures.
