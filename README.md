# Borgo Santo: work sample

Work sample for the **Digital Marketing, Technology & AI Specialist** application at Borgo Santo,
an albergo diffuso in Chiusure (Asciano, Siena). Current site: <https://www.borgosanto.com>

**Status:** the home page (direction A, English and Italian) and the brand notes are built in `site/home/`
and checked. The dashboard is built in `site/dashboard/` and checked; the 90-day page is next. Nothing is published.

## The brief

### 1. Home page

Start from our current website, [www.borgosanto.com](https://www.borgosanto.com), and use it as inspiration. Build a new
home page for Borgo Santo, worthy of the positioning we are aiming for, and publish it on a link. Add half a page
explaining the brand choices you made (tone, colours, typefaces, imagery) and what you changed compared with the
current site.

### 2. Property dashboard

We manage a portfolio of properties in a hill town, in three different situations: under acquisition, under
construction and already operating. Choose one of the three and build, with the help of AI, a dashboard that gives the
team, at a glance, what it needs to know about those properties to manage them and take decisions. You decide what
information is needed and how to organise it. Use made up data.

### 3. The next 90 days

The situation today: Borgo Santo is already an operating albergo diffuso, with around ten residences, two restaurants,
a bar, guest experiences and sales of its own olive oil and wine. It has a website in Italian and English, and
Instagram and Facebook profiles. The team on site is small and there is no one dedicated to digital. From here a much
larger project begins: taking the albergo diffuso to five star level, with works under way on several properties, and
developing over time a second hotel, villas and new restaurants. On one page, tell us what you would do in the next
90 days.

## Where things live

| Path | What it is |
|---|---|
| `site/` | The only folder that goes online: home page, brand notes, dashboard. |
| `site/home/` | The concept home page: `index.html` (English), `it.html` (Italian), `brand.html` (brand notes), fonts hosted with the site (SIL Open Font License, licences in `fonts/`). |
| `site/dashboard/` | The dashboard: `index.html`, `about.html` (how it was made), `css/style.css`, `js/app.js` (loads and draws), `js/render.js` and `js/charts.js` (pure, tested in node). |
| `site/dashboard/data/portfolio.json` | The made-up portfolio the dashboard shows. It holds only what a project team records; nothing derived. |
| `site/dashboard/js/model.js` | Pure functions that derive every figure on the dashboard from the dataset. |
| `tests/` | `npm test`: proves that the dataset is coherent, that the model computes what it claims, that the dashboard prints only figures from the model, and that the 90-day page keeps its copy rules and fits one A4 page. |
| `print/` | Delivered as files, never online: the 90-day page (`print/90-days/`, HTML source and its PDF). It names plans Borgo Santo has not made public. |
| `briefs/` | Specifications for each build and the notes that come back from it (home page, dashboard, 90-day page). Never published. |
| `shots/` | Screenshots and check reports written by `tools/shot.mjs`. Never published. |
| `mockups/` | Three alternative first screens for the home page (`a-crete`, `b-case`, `c-libro`) and the brief they were built from (`BRIEF.md`). Working material, never published. |
| `tools/shot.mjs` | Opens a page in the installed Chrome at phone and desktop size, saves screenshots and reports faults (overflow, contrast, images, bytes). No dependencies. |
| `research/` | Background dossiers: audit of the current site, the project and the place, benchmarks, domain notes, fact-check. Working material, never published. |

## Running it

```bash
npm start
```

serves the project folder at <http://localhost:8130>. The home page is at `/site/home/`, the dashboard at `/site/dashboard/`, the three
mock-ups are under `/mockups/`.

```bash
npm test
```

runs the tests. They need Node 22 or later and nothing else.
