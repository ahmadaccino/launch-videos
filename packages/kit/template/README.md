# __NAME__

The order of work (the `launch-video` skill has the detail):

1. `STORYLINES.md`: three worlds for the same film.
2. `src/world.ts` and `src/scenes/hero-{a,b,c}.ts`: the hero frame of each, as a still.
   `bun run snapshot -- --at 1,3,5` writes the three.
3. Look at them beside `assets/hero-wall.jpg` in the skill. One is picked.
4. `SPEC.md`, then the stills are replaced by the film's scenes.

```sh
bun run dev        # build, then the HyperFrames preview
bun run check      # lint, runtime, layout and contrast
bun run snapshot   # stills: -- --at 1,3,5
bun run render     # out/__NAME__.mp4
```

`src/` is the source; `index.html` and `compositions/` are built from it.
