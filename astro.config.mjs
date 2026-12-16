import { defineConfig } from 'astro/config';

// Static site: every page is plain HTML, so it can be hosted anywhere.
export default defineConfig({
  site: 'https://psicologadingi.com',
  devToolbar: { enabled: false },
  // Optional: set VITE_CACHE_DIR to keep the build cache outside the project
  // folder (useful where the project folder is write-protected for build tools).
  vite: process.env.VITE_CACHE_DIR ? { cacheDir: process.env.VITE_CACHE_DIR } : {},
});
