# Dashboard notes: from building site to first sellable night

## Decisions
- Desktop first, one page: top bar, strip of four figures, then decisions (top left, panel with a heavy rule) beside the brief and the road; buildings table; keys, money and permit charts; readiness, opportunity and risk; footer.
- On a screen at least 1100 px wide and 700 px tall the road stays in view while the decisions beside it are read. On a phone each road row puts name, slip and word on one line and the track below at full width.
- Every figure with a definition and sources is a button (`data-evidence`) that opens the definition and the source records of portfolio.json; every building name and row opens the building detail (`data-building`). Both are modal dialogs: keyboard, Escape, focus back to the opener.
- Rendering is pure (`js/render.js`, `js/charts.js` return strings), so the node tests render the whole screen; `js/app.js` fetches the data, draws the charts at their measured width and runs dialogs and tooltips. If the script cannot load (page opened as a file) or the data cannot be loaded or read, the page says so in one sentence.
- Charts are hand-written SVG after the dataviz rules: grey for plan, baseline and committed, accent for forecast, ink for actual; red and amber only for alert levels, always with the word; legend, direct labels, hover tips and a table view per chart. Every table has a caption (visually hidden where a heading names it) and header cells.
- The road's word is the worse of the model's two slip bands (end of works, first sellable night): the first-night band alone is silent beyond its 120-day window, so Podere Calendrino (+304 d) would carry no word.
- "Contingency left" can look like a cushion that is already spoken for: where the model raises "contingency-short", the table cell adds the free amount in red with the word, as the money chart does.
- The opportunity sits beside the readiness matrix because it comes from the gate rule; revenue at risk, closures and orders span the width below. The footer says what PROPOSAL means.

## Figures the screen computes itself (from model output only)
- Forecast to complete = estimate at completion minus certified cost (money chart).
- Progress curve in the detail = budget at completion times the planned and certified shares of each certificate record.
- Alert count and worst level per building, from `view.alerts`; the road's word from `bands`.
- The programme amount below budget = the absolute value of `portfolio.eacVsBudget`, with the word below or over.
- Axis years and months. Certificate percentages print as stored; the rates of the revenue assumptions print in whole euros (EUR 620 a night, not EUR 0.62 k).
- A deadline on or before the Sunday of the data week carries the label "this week"; an option that costs nothing reads "none".

## Open points
- No filters or saved views; one portfolio, one data date.
- No dark mode (the home page has none); no texture fill or forced-colours mode for the charts.
- The chart grey (plan, baseline, committed) is 2.4:1 on paper: kept so it stays apart from the accent; every grey series has direct labels or a table view.
- Figure buttons inside sentences stay below 44 px on touch screens (inline targets); every figure is a tab stop, a long keyboard path.
- La Rimessa is back of house: the model gives no commercial readiness, shown as n/a.
- On a wide screen the decision column runs longer than the brief and road beside it.
- The sellable-keys series does not model the reception dependency; the header states it in words.
