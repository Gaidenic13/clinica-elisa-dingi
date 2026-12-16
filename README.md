# Clinica Elisa Dingi

Sito web dello studio di psicologia e psicoterapia della Dott.ssa Elisa Dingi, Bologna.

Website for the psychology and psychotherapy practice of Dott.ssa Elisa Dingi in Bologna. It replaces the previous Wix site.

## Run it

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev      # local preview at http://localhost:4321
npm run build    # production build in dist/
npm run preview  # serve the production build
```

The site is fully static (Astro): `dist/` can be hosted anywhere (Netlify, Vercel, GitHub Pages…).

## Structure

| Path | What it is |
|---|---|
| `src/data/site.ts` | Contacts, address, navigation. **Edit here** to update the whole site. |
| `src/data/aree.ts` | Content of the bubble explorer (areas → deeper levels). |
| `src/data/terapie.ts` | Therapy paths (page "Terapie e supporto"). |
| `src/data/percorso.ts` | Education and career timeline (page "Mi presento"). |
| `src/pages/` | The pages: home, `mi-presento`, `terapie-e-supporto`, `privacy`, 404. |
| `src/components/BubbleExplorer.astro` | The zooming "bubbles" on the home page. |
| `src/components/Tree.astro`, `src/lib/tree.ts` | The hero tree: press and hold and its leaves fall, release and they grow back. Change `TREE_SEED` to draw a different tree. |
| `src/components/` | Header, footer, contact section, portrait, icons. |
| `src/styles/global.css` | Design system: colours, type, buttons, spacing. |
| `public/images/` | Photos. The portrait is `elisa-dingi.jpg` (from the previous site); replace the file to change it everywhere. `natura-nebbia.jpg` (behind the quote, by Jonny Gios) and `natura-colline.jpg` (Terapie page, by Nikola Tomašić) are from Unsplash, free under the Unsplash License. Remove a file and its band falls back to plain colour or disappears. |

## Design

- **Feeling:** a safe, calm place that reads like a printed page. Warm paper background, dark ink, one deep green for actions and one terracotta mark. Newsreader for headings, Source Sans 3 for text. Depth comes from hairlines: no gradients, no shadows.
- **Circles are reserved for the bubble explorer**, so it stays the one thing on the page that stands out. Everything else is plain type on a two-column grid (heading left, content right).
- **Her own words first:** section headings are the ones from her previous site ("Approccio terapeutico", "Terapie e supporto", "Mi presento").
- **Bubble explorer:** the visitor picks a bubble and zooms in one level at a time (all areas → one area → a closer look → the first step), with a breadcrumb, a back button, the browser Back button and `Esc` to zoom out. Without JavaScript every level is a normal section of the page. With "reduce motion" enabled the zoom becomes an instant change.
- **The tree:** a drawn tree in the hero that lets a leaf go now and then; pressing and holding (mouse, finger, or the button with the keyboard) makes the leaves fall, and they grow back after release. It has a pause control, sleeps off screen, and is a still drawing without JavaScript or with "reduce motion".
- **Privacy by design:** no cookies, no analytics, fonts hosted with the site. The contact form sends nothing to a server: it opens the visitor's own email app with the message ready.

## To do before going live

- [ ] Real professional data in `src/data/site.ts`: `albo` (Ordine degli Psicologi, registration number) and `partitaIva`. The old site showed placeholder values.
- [ ] A higher-quality portrait, if available (the current one is a phone photo from the previous site).
- [ ] Dott.ssa Dingi reviews the new draft texts: the deeper levels of the explorer (`intro`, `segnali`, `insieme` in `src/data/aree.ts`) and the two therapy texts marked `bozza: true` in `src/data/terapie.ts` (parenting consultation, adolescents).
- [ ] Review of `src/pages/privacy.astro` (draft), including the hosting provider.
- [ ] Point the domain to Vercel in the Wix DNS panel (the domain is already added to the Vercel project): A record for `psicologadingi.com` → `216.198.79.1` (remove the three Wix A records), CNAME for `www` → `cname.vercel-dns.com`. Leave the MX record (`mail.register.it`) and the nameservers as they are, or email stops working.
