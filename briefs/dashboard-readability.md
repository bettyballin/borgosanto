# Dashboard readability: specification (working material, never published)

Verdict: "a lot of tiny text - replace by symbols wherever you can, make text to info box /dropdown". The screen must be
read at arm's length, not studied. Three designs (manager, sign system, editor) composed here; where they differ, the
decision and its reason are given in one line. Foundation built (build-foundation); two builders follow: the upper half
(strip, brief, decisions, road) and the rest (buildings table to footer, both dialogs).

## 1. Type scale (css/style.css, custom properties on :root)
| Role | Property | px |
|---|---|---|
| Labels in capitals (tile labels, table heads, .h--small, MADE-UP DATA, "this week", codes G1..C10) | --fs-cap | 13 |
| Secondary: cellsub, legends, state words, permit ids, procedure names, chart text, tooltip | --fs-small | 14 |
| Tables, road and money rows, top meta line, tile sub-lines, permit lines | --fs-table | 15 |
| Sentences and body: brief, alerts, notes, sub-lines, info boxes, dropdown bodies and summaries | --fs-body | 16 |
| Each decision: building, question, deadline date, cost of waiting; tile units "days", "of", "keys" | --fs-lead | 18 |
| Block headings / lead heading "Needs a decision this week" | --fs-h / --fs-h-lead | 20 / 26 |
| Page title / dialog title / evidence figure | --fs-title / --fs-dlg / --fs-ev | 26 / 24 / 34 |
| The four header figures | --fs-fig | 44, 38 at ≤1279, 34 at ≤759 |
Phone (≤759): --fs-title 22, --fs-h-lead 22, --fs-dlg 21, decision question 17. Evidence definition 17. Figures stay tabular.
Rule: never a px font size in a rule; use a property. 13 px only in a rule that also has text-transform: uppercase (test).
Hierarchy: 44 figures > 26 lead > 20 headings > 18 decision line > 16 sentences > 15 tables > 14 secondary > 13 caps.
Wide tables (.btable min 1180, none under 1440; .mtable 690; .rtable 480, none on a phone) scroll inside .scroll; overflowX of the page is 0 at every size.

## 2. Symbols (js/icons.js)
16-unit grid, stroke 1.5, currentColor, 1.15em square. `glyph(name)` = the drawing, aria-hidden; use it only beside a
visible word or inside a named button or summary. `sign(name, {word, show})` = drawing + the word as visually hidden
text (`span.sg > .sg__w`); `show: true` keeps the word visible (legends). Status words: `chip(level)` and
`stateSign(status)` in render.js (the model's word sits inside the test's status / state span, hidden by `.sg >`).
| name | replaces (= accessible name) | shape | where |
|---|---|---|---|
| red | Red | filled octagon, ! cut out | every alert chip (done everywhere through chip) |
| amber | Amber | filled triangle, ! cut out | as red |
| none | No alert | small ring, quiet | status column, orders, detail head |
| done | done | filled square, tick | matrix cells, matrix legend, detail gate and item tables |
| in-progress | in progress | square, left half filled, accent | as done |
| blocked | blocked | square with a cross, ink (never red) | as done |
| not-started | not started | empty square, quiet | as done |
| not-applicable | not applicable | short dash, quiet | as done |
| deadline | Decide by | calendar | each decision (page and detail) |
| waiting | Waiting costs | hourglass | each decision, before "about EUR 20 k a week" |
| who | Who decides | person | decision dropdown summary, before the roles |
| cost / time | Cost / Effect on time | banknote / clock | head cells of the options table |
| later / earlier | later / earlier | arrow right / left | before a time effect, the arrow carries the sign (→ 14 d, ← 63 d); nothing on 0 d |
| opening | Opening | flag | road and keys legends (key--open swatch stays in the chart) |
| committed / forecast | committed / forecast | hollow / filled diamond | road legend, detail "First sellable night" row |
| authority / us | with the authority / with us | public building, ink / document, accent | permit line and legend, detail permits |
| term | statutory term | limit mark with dashed stem, quiet | permit line "of [term] 105 days" (the unit always printed), legend |
| construction / commercial | Construction readiness / Commercial readiness | hard hat / price tag (repair: the crane read as a "T") | readiness meters, matrix heads Constr. and Comm., detail |
| info | (button: "About: topic") | circled i, accent | every info button |
| key | Key to the symbols | four small marks | top bar and the "Symbols" button of each block head |
| chevron | (aria-hidden; summary names it) | chevron, turns 180° open | every dropdown summary |
Decided: hourglass only for cost of waiting; "waiting on" stays words in the detail (one sign, one meaning; design 2 risk).
Decided: "with us" is a document on our desk (a hard hat reads contractor, two people collide with "Who decides").
Decided: statutory term is the dashed limit mark, the same as the term line on the bar (a § would be a new mark).
Decided: no "no change" sign (0 d needs none); no sign for permit, order and variation states.
Every symbol in ICONS must be used by the end; if a builder does not use one, delete it from ICONS (the key lists all).

