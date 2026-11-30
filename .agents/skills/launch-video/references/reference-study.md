# Studying and recreating a reference

Read a video as numbered stills and measure it; do not describe it from memory of playback.
All tools take `--ref NAME` (a folder under `refs/`) and report full-resolution pixels and
frame numbers. Needs `ffmpeg`, `yt-dlp` and `pip install -r tools/requirements.txt`.

## Set up

```bash
python3 tools/ref.py init <name> <url-or-file> [--project <dir>] [--composition <id>]
python3 tools/ref.py frames --ref <name>      # after a fresh clone: frames are not committed
python3 tools/ref.py audio --ref <name>       # soundtrack into <project>/public/soundtrack.m4a
```

`init` writes `refs/<name>/`: `source.mp4`, `ref.json` (size, fps, frame count, default
project), `cuts.json` (hard cuts and shot lengths) and `sheets/overview_*.jpg` (one tile a second).

## Look

```bash
python3 tools/sheet.py ref 180 276 4 --ref <name> --cols 5 --tw 384     # a passage, every 4th frame
python3 tools/sheet.py pick 204 226 238 250 --ref <name> --cols 2 --tw 960   # key frames, large
python3 tools/sheet.py pick 40 292 300 --ref <name> --crop 600,470,720,140 --tw 640   # a detail, from the source
```

Sheets go to `/tmp/sheet.jpg` unless `--out` is given. Tiles carry their frame number: read
keyframes off them. Work one passage at a time; a sheet of more than about 40 tiles is too small to read.

## Measure

| Question | Tool |
| --- | --- |
| Where exactly is this glyph or bar on each frame? | `bbox.py FRAME [THRESHOLD] [x,y,w,h]` over consecutive frames |
| Where are the cards, chips, buttons over time? | `comps.py white\|dark\|nonbg 1129-1216-3 min=400` |
| What colour is that? | `px.py FRAME x,y x,y ...` |
| What font size is that text? | `tw.py "the exact string" WEIGHT WIDTH_PX [font.ttf]` |
| How does this photo card move? | `track.py NAME SRC_FRAME x,y,w,h START END --tex`, then `gen.py SCENE START END name:from:to ...` |

Put measured values straight into `keys(f, [frames], [values])`. Author scenes in the
reference's own frame numbers (`const f = useCurrentFrame() + SCENE_START`) so any keyframe
can be checked against the same frame of the source.

## Compare

```bash
tools/render.sh <project> <composition> 0 324
python3 tools/sheet.py cmp 26 76 124 172 --ref <name> --cols 4      # reference above, render below
```

Fix what the pairs show, re-render the range, compare again. Two passes per scene is usual.

## What transfers and what does not

- Recreate type, vector shapes, gradients, UI and camera moves natively.
- Photographs and footage cannot be redrawn: crop them with `tex.py` or leave the original
  footage in place, labelled on screen (`elevenlabs-reel/src/lib/Reference.tsx`). Say which
  passages are which; never present footage as a recreation.
- Reference material belongs to its owner. Study it; do not publish it.

## Traps

- Seeking ffmpeg to `n / fps` lands one frame late about a third of the time. The tools seek
  to `(n - 0.3) / fps`; do the same in any new script.
- Formatters rewrite files: re-read before patching by string match.
- Items on one Remotion `Track` cannot overlap; scenes that cross-dissolve need a second track,
  and later tracks draw on top.
- A tracked card's data only covers the frames where it is sharp. `gen.py` fills the rest from
  the motion of the other cards; entrances and exits are still authored by hand.
