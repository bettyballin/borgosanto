# Brief: the dashboard screen, "From building site to first sellable night"

Working material, never published. Bettina gave the go-ahead on 14 December 2026.

**The task as Borgo Santo set it:** "We manage a portfolio of properties in a hill town, in three different
situations: under acquisition, under construction and already operating. Choose one of the three and build, with the
help of AI, a dashboard that gives the team, at a glance, what it needs to know about those properties to manage
them and take decisions. You decide what information is needed and how to organise it. Use made up data."

**Chosen:** under construction. The data foundation is finished and tested; this brief is about the screen on top
of it and a short note on how it was made.

## 1. What exists and must not change

- `site/dashboard/data/portfolio.json`: the made-up portfolio (town "Montecalendro", ten buildings, data date
  Monday 14 December 2026, money in thousands of euro).
- `site/dashboard/js/model.js`: pure functions. `buildView(data)` returns everything the screen needs, already
  computed: `frame`, `header`, `brief` (five sentences written from computed figures), `buildings`,
  `buildingOrder` (by severity), `timeline`, `portfolio`, `permits`, `sellableKeys`, `revenueAtRisk`,
  `readinessMatrix`, `closures`, `orders`, `alerts`, `alertSummary`, `decisions`, `opportunities`, `rules`,
  `notEvaluated`, `thresholds`, `glossary`, `assumptions`. Most figures are objects
  `{ value, unit, definition, sources }`. `format` holds all rounding and date formatting.
- `tests/`: `npm test` (38 tests) must still pass at the end.

Do not change `portfolio.json` or `model.js`. If the screen needs something the model does not give, compute it in
the screen code from model output only, and say so in your report. **The screen shows only what the model
computes:** no figure, date or count is typed into HTML or into the screen's JavaScript.

## 2. Who looks, and what they must see

The owner, the general manager and the development director, once a week, in five seconds to one minute: will we
open what we promised, inside the budget, and what needs a decision this week? (Dossier
`research/06-dashboard-domain.md` sections 6.1 to 6.6 describe the intended screen in detail: read them.)

Order on the page, desktop first:

1. **Top bar:** title "From building site to first sellable night", the property and town, "Data as of Mon 14 Dec
   2026 · certificates of 30 Nov 2026", a clear label **Made-up data**, and a link "How this was made" to
   `about.html`.
2. **Header strip, four figures with their comparison:** days to the opening (and its date); sellable keys at the
   opening, forecast of committed, with the reception dependency stated in words; forecast cost of budget; decisions
   waiting.
3. **Brief of the week:** the five sentences from `brief.sentences`, with the note that they are written
   automatically from the computed figures.
4. **Needs a decision this week** (the most prominent block, top left): the five decision items, each with the
   building, the question in one sentence, deadline (and days left), who decides, cost of waiting per week, the
   options with their cost and time effect, and what happens if nobody decides. Below them, the alerts that have no
   decision request yet.
5. **Road to first sellable night** (beside or below 4): one line per building: thin bar for the baseline, thick
   bar for the forecast, a marker for the first sellable date, a vertical line for the opening date, sorted by slip.
6. **Buildings table:** one row per building in `buildingOrder`: stage, progress against plan as a bullet graph,
   SPI and CPI with a small trend line from the certificates, finish slip in days, forecast cost against budget,
   contingency left, permit clock, construction and commercial readiness as two short bars, status in words.
   A row opens the building detail.
7. **Sellable keys** (step chart, committed against forecast, to 2029), **Money** (per building: certified, forecast
   to complete, budget; then contingency split into used, pending variations, claims and free; a free amount below
   zero in red text), **Permit clocks** (days elapsed against the statutory term, split into days with the authority
   and days with us).
8. **Readiness matrix** (buildings due in the next 120 days: gates G1 to G7 and commercial items C1 to C10 as done,
   in progress, blocked, not started) and **Revenue at risk, closures and long-lead orders** (with the assumptions
   printed), plus the **opportunity** the model finds.
9. **Footer:** disclaimer, assumptions, glossary of Italian terms, the rules and thresholds with their basis, what
   is not evaluated.

At 1440 × 900 the first screen shows at least the top bar, the header strip, the brief of the week and the start of
the decision block. The rest may scroll.

**Building detail** (opens from the table, the timeline or a decision; a `<dialog>` or a panel, closes with Escape,
keyboard-usable): the building's facts, its progress curve from the certificates (planned, earned, certified cost),
SPI and CPI trend, permits, variations and claims, gates and commercial items with owner role and date, closures and
orders, its alerts and its decision.

