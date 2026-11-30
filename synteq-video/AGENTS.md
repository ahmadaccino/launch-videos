# Synteq launch film (HyperFrames recreation)

A frame-matched rebuild of the Synteq launch film as a HyperFrames project: 1920x1080, 60 fps, 38.9 s (2334 frames).
The source is the 16:9 film inside https://x.com/Axprobysatyam/status/2127073349259960570 (the post wraps it in a 4:3
breakdown layout with a section bar; only the film itself is rebuilt).

## Commands

```bash
bun install
bun run dev        # hyperframes preview (blocks)
bun run lint       # hyperframes lint
bun run render     # renders/synteq.mp4 at 60 fps
bun run diff       # SSIM / cuts / sound against reference/film.mp4 (needs the reference, see below)
bun run logos      # regenerate assets/js/logos.js from simple-icons
```

## Layout

- `index.html`: root composition. One host per shot; `data-start` is the shot's first reference frame / 60, rounded down.
- `compositions/<letter>-<name>.html`: one file per shot, each opening with its frame range. Shots are authored in
  **reference frame numbers** (`F0` = first frame of the shot); `Kit.F(n)` converts frames to seconds.
- `assets/js/kit.js`: shared helpers. `Kit.track` replays a measured curve sample by sample, `Kit.perFrame` runs
  geometry that is a function of the frame, `Kit.at` places text by ink-left and baseline, `Kit.speckle` draws the paper texture.
- `assets/video/*.mp4`: plates cut from the reference for the photographic shots (screenshots collage, portraits, laptop, pool).
  Type, icons, cursor, dots, cards, UI and the wordmark are vectors drawn over them.
- `reference/*.py`, `tools/`: the measuring and plate-building scripts (blob tracker, ease fitter, contact sheets, `build_*.py`).

## Working on a shot

1. Reference frames live in `reference/frames/NNNN.jpg` (not committed). Recreate them with
   `yt-dlp -o reference/source.%(ext)s <post url>`, then crop `2682:1506:98:160`, scale to 1920x1080 as `reference/film.mp4`
   and dump frames (see the top of `reference/plate.py` for the exact filter).
2. `tools/shoot.sh START END` renders that frame range to `reference/mine/`; `python3 reference/cmp.py OUT START END STEP`
   builds a reference-over-render contact sheet. Look at the sheet before saying a shot matches.
3. Colours read from frames must come from a BT.709 decode (`reference/plate.py`); ffmpeg's default JPEG path uses BT.601 and shifts reds.
4. Frames 1404-1788 of the reference only change on a 16 fps grid; `j-thousands.html` plays its timeline back stepped to match.

## Rules

- Deterministic only: no `Date.now()`, `Math.random()` (use `Kit.rng`), or network fetches. GSAP and fonts are vendored in `assets/`.
- A zero-length tween at t=0 does not apply; use `Kit.setAt` / `gsap.set` for initial jump cuts.
- Dependencies are pinned to versions at least a week old.
