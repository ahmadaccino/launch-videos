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
python3 tools/sheet.py pick 12 80 150 --project <film> --cols 3 --tw 640       # chosen frames of your own render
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

Put measured values straight into `S.keys(target, prop, [frames], [values])`. Keep the
reference's own frame numbers in the scene's frame table so any keyframe can be checked against
the same frame of the source.

## Compare

```bash
bun run diff -- --at 2.4,5.1,9.0                 # in the film: project against its reference, no render
bun run render && bun run diff -- ref/source.mp4 out/<film>.mp4      # every frame: SSIM, worst cells, cuts
tools/frames.sh <film>                           # unpack the render at half scale
python3 tools/sheet.py cmp 26 76 124 172 --ref <name> --project <film> --cols 4    # reference above, render below
```

`hyperframes diff` passes at mean SSIM 0.92, 5th percentile 0.85 and worst-cell 0.75; a faithful
rebuild scores far higher (the TSA film: 0.996 mean against its Remotion master). Fix what the
worst-moments sheet shows, render again, compare again.

## What transfers and what does not

- Recreate type, vector shapes, gradients, UI and camera moves natively.
- Photographs and footage cannot be redrawn: crop them with `tex.py` or bring the original
  footage in as a media clip, labelled on screen. Say which
  passages are which; never present footage as a recreation.
- Reference material belongs to its owner. Study it; do not publish it.

## Traps

- Seeking ffmpeg to `n / fps` lands one frame late about a third of the time. The tools seek
  to `(n - 0.3) / fps`; do the same in any new script.
- Formatters rewrite files: re-read before patching by string match.
- `bun run lint` does not run scene scripts. A scene with a script error renders as a frozen frame
  after a five-second wait; `bun run check` reports it.
- A tracked card's data only covers the frames where it is sharp. `gen.py` fills the rest from
  the motion of the other cards; entrances and exits are still authored by hand.
