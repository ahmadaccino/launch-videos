# launch-videos

Launch films built in Remotion, the reference videos they were measured against, and the
tooling and agent skill for making the next one.

| Path | What it is |
| --- | --- |
| `tsa-precheck/` | **The house example.** America.gov's TSA PreCheck provider-finder film: 22 s, silent, real product UI. Render: `tsa-precheck/out/TSA-PreCheck-Motion.mp4`. |
| `elevenlabs-reel/` | Frame-matched recreation of the ElevenLabs brand reel, and the source of the motion vocabulary the TSA film borrows. Check render: `elevenlabs-reel/out/reel-check.mp4`. |
| `refs/` | Reference videos with their metadata, cuts, overview contact sheets and motion tracks. |
| `tools/` | Download a reference, read it as contact sheets, measure it to the pixel, track it, and compare a render against it. |
| `.agents/skills/launch-video/` | The skill: how these films are made and the feedback that shaped them. Start there. |
| `.agents/skills/remotion-*` | Remotion's own skills (`remotion-dev/skills`, pinned in `skills-lock.json`). |

## Setup

```bash
brew install ffmpeg yt-dlp                     # and bun
pip install -r tools/requirements.txt          # opencv-python, numpy, pillow
cd tsa-precheck && bun install && bun run studio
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

## Keep this repository private

It holds other people's material: the ElevenLabs reel and stills cropped from it, and
America.gov's licensed fonts (Rhymes Display, Helvetica Now Text) and product captures.
