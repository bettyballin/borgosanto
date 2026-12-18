# Borgo Santo: work sample

Work sample for the **Digital Marketing, Technology & AI Specialist** application at Borgo Santo,
an albergo diffuso in Chiusure (Asciano, Siena). Current site: <https://www.borgosanto.com>

**Status:** the home page (direction A, English and Italian) exists in two versions: as a slow film in `site/home/`
and standing still in `site/home-still/`. The brand notes are `site/home/brand.html`. The dashboard is in `site/dashboard/`
(the situation “already operating”: one morning at an invented albergo diffuso of ten houses),
the 90-day page in `print/90-days/` (HTML and a one-page PDF). All are checked. The front page `index.html` links to these five, and to the Italian version of the dashboard and of the 90-day page.
Published with GitHub Pages; only the front page, `site/` and `print/90-days/` are served (see `_config.yml`).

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
| `index.html` | The front page of the work sample: five links (the home page as a film and standing still, the brand notes, the dashboard, the 90-day page) and two small ones to the Italian dashboard and the Italian 90-day page. |
| `site/` | The pages that go online: home page (two versions), brand notes, dashboard. |
| `site/home/` | The concept home page: `index.html` (English), `it.html` (Italian), `brand.html` (brand notes, half a page), `css/style.css` and `js/main.js` (the page as it stands still; the reservation chooser), `css/film.css` and `js/film.js` (the page as a slow film: the opening, the scenes, the prints beside the house names, the cursor ring; the page is complete without them), fonts hosted with the site (SIL Open Font License, licences in `fonts/`). The hotel's film and photographs are linked from the hotel's own server, never copied. |
| `site/home-still/` | The home page standing still: the calm version from before the film (`js/motion.js` holds its light entrances). Its brand link leads to `site/home/brand.html`. |
| `site/dashboard/` | The dashboard, “This morning at Borgo Montecalendro” (the situation “already operating”): `index.html` and `it.html` (the screen in English and Italian, with a switch between them), `about.html` and `about-it.html` (how it was made), `css/style.css`, `js/app.js` (loads the records, draws the screen, opens the info texts and the house details), `js/render.js` (all the markup: the blocks, the chart of the next two weeks, the plan of the village; pure, tested in node) and `js/about.js` (the two figures on the about page). |
| `site/dashboard/data/portfolio.json` | The made-up records the dashboard reads: ten houses, their stays, prices and minimum stays, reviews, repairs and the plan. It holds only what a hotel records; nothing derived. Written by `tools/dashboard-data/make.mjs`, never edited by hand. |
| `site/dashboard/js/model.js` | Pure functions that count every figure and write every sentence on the dashboard from the records (`buildView`). `model-it.js` gives the same view in Italian (`buildView(data, "it")`): the same figures, with Italian sentences, numbers and dates. |
| `tools/dashboard-data/` | `make.mjs` writes the made-up records from a fixed seed (`--check` compares the file with what it would write); `view.mjs` prints what the model makes of them (`--keys`, or a path such as `month`). |
| `tests/` | `npm test`: proves that the dashboard’s records are believable and reproducible, that the model counts what it claims, that the screen prints only what the model produced and draws every night and every house in the state the records give it, that the 90-day page keeps its copy rules and fits one A4 page, and that the home page keeps its copy rules, its alt texts, captions and credits, and the limits on its motion (`tests/home.test.mjs`). |
| `print/` | The 90-day page in English and Italian (`print/90-days/`: `index.html`, `it.html` and a one-page PDF of each). Both PDFs are linked from the front page. |
| `briefs/` | Specifications for each build and the notes that come back from it (home page, dashboard, 90-day page). Never published. |
| `shots/` | Screenshots and check reports written by `tools/shot.mjs`. Never published. |
| `mockups/` | Three alternative first screens for the home page (`a-crete`, `b-case`, `c-libro`) and the brief they were built from (`BRIEF.md`); `dashboard-2/` holds three concepts for the operating dashboard (`a` the village plan, `b` the reservation book, `c` the morning brief) and the reference that was built (`final`). Working material, never published. |
| `tools/shot.mjs` | Opens a page in the installed Chrome at phone and desktop size, saves screenshots and reports faults (overflow, contrast, images, bytes). `--reduced-motion` opens it as a visitor who has asked for reduced motion; `--full` scrolls through the page and waits up to 3 s for the entrances to finish before the full-page screenshot. No dependencies. |
| `research/` | Background dossiers: audit of the current site, the project and the place, benchmarks, domain notes, fact-check. Working material, never published. |
| `cuts/` | Frozen states for comparison, never published: `1` and `2` (first and second cut of the film page), `dashboard-0` and `dashboard-1` (the earlier dashboard for the situation “under construction”, before and after its readability round; its brief and notes are `briefs/dashboard-construction*.md`). |
| `tools/look/` | Capture and measuring helpers that drive the installed Chrome: health check (`quick.mjs`), walks and strips, text sizes (`text-sizes.mjs`), the hover test of the house names (`houses-hover.mjs`), first-load weight (`first-load.mjs`). No dependencies. |
| `_config.yml` | Tells GitHub Pages which folders to leave out: everything except the front page, `site/` and `print/90-days/`. |
| `tools/publish/` | `check.mjs` lists what may be read online and checks it (every page `noindex`, no link that leaves the published part, the front page's five links); `build.sh` copies exactly that part into `_site/` for a host that must not see the working material. |

## Running it

```bash
npm start
```

serves the project folder at <http://localhost:8130>. The home page is at `/site/home/`, the dashboard at `/site/dashboard/`, the three
mock-ups are under `/mockups/`, the frozen states under `/cuts/`.

```bash
npm test
```

runs the tests. They need Node 22 or later and nothing else.

```bash
node tools/shot.mjs http://localhost:8130/site/home/index.html --out shots --name en --full --strict
node tools/shot.mjs http://localhost:8130/site/home/index.html --out shots --name en-still --full --strict --reduced-motion
```

checks the home page with and without motion. Give it the address on the local server rather than the file: the fonts
do not load from `file://`.
