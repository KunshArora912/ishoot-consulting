import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const BASE = 'http://localhost:4321';
const OUT = new URL('../screenshots/', import.meta.url);
mkdirSync(OUT, { recursive: true });

const pages = [
  ['home', '/'],
  ['coaching', '/coaching'],
  ['online', '/coaching/online'],
  ['programs', '/coaching/programs'],
  ['store', '/store'],
  ['shotanalyzer', '/shotanalyzer'],
  ['about', '/about'],
  ['team', '/team'],
  ['book', '/book'],
  ['new-athlete', '/new-athlete'],
  ['contact', '/contact'],
  ['faq', '/faq'],
];

async function autoScroll(page) {
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let y = 0;
      const step = 400;
      const timer = setInterval(() => {
        window.scrollBy(0, step);
        y += step;
        if (y >= document.body.scrollHeight) { clearInterval(timer); resolve(); }
      }, 60);
    });
    window.scrollTo(0, 0);
  });
}

const browser = await chromium.launch();

// Desktop full-page
const desktop = await browser.newContext({ viewport: { width: 1366, height: 900 }, deviceScaleFactor: 1 });
for (const [name, path] of pages) {
  const page = await desktop.newPage();
  await page.goto(BASE + path, { waitUntil: 'networkidle', timeout: 30000 }).catch(() => {});
  await autoScroll(page);
  await page.waitForTimeout(500);
  await page.screenshot({ path: new URL(`desktop-${name}.png`, OUT).pathname.replace(/^\//, ''), fullPage: true });
  await page.close();
  console.log('desktop', name);
}
await desktop.close();

// Mobile (key pages, viewport only)
const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true });
for (const [name, path] of [['home', '/'], ['coaching', '/coaching'], ['store', '/store'], ['about', '/about']]) {
  const page = await mobile.newPage();
  await page.goto(BASE + path, { waitUntil: 'networkidle', timeout: 30000 }).catch(() => {});
  await autoScroll(page);
  await page.waitForTimeout(500);
  await page.screenshot({ path: new URL(`mobile-${name}.png`, OUT).pathname.replace(/^\//, ''), fullPage: true });
  await page.close();
  console.log('mobile', name);
}
await mobile.close();

await browser.close();
console.log('done');
