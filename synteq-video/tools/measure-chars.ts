// Per-character ink-left positions for a string, to compare against tracked reference letters.
// usage: bun tools/measure-chars.ts '<font shorthand>' 'text' [letterSpacingPx]
import puppeteer from "puppeteer-core";
import { resolve } from "node:path";

const [font, text, ls = "0"] = process.argv.slice(2);
const browser = await puppeteer.launch({
  executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
});
const page = await browser.newPage();
await page.goto("file://" + resolve(import.meta.dir, "../assets/fonts/fonts.html"));
const out = await page.evaluate(
  async (font: string, text: string, ls: string) => {
    await document.fonts.load(font, text);
    const ctx = document.createElement("canvas").getContext("2d")!;
    ctx.font = font;
    (ctx as any).letterSpacing = ls + "px";
    const res: string[] = [];
    for (let i = 0; i < text.length; i++) {
      if (text[i] === " ") continue;
      const pre = ctx.measureText(text.slice(0, i)).width;
      const m = ctx.measureText(text[i]);
      res.push(`${text[i]}:${(pre - m.actualBoundingBoxLeft).toFixed(1)}+${(m.actualBoundingBoxLeft + m.actualBoundingBoxRight).toFixed(1)}x${(m.actualBoundingBoxAscent + m.actualBoundingBoxDescent).toFixed(1)}`);
    }
    return res.join(" ") + ` | advance ${ctx.measureText(text).width.toFixed(1)}`;
  },
  font,
  text,
  ls,
);
console.log(out);
await browser.close();
