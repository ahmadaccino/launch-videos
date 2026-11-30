// bun tools/shot.ts <file-or-url> <out.png> [width=1920] [height=1080]
import puppeteer from "puppeteer-core";
import { resolve } from "node:path";
const [src, out, w = "1920", h = "1080"] = process.argv.slice(2);
const url = /^https?:/.test(src) ? src : "file://" + resolve(src);
const browser = await puppeteer.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true, args: ["--allow-file-access-from-files"] });
const page = await browser.newPage();
await page.setViewport({ width: +w, height: +h });
await page.goto(url, { waitUntil: "networkidle0" });
await page.evaluate(() => (document as any).fonts.ready);
await page.screenshot({ path: out as `${string}.png` });
await browser.close();
console.log(out);
