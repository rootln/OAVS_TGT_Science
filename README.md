# The Study Room — OAVS TGT Science Prep

A focused static study companion for OAVS TGT Science preparation. It is built around a simple flow: **Home → book or periodic table → hidden syllabus map when needed**.

## What changed in this version

- **Every linked reading is now a separate named row.** Under each syllabus topic, the hub shows:
  - the exact **book/platform name**;
  - **class / part / chapter or coverage**;
  - source status such as **Primary reading**, **Supplementary reading**, or **Reference only**;
  - a dedicated **Open book** button for that one source.
- **No silent resource substitution:** when a topic has two or more relevant sources, every source is displayed independently. For example, Chemical Substances shows both the current NCERT Equilibrium chapter and the old NCERT reference copy.
- **Global search:** use the search field in the header or `Ctrl/Cmd + K`. It searches all syllabus topics, all named books/sources, and every one of the 118 elements.
- **Dark mode:** use the moon/sun control in the header. The selected setting is saved locally in the browser.
- **Periodic table on Home:** the table is no longer a syllabus tab. It is an interactive, lightly neon chemistry tool on the study desk, with all 118 elements and their individual fact cards.
- **Syllabus is intentionally not a main navigation tab:** it opens from the Home-page **Open syllabus map** button and has a back-to-home action.
- **Updates remain separate:** only official OAVS confirmation links are kept on the Updates page.

## Run locally

No installation or build step is needed.

1. Open `index.html` in a modern browser; or
2. From this folder, run:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Project files

- `index.html` — page structure, global-search dialog, navigation and page shells.
- `styles.css` — responsive styling, dark mode, source rows, transitions and neon periodic-table styling.
- `resources.js` — 26 study sources and the explicit display references (`book`, `chapter`, `sourceLabel`) for every one.
- `syllabus.js` — syllabus cards, topic bullets and topic-to-resource routing.
- `periodic-table.js` — data for all 118 elements and the element-card facts.
- `script.js` — rendering, source rows, page navigation, dark mode, global search and periodic-table interactions.
- `RESOURCE_SOURCES.md` — source trail and editorial rules.

## Update content safely

### Add or edit a resource

Add the source in `resources.js`, then also add its human-readable display reference in the `details` object at the end of the same file:

```js
"Source title": {
  book: "Book / platform name",
  chapter: "Class, part and exact chapter or coverage",
  sourceLabel: "Primary reading"
}
```

This keeps the syllabus cards readable before the learner opens any link.

### Add or edit a syllabus topic

Edit `syllabus.js`. List relevant source titles in a topic's `resources` array. The titles must match `resources.js` exactly. Multiple titles become multiple separate reading rows automatically.

### Add or edit an element

Edit `periodic-table.js`. Atomic masses in square brackets identify elements without a standard atomic weight. The colour swatches are intentionally described as illustrative.

## Important content note

The supplied TGT Science syllabus and third-party syllabus copy are preparation references, not proof of an active recruitment notification. The **Updates** page links to OAVS official pages so dates, eligibility and recruitment-specific syllabus details can be checked at source.

## Publishing

This is a static site. It can be uploaded directly to GitHub Pages, Netlify, Cloudflare Pages or Vercel. Upload this folder as the site root; no build command is required.

## Home topic shelf
The Home page is intentionally topic-first. Each topic card lists **every relevant reading** separately, showing its book/platform name, exact chapter or coverage, source status, and an individual **Open book** link. This avoids hiding a second recommended source behind one generic card.
