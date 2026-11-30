# Remotion to HyperFrames

The film was rebuilt natively in HyperFrames: static markup per scene and GSAP timelines, no
Remotion or React at render time. The last Remotion source is commit `44177ce`.

## How it was compared

`ref/remotion-master.mp4` is the Remotion film rendered from PNG frames in bt709, so the comparison
measures the picture and not the encoders. `hyperframes diff` scored the HyperFrames render against
it on all 661 frames:

| | Result | Pass mark |
| --- | --- | --- |
| Mean SSIM | 0.996 | 0.92 |
| Lowest frame | 0.984 | |
| 5th-percentile SSIM | 0.9855 | 0.85 |
| Worst 4x4 cell, 5th percentile | 0.977 (lowest single cell 0.969) | 0.75 |
| Cuts | 2 of 2 matched | |
| Duration | 22.033 s both | |

Re-run it after any change: `bun run render && bun run diff -- ref/remotion-master.mp4 out/TSA-PreCheck-Motion.mp4`.

## What changed in translation

| Remotion | HyperFrames |
| --- | --- |
| `tw(frame, a, b, x, y, ease)` | `S.tw(target, {prop: [x, y]}, a, b, ease)`: a tween of `(b - a) / 30` s starting at `a / 30` s |
| Values built from several interpolations (camera, the ZIP field becoming the pill) | tweened numbers in `S.state`, drawn by `S.render` |
| `Easing.bezier` | the same four numbers through `bezier()` in `@launch/kit` |
| Elements rendered only inside a frame range | elements always in the markup, hidden with `display` outside the range |
| `staticFile('v3/x.jpg')` in `public/` | `assets/v3/x.jpg` |
| `@remotion/fonts` `loadFont` | `@font-face` in each scene |

## Not carried over

- `src/legacy/Walkthrough.tsx`, the first narrated cut, with its soundtrack and `score.py`.
- The `Elements` still that set drawn controls beside their captures.
- Captures only earlier cuts used (`public/*.png`, `public/v2/composer/0-31.png`, `public/v2/zip/`).
- `out/TSA-PreCheck.mp4` and `out/TSA-PreCheck-Motion-before-rework.mp4` remain as renders of those cuts.

## Known difference

Map price pins are set in the system's Helvetica Neue Medium, as in the product. It is loaded with
`local()`, so a render on a machine without that font (or a cloud render) substitutes it; lint
reports this as `font_face_local_only`.
