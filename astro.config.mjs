import { defineConfig } from 'astro/config';

// Static site: every page is plain HTML, so it can be hosted anywhere.
export default defineConfig({
  site: 'https://psicologadingi.com',
  devToolbar: { enabled: false },
  // The styles travel inside each page: no extra requests before the first
  // paint (the pages are small, and this is what keeps the first paint fast).
  build: { inlineStylesheets: 'always' },
  // Optional: set VITE_CACHE_DIR to keep the build cache outside the project
  // folder (useful where the project folder is write-protected for build tools).
  vite: process.env.VITE_CACHE_DIR ? { cacheDir: process.env.VITE_CACHE_DIR } : {},
  // Optional: ASTRO_CACHE_DIR keeps Astro's own cache elsewhere, so several
  // checkouts that share one node_modules folder can build at the same time.
  ...(process.env.ASTRO_CACHE_DIR ? { cacheDir: process.env.ASTRO_CACHE_DIR } : {}),
});