## 3. What stays a word
Units (EUR, k, M, days, d, keys, nights, weeks, alerts, %); "this week"; "free", "of", "left", "over", "below"; days left
beside the calendar; role names; permit states (open, waiting, filed, planned), order states (ordered, not ordered),
variation statuses; rule names, SPI, CPI; codes G1..C10 and permit ids; "none", "n/a", "not modelled", "no owner",
"no date"; the model's sentences word for word (brief, alerts, opportunity, if nobody decides); "Made-up data"; Close;
chart direct labels. Reason: a unit never leaves its number; a sign that occurs fewer than about five times, or a word
that is the information itself, would be a riddle.

## 4. Block by block (open / info box / dropdown; microcopy in quotes)
1. Top bar (done): place, title, as-of line, MADE-UP DATA, button [key] "Key to the symbols", "How this was made".
2. Header strip (done): four figures at 44. Tile 1 "Easter opening of the new inventory, Fri 26 Mar 2027". Tile 2
   "forecast of committed for 26 Mar 2027" and "[Red] 5 of them need the reception in La Canonica, forecast ready
   21 May 2027." Tile 3 "of EUR 14.41 M budget: EUR 500 k below", "[Red] Palazzo del Podestà EUR 332 k over its budget".
   Tile 4 "[Red] 14 · [Amber] 6 alerts", "4 of them without a decision request" + info "About: Alerts without a decision
   request". Upper builder: give the alerts dropdown an id and let that line link to it (opening it).
3. Brief: open sentences 1 to 3 word for word; dropdown "The rest of the brief" with 4 and 5; info "About: Brief of the
   week" = the model's note. Decided: three open, not two (sentence 3 is the Palazzo exception, said nowhere else).
4. Decisions: head "Needs a decision this week" + "5 open requests, the costliest to delay first." + keyButton; the
   "Time: + later, − earlier." moves to the key. Per decision open: worst alert sign + building (18); question (18);
   one line [deadline] "Fri 8 Jan 2027" (18, 500) "· 25 days left" (16) "THIS WEEK"; [waiting] "about EUR 20 k a week"
   (amount 18, 500). Dropdown summary "Options, and if nobody decides" with peek [who] "Development director with
   General manager". Inside: options table (Option | [cost] | [time]; time = arrow + signed days; "none" for zero cost),
   then "If nobody decides" and the model's sentence at 16. No count of options in the summary (a new derived figure).
   Below: dropdown "Alerts without a decision request", peek = one sign per alert; inside each alert as today at 16.
   Phone order (≤1099): strip, decisions, brief, road (on site the question is what is due).
5. Road: heading + keyButton + info "About: Road to first sellable night" = "Sorted by the slip of the first sellable
   night; the sign rates the worse slip, works or first night. Press a name for the building." Legend stays (14) with
   opening flag and diamonds as signs; "Dates as a table" as dd.
