# launch-videos

Launch films built in Remotion, the reference videos they were measured against, and the
tooling and agent skill for making the next one.

## Films

| Film | Engine | What it is | Render |
| --- | --- | --- | --- |
| `tsa-precheck/` | Remotion | **The house example.** America.gov's TSA PreCheck provider-finder film: 22 s, silent, real product UI. | `out/TSA-PreCheck-Motion.mp4` |
| `elevenlabs-reel/` | Remotion | Frame-matched recreation of the ElevenLabs brand reel (158 s), and the source of the motion vocabulary the TSA film borrows. | `out/reel-check.mp4` |
| `firecrawl-video/` | HyperFrames | Firecrawl's Black Friday deal-search launch film, rebuilt against `ref/source.mp4` (19 s, 60 fps). | `out/firecrawl-launch.mp4` |
| `gemini-video/` | HyperFrames | Google AI Studio's Gemini TTS launch film, rebuilt frame by frame against `reference/source.mp4` (92 s). | `out/gemini-video.mp4` |
| `grokbot-video-2/` | HyperFrames | The Grok Bot and Allo launch video, rebuilt against `ref/reference.mp4` (20 s). | `out/grokbot-allo.mp4` |
| `synteq-video/` | HyperFrames | The Synteq launch film, rebuilt frame-matched against `reference/film.mp4` (38.9 s, 60 fps). | `renders/synteq.mp4` |
| `venmo-video/` | HyperFrames | A Venmo film rebuilt against `ref/source.mp4` (10.7 s, 60 fps). | `out/venmo.mp4` |

Each HyperFrames film carries its own instructions (`AGENTS.md` or `CLAUDE.md`) and its own
scripts (`bun run dev`, `check`, `render`, `diff`); `firecrawl-video` and `grokbot-video-2` also
vendor the HyperFrames skill their scripts call.

## Everything else

| Path | What it is |
| --- | --- |
| `refs/` | Reference videos for the Remotion films, with metadata, cuts, overview contact sheets and motion tracks. |
| `tools/` | Download a reference, read it as contact sheets, measure it to the pixel, track it, compare a render against it, and import a film folder. |
| `.agents/skills/launch-video/` | The skill: how the house films are made and the feedback that shaped them. Start there. |
| `.agents/skills/remotion-*` | Remotion's own skills (`remotion-dev/skills`, pinned in `skills-lock.json`). |

## Setup

The repository is one Bun workspace: a single `bun.lock` and package store at the root, and
each film sees only its own dependencies.

```bash
brew install ffmpeg yt-dlp                     # and bun
pip install -r tools/requirements.txt          # opencv-python, numpy, pillow
bun install                                    # once, at the root
cd tsa-precheck && bun run studio              # every film keeps its own scripts
bun run --filter venmo-video build             # or run a film's script from the root
```

Reference frames are not committed. After cloning, rebuild the ones you need:

```bash
python3 tools/ref.py frames --ref elevenlabs-reel
```

## A new film

Read `.agents/skills/launch-video/SKILL.md`. In short: study the references as stills, write a
beat sheet in frames, capture the real product UI, build scene by scene, and check every change
in frames pulled from the render.

```bash
python3 tools/ref.py init <name> <url>                         # add a reference
tools/render.sh <project> <composition> <start> <end>          # pull frames from your film
python3 tools/sheet.py out <start> <end> <step> --project <project>
```

## Adding or refreshing a film

```bash
tools/import.sh ~/Documents/<film-folder>      # copy it in (or re-copy the latest) and add it to the workspace
bun install
```

It copies sources, assets, reference videos and finished renders, and leaves behind what is
rebuilt: `node_modules`, engine caches, extracted reference frames, check frames, and the
folder's own lockfile and `.gitignore`.

## Keep this repository private

It holds other people's material: the reference films (ElevenLabs, Firecrawl, Gemini, Grok Bot,
Synteq, Venmo) and assets taken from them, and America.gov's licensed fonts (Rhymes Display,
Helvetica Now Text) and product captures.
