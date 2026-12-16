// Estrae i fotogrammi del film dell'apertura con Chrome (non serve ffmpeg).
// uso: node scripts/film-frames.mjs <video> <cartella> <quanti> <larghezza> <webp|jpeg> <qualità 0-1> [prefisso] [ritaglio]
// ritaglio (facoltativo): proporzioni e punto di interesse orizzontale, es. 4:5@0.62,
// oppure un riquadro in frazioni del fotogramma, es. rect:0,0.06,0.86,0.86
// Le due serie del sito:
//   node scripts/film-frames.mjs film.mp4 public/film 61 1280 webp 0.62 d
//   node scripts/film-frames.mjs film.mp4 public/film 31 576 webp 0.6 m 4:5@0.62
// Serve Playwright (non è una dipendenza del sito): PLAYWRIGHT_DIR indica dove si trova.
import http from 'node:http';
import { createReadStream, statSync, mkdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { homedir } from 'node:os';
import { join } from 'node:path';

const [file, outDir, countArg, widthArg, format = 'webp', qualityArg = '0.7', prefix = 'f', cropArg = ''] = process.argv.slice(2);
const cropMatch = /^(\d+):(\d+)@([\d.]+)$/.exec(cropArg);
// oppure un riquadro in frazioni del fotogramma: rect:x,y,larghezza,altezza (es. rect:0,0.06,0.86,0.86)
const rectMatch = /^rect:([\d.]+),([\d.]+),([\d.]+),([\d.]+)$/.exec(cropArg);
const crop = cropMatch
  ? { ratio: Number(cropMatch[1]) / Number(cropMatch[2]), focus: Number(cropMatch[3]) }
  : rectMatch
    ? { rect: rectMatch.slice(1, 5).map(Number) }
    : null;
const count = Number(countArg);
const width = Number(widthArg);
const quality = Number(qualityArg);
mkdirSync(outDir, { recursive: true });

const require = createRequire(join(process.env.PLAYWRIGHT_DIR || join(homedir(), 'Library/Caches/hairline-look'), 'node_modules/'));
const { chromium } = require('playwright-core');

const size = statSync(file).size;
const server = http.createServer((req, res) => {
  if (req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end('<!doctype html><video id="v" src="/video.mp4" muted playsinline preload="auto"></video><canvas id="c"></canvas>');
    return;
  }
  // range requests, so the video can seek
  const range = /bytes=(\d+)-(\d*)/.exec(req.headers.range || '');
  const start = range ? Number(range[1]) : 0;
  const end = range && range[2] ? Number(range[2]) : size - 1;
  res.writeHead(range ? 206 : 200, {
    'Content-Type': 'video/mp4',
    'Accept-Ranges': 'bytes',
    'Content-Length': end - start + 1,
    ...(range ? { 'Content-Range': `bytes ${start}-${end}/${size}` } : {}),
  });
  createReadStream(file, { start, end }).pipe(res);
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const port = server.address().port;

const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage();
await page.goto(`http://127.0.0.1:${port}/`);
const info = await page.evaluate(
  () =>
    new Promise((resolve, reject) => {
      const v = document.getElementById('v');
      const ok = () => resolve({ duration: v.duration, w: v.videoWidth, h: v.videoHeight });
      if (v.readyState >= 1) return ok();
      v.addEventListener('loadedmetadata', ok);
      setTimeout(() => reject(new Error('metadata timeout, readyState ' + v.readyState + ' error ' + (v.error && v.error.message))), 20000);
      v.addEventListener('error', () => reject(new Error('video error')));
    })
);
console.log('video', JSON.stringify(info));

let total = 0;
for (let i = 0; i < count; i++) {
  // leave out the very last instant, where some encoders hold a blank frame
  const t = count === 1 ? 0 : (i / (count - 1)) * (info.duration - 0.08);
  const data = await page.evaluate(
    ({ t, width, format, quality, crop }) =>
      new Promise((resolve) => {
        const v = document.getElementById('v');
        const c = document.getElementById('c');
        const done = () => {
          // la parte del fotogramma da tenere: tutta, oppure un ritaglio attorno al punto di interesse
          let sw = v.videoWidth;
          let sx = 0;
          let sy = 0;
          let sh = v.videoHeight;
          if (crop && crop.rect) {
            sx = Math.round(v.videoWidth * crop.rect[0]);
            sy = Math.round(v.videoHeight * crop.rect[1]);
            sw = Math.round(v.videoWidth * crop.rect[2]);
            sh = Math.round(v.videoHeight * crop.rect[3]);
          } else if (crop) {
            sw = Math.round(v.videoHeight * crop.ratio);
            sx = Math.max(0, Math.min(v.videoWidth - sw, Math.round(v.videoWidth * crop.focus - sw / 2)));
          }
          c.width = width;
          c.height = Math.round((width * sh) / sw);
          c.getContext('2d').drawImage(v, sx, sy, sw, sh, 0, 0, c.width, c.height);
          resolve(c.toDataURL(`image/${format}`, quality));
        };
        // requestVideoFrameCallback non scatta su una pagina senza schermo: basta 'seeked'
        if (Math.abs(v.currentTime - t) < 0.001 && v.readyState >= 2) return done();
        v.addEventListener('seeked', () => setTimeout(done, 30), { once: true });
        v.currentTime = t;
      }),
    { t, width, format, quality, crop }
  );
  const buffer = Buffer.from(data.split(',')[1], 'base64');
  total += buffer.length;
  writeFileSync(join(outDir, `${prefix}-${String(i).padStart(3, '0')}.${format === 'jpeg' ? 'jpg' : format}`), buffer);
}
console.log(`frames ${count}, total ${(total / 1024).toFixed(0)} KB, avg ${(total / 1024 / count).toFixed(1)} KB`);
await browser.close();
server.close();
