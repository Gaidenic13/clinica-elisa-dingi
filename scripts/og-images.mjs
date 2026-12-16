// Immagini per l'anteprima sui social (Open Graph), una per pagina, nello
// stile del sito: un fotogramma del film, il titolo della pagina, il nome
// dello studio. Si esegue a mano dopo aver costruito il sito e avviato
// l'anteprima locale:
//
//   npm run build && npx astro preview        (in un altro terminale)
//   node scripts/og-images.mjs http://localhost:4321
//
// Scrive public/og/<nome>.jpg (1200×630). Il nome segue l'indirizzo della
// pagina: "/" → home, "/en/blog/x/" → en--blog--x (la stessa regola è in src/layouts/Base.astro).
// Serve Playwright (non è una dipendenza del sito): il percorso si può
// indicare con PLAYWRIGHT_DIR, altrimenti si usa la cache locale.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const base = (process.argv[2] || 'http://localhost:4321').replace(/\/$/, '');
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'public', 'og');
mkdirSync(out, { recursive: true });

const require = createRequire(join(process.env.PLAYWRIGHT_DIR || join(homedir(), 'Library/Caches/hairline-look'), 'node_modules/'));
const { chromium } = require('playwright-core');
const sharp = createRequire(join(root, 'node_modules/'))('sharp');

// Le pagine: quelle della mappa del sito, senza le pagine informative.
const sitemap = readFileSync(join(root, 'dist', 'sitemap.xml'), 'utf8');
const skip = /\/(privacy|cookie|cookies|note-legali|legal-notice|accessibilita|accessibility|aiuto-urgente|urgent-help)\/$/;
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((match) => new URL(match[1]).pathname)
  .filter((path) => !skip.test(path));

export const ogName = (path) => path.replace(/^\/|\/$/g, '').replace(/\//g, '--') || 'home';

const browser = await chromium.launch({ channel: 'chrome', headless: true });
const context = await browser.newContext({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
const page = await context.newPage();

for (const path of paths) {
  await page.goto(base + path, { waitUntil: 'load' });
  await page.evaluate(async () => {
    await document.fonts.ready;
    const lang = document.documentElement.lang;
    const title = (document.querySelector('h1')?.textContent || document.title).replace(/\s+/g, ' ').trim();
    const role = lang === 'it' ? 'Psicologa e psicoterapeuta a Bologna' : 'Psychologist and psychotherapist in Bologna';
    const card = document.createElement('div');
    card.style.cssText =
      'position:fixed;inset:0;z-index:99999;width:1200px;height:630px;background:#1f3319 url(/film/og.jpg) center/cover;color:#f6f0e4;';
    card.innerHTML = `
      <div style="position:absolute;inset:0;background:linear-gradient(90deg,rgb(31 51 25/.92) 0%,rgb(31 51 25/.78) 46%,rgb(31 51 25/.18) 100%)"></div>
      <div style="position:absolute;left:72px;right:72px;top:64px;bottom:60px;display:flex;flex-direction:column;justify-content:space-between">
        <div style="font:600 22px/1.3 'Source Sans 3 Variable',sans-serif;letter-spacing:.09em;text-transform:uppercase;color:#c5d4c1">${role}</div>
        <div style="font:400 ${title.length > 48 ? 58 : 72}px/1.08 'Newsreader Variable',serif;letter-spacing:-.012em;max-width:860px;text-wrap:balance">${title}</div>
        <div style="display:flex;justify-content:space-between;align-items:baseline;border-top:1px solid rgb(246 240 228/.35);padding-top:22px">
          <span style="font:400 34px/1 'Newsreader Variable',serif">Dott.ssa Elisa Dingi</span>
          <span style="font:400 22px/1 'Source Sans 3 Variable',sans-serif;color:rgb(246 240 228/.82)">psicologadingi.com</span>
        </div>
      </div>`;
    document.body.appendChild(card);
    await new Promise((resolve) => {
      const image = new Image();
      image.onload = image.onerror = resolve;
      image.src = '/film/og.jpg';
    });
  });
  await page.waitForTimeout(150);
  const png = await page.screenshot({ clip: { x: 0, y: 0, width: 1200, height: 630 } });
  const file = join(out, `${ogName(path)}.jpg`);
  writeFileSync(file, await sharp(png).jpeg({ quality: 80, mozjpeg: true }).toBuffer());
  console.log(path, '→', `og/${ogName(path)}.jpg`);
}

await browser.close();

// Le immagini di pagine che non esistono più (per esempio il blog, quando è spento) si tolgono:
// la cartella rispecchia il sito.
const wanted = new Set(paths.map((path) => ogName(path) + '.jpg'));
for (const file of readdirSync(out)) {
  if (file.endsWith('.jpg') && !wanted.has(file)) {
    rmSync(join(out, file));
    console.log('removed', 'og/' + file);
  }
}
