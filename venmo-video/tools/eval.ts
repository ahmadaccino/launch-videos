// bun tools/eval.ts '<js expression>'  -- evaluate in the preview page (headless system Chrome)
import puppeteer from "puppeteer-core";
const url = process.env.HF_URL ?? "http://127.0.0.1:3055/api/projects/venmo-video/preview";
const browser = await puppeteer.launch({
  executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
  args: ["--hide-scrollbars"],
});
const page = await browser.newPage();
await page.setViewport({ width: 1920, height: 1080 });
page.on("console", (m) => console.log("[console]", m.type(), m.text()));
page.on("requestfailed", (r) => console.log("[requestfailed]", r.url(), r.failure()?.errorText));
page.on("response", (r) => { if (r.status() >= 400) console.log("[http]", r.status(), r.url()); });
page.on("pageerror", (e) => console.log("[pageerror]", e.message));
await page.goto(url, { waitUntil: "networkidle0" });
await new Promise((r) => setTimeout(r, 800));
const out = await page.evaluate(process.argv[2] ?? "document.title");
console.log(JSON.stringify(out, null, 1));
await browser.close();
