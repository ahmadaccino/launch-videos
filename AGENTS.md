# launch-videos

Read `.agents/skills/launch-video/SKILL.md` before making or changing a film here. Load the
`remotion-*` skills beside it for Remotion API questions.

- Bun only (`bun install`, `bunx remotion ...`). Each film is its own project folder at the repo root.
- Keyframes are written in frames, with a frame table in each scene's header comment.
- Verify in frames pulled from a render (`tools/render.sh`, `tools/sheet.py`), never in playback, and
  never report a fix until the file on disk has been re-rendered.
- Product UI is captured or measured, never approximated. Fonts, icons, colours and easings come
  from the product's own repository.
- Finished renders (`<project>/out/*.mp4`) are committed; everything else under `out/` is scratch.
- Conventional Commit subjects. No AI or agent attribution in commits.
- The repository is private and must stay private (third-party video, licensed fonts).
