# Clinica Elisa Dingi

Sito web dello studio di psicologia e psicoterapia della Dott.ssa Elisa Dingi, Bologna.

Website for the psychology and psychotherapy practice of Dott.ssa Elisa Dingi in Bologna, in Italian
and English. It replaces the previous Wix site and will live at https://psicologadingi.com.

## Run it

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev      # local preview at http://localhost:4321
npm run build    # production build in dist/
npm run preview  # serve the production build
```

The site is fully static (Astro). Hosting: Vercel, project `clinica-elisa-dingi`; every push to `main`
deploys. `*.vercel.app` addresses are served with `X-Robots-Tag: noindex` (see `vercel.json`), so only
the real domain is indexed.

## Structure

| Path | What it is |
|---|---|
| `src/data/site.ts` | Name, address, phone, coordinates, and two switches: `blogPublished` and `articlesReviewed`. |
| `src/i18n/it.ts`, `src/i18n/en.ts` | Every piece of interface and page copy, per language. Same keys in both. |
| `src/data/aree*.ts`, `terapie*.ts`, `percorso*.ts` | Areas of the bubble explorer, therapy paths, education and career. `.en.ts` are the English versions. |
| `src/content/blog/it/`, `src/content/blog/en/` | The articles, one Markdown file per language. The file name is the URL. |
| `src/data/categories.ts` | The article categories (name, address, description, which articles). Each has its own page. |
| `src/data/legal.ts` | Legal notice, cookies, accessibility and urgent help, in both languages. Drafts: see the note at the top of the file. |
| `src/i18n/more.ts` | Copy for the article categories, the contact page, the footer and the "continue from here" band. |
| `src/views/` | One template per page (home, about, therapies, contact, article hub, category, article, information page), used by both languages. |
| `src/pages/` | The routes. Italian at the root, English under `/en/`. Also `sitemap.xml`, `robots.txt`, `llms.txt`, a `.md` copy of every article, and `covers/` (one generated SVG cover per article, a branch of the hero tree). |
| `src/components/` | Header, footer, contact, portrait, bubble explorer, tree, background field, icons, article card, category filter, "continue from here" band. |
| `src/lib/seo.ts` | Structured data (schema.org JSON-LD). |
| `src/lib/tree.ts` | The generated tree. Change `TREE_SEED` to draw a different one. |
| `src/styles/global.css` | Design system: colours, type, buttons, spacing. |
| `docs/linee-guida-contenuti.md` | The content rules (SEO, AEO, GEO) every article and page follows. |
| `scripts/indexnow.mjs` | Notifies Bing and other IndexNow engines after go-live. |

## Design

- **System:** one green accent, warm cream surfaces, near-black text and dark bands. Newsreader for
  headings, Source Sans 3 for text and interface (the owner preferred these to the Cormorant Garamond
  and IBM Plex Mono of the December specification). Flat surfaces with borders, no shadows. Motion is
  minimal (220ms for controls, 1000ms for the large transitions).
- **Hero:** a generated tree, drawn larger than the hero and cropped by its edges so the crown spreads
  across it, in front of a slowly breathing haze (WebGL). Press and hold on the tree and
  its leaves fall; release and they grow back. One "stop the movement" control stops both. With
  "reduce motion", or without JavaScript or WebGL, both are still.
- **Bubble explorer:** pick a bubble and zoom in one level at a time (all areas → one area → a closer
  look → the first step). Breadcrumb, back link, browser Back and `Esc` zoom out. Without JavaScript
  every level is a normal section of the page.
- **Privacy by design:** no cookies, no analytics, fonts hosted with the site. The contact form sends
  nothing to a server: it opens the visitor's own email app.

## Pages

| Italian | English | Notes |
|---|---|---|
| `/` | `/en/` | Home |
| `/mi-presento/` | `/en/about/` | Training and experience |
| `/terapie-e-supporto/` | `/en/therapies/` | The kinds of therapy |
| `/blog/` | `/en/blog/` | Article hub: category filter, featured article, cards |
| `/blog/categoria/<name>/` | `/en/blog/category/<name>/` | One page per category |
| `/blog/<article>/` | `/en/blog/<article>/` | Articles |
| `/contatti/` | `/en/contact/` | Contact details and form |
| `/aiuto-urgente/` | `/en/urgent-help/` | The practice is not an emergency service; 112 and national lines |
| `/privacy/`, `/cookie/`, `/note-legali/`, `/accessibilita/` | `/en/privacy/`, `/en/cookies/`, `/en/legal-notice/`, `/en/accessibility/` | Information pages |

**No dead ends.** Every page ends with onward links (the "continue from here" band, related articles
or the contact section), the 404 page lists the main pages, and the contact form says what to do if
no email app opens.

**Why there is no "terms and conditions" page and no cookie banner.** Nothing is sold, booked or
paid for on the site, so the legal notice covers its use. The site sets no cookies and uses no
tracking, and the Garante's cookie guidelines (10 June 2021) require a banner only for non-technical
cookies. If online booking, payments, analytics or embedded maps/videos are added, both change.

## Visibility: SEO, AEO, GEO

What is built in:

- Two real language versions with `hreflang` pairs (Italian is the default), canonical URLs, one unique
  title and description per page.
- Structured data on every page: the practice (`MedicalBusiness` with address, coordinates, services),
  the person (`Person` with training), `FAQPage` on the home page and on articles, `BlogPosting` with
  sources and dates, `BreadcrumbList`.
- Answer-first pages: a facts-rich opening, a frequently-asked-questions section on the home page, and
  articles with an "In breve" box, short sections, FAQ and a sources list.
- `sitemap.xml` with language alternates, `robots.txt` that welcomes search and AI crawlers, `llms.txt`
  with the key facts and a Markdown copy of every article.

What only the practice can do, after the domain points here:

1. Create and verify a Google Business Profile with exactly the name, address and phone of
   `src/data/site.ts`; add its URL to `profiles` in that file.
2. Submit `https://psicologadingi.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
3. Run `node scripts/indexnow.mjs`.
4. List the practice, with the same name, address and phone, where people in Bologna actually search:
   MioDottore, iDoctors, the public register of the Ordine degli Psicologi dell'Emilia-Romagna.
