// Extract frames from a video with Chrome (no ffmpeg on this machine).
// usage: node frames.mjs <video file> <out dir> <count> <width> <format: webp|jpeg> <quality 0-1> [prefix]
import http from 'node:http';
import { createReadStream, statSync, mkdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { homedir } from 'node:os';
import { join } from 'node:path';

const [file, outDir, countArg, widthArg, format = 'webp', qualityArg = '0.7', prefix = 'f'] = process.argv.slice(2);
const count = Number(countArg);
const width = Number(widthArg);
const quality = Number(qualityArg);
mkdirSync(outDir, { recursive: true });

const require = createRequire(join(homedir(), 'Library/Caches/hairline-look/node_modules/'));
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
    ({ t, width, format, quality }) =>
      new Promise((resolve) => {
        const v = document.getElementById('v');
        const c = document.getElementById('c');
        const done = () => {
          c.width = width;
          c.height = Math.round((width * v.videoHeight) / v.videoWidth);
          c.getContext('2d').drawImage(v, 0, 0, c.width, c.height);
          resolve(c.toDataURL(`image/${format}`, quality));
        };
        // requestVideoFrameCallback non scatta su una pagina senza schermo: basta 'seeked'
        if (Math.abs(v.currentTime - t) < 0.001 && v.readyState >= 2) return done();
        v.addEventListener('seeked', () => setTimeout(done, 30), { once: true });
        v.currentTime = t;
      }),
    { t, width, format, quality }
  );
  const buffer = Buffer.from(data.split(',')[1], 'base64');
  total += buffer.length;
  writeFileSync(join(outDir, `${prefix}-${String(i).padStart(3, '0')}.${format === 'jpeg' ? 'jpg' : format}`), buffer);
}
console.log(`frames ${count}, total ${(total / 1024).toFixed(0)} KB, avg ${(total / 1024 / count).toFixed(1)} KB`);
await browser.close();
server.close();
