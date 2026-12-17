# "Il riparo": design and build rules

The site of Dott.ssa Elisa Dingi, psicologa e psicoterapeuta, Bologna. This file is the single reference for
anyone (person or agent) adding to the redesign. Read it together with `src/styles/global.css`,
`src/styles/riparo.css` and `docs/linee-guida-contenuti.md`.

## 1. The feeling

Someone in a fragile moment opens this site. Within five seconds: **peace** (slow, quiet, lots of air),
**protection** (a sheltered space, an experienced professional, confidentiality), **being understood** (the site
names what they feel before they explain it). From anywhere it takes one tap to **call**, **ask for a first
session**, **find the studio**. It should feel like a quiet private library or an architect's atelier in
Bologna, never a template.

Two motifs, used consistently: **the tree** (growth, a crown that shelters) and **the portico** (warm
terracotta light, arches, a covered path walked at one's own pace). Both are shown with photographs in
one light (early morning, sage, cream, gold), never with flat drawings: the owner found the drawn tree
and the flat leaves unprofessional (December 2026).

Never: hands holding hands, tissue boxes, brains, puzzle heads, stock patients, gradients, drop shadows, pill
buttons, emoji, exclamation marks, countdowns, urgency.

## 2. Tokens (all in CSS custom properties; never type a hex in a component)

| Role | Token | Notes |
|---|---|---|
| Page | `--paper` `#f6f0e4`, `--surface` `#fbf8f3`, `--paper-deep` (sand) | flat, no gradients |
| Text | `--ink`, `--ink-soft` | |
| Action | `--green` (`#416934`), hover `--green-deep` | primary buttons, links |
| Deep sections | `--evening` `#1f3319`, text `--on-evening`, `--on-evening-soft`, rule `--evening-line` | use class `section--evening` (credentials, quote, footer) |
| Highlight | `--terra-500` marks/pins/lines · `--terra-700` small text on light · `--terra-300` text on evening | **the only highlight. One terracotta element per viewport.** Used for: credentials (years), the selected time window, the map pin, the active step |
| Area tints | classes `tint-mist`, `tint-blush`, `tint-sand`, `tint-lichen`, `tint-sky`, `tint-sage` set `--tint` | each area keeps its tint everywhere (medallion, scene, tag). Never text colour |
| Lines | `--line`, `--line-strong`, `--line-control` | depth comes from 1px borders, never shadows |
| Radii | `--radius-s` 2px, `--radius-m` 3px, `--radius-l` 6px; arches `--arch` (class `arch`) | arches only for images and section openings |
| Motion | `--fast` 220ms, `--reveal` 800ms, `--stagger` 80ms, `--ease-out` cubic-bezier(.2,.7,.2,1), `--rise` 12px | |

Type: Newsreader (`--font-display`) for headings, Source Sans 3 (`--font-body`) for text and interface.
`.voice` = Newsreader italic for an emotional phrase. `.figure` = tabular lining numerals for years and
measures. `.smallcaps` for degree letters. `.label` = small uppercase green label above a heading. Body text
1.125rem; measure up to about 42rem.

Layout: `.wrap` (max 1128px), `.section`, `.section--ruled`, `.section--deep`, `.section--evening`, `.cols`
(heading left, content right), `.ruled` lists, `.page-hero`. Tap targets at least 44px on touch screens.

## 3. Shared components (use these; do not restyle per page)

- Buttons: `.btn .btn--primary`, `.btn .btn--outline`, `.btn .btn--quiet`; text links `.arrow-link`.
- `.reassure`: the one line next to every call to action, text from `ui(lang).reassure`
  ("Non devi preparare nulla. Bastano poche parole.").
- `Todo.astro`: a fact that is still missing. `<Todo what="durata della seduta, in minuti" lang={lang} />`
  renders `[DA COMPLETARE: …]` while `site.showPlaceholders` is true. **Never invent the fact instead.**
- `PageHero.astro`: the opening of every inner page (label, h1, lead, optional picture under an arch that
  stands on a wrap-wide ground line). Pages without a picture use `plain`. Never write a page opening by hand.
- `Invite.astro`: the call to action (primary button that opens the first-session request, "Chiama" with the
  number, the reassurance line). `context` pre-fills the request; `call="outline"` for openings.
- `HeroFilm.astro` (home only): the tree. Wide screens: the picture fills the opening and the film is
  scrubbed by the scroll; phones: the picture comes first, under an arch no taller than two fifths of the
  screen, then the headline. Leaves are photographs (`public/images/riparo/foglie/`), never drawn shapes.
- `BubbleExplorer.astro` (the areas menu): round medallions, picture above and name on the area tint below;
  one template draws every scene (picture under the arch, the three-step track with the terracotta step).
  Every area picture carries "Immagini illustrative".
- Pictures: one light (early morning, sage, cream, gold), no people, no faces. A generated picture that could
  be taken for the real studio (rooms, porticoes) always carries the caption `ui(lang).illustrative`.
- `NextSteps.astro`, `ArticleCard.astro`, `Contact.astro`, `Portrait.astro`, `Icon.astro`.
- First-session links: `appointmentHref(lang, { area, percorso, per })` from `src/i18n` plus the attribute
  `data-appointment` (with JavaScript the request opens in a dialog; without, the link goes to the page).
  The context travels in the URL **fragment**, which browsers never send to a server.
- Shared strings: `ui(lang)` in `src/i18n/ui.ts`.

## 4. Motion (always calm)

- Entrances: add `data-reveal` (fade + 12px rise); stagger siblings with `style="--i:1"`, `--i:2`…
  `data-reveal="arch"` opens a portico arch (clip-path); `data-reveal="draw"` draws an SVG line (the element
  needs `pathLength="1"`). `data-count="1995"` counts a number in. `data-magnet` gives a button a slight pull.
  All of this is driven by `src/components/Motion.astro`; components add attributes, not observers.
- Anything that loops or moves by itself must stop when `window.movimento.fermo()` is true, and listen to the
  `ambient-motion` event (`event.detail.paused`). The visitor's "Ferma il movimento" control and the device's
  reduced-motion setting both end up there. Under reduced motion, movement becomes a short fade or nothing.
- No hidden start state may exist without JavaScript: gate on `html.reveal-ready` (already done for
  `data-reveal`) or `html.js`.
- Live regions announce only what the visitor caused.

## 5. Facts, privacy, ethics (binding)

- Only real data. Allowed practice facts are in `src/data/site.ts`, `src/data/percorso.ts`,
  `src/data/terapie.ts`, `src/data/aree.ts`, `src/i18n/it.ts` and the published articles. Anything else
  (fees, session length, opening hours, online sessions, languages, floor, bus lines, parking) is a `Todo`.
- Never state or imply that sessions are held in English. Never present Dott.ssa Dingi as reviewer of the
  articles (`articlesReviewed` stays false).
- Codice Deontologico: truthful information, no promise of results, no testimonials, no diagnostic claims.
  "25+ anni di esperienza" is a calm fact, not a sales line.
- The studio is not an emergency service: "In caso di emergenza chiama il 112" (`ui(lang).emergency`).
- **The site does not save or transmit the visitor's data.** No database, no form posts, no analytics, no
  third-party scripts, fonts and media self-hosted. Nothing about a visitor's health may reach a server:
  no query strings with areas or therapies, only fragments. A request is sent by the visitor's own WhatsApp or
  email app. The only browser storage is the "stop the movement" choice (sessionStorage).
- Italian first; natural English under `/en/`; warm, simple, second person, short sentences. Typographic
  apostrophes come from `typo()`.

## 6. Quality bar

WCAG 2.1 AA (contrast including terracotta and tints, keyboard, visible focus). No horizontal overflow at
320–1440px. Lighthouse mobile: performance 95+, the rest 100. Every page ends with a next step.
