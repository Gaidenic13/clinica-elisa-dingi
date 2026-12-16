import { defineConfig } from 'astro/config';

// Static site: every page is plain HTML, so it can be hosted anywhere.
export default defineConfig({
  site: 'https://psicologadingi.com',
  devToolbar: { enabled: false },
});
