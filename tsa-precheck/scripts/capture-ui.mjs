// Captures the real TSA finder UI from the local America workbench (LGATE_TSA=2 bun dev, port 12870).
// Run with: bun scripts/capture-ui.mjs
import {chromium} from '/Users/ahmad/Documents/america/node_modules/.bun/playwright@1.63.0/node_modules/playwright/index.mjs';
import {writeFile} from 'node:fs/promises';

const out = new URL('../public/v3/', import.meta.url).pathname;
const base = 'http://127.0.0.1:12870/test/tsa/';
// Dev-only overlays (Astro toolbar, react-grab) are not part of the product.
const hideToolbar = 'astro-dev-toolbar,[data-react-grab]{display:none!important}';
const browser = await chromium.launch({args: ['--enable-unsafe-swiftshader']});

const openMap = async (page) => {
  await page.goto(base);
  await page.addStyleTag({content: hideToolbar});
  await page.getByRole('combobox', {name: 'Provider finder scenario'}).selectOption('washington');
  await page.getByRole('button', {name: 'Expand map'}).click();
  const stage = page.locator('.map-stage[data-expanded=true]');
  await stage.locator('.map-area-pill').first().waitFor();
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1800);
  return stage;
};
const rect = (locator) =>
  locator.evaluate((el) => {
    const r = el.getBoundingClientRect();
    return {x: r.x, y: r.y, w: r.width, h: r.height};
  });

try {
  // 1. The wide map plate: bare geography plus the pin coordinates.
  const wide = await browser.newPage({viewport: {width: 1680, height: 1050}, deviceScaleFactor: 2.5, colorScheme: 'light', reducedMotion: 'reduce'});
  const wideStage = await openMap(wide);
  const pins = await wideStage.locator('.map-area-pill').evaluateAll((els) =>
    els
      .map((el) => {
        const r = el.getBoundingClientRect();
        return {x: r.x + r.width / 2, y: r.y + r.height / 2, price: el.innerText.trim(), name: el.getAttribute('aria-label')};
      })
      .filter((p) => p.x > 0 && p.y > 0 && p.x < 1680 && p.y < 1050),
  );
  await writeFile(`${out}pins.json`, JSON.stringify(pins, null, 1));
  await wide.addStyleTag({content: '.maplibregl-marker,.maplibregl-control-container,.map-stage > :not(:has(canvas)){visibility:hidden!important}.maplibregl-canvas{visibility:visible!important}'});
  await wideStage.locator('canvas').first().screenshot({path: `${out}map-wide.jpg`, type: 'jpeg', quality: 92});
  await wide.close();

  // 2. The phone: the open state, the blurred map behind it, and the sharp map with the selected pin.
  //    The film crops the sheet out of the open state.
  const phone = await browser.newPage({viewport: {width: 390, height: 844}, deviceScaleFactor: 4, hasTouch: true, colorScheme: 'light', reducedMotion: 'reduce', timezoneId: 'America/New_York'});
  const stage = await openMap(phone);
  await stage.locator('.map-area-pill').first().dispatchEvent('click');
  const book = stage.getByRole('link', {name: /make appointment/i});
  await book.waitFor();
  await phone.waitForTimeout(900);
  const sheet = stage.locator('.map-mobile-results');
  const metrics = {
    viewport: {w: 390, h: 844},
    sheet: await rect(sheet),
    book: await rect(book),
    pin: await rect(stage.locator('.map-area-pill[aria-pressed=true]')),
  };
  await phone.screenshot({path: `${out}phone-open.jpg`, type: 'jpeg', quality: 92, animations: 'disabled'});
  // The product's blurred map on its own, for the gaps beside the sheet's rounded corners.
  await phone.addStyleTag({content: '.map-mobile-results{visibility:hidden!important}'});
  await phone.screenshot({path: `${out}phone-backdrop.jpg`, type: 'jpeg', quality: 92, animations: 'disabled'});
  await phone.addStyleTag({content: '.map-mobile-results-backdrop{visibility:hidden!important}'});
  await phone.screenshot({path: `${out}phone-selected.jpg`, type: 'jpeg', quality: 92, animations: 'disabled'});
  await writeFile(`${out}phone.json`, JSON.stringify(metrics, null, 1));
  console.log(JSON.stringify(metrics), pins.length);
} finally {
  await browser.close();
}
