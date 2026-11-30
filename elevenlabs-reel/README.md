# ElevenLabs brand reel, recreated in Remotion

A frame-matched recreation of the ElevenLabs brand reel (1920x1080, 30 fps, 4741 frames, 2:38).
Every keyframe is written in the reference video's own frame numbers, so any moment can be checked
against the same frame of the original.

```bash
bun run dev                      # Remotion Studio
bunx remotion render Reel        # full render
```

## Compositions

| Id | What it is |
| --- | --- |
| `Reel` | The recreation. `labelReference` toggles the "ORIGINAL FOOTAGE" tag. |
| `Compare` | Original (left) and recreation (right) side by side. |
| `Scenes/*` | Each recreated scene on its own timeline. |

## What is recreated

Native Remotion (type, vector, gradients, measured motion), about 82 s of the 158 s:

| Frames | Scene | File |
| --- | --- | --- |
| 0-68 | Logo intro | `S01LogoIntro` |
| 60-186 | Prompt blob, prompt cards, tool chips | `S02PromptBlob` |
| 180-274 | Brand collage (motion-tracked photo cards) | `S04Collage` |
| 274-325 | ElevenCreative lockup | `S05CreativeWordmark` |
| 325-411 | Image edits: parasol, car into clouds | `S06ImageEdits` |
| 528-598 | "What would you like to create?" | `S11CreatePrompt` |
| 1129-1215 | Script + Avatar -> Create | `S21ScriptAvatar` |
| 1485-1605 | "Make more with less" | `S27MakeMore` |
| 1741-1789, 1944-2273 | Music mark, voice -> tracks, tempo, key, waveform, ElevenAgents lockup | `S31Music` |
| 2273-2376 | Agent workflow graph | `S42FlowNodes` |
| 2502-2794 | Speech engine -> Your agent | `S47SpeechEngine` |
| 3014-3114, 3170-3347 | Architect prompt, thought + reply, MCP in Claude | `S55Architect` |
| 3347-3481, 3742-3815, 4232-4479 | Streak plates, plate cloud, "Joined" cards, Listening, v4, caption | `S63Brand` |
| 4479-4741 | Logo outro | `S01LogoIntro` (`hold`) |

Still the original footage (`ReferencePlate`, tagged on screen), about 76 s: product screen
recordings and photographic / 3D passages at 411-528, 598-1129, 1215-1485, 1605-1741, 1789-1944,
2376-2502, 2794-3014, 3114-3170, 3481-3742 and 3815-4232.

## Assets

`public/reference.mp4` and `public/soundtrack.m4a` are the original video and its audio track;
`public/tex/*` are stills cropped from it. They belong to ElevenLabs: fine for study, not for
publishing.

## Reference tooling

The scripts used to measure the original live in `../tools` and read the reference from
`../refs/elevenlabs-reel` (see the `launch-video` skill, `references/reference-study.md`):

```bash
python3 tools/ref.py frames --ref elevenlabs-reel          # once after cloning: extract the reference frames
tools/render.sh elevenlabs-reel Reel 0 324                 # half-scale frames of the recreation
python3 tools/sheet.py cmp 26 76 124 172 --ref elevenlabs-reel   # reference above, recreation below
```
