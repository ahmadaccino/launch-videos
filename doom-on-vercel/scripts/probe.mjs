import { readFile } from "node:fs/promises";
import { createKernel } from "./app/node_modules/unkernel/dist/node.mjs";
const t0 = performance.now();
const [engine, wad] = await Promise.all([readFile("app/assets/doomgeneric"), readFile("app/assets/game.wad")]);
const vm = await createKernel({ mounts: { "/mnt/game": { engine, "game.wad": wad } } });
console.error("kernel ready ms", Math.round(performance.now() - t0));
const run = async (cmd) => {
  const p = await vm.spawn("/bin/sh", ["-c", cmd], { pty: false });
  const dec = new TextDecoder(); let out = "";
  const rd = async (s) => { for await (const c of s) out += dec.decode(c, { stream: true }); };
  await Promise.all([rd(p.stdout), rd(p.stderr)]); await p.ended;
  return out;
};
for (const c of ["uname -a", "cat /proc/cpuinfo | head -20", "cat /etc/os-release", "dmesg | head -60", "dmesg | wc -l", "ls -la /mnt/game", "cat /proc/meminfo | head -3", "nproc"]) {
  console.log("$ " + c); console.log(await run(c));
}
// doom stderr banner
const g = await vm.spawn("/bin/sh", ["-c", "cp /mnt/game/engine /tmp/doom && chmod +x /tmp/doom && exec /tmp/doom -iwad /mnt/game/game.wad -warp 1 1 -nosound"], { pty: false });
const dec = new TextDecoder(); let err = "";
(async () => { for await (const c of g.stderr) err += dec.decode(c, { stream: true }); })();
(async () => { for await (const c of g.stdout) {} })();
await new Promise((r) => setTimeout(r, 3000));
console.log("--- doom stderr ---"); console.log(err);
vm.stop(); process.exit(0);