6. Buildings: heading + keyButton + info (the old sub-line). One line per building: Building | Alerts (worst sign +
   "n alerts") | Stage | Progress | SPI | CPI | Finish slip | Cost | Contingency left (+ "free EUR -40 k [Red]" in the
   .cellsub.neg kept, test reads it) | Permits ("P-01 210 d of [term] 105 [Red]") | Readiness ([construction] meter %,
   [commercial] meter %). Column heads: short caps words, each with an info box printing the model's own definition
   (`b.figures[key].definition` of the first building; no new text). Out of the row, one tap away in the detail: use and
   keys, "waiting on", "56% left" (add contingencyLeftShare to the detail's money list). Legend: Certified, Forecast to
   complete, Plan or budget.
7. Keys: info = the sub-line and the reception note; chart, legend, "Keys as a table". Money: open one line "EUR 13.90 M
   forecast of EUR 14.41 M · EUR 731 k contingency free" (same figure buttons), info = "Each building against its own
   budget and contingency, which sit on the line."; rows as today at 15. Permits: info = sub-line; per permit id, name,
   sign, bar, "210 days of [term] 105 · [authority] 115 d · [us] 95 d · opinion awaited 63 days"; info on the id = the
   procedure name; dropdown "Other procedures", peek = the ids.
8. Matrix: state signs in cells (stateSign, replaces the CSS .sym squares, then delete those rules), heads [construction]
   [commercial]; info = "Buildings with a first sellable night in the next 120 days: construction gates, then commercial
   items. Press a row for owners and dates." (no hover). Opportunity: sentence open; info = the gate-rule line. Risk:
   revenue table one line per row with the assumptions in an info per row ("About: assumptions, Podere Calendrino");
   closure line open, reason and planned-on in its info, dropdown "Reservations inside the closure"; orders one line,
   "on <date>", "needed for G5" and the note in one info per row.
9. Footer: open "Made-up data", disclaimer, money note, "How this was made". Dropdowns: "Not evaluated", "Glossary of
   Italian terms", "Rules and their basis" (PROPOSAL note at its top), "Thresholds", "Assumptions"; tables lose .small.
Building detail: head adds keyButton; Facts, Dates, charts, short money list (Budget including contingency, Estimate at
completion, against budget, Contingency left, Contingency left as a share, Free contingency) open; dropdowns "All money
figures", "Certificates as a table", "Variations and claims"; info for constraints and each permit's statutory basis;
the decision rendered with the page's component. Evidence: content unchanged; alert sources already carry the sign.

## 5. Components (built; use them, do not re-invent)
- `info(topic, html)` (inside createScreen): `span.ib > button.ib__btn[popovertarget][aria-label="About: topic"] +
  span.ib__box#ib-N[popover][role=note]`. html is phrasing markup (spans, figure buttons; no p or div). 24 px target,
  44 px on coarse pointers via ::before; box max min(340px, 100vw − 16px), 16 px, panel colour, ink border.
- `dropdown(title, body, {peek, cls, open})` (exported): native details.dd, summary = title, peek, chevron; min-height
  36 (44 on touch); chevron turns without transition under reduced motion. Existing `details.tableview`: convert to
  `dropdown(..., {cls: "tableview"})`.
- `keyButton()` (exported): [key] "Symbols", popovertarget="key"; put one in every block head that uses signs.
- `stateSign(status, {show})`, `chip(level)`, `sign`, `glyph` (exported from render.js).
- Behaviour, js/disclose.js (app.js calls initDisclosure once): popover="auto" gives one box at a time, Escape, light
  dismiss, Enter and Space. The script places a box below its button (above when no room), 8 px inside the viewport,
  follows on scroll and resize, sets aria-expanded, returns focus to the button when a box closes with focus in it,
  moves #key into the dialog it is called from (outside a modal everything is inert). No popover support:
  html.no-popover, boxes get hidden, same buttons toggle, Escape and a press outside close. beforeprint opens every
  details, afterprint restores; print CSS shows every box in place and the key at the end.
- Key: `screen.key()` = div#key.keypanel[popover][role=dialog], appended by app.js; desktop fixed top right 400 wide,
  phone bottom sheet 80dvh; Close button; groups Alert levels, Gates and commercial items, Decisions, Dates, Permits,
  Readiness, On this screen, and the line on underlined figures and blue names.
- app.js: a press inside .ib or a popover does not open the row's building.

## 6. Targets and measurement
`BASE=http://localhost:8130 node tools/look/text-sizes.mjs <desktop|mobile> /site/dashboard/index.html [open]`.
Before: 1440 height 7,339, 25,523 visible characters (23,579 under 14); phone 17,302; open 28,431 (desktop).
Targets: visible characters at 1440 ≤ 12,761; nothing under 13; under 14 only capitals; height at 1440 ≤ 7,339;
phone clearly under 17,302 (aim ≤ 12,000); open count ≥ 28,431 (nothing lost); overflowX 0. After the foundation
(type only, no content moved yet): 1440 height 8,910, chars 25,333, under 14 = 991 (all 13 px capitals), phone 21,652,
open 29,632. The builders' moves must take the height down.
Tests: `node --test tests/dashboard-data.test.mjs tests/dashboard-model.test.mjs tests/dashboard-ui.test.mjs` (50).
New checks: font sizes; every svg.ic named (sign word, named button, or visible word beside it); status signs carry the
model's word; key lists every symbol; every info button named and its box in the same part with text; every summary
has words. Keep each new info box, dropdown and sign inside these patterns, or extend the test, never weaken it.

## 7. Built: upper half (build-upper)
- `dropdown()` takes `id` (the alerts dropdown is `#alerts-open`; the header line "without a decision request" is a link
  to it, and app.js opens a details reached by an in-page link). The chevron sits absolute at the right of the summary,
  so a wrapping title and peek never leave it on a line of its own.
- In a block head the key button is pushed to the right; on a phone it keeps its word "Symbols" (repair, section 9).
- Decisions: options table heads are signs with the words Cost and Time (section 9); a time effect prints the later/earlier arrow before the
  days, nothing on 0 d. "If nobody decides" sits in the dropdown with its label in capitals.
- Road: the opening line in the axis carries the flag of the key (charts.js roadAxis); legend = flag, diamonds as glyphs.
  Keys chart (lower half) still draws the opening as a dashed line only: give it the same flag if its legend uses it.
- Buildings: the Alerts column prints the worst sign and the count only (the column head says "Alerts"); readiness meters
  are stacked with their signs; marks narrowed (bullet 56, cost 48, spark 40, meter 44) so the table fits 1440 without
  scrolling. Column infos print the model's definitions; "The mark is the plan." added after the progress definition.

## 8. Built: the rest of the screen (build-lower)
- `info(topic, html, {label})`: with a label the button shows that text (the codes G1..C10 of the matrix heads) in
  place of the "i"; in print the code stays and its box is hidden (the meanings print in "What the codes mean").
- Keys: info = sub-line and reception note; legend flag; charts.js stepChart draws the same flag on the opening line.
- Money: open line "EUR 13.90 M forecast of EUR 14.41 M · EUR 731 k of contingency free"; on a phone each row is name
  and estimate on one line, the cost bar, then the contingency bar beside "free".
- Permits: procedure name in the info of the id; "210 days of [term] 105 · [authority] 115 d · [us] 95 d · opinion
  awaited 63 days"; "Other procedures" dropdown, peek = ids. All five ICONS that were unused are now used.
- Matrix: stateSign in cells and legend (CSS .sym deleted); heads [construction] [commercial]; no hover needed.
- Risk: assumptions in an info beside each revenue figure; closure: dates and booked room nights open, reason and
  planned-on in an info, reservations in a dropdown; orders: ordered-on, needed-for and note in one info per row.
- Foot: About this data open; "Reference" = Not evaluated, Glossary, Rules and their basis, Thresholds, Assumptions,
  closed, 16 px, max 48em. Detail: as section 4 (short money list open, "All money figures", certificates and
  variations as dropdowns, gate and item states as signs, constraint and statutory basis in info boxes, diamonds for
  the first sellable night). New properties --fs-ev-def 17, --fs-display 34 (28 on a phone), --fs-q-phone 17.
- Result: tools/dashboard-readability/after.md (1440: 6,897 visible characters, 4,328 px; phone 9,243 px).

## 9. Repairs after the two checks (repair)
- Nothing lost: the building detail prints each permit's statutory term whenever the data has one, also before its
  clock runs ("statutory term 90 days" for P-02); a UI test guards it. Every term figure carries its unit ("105 days",
  "105 d" in the table).
- Header line: "4 alerts on buildings with no decision request yet" (the link), no "of them".
- Signs that were riddles: construction readiness is a hard hat; the Buildings head says "Works" and "Sales" beside the
  two readiness signs; the options heads say "Cost" and "Time" beside theirs; a time effect is arrow + days, no minus.
  On a phone the key button keeps its word "Symbols". Alert signs keep red and amber also inside the detail lists.
- Sentences 16 px also in the options table, "What the codes mean" and "Other procedures".
- Info boxes: a box closes when its button leaves the screen (scroll, resize) or when the focus moves on past it; it is
  no longer pinned to the bottom edge of the viewport. Focus returns to the info button after an evidence opened from
  inside its box. Code heads are named "G1, what it means" (th abbr = code); the alert peek is aria-hidden.
- Buildings table under 1440 px: no sparklines and mini bars (values stay), cell padding 6 px, so it fits 1280 and
  1366. On a phone the Alerts column is sticky beside the Building column, and the first head cell too. Matrix
  min-width 690 (fits 1280). Revenue at risk fits 390 ("not modelled" on two lines).
- Print: A4 landscape, no scroll clipping, the Buildings table without sparklines, mini bars and meters; "What the codes
  mean" is a plain dropdown (class codes-dd), so its title prints.
- Touch: figure buttons get a 10 px taller touch area (pointer: coarse), not wider, so pairs never overlap.