5. Each month, check on google.it and in two AI assistants the questions the articles answer.

## Switches in `src/data/site.ts`

- `blogPublished`: when `false`, no blog page is built and the menu shows no "Articoli". **Currently
  `false`** (switched off on 17 December 2026): the three `/blog/` rows in the table above are not built.
  The articles stay in `src/content/blog/`; setting the switch back to `true` restores them.
- `articlesReviewed`: set to `true` only when Dott.ssa Dingi has read and approved the articles. Until
  then they are signed by the practice, not by her, and no "clinical review" line appears.

## To do before going live

- [ ] Real professional data in `src/data/site.ts`: `albo` (Ordine degli Psicologi, registration number)
      and `partitaIva`. The old site showed placeholder values. Italian law (D.Lgs. 70/2003, art. 7)
      requires both to be easy to find on the site; they appear in the footer and in the legal notice
      as soon as the two fields are filled in.
- [ ] The information pages (privacy, cookies, legal notice, accessibility, urgent help) are drafts:
      she or her adviser reads them before they are treated as final.
- [ ] Dott.ssa Dingi reads and approves: the ten articles (both languages), the deeper levels of the
      explorer, the two therapy texts marked `bozza: true`, the home-page FAQ, the privacy page.
- [ ] Confirm what the site deliberately does not state: fees, session length, online sessions, and
      whether sessions are available in English. If they are, the English pages should say so.
- [ ] Point the domain to Vercel in the Wix DNS panel: A record for `psicologadingi.com` →
      `216.198.79.1` (remove the three Wix A records), CNAME for `www` → `cname.vercel-dns.com`. Leave
      the MX record (`mail.register.it`) and the nameservers as they are, or email stops working.
- [ ] A higher-quality portrait, if available (the current one is a phone photo from the previous site).

## Photographs

`public/images/elisa-dingi.jpg` is from the previous site. `natura-nebbia.jpg` (behind the quote, by
Jonny Gios) and `natura-colline.jpg` (Therapies page, by Nikola Tomašić) are from Unsplash, free under
the Unsplash License.

## Build note

If the build fails with "operation not permitted" while writing to `node_modules/.vite`, keep the build
cache outside the project folder: `VITE_CACHE_DIR=/tmp/vite-cache npm run build`.
