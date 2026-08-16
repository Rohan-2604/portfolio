# Portfolio — Rohan Manikhandan

Personal portfolio for a third-year CSE (Business Systems) student at VIT Vellore.
Built from scratch: no template, no UI library, no component kit. Every element —
the settlement graph in the hero, the project cover art, the architecture
diagrams — is hand-drawn SVG.

<p>
  <img alt="Next.js 15" src="https://img.shields.io/badge/Next.js-15-000000?style=flat-square&logo=next.js&logoColor=white">
  <img alt="TypeScript strict" src="https://img.shields.io/badge/TypeScript-strict-3178C6?style=flat-square&logo=typescript&logoColor=white">
  <img alt="Tailwind CSS v4" src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white">
  <img alt="WCAG AA" src="https://img.shields.io/badge/WCAG-AA_verified-2E7D32?style=flat-square">
</p>

![Home page hero](docs/screenshots/hero.png)

---

## What's interesting here

**The hero animates the algorithm the site is about.** SettleUp's greedy
debt-settlement engine reduces a group's debts to the minimum number of
transfers. The hero renders six members and eleven debts, then drops six edges
so five remain — `11 transfers` counts down to `5`. It runs on
`stroke-dasharray`, holds a stable layout, and renders its settled end state
instantly under `prefers-reduced-motion`.

**Three projects, three visual identities.** Each carries an accent applied
through a `data-accent` attribute that rebinds two CSS custom properties, so a
card, its tags, its case study, and its cover art all pick up the same colour
with no per-project CSS.

**Nothing is a stock image.** Every cover is generated inline SVG built from what
the project actually does — balances resolving into a transfer chain, a holding
line breaking out of a target band, a scatter split by a moved decision
threshold.

| | |
|---|---|
| ![Work section](docs/screenshots/work.png) | ![Toolkit](docs/screenshots/toolkit.png) |
| Selected work — dark band, per-project accents | Toolkit — colour-blocked panels |
| ![Case study](docs/screenshots/case-study.png) | ![Track record](docs/screenshots/track-record.png) |
| Case study hero with generated cover art | Track record — scroll-drawn rail |

---

## Engineering notes

- **Statically prerendered.** Every route, including all three case studies, is
  generated at build time via `generateStaticParams`. No client-side data
  fetching, no database, no CMS.
- **Server components by default.** `'use client'` appears in eleven components
  and two hooks, all genuinely interactive; About, Toolkit, Timeline, Contact
  and the whole case study body render on the server.
- **First-load JS: 176 kB gzipped** against a self-imposed 180 kB ceiling.
- **Accessibility is verified, not assumed.** Contrast is checked by a script
  that walks every text node in a headless browser and compares computed colour
  against computed background — that caught two failures during the build, one
  of them a heading that inherited the wrong colour on a dark section. One `h1`
  per page, heading levels never chosen for size, a skip link as first tabbable
  element, visible focus rings throughout, and the horizontal work rail is
  keyboard-operable with arrow keys.
- **Motion respects `prefers-reduced-motion` everywhere.** Verified by reading
  computed `animation-name` in both modes rather than by inspection: with reduce
  set, the smooth-scroll layer is torn down entirely and every ticker, reveal,
  spring, and the settlement graph goes inert.
- **No horizontal overflow** at 360, 390, 768, 1024, 1440, and 2560px, on every
  page, checked in CI-style sweeps rather than by eye.
- **Generated OG images** per page via `next/og`, plus `Person` JSON-LD,
  `sitemap.ts`, and `robots.ts`.

---

## Stack

| | |
|---|---|
| Framework | Next.js 15, App Router |
| Language | TypeScript, strict mode |
| Styling | Tailwind CSS v4, CSS custom properties |
| Motion | `motion` (Framer Motion), Lenis for smoothed scroll |
| Fonts | Bricolage Grotesque, Inter, JetBrains Mono via `next/font` |
| Hosting | Vercel |

---

## Running it locally

```bash
npm install
npm run dev          # http://localhost:3000
```

```bash
npm run build              # production build
npm start                  # serve the production build
npx tsc --noEmit           # typecheck
npx eslint . --max-warnings=0
```

---

## Project structure

```
src/
├── app/                    routes, metadata, OG images, sitemap, robots
├── components/
│   ├── layout/             Nav, Footer, SmoothScroll, SkipLink
│   ├── sections/           the six home page sections
│   ├── work/               ProjectCard, CaseStudyBody, ArchitectureDiagram
│   └── ui/                 SettlementGraph, CoverArt, Reveal, TiltCard, …
├── content/                all copy and data — no strings live in components
├── hooks/                  useActiveSection, useReducedMotion
└── lib/                    motion constants
```

