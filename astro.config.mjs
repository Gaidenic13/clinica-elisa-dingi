import { defineConfig } from 'astro/config';

// Static site: every page is plain HTML, so it can be hosted anywhere.
// Set `site` to the final domain once it is connected (used for canonical URLs).
export default defineConfig({
  // site: 'https://www.example.it',
  devToolbar: { enabled: false },
});
