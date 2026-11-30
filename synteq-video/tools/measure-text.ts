// Measure ink bounds of text in Chrome with the project's fonts.
// usage: bun tools/measure-text.ts '<font css shorthand>' 'text' [more text...]   e.g. '400 87px Inter'
import puppeteer from "puppeteer-core";
import { resolve } from "node:path";

const [font, ...texts] = process.argv.slice(2);
const browser = await puppeteer.launch({
  executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
});
const page = await browser.newPage();
await page.goto("file://" + resolve(import.meta.dir, "../assets/fonts/fonts.html"));
const out = await page.evaluate(
  async (font: string, texts: string[]) => {
    await document.fonts.load(font, texts.join(""));
    const ctx = document.createElement("canvas").getContext("2d")!;
    ctx.font = font;
    (ctx as any).fontKerning = "normal";
    return texts.map((t) => {
      const m = ctx.measureText(t);
      return {
        t,
        advance: +m.width.toFixed(2),
        inkLeft: +(-m.actualBoundingBoxLeft).toFixed(2),
        inkRight: +m.actualBoundingBoxRight.toFixed(2),
        inkW: +(m.actualBoundingBoxRight + m.actualBoundingBoxLeft).toFixed(2),
        ascent: +m.actualBoundingBoxAscent.toFixed(2),
        descent: +m.actualBoundingBoxDescent.toFixed(2),
      };
    });
  },
  font,
  texts,
);
for (const o of out) console.log(JSON.stringify(o));
await browser.close();