---

## Editing content

**No copy lives in a component.** Everything is in `src/content/`:

| File | Holds |
|---|---|
| `site.ts` | Identity, links, SEO, nav, and every home page string |
| `projects.ts` | All three projects — card data and full case study bodies |
| `timeline.ts` | Track record entries and certifications |
| `toolkit.ts` | Skill groups and the foundations line |
| `art.ts` | Image slots, per-project accent colour and cover motif |
| `architecture.ts` | Box labels for the architecture diagrams |
| `types.ts` | Shared interfaces |

<details>
<summary><strong>Adding a project</strong></summary>

1. Append a `Project` to `src/content/projects.ts` with a new `slug` and
   `index`. TypeScript will flag any missing field — all are required.
2. Add a matching `architecture` entry keyed by the same slug: an `alt` string
   and 3–5 `rows` of box labels, 5–8 boxes total. Omit it and the case study
   simply renders without an architecture section.
3. Add a matching `projectArt` entry: an `accent` (`blue`, `teal`, `plum`,
   `flare`), a `motif`, and a `cover` slot. Omit it and it falls back to blue.

Nothing else. The work rail, the `01 / 04` counters, `generateStaticParams`, the
sitemap, the OG images, and next-project cycling all read from the array.

</details>

<details>
<summary><strong>Adding real photos</strong></summary>

Every image is a declared slot in `src/content/art.ts`. No slot renders empty —
each falls back to generated artwork. To use a real file:

1. Drop it into `public/images/`.
2. Set `src`, a descriptive `alt`, and the file's real pixel `width`/`height`
   (they prevent layout shift):

```ts
settleup: {
  accent: "blue",
  motif: "settle",
  cover: {
    src: "/images/settleup.png",        // was null
    alt: "SettleUp settlement view showing five transfers between six members",
    width: 1840,
    height: 1120,
  },
},
```

The card, case study hero, and next-project card all pick it up. `portrait` in
the same file is the About-section slot, at 4:5.

</details>

<details>
<summary><strong>Design system gotchas</strong></summary>

Tokens are CSS custom properties in `src/app/globals.css`, re-exported into
Tailwind via `@theme inline`.

- **Base element styles must stay inside `@layer base`.** Unlayered CSS outranks
  every Tailwind utility regardless of specificity — an unlayered
  `p { margin: 0 }` silently kills `mt-8` on every paragraph in the app.
- **`--flare` and `--amber` are fill colours, not text colours** on light
  grounds. Use `--flare-ink` for coral text.
- `--ink-3` is `#5F6874` — darkened from the original `#6B7480` to clear AA on
  both `--bone` and `--card`. Don't lighten it back.
- **Sections alternate grounds** — bone, blush, ink, butter, bone, ink. That
  rhythm is the design; a new section should continue it.
- **Anything on an `--ink` ground must set its own text colour**, or a light card
  inside a dark section inherits `--bone` and its headings vanish.

</details>

---

## Deploying

1. Import the repo in Vercel — **Add New → Project**. The repo root *is* the
   Next.js app, so leave Root Directory blank.
2. Framework preset, build command, and output directory are all detected. No
   environment variables needed.
3. Attach the domain under **Settings → Domains**.
4. Set `site.url` in `src/content/site.ts` to that domain and redeploy — it feeds
   `metadataBase`, canonicals, `sitemap.xml`, and `robots.txt`.

### Configuration still outstanding

| Value | Where | Status |
|---|---|---|
| Final domain | `site.url` | placeholder — set at deploy time |
| Per-project live URLs | `projects.ts` → `live` | `"TODO"`; no project is deployed yet |

Anything left as the literal string `"TODO"` is filtered out at render time, so a
half-filled `projects.ts` is safe — a project with a repo URL but no live URL
just shows the repo link. `site.url` has no such guard.

---

## Contact

**rohanmanikhandan@gmail.com** ·
[GitHub](https://github.com/Rohan-2604) ·
[LinkedIn](https://www.linkedin.com/in/rohan-manikhandan-a705422a8/) ·
[LeetCode](https://leetcode.com/u/Rohan-2604/)

Open to SDE and full-stack roles, graduating 2027.

---

`BUILD_NOTES.md` records what was built in each phase and every design decision
made along the way, including the ones that were wrong the first time.
