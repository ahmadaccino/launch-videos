# launch-videos

Read `.agents/skills/launch-video/SKILL.md` before making or changing a film here, and
`/hyperframes` for the render contract and CLI.

- Bun only. The repository is one Bun workspace: run `bun install` at the root, never inside a
  film, and do not add a lockfile or `.gitignore` to a film folder.
- Films are HyperFrames projects. New work never uses Remotion; `elevenlabs-reel` is the one
  legacy Remotion project and is a reference only.
- Every film has the same scripts: `dev`, `build`, `lint`, `check`, `snapshot`, `render`, `diff`.
  They call `lv` from `@launch/kit`, which runs the film's pinned HyperFrames release
  (`"launch"` in its `package.json`). Do not change a film's pinned release.
- A film built from `src/` (`"launch.build"` is set) has `index.html` and `compositions/` as build
  output: edit `src/`. A film without a build is authored directly in those files.
- Keyframes are written in frames, with a frame table in each scene's header comment.
- `bun run check` is the gate. Then verify in frames pulled from a render (`tools/frames.sh`,
  `tools/sheet.py`), never in playback, and never report a fix until the file on disk has been
  re-rendered.
- Product UI is captured or measured, never approximated. Fonts, icons, colours and easings come
  from the product's own repository.
- A move needed by a second film goes into `packages/kit` with a scene in `packages/gallery`.
- Finished renders (`<film>/out/*.mp4`) are committed; everything else under `out/` is scratch.
- Conventional Commit subjects. No AI or agent attribution in commits.
- The repository is private and must stay private (third-party video, licensed fonts).