**Where does this number come from:** every figure that has `definition` and `sources` is a button; pressing it
shows the definition and the source records (their ids and their key fields from `portfolio.json`). Keyboard-usable,
closes with Escape.

## 3. How it looks

- Same family as the concept home page so that the work sample reads as one hand: paper `#F3F1EB`, ink `#20262A`,
  secondary text `#666C64`, the one accent `#4F6B7C` for interactive elements, thin rules, Hanken Grotesk. Load the
  fonts from the files the home page already hosts: `../home/fonts/hanken-grotesk-latin-200-500.woff2` (and the
  italic if needed) with `@font-face`. No other font, no external request of any kind.
- A working tool, not a brochure: dense but calm, 13 to 15 px for table text, tabular figures
  (`font-variant-numeric: tabular-nums`), labels in small capitals, no decoration.
- Colour only for exceptions: red and amber for alert levels, always with the word as well (Red, Amber); everything
  on track stays ink and grey. Charts in ink, grey and the accent. Contrast WCAG AA everywhere.
- Before drawing any chart, load the `dataviz` skill with the Skill tool and follow it (form choice, marks, colour
  rules, accessibility of charts). Adapt its placeholder palette to the colours above.
- Charts are hand-written SVG. No chart library, no framework, no build step.
- Laptop 1280 × 720 and tablet 768 must work; on a phone (390) the page stacks into a readable single column, and
  wide tables scroll inside their own container, never the page.

## 4. Files

```
site/dashboard/index.html      the dashboard
site/dashboard/about.html      "How this was made", first person, Bettina's voice, 250 to 350 words
site/dashboard/css/style.css
site/dashboard/js/app.js       loads the data, calls buildView, renders (ES module, imports ./model.js)
site/dashboard/js/*.js         further modules if useful (charts, dialogs)
tests/dashboard-ui.test.mjs    proves that no figure is typed into index.html or the screen's JavaScript, and that
                               every label the screen prints for a status is one the model can produce
briefs/dashboard-notes.md      decisions, open points (30 lines at most)
shots/dashboard/               screenshots and reports
```

The data is loaded with `fetch('data/portfolio.json')`, so the page needs a web server; if the fetch fails, the
page says so in one plain sentence. The local server runs at `http://localhost:8130/` with the project folder as its
root: the dashboard is at `http://localhost:8130/site/dashboard/`.

## 5. About this dashboard (`about.html`)

In the first person, plain, for the people at Borgo Santo. It says: why "under construction" (it is the situation
where decisions are expensive to delay and where a slip in the works becomes lost nights; the screen joins the
building site to the first night that can be sold); what is invented and what is real practice (Italian procedures
and roles as glossed; statutory terms only where the research supports them); how it was made with AI: AI agents
researched the domain, generated the dataset from explicit rules, wrote the calculation model and its tests, and
other agents checked that work independently; what was checked and how, with these figures only: 290 figures
recomputed independently in a separate program, one difference found and resolved as a definition; 26 deliberate
faults put into the model to test the tests, 11 of which the tests missed at first, so tests were added until all
were caught; the test count as it stands when you finish (run `npm test`); three web searches to make sure the
invented town and villa names belong to no real place or business; and what the screen does not do yet (the two
items in `notEvaluated`, and that the sellable-keys series does not model the reception dependency, which the
header states in words instead). It ends with what would change with real data: the certificates and permits would
come from the team's own records, and the screen would not change.

## 6. Checking

```bash
cd /Users/bettinaballin/Documents/code/borgo-santo
npm test
SHOT_TMP=/private/tmp/claude-501/s/517817672198/scratchpad node tools/shot.mjs http://localhost:8130/site/dashboard/ --out shots/dashboard --name dash --sizes desktop,laptop,tablet,mobile --full --click "[data-evidence]"
SHOT_TMP=/private/tmp/claude-501/s/517817672198/scratchpad node tools/shot.mjs http://localhost:8130/site/dashboard/ --out shots/dashboard --name detail --sizes desktop,mobile --click "[data-building]"
SHOT_TMP=/private/tmp/claude-501/s/517817672198/scratchpad node tools/shot.mjs http://localhost:8130/site/dashboard/about.html --out shots/dashboard --name about --sizes desktop,mobile --full
```

Mark the first evidence button with `data-evidence` and every control that opens a building with `data-building`.
The tool must end with "no faults found" for every run. To compare what the screen shows with the model, dump the
rendered page with headless Chrome (`"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new
--disable-gpu --user-data-dir=<a scratch folder> --virtual-time-budget=8000 --dump-dom <url>`) and check the figures
against `buildView`.
