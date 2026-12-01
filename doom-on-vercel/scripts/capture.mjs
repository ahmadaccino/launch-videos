// Drives the real api/play.js over WebSocket, as public/game.js does, and records every frame.
// usage: node capture.mjs <outdir> <script.json>   script: [[ms, "1:KeyW"], ...] relative to first frame
import { writeFileSync, mkdirSync, openSync, writeSync, closeSync, readFileSync } from "node:fs";
import { WebSocket } from "./app/node_modules/ws/wrapper.mjs";
const [out, scriptPath] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const script = scriptPath ? JSON.parse(readFileSync(scriptPath, "utf8")) : [];
const { default: server } = await import("./app/api/play.js");
await new Promise((r) => server.listen(0, r));
const port = server.address().port;
const t0 = performance.now();
const ws = new WebSocket(`ws://127.0.0.1:${port}/api/play`);
ws.binaryType = "nodebuffer";
const fd = openSync(`${out}/frames.bgra`, "w");
const times = [];
let first;
ws.on("open", () => console.log("open", Math.round(performance.now() - t0)));
ws.on("message", (data) => {
  if (data.length !== 320 * 200 * 4) return;
  const now = performance.now();
  if (first === undefined) {
    first = now;
    console.log("first frame at ms", Math.round(now - t0));
    for (const [ms, msg] of script) setTimeout(() => ws.readyState === 1 && ws.send(msg), ms);
    const end = Math.max(8000, ...script.map((s) => s[0])) + 1500;
    setTimeout(() => ws.close(), end);
  }
  times.push(Math.round(now - first));
  writeSync(fd, data);
});
ws.on("close", (code, reason) => {
  closeSync(fd);
  writeFileSync(`${out}/meta.json`, JSON.stringify({ bootMs: Math.round(first - t0), frames: times.length, times }));
  console.log("closed", code, String(reason), "frames", times.length, "span", times.at(-1));
  server.close(); process.exit(0);
});
