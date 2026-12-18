# Brief: the dashboard, "This morning at Borgo Montecalendro" (already operating)

Working material, never published. Replaces the construction brief of 14 December 2026 (that screen is frozen in
`cuts/dashboard-0`; the readability round of it is in git history, `cuts/dashboard-1` does not exist).

**The task as Borgo Santo set it:** "We manage a portfolio of properties in a hill town, in three different
situations: under acquisition, under construction and already operating. Choose one of the three and build, with the
help of AI, a dashboard that gives the team, at a glance, what it needs to know about those properties to manage
them and take decisions. You decide what information is needed and how to organise it. Use made up data."

**Chosen now:** already operating. A hotel team reads how full, price, free nights and guest scores without a
glossary; the construction screen needed the vocabulary of project controls. Bettina's words about the old screen:
"rework the dashboard. it is still very hard to read. put a different scenario if that makes it better to
understand. make it beautiful to look at, high quality, easy to understand."

## 1. The place and the day

Borgo Montecalendro, an invented albergo diffuso in the invented hill town Montecalendro, southern Tuscany. Ten
houses, each let whole (one house is one unit: a house is booked or free, never half full): eight inside the walls,
two farmhouses below them. The day the screen describes is **Thursday 17 December 2026**, in the morning; "tonight"
is the night of 17 December. Low season until 18 December, then Christmas and New Year (minimum stay three nights).
Money is room revenue in whole euros, without VAT and tourist tax. The words **Made-up data** stay visible.

Never real figures, ratings or names of Borgo Santo; no brand names of booking platforms or review sites (say "our
website", "phone and e-mail", "booking platforms", "tour operators", "guest reviews").

## 2. What exists (do not change without saying so)

- `tools/dashboard-data/make.mjs`: seeded generator, plain node. `node tools/dashboard-data/make.mjs` writes the
  data; `--check` says whether the file is what it makes. Situations are shaped by rules in it (`SHAPES`,
  `JANUARY_DIP`, `TICKETS_OPEN`, the short-gap rule), never by hand edits.
- `site/dashboard/data/portfolio.json`: the records (about 214 kB, one record per line).
- `site/dashboard/js/model.js`: pure functions; `buildView(data)` gives the screen everything, counted, rounded,
  formatted and in sentences. `format` is the only place numbers, money and dates are rounded and written.
- `tests/dashboard-data.test.mjs`, `tests/dashboard-model.test.mjs`: `npm test` (78 tests in all with the home,
  publish and ninety-days tests, all green on 17 Dec 2026 before the screen work; 90 after the section 9 changes).

**The screen shows only what the model gives.** No figure, date or count is typed into HTML or into the screen's
JavaScript. If the screen needs something the model lacks, compute it from model output only and say so.

## 3. The records (portfolio.json)

Only what a team records; nothing derived (no totals, shares or averages) is stored.

| Collection | One record | Notes |
|---|---|---|
| `meta` | property, town, kind, about, madeUp ("Made-up data"), disclaimer, dataDate, recordsFrom, currency, money, reception {name, map}, targets {websiteShare 0.35}, reviewScale 10 | the day comes from here |
| `seasons` | {season, from "MM-DD", to "MM-DD"} | festive 19 Dec to 6 Jan (runs over New Year), low, mid, high |
| `seasonInfo` | {low, mid, high, festive}: {label, minStay} | minimum stay 2, 2, 3, 3 nights |
| `channels` | {id, label, commission} | website "Our website" 0; direct "Phone and e-mail" 0; platforms "Booking platforms" 0.18; operators "Tour operators" 0.20 |
| `houses` | {id H01..H10, name, sleeps, bedrooms, setting, walk (metres to reception), map {x, y} 0 to 100, bands {2025, 2026, 2027: {season: [min, max]}}} | price band per night of the whole house |
| `closures` | {id, house, from, to (last closed night), reason} | planned: winter closure of Podere Calendrino, new bathrooms at Casale Valcalendra in 2027 |
| `prices` | {house, from (the data day), price[60], minStay[60]} | what is published for the next 60 nights; null where the house is closed |
| `stays` | {id, house, arrival, nights, guests, channel, booked, rates[one per night], cancelled?} | 1,001 stays from 1 Jan 2025 (70 cancelled), all booked by the data day |
| `reviews` | {id, stay, date, score 1 to 10, topic, note?, answered (date or null)} | one per stay at most |
| `tickets` | {id, house, opened, closed (or null), what, short (a few words for one line), effect (what guests miss, e.g. "no heating", or null), urgency urgent, soon or routine, fixDue (date or null), outOfOrder {from, backInSale} or null, note} | repairs; outOfOrder closes the house from `from` to the night before `backInSale`; the generator sets `backInSale` to the day after `fixDue` (the part is fitted that day, the house is heated and checked, then sold): see 9.3 |
| `plan` | {month, house, nights, revenue} | Jan 2026 to Mar 2027, made in autumn from last year plus 8 per cent nights, 12 per cent revenue |

Houses: H01 Casa del Forno (sleeps 2), H02 Casa delle Logge (4), H03 La Canonica (4), H04 Casa del Pievano (2),
H05 Il Frantoio (6), H06 Il Granaio (4), H07 La Rimessa (2), H08 Palazzo del Podestà (6), H09 Podere Calendrino (8,
outside the walls), H10 Casale Valcalendra (6, outside the walls).

**Two kinds of closed.** A planned closure never has a stay inside it (tested). A repair (`outOfOrder`) can have
guests booked inside it: that is a problem the screen must show, not an error in the data.

**The shaped situations on 17 December:** Casa del Forno's boiler failed on 15 Dec, the part comes on Monday 21 Dec
and the house takes guests again from Tuesday 22 Dec; guests booked since October arrive on Saturday 19 Dec for three
nights (19, 20, 21), all of them in the cold house; Casa del Pievano is free for those three nights. Il Granaio
has two free nights, 26 and 27 Dec, between two Christmas stays, under the three-night minimum. January 2027 holds
34 nights against 44 a year earlier at this date. A family who stayed at Il Frantoio scored it 5 of 10 on 16 Dec
(the house was cold) and nobody has answered; Il Frantoio also has an open repair, "Upstairs radiators heat slowly".
Three arrivals and one departure today.

## 4. Every rule the model counts by

- **A stay counts on a date** if it was booked on or before that date and not cancelled on or before it.
- **Tonight** is the night of the data day. A house is in exactly one state per night: **booked** (a stay covers
  the night) beats **closed** (planned closure or repair) beats **free**. So houses with guests + free + closed =
  all houses, every night.
- **How full tonight** = houses with guests / (houses minus closed houses).
- **Arrive today**: stays whose arrival is the data day. **Leave today**: stays whose arrival plus nights is the data
  day.
- **The month** is the calendar month of the data day, as it stands this morning: nights already spent plus nights
  booked to come. Compared with the **plan** (sum of the plan rows) and with **last year at this date** (the same
  month a year earlier, counted as it stood on the same date a year ago; 29 February becomes 28 February), and also
  with last year in the end.
  - Nights sold; revenue (sum of nightly rates); average price per night = revenue / nights sold.
  - How full = nights sold / open house-nights of the month (all house-nights minus closed nights with nobody
    booked). The plan's "how full" divides by house-nights outside planned closures.
  - Revenue per open night = revenue / open house-nights = how full x average price (info box only).
  - Through our website = website revenue / month revenue (target 35 per cent, from `meta.targets`). Booked with
    us = website plus phone and e-mail. Commission = revenue of each channel x its commission.
  - Free nights still to sell = free house-nights from tonight to the month's end. Nights to reach plan = plan
    minus nights sold, never below zero.
- **The next two weeks** are tonight and the 13 nights after it (17 to 30 Dec). Each house-night is booked, free
  or closed; booked + free + closed = 10 x 14 = 140. Free nights carry today's published price; their sum is
  "free nights at today's prices".
- **Blocked nights** (trade term: orphan nights): a run of free nights starting in the window, with a booked or
  closed night on both sides, shorter than the minimum stay of its first night. A run that was already free last
  night does not count, nor one that runs past the published prices.
- **Guest score** = mean score of the reviews posted in the last 365 days, the first of them included; one decimal.
- **Repairs open** = tickets without a closed date.
- **Decisions** (at most four, ordered by deadline, then by money at stake, larger first):
  1. Guests booked into a house that is out of order: offer the free house that sleeps them with the fewest beds,
     nearest in price. Deadline: the day before arrival. Cost of waiting: the value of the stay. General manager.
  2. A review scoring 6 or less with no answer. Deadline: two days after it was posted. Cost: no money, said in
     words. General manager.
  3. A month starting within 60 days that is 15 per cent or more behind last year at this date (in nights; the worst
     one). Deadline: ten days before the month starts. Cost: revenue on the books a year ago minus revenue on the
     books now. Reservations and prices with marketing.
  4. Blocked nights in the next two weeks. Deadline: three days before the first of them. Cost: their value at
     today's prices. Reservations and prices.
  All thresholds are in `RULES` in model.js.

## 5. What buildView(data) returns

Every figure is `{ value, unit, text, label, definition, from, term? }`: `value` exact (never rounded),
`text` as printed, `label` plain words, `definition` one plain sentence, `from` the records counted,
`term` the trade term for the info box only. Comparisons add `plan`, `lastYear`, `lastYearFinal` (each
`{value, text}`) and `vsPlan`, `vsLastYear` (`{value, text}` such as "+11%", "−3%" with a true minus sign).

| Key | What it holds |
|---|---|
| `meta` | title "This morning at Borgo Montecalendro", property, town, kind, madeUp, disclaimer, about, money, dataDate, dataDateText "Thursday 17 December 2026", reception |
| `headline` | `sentence` (the five-second answer: "Most urgent, tomorrow: ..."), `decisionId`, `purpose` (what the screen is for, one sentence) |
| `today` | figures `houses`, `withGuests`, `free`, `closed`, `howFull` (+ count, of), `guests`, `arrivalsCount`, `departuresCount`; `open`; lists `arrivals`, `departures` ({stayId, houseId, house, guests, nights, channel, text}); `byHouse`; `sentence` |
| `month` | `label` "December 2026", `asOf`, `lastYearDate`; comparisons `nightsSold`, `averagePrice`, `revenue`, `howFull`, `revenuePerNightOpen`; `website` (+ target, lastYear), `direct`, `commission`; `freeNightsLeft`, `nightsToPlan`, `stayedNights`, `toComeNights`, `openNights`; `channels` [{id, label, nights, revenue, share, commission}]; `byHouse` [{houseId, house, nights, revenue, plan, vsPlanNights, howFull}]; `sentence` |
| `months` | January of the data day's year to three months after the current one: {month, label "Dec", name, kind past, current or future, nights, revenue, howFull, openNights, plan, lastYear, lastYearAtThisDate (not for past months), text} |
| `twoWeeks` | `from`, `to`, `label` "17 Dec to 30 Dec"; `nights` [{date, weekday, day, text "Sat 19 Dec", weekend, tonight}]; `houses` [{houseId, house, cells, booked, free, closed, blocked, freeValue}] where a cell is {date, state booked, free or closed, stayId, arrival, guests, price, minStay, blocked, closedReason, problem}; `perNight` [{date, free, booked, closed}]; `gaps`; figures `free`, `booked`, `closed`, `freeValue`, `blocked`; `houseNights`; `sentence` |
| `decisions` | up to four: {id D1.., rank, kind, houseIds, sentence (one question), deadline, deadlineText "today", "tomorrow", "Tue 22 Dec" or "2 days late", deadlineDate, daysLeft, owner, cost (figure or null), costText, from, details}; `moreDecisions` counts any beyond four |
| `houses` | ten, in id order: {id, name, sleeps, bedrooms, setting, walk, map, today {state, label, text, guests, arrival, departure, closedReason}, twoWeeks {cells, free, booked, closed, blocked, freeValue}, month {nights, revenue, plan, vsPlanNights, howFull}, score (figure + count, countText), issues [{id, what, urgency, opened, daysOpen, outOfOrder, note, sentence}], decisions [ids], attention, line (the one-line summary)} |
| `guestScore`, `reviewsAnswered`, `repairs` | all reviews of the last 365 days; share answered; open repairs, most urgent first |
| `roles`, `rules`, `glossary` | role names; every threshold; plain word, trade term, definition |
| `monthsAhead`, `village` | months ahead {rows, title, plans}; the plan of the village {title, desc} |
| `info`, `labels` | the texts behind the info buttons, per block: paragraphs of parts {plain, term, text} (trade terms only in `term`); block labels that carry the month name |

**Headline figures for 17 December 2026** (for checking the screen against the model):

- Tonight: 3 of 9 open houses have guests (33 per cent), 1 closed (Casa del Forno), 6 free; 9 guests; 3 arrive
  (Casa delle Logge, Il Granaio, Palazzo del Podestà), 1 leaves (Palazzo del Podestà).
- December: 153 nights sold (plan 158, −3%; last year at this date 138, +11%; last year in the end 146); average
  price EUR 445 (plan EUR 432); revenue EUR 68,160 (plan EUR 68,300; last year at this date EUR 57,880, +18%); how
  full 50 per cent; 47 per cent through our website (target 35, last year at this date 31); commission EUR 4,230.
  (`month.freeNightsLeft`, 46, stays in the model for the info text but is never printed beside the 45 of the
  next two weeks: see 9.3, fault 1.)
- Next two weeks: 93 booked, 45 free, 2 closed; free nights worth EUR 16,770; Casa del Pievano has the most free
  nights (11); 2 blocked nights (Il Granaio, 26 and 27 Dec, EUR 820).
- Decisions: D1 Casa del Forno guests, tomorrow, EUR 880; D2 Il Frantoio review, tomorrow, no money; D3 January
  behind, Tue 22 Dec, EUR 6,840; D4 Il Granaio blocked nights, Wed 23 Dec, EUR 820.
- Guest score 8.9 from 185 reviews in the last 365 days; 99 per cent answered; 3 repairs open.


## 6. The screen

**Reference:** `mockups/dashboard-2/final/index.html` (static, every figure typed by hand from the model output of
17 Dec 2026; `?open=house` opens Casa del Forno's detail, `?open=info` opens the info text of the book). Captures in
`mockups/dashboard-2/final/shots/`. Where this section and the reference disagree, this section wins; where this
section is silent, copy the reference (sizes, spacing, marks). The builder renders every figure and sentence from
`buildView`; nothing below is typed into the screen's HTML or JavaScript. `{…}` marks a value from the view; the
fields marked **new** are listed in section 9.

**The idea in one line.** A printed morning note in the front page's type, with one working picture: the
reservation book of the next two weeks, ten houses by fourteen nights, where the free nights are straw squares to
sell and the most urgent decision is drawn (Casa del Forno's cold stay above the free nights of Casa del Pievano).
Below the first screen: December against the plan, the months ahead, guests and repairs, and a plan of the village
with tonight's houses lit.

**Order of blocks** (the DOM order is the reading order on every width):

### 6.1 Masthead (`<header>`)
- Left: `Borgo Montecalendro` (`meta.property`), Instrument Serif Italic, not a heading (a `<p>`; the page's `<h1>`
  is the headline).
- Right: `This morning, Thursday 17 December 2026` (`"This morning, " + meta.dataDateText`), then a boxed tag
  `MADE-UP DATA` (`meta.madeUp`, 12 px capitals, 1 px ink border, no fill). The tag stays visible on every width.
- Rule: 1 px ink under the masthead.

### 6.2 Headline (`<h1>`)
`December is on plan and 18% ahead of last year. Most urgent: Casa del Forno has no heating, and guests arrive on
Saturday.`
- Pattern: `{monthName} is {verdict} and {n}% {ahead of|behind} last year. Most urgent: {decisions[0].headline}`
  from **new** `headline.month` (first sentence) and **new** `headline.urgent` (second). `verdict` is `on plan`,
  `ahead of plan` or `behind plan` from **new** `month.revenue.verdict` (9.2). With no decision: the first sentence
  alone, then `Nothing needs a decision today.`
- `Most urgent:` in muted brick (`--warn` #8a4a3c); house names in Instrument Serif Italic at 1.1 em. Two lines at
  1440, at most four on the phone. At most 130 characters (test).

### 6.3 First screen grid (1440 and 1280)
Twelve columns, 24 px gutter, page margin clamp(20 px, 2.8vw, 40 px), max width 1520 px. Axes: columns 1, 5 and 9.
- **Tonight**, columns 1 to 4 (`today`). Label row: `TONIGHT` + info button. Figure: straw numeral `3`
  (`today.withGuests.text`) + `of 9 houses have guests` (`today.open`). Sentence (18 px): `Nine guests. Six houses
  are free, one is closed.` (**new** `today.short`). Then two lines with a 12 px capital label and house names in
  serif: `ARRIVE  Casa delle Logge, Il Granaio, Palazzo del Podestà` (`today.arrivals[].house`), `LEAVE  Palazzo
  del Podestà` (`today.departures[].house`). With nobody arriving: `ARRIVE  nobody`. Info: `How full (occupancy):
  houses with guests out of the houses open tonight. Each house is let whole, so one booking fills it. A house under
  repair is not open.`
- **December, as booked this morning** (was "December so far", see section 10), columns 5 to 8 (`month`). Label `DECEMBER, AS BOOKED THIS MORNING` + info. Figure: small straw `EUR` +
  straw numeral `68,160` (`month.revenue`). Sentence (18 px): `On plan, and EUR 10,280 more than a year ago.`
  (**new** `month.revenue.sayShort`). Two 16 px lines: `153 nights sold · plan 158`, `EUR 445 average price per
  night · plan EUR 432` (the part after `·` in `--quiet`). Info: revenue definition, "a year ago" = pace, ADR.
- **To decide, soonest first**, columns 9 to 12, spanning the height of Tonight, December and the book; a 1 px ink
  rule above. Four items (`decisions`), each: a round marker with the number (22 px circle, numeral 14 px; filled
  ink when due today or tomorrow, outlined otherwise; decision 1 filled muted brick), a 12 px capital line
  `BY TOMORROW · GENERAL MANAGER` (deadline part in ink, 500 weight; brick for decision 1), the sentence at 18 px
  (decision 1 at 20 px) ending in the question, then the cost of waiting at 16 px in `--quiet`. Exact words
  (**new** `decisions[].short`, `.ownerShort`, `.costShort`, `.when`):
  1. `BY TOMORROW · GENERAL MANAGER` / `Casa del Forno has no heating, and guests arrive on Saturday for three
     nights. Move them to Casa del Pievano, which is free?` / `EUR 880 lost if they cancel.`
  2. `BY TOMORROW · GENERAL MANAGER` / `A guest scored Il Frantoio 5 out of 10 for the heating. Nobody has
     answered. Reply today?` / `Unanswered, it stays at the top of the reviews.` (wording changed in sections 10 and 11)
  3. `BY TUE 22 DEC · RESERVATIONS, MARKETING` / `January has 34 nights booked, ten fewer than a year ago. Start a
     winter offer on our website?` / `EUR 6,840 behind last year.`
  4. `BY WED 23 DEC · RESERVATIONS` / `Il Granaio is free on 26 and 27 Dec, but its minimum stay is three nights.
     Allow two?` / `EUR 820 lost if nothing changes.`
  The decisions are text, not buttons. Info: `At most four, the nearest deadline first, then the most money. A
  filled number is due tomorrow. The grey line says what waiting costs. The numbers also sit on the chart of the next two weeks.`
  If `moreDecisions` > 0, one 16 px line under the list: `And {n} more.`
- **The book**, columns 1 to 8, under Tonight and December (`twoWeeks`, `houses`). Label row: `NEXT TWO WEEKS, 17
  TO 30 DECEMBER` + info + on the right the key drawn with the real marks: `[bar] booked  [square] free night
  [hatch] closed` (15 px). Title (24 px, the free-night figure in straw): `45 free nights to sell, worth EUR
  16,770. Christmas Eve is full.` (**new** `twoWeeks.title`: `{free} free nights to sell, worth {freeValue}.` plus
  one finding about the busiest night: `{weekday name of the full night} is full.` when a night has no free house,
  `Christmas Eve` for 24 Dec, `Christmas Day` for 25 Dec, else `Sat 26 Dec is full.`; if no night is full, nothing).
  - Column header row: `TAP A HOUSE`, `SLEEPS`, fourteen day columns (weekday in 12 px capitals over the date at
    15 px; tonight's column in ink, 24 and 25 Dec in 400 weight), `FREE`.
  - Ten rows, 28 px high, in **new** `twoWeeks.order` (by how many the house sleeps, then id: Casa del Forno,
    Casa del Pievano, La Rimessa | Casa delle Logge, La Canonica, Il Granaio | Il Frantoio, Palazzo del Podestà,
    Casale Valcalendra | Podere Calendrino); 7 px of air between groups. Each row: the house name as a button
    (Instrument Serif Italic 21 px), any decision marker that concerns the house but no night (decision 2 on Il
    Frantoio), the sleeps figure (16 px, quiet), the strip, the free count (straw 22 px; `none` in 16 px quiet).
  - The strip, fourteen equal cells: a **booked stay** is one cielo bar (16 px high, 2 px gap between stays) over
    its nights, built from **new** `twoWeeks.houses[].segments`; a stay whose guests **arrive today** has a 3 px ink
    left edge; a **free night** is a 15 px straw-outlined square with a pale straw fill (#ebe3d3); a **closed** night
    is grey hatching in a hairline box; a free night **blocked by the minimum stay** is the square crossed by one ink
    diagonal, with decision 4's marker between the blocked squares (on the phone above them); a **booked stay in a
    house out of order** is brick hatching with a brick border, 20 px high, decision 1's marker at its start and
    the words `No heating` (14 px, from **new** `segments[].problemShort`) when the bar is wide enough (from 1380 px);
    a 13 px brick line drops from it to the row below; the **suggested move** (decision 1's `details.alternative`
    and nights) is a dashed brick outline round those free squares in Casa del Pievano with a brick marker `1`.
    Tonight's column has a pale band (#e9e6dc) behind it. States differ by shape first (bar, square, hatching,
    cross, dashed outline) and colour second; nothing depends on colour alone.
  - Info: `Each row is a house, each column a night, tonight first. Houses that sleep the same number stand
    together, so the house that can take another’s guests is close by.` / `Free nights (availability) are valued at
    today’s prices. A crossed square is a free night the minimum stay keeps from selling (orphan night). A dark edge
    marks guests who arrive today.`
  - **House detail, in place.** Tapping a house name opens a panel directly under its row, across the whole book
    (rows below move down), between two 1 px ink rules: four columns `TODAY`, `NEXT TWO WEEKS`, `DECEMBER`, `GUESTS
    SAY`, each one or two 16 px sentences from **new** `houses[].detail {today, twoWeeks, month, guests}`, and a
    text button `Close` at the right. One house open at a time; opening another closes the first; `Esc` or `Close`
    closes it and puts focus back on the name. The name turns cielo while open. Casa del Forno, the example:
    `Closed. The boiler is broken: no heating, no hot water. The new part comes on Mon 21 Dec; guests again from Tue
    22 Dec.` / `No free nights. Guests arrive on Sat 19 Dec for three nights while the house is cold: see decision
    1.` / `19 nights sold, plan 16. Revenue EUR 5,100, plan EUR 4,200.` / `9.0 out of 10 from 29 reviews.` The other
    nine are in the reference, generated by the same patterns (9.1).

### 6.4 Below the first screen
A 64 px gap, then three blocks on columns 1 to 4, 5 to 8 and 9 to 12, each with a 1 px ink rule, a capital label,
an info button and a 22 px title that states the finding.
- **December against the plan** (`month`). Title: `Revenue is on plan; nights are five short.` (**new**
  `month.title`). Four bullet rows, each: label (16 px) and value (22 px) on one line, a track with a cielo bar for
  this December, a 2 px ink tick for the plan, a ring for last year at this date, then one 16 px quiet line. One
  scale for all four: per cent of plan, the plan tick at 70 per cent of the track width (the website row uses the
  35 per cent aim as its plan). The words `plan` and `last year` label the tick and the ring on the first row only.
  Rows and lines (**new** `month.compare[]`): `Revenue EUR 68,160` / `On plan. EUR 10,280 more than last year.`;
  `Nights sold 153` / `5 fewer than planned, 15 more than last year.`; `Average price per night EUR 445` / `EUR 13
  above plan, EUR 26 above last year.`; `Through our website 47%` / `Aim 35%, last year 31%.` Info: the bar, tick and
  ring; website share = direct share.
- **Months ahead** (`months`, future and current). Title: `Only January is behind where last year stood on this
  date.` (**new** `monthsAhead.title`). Four rows (December to March), each a month name (17 px) and two bars on one
  scale (0 to the largest value): cielo filled = booked now, ink outline = a year ago on this date, the value at the
  end of each bar (16 px). Decision 3's marker beside `January`. Key under it: `[filled] booked now  [outline] a year
  ago`. Info: definition (pace) and the plans of the months in words (`Plans: January 99 nights, February 63, March
  76.`). Data: **new** `monthsAhead.rows [{month, name, now, ago, plan, decision}]`.
- **Guests and repairs** (`guestScore`, `reviewsAnswered`, `repairs`). Straw numeral `8.9` + `out of 10`; sentence
  `From 185 reviews, 99% answered. La Canonica scores 9.4, Il Frantoio 8.5.` (**new** `guestScore.best`,
  `.worst`); then one line per open repair: house name in serif, then **new** `repairs.list[].short`: `Boiler
  broken. New part on Mon 21 Dec.`, `Upstairs radiators heat slowly.`, `Weak Wi-Fi in the top bedroom.`
- **The village tonight**, columns 1 to 8, 56 px below (the picture). Title: `Three houses are lit tonight. The two
  farmhouses are free.` (**new** `village.title`). An SVG plan 900 x 480: four soft contour lines (creta, 1 px) round
  an irregular wall (fill #ece9e0, stroke mattaione 1.4 px), lanes from the reception (creta 2 px, drawn under all
  houses), the reception as an ink dot with `RECEPTION` (12 px capitals), `INSIDE THE WALLS` and `BELOW THE WALLS`,
  dotted roads from the gate to the two farmhouses. Each house is a small house glyph at `houses[].map` (inside the
  walls X = 450 + (x − 50) × 9.5, Y = 70 + (y − 30) × 7.6; the farmhouses at fixed places left and right below
  the walls, not to scale, with `0.9 KM` and `1.3 KM` from `walk`). **Guests tonight**: straw glyph in a pale straw
  disc, name and `5 GUESTS` in ink. **Free**: paper glyph with ink outline, name only. **Closed**: brick-hatched
  glyph, `CLOSED` in brick. Names in Instrument Serif Italic 22 px with a paper halo; label sides from **new**
  `houses[].mapLabel` ('start' or 'end'). Told apart by fill, hatching and words, not colour alone; no key needed.
  The SVG has a `<desc>` listing the houses by state. Not interactive.
- **About**, columns 9 to 12, bottom-aligned beside the plan: `Borgo Montecalendro and its town are invented.
  Every figure here is made up for a work sample.` and links `How this was made` (about.html) and `The work sample`
  (../../index.html).
- **Footer**: `Made-up data, as of the morning of Thursday 17 December 2026.` and `A concept by Bettina Ballin`.

### 6.5 Type scale (px)

| Role | 1440 | 1280 x 720 | 390 |
|---|---|---|---|
| Property name (serif) | 40 | 34 | 32 |
| Headline h1 | 40, house names 44 | 34 | 28 |
| Large straw figures | 64 (`EUR` 20) | 56 | 56 |
| Unit after a figure | 22 | 22 | 22 |
| Block titles (book 24, lower blocks 22) | 24 / 22 | 24 / 22 | 24 / 22 |
| Lead sentences, decision text | 18 (decision 1: 20) | 18 | 18 |
| Body, details, info texts, cost lines | 16 | 16 | 16 |
| House names in the book | 21 | 21 | 21 |
| Day numbers, key | 15 | 15 | 14 (weekday hidden) |
| Marker numerals, `No heating` | 14 | 14 | 14 |
| Capital labels (letter-spacing .16 em) | 12 | 12 | 12 |
| Map names / map capitals (rendered) | 22 / 12 | about 20 / 11 | about 18 / 12.5 |

Hanken Grotesk 300 for text, 200 for the large figures, 400 for capitals and markers. Instrument Serif Italic only
for house names and the property name. Lining figures; tabular figures in the book and the months chart.

### 6.6 Colour and signs
Paper biancana #f3f1eb; ink calanco #20262a; creta #d5d3ca for rules, lanes, contours; mattaione #666c64 for quiet
text; **stoppia #a28148 means "to sell / good news to look at"**: large figures, free-night squares, free counts,
lit houses; **cielo #4f6b7c means booked**: stay bars, this year's bars, info focus and links; **muted brick #8a4a3c
means "act now"**, used only for: `Most urgent:`, decision 1's marker and deadline, the broken stay, the move
outline, Casa del Forno's closed glyph. Pale washes: #e9e6dc (tonight's column), #ebe3d3 (free squares), #ece9e0
(inside the walls). No shadows, no rounded cards, no gradients except the hatching patterns. The brand pair cielo and
stoppia fails the dataviz validator's chroma floor (muted on purpose) but passes the colour-blind and normal-vision
separation; every state is also a shape. Signs: the info button (circled i, 26 px target, screen-reader name `How
is this counted?`), round decision markers, the house glyph on the plan. No icon library, no emoji.

### 6.7 Phone (up to 760 px)
One column, in this order: masthead (name, then date, then the tag), headline, Tonight, **the four decisions**,
December so far, the book, December against the plan, months ahead, guests and repairs, the village, about,
footer. The book: each house is a name line (name, marker, free count) above its full-width strip; the sleeps column
and weekday names are hidden; the key wraps under the label. The plan is a second SVG cropped to the walls
(viewBox 186 14 528 470) with the farmhouses moved inside the frame and no `BELOW THE WALLS`; names at 24 px in the
SVG (about 18 px on screen). Tablet (761 to 1099 px): Tonight and December side by side, decisions under them across
the width, the book across the width, lower blocks one under the other.

### 6.8 Keyboard, focus, screen readers
- Tab order: info buttons and house buttons in reading order (Tonight info, December info, decisions info, book
  info, ten house names, lower info buttons, links). Focus ring 2 px cielo, 3 px offset.
- Info buttons: `aria-expanded`, `aria-controls` the text; the text opens in place under the label row, 2 px cielo
  rule at its left; a second press, `Esc` or opening another closes it. One info text per block.
- House buttons: `aria-expanded`, `aria-controls` the detail; accessible name `{name}: {guests|free|closed}
  tonight, {n} free nights in the next two weeks`. Strips, key and axis are `aria-hidden`; the detail carries the
  words.
- Headings: h1 the headline; h2 per block (the label or the title); landmarks `header`, `main`, `footer`.
- Reduced motion: no motion at all; otherwise only a 0.3 s fade-in of opened texts.

### 6.9 Printing, no JavaScript, no data
- Print: info buttons and `Close` hidden, the lower blocks start on a new page, colours kept (hatching prints).
- Without JavaScript or when `data/portfolio.json` does not load: the masthead with `MADE-UP DATA`, then one 18 px
  sentence in place of the headline: `The figures could not be loaded. Reload the page, or open it from the work
  sample.` No empty frames.

## 7. Acceptance

Measured with `tools/look/text-sizes.mjs` and captures at the end; the reference measured 2,727 visible characters,
2,204 px tall at 1440, 4,770 px at 390.
- At 1440 x 900, nothing opened: at most 3,000 visible characters; page at most about 2,200 px; the first screen
  shows the headline, Tonight, December, all four decisions and all ten rows of the book.
- At 1280 x 720: the headline, Tonight and decision 1 with its cost line are visible without scrolling.
- At 390 x 844: at most about 5,000 px tall; the headline and Tonight on the first screen, decision 1 right after.
- Type: sentences 16 px or more; nothing under 14 px except 12 px capital labels; no text under 14 px in markers.
- No horizontal scroll at 320, 390, 768, 1280, 1440.
- No figure is a link or a button; the only buttons are the info buttons, the house names and `Close`. No
  underlined figures.
- Plain words only on the screen; occupancy, ADR, RevPAR, pace, OTA, orphan, availability, direct share appear only
  in info texts, beside the plain word. No codes (H01, S0943, D1, T030) in visible text.
- Typographic apostrophes everywhere (a test scans everything `buildView` returns and the rendered markup); none
  of the banned words; British spelling; `EUR`.
- At most four kinds of chart: the book, bullet rows, paired bars, the plan.
- Five-second questions, asked of a person who has never seen the screen, after one look at the first screen:
  "What is this about?" (a hotel's morning: tonight, the month, free nights, decisions) and "What is the most urgent
  thing?" (Casa del Forno has no heating and guests arrive on Saturday). Both must be answered right.
- Each house: its row shows tonight (bar or square in the first column), its free nights and any marker; one tap
  shows today, next two weeks, December against plan and its score.
- Every figure on the screen agrees with `buildView` (the UI test renders from the real view and checks the
  headline figures of section 5).
- `node tools/publish/check.mjs` prints ok; no request outside the dashboard folder and the fonts.

## 8. Files

```
site/dashboard/index.html      the page shell: masthead, empty blocks, the no-data sentence; keeps
                               <meta name="robots" content="noindex">; fonts preloaded from ../home/fonts/
site/dashboard/about.html      "How this was made": the task, why "already operating", made up and the seeded
                               generator, how the figures are counted (link back), plain words and trade terms,
                               made with AI and the count of tests (the UI test checks the count), what a real
                               version would read; same masthead and type; no other figure typed in it
site/dashboard/js/about.js     adds month.sentence and view.glossary to about.html (the page reads whole without)
site/dashboard/css/style.css   tokens and @font-face from ../../home/fonts/; the whole screen (6.3 to 6.9)
site/dashboard/js/app.js       loads data/portfolio.json, buildView, puts render output into the blocks, wires the
                               info buttons, the house details, Esc, ?open=house and ?open=info (for captures);
                               sets --k on the plans so their words stay 12.5 px (capitals) and 17 px (names) or more
                               at any width; on failure says the no-data sentence and logs nothing. index.html shows
                               the same sentence (#fallback) when a script of the graph does not load (onerror)
site/dashboard/js/render.js    pure functions view -> markup, importable in node: masthead, headline, tonight,
                               month, decisions, book (with details), compare, monthsAhead, guests, village, about
site/dashboard/js/model.js     the model (section 9 changes)
tests/dashboard-ui.test.mjs    runs app.js and about.js against a stand-in page (the module graph loads in node;
                               with and without data); renders the whole screen from the real view: headline figures,
                               every number in the text is one the view holds, no digit in index.html's text or in
                               the scripts' strings outside markup, no codes, no straight apostrophes, no banned
                               words or trade terms outside info texts, buttons only where 7 allows and each named,
                               house button names, sections named, charts' marks aria-hidden with their words in
                               text, the plan's title and description, headings in order, the CSS type rule,
                               noindex and font paths, the marks of the book (Forno, Pievano, Granaio, Frantoio),
                               about.html's test count against the test files
```
To delete by hand (a safety check refused the removal twice, in the screen build and in the finish; nothing
loads them and the publish check passes): `site/dashboard/js/charts.js`, `disclose.js`, `icons.js`.
Print: two A4 landscape pages (the first screen, then the rest), the desktop layout at 72 per cent; the width
queries of the screen are `screen and`, so print never takes the phone or tablet layout. Touch screens: info
buttons, house names, Close and links reach 44 px through an invisible extension; straw text is never under 24 px. Replaced: the old contents of `app.js`, `render.js`,
`index.html`, `about.html`, `css/style.css` (construction screen). Charts live in `render.js` (they are small).

## 9. Changes to the model and the generator

All new strings follow the word rules; numbers only through `format`. Each new field gets a test.

### 9.1 New fields `buildView` returns
- `headline.month` (string): `{monthName} is {verdict} and {n}% {ahead of|behind} last year.` with `verdict` from
  `month.revenue.verdict` and `n` = |`month.revenue.vsLastYear`| rounded; if |n| < 1: `and level with last year`.
- `headline.urgent` (string): `Most urgent: ` + `decisions[0].headline`, or `Nothing needs a decision today.` The
  old `headline.sentence` is replaced by `headline.month + " " + headline.urgent` (at most 130 characters, tested).
- `decisions[].headline`: the fact without the question (`Casa del Forno has no heating, and guests arrive on
  Saturday.`); `.short`: one sentence of fact and one question, at most about 130 characters (the four texts in
  6.3); `.when`: `By tomorrow`, `By today`, `By Tue 22 Dec`, `2 days late`; `.ownerShort`: `General manager`,
  `Reservations, marketing`, `Reservations`, `Maintenance`; `.costShort`: `EUR 880 lost if they cancel.` (guests in
  a closed house), `Unanswered, it stays at the top of the reviews.` (review), `EUR 6,840 behind last year.` (month behind),
  `EUR 820 lost if nothing changes.` (blocked nights); `.pin`: where the marker sits: `{houseId, from, nights}`
  for D1 (the broken stay), `{houseId, from, nights, move: true}` for the target (Casa del Pievano 19 Dec, 3),
  `{houseId}` for D2, `{month: "2027-01"}` for D3, `{houseId, from, nights}` for D4. `.urgent` true when
  `daysLeft` <= 1 (filled marker).
- `today.short`: `{Nine} guests. {Six} houses are free, {one} is closed.` (numbers up to ten in words, `Nobody
  tonight.` with no guests, the closed part dropped when none is closed, `houses` singular for one).
- `month.revenue.verdict` (`on plan` within ±1 per cent of the plan revenue, else `ahead of plan` / `behind plan`)
  and `month.revenue.sayShort`: `On plan, and EUR 10,280 more than a year ago.` (difference as money, `more`/`less`).
- `month.title`: `Revenue is {verdict}; nights are {n} short.` (or `{n} over`, or `on plan` within ±1 night).
- `month.compare[]`: four `{label, valueText, ratioPlan, ratioLastYear, say}` in the order revenue, nights sold,
  average price per night, through our website (the last with `aim` in place of plan); `say` as in 6.4: `On plan.
  EUR 10,280 more than last year.`, `5 fewer than planned, 15 more than last year.`, `EUR 13 above plan, EUR 26
  above last year.`, `Aim 35%, last year 31%.` A bare `0%` is never printed (fault 3).
- `twoWeeks.title` (6.3), `twoWeeks.order` (house ids by sleeps then id), `twoWeeks.groups` (`[{sleeps, houseIds}]`),
  and per house `twoWeeks.houses[].segments [{kind: "stay"|"free"|"closed", from (index 0 to 13), nights, stayId?,
  arrivesToday?, problem?, problemShort?, blocked?}]`, a stay cut at the window's edges, `problem` true for every
  night of a stay inside an out-of-order period (the whole of S0943), `problemShort` `No heating` from the ticket.
- `monthsAhead.rows [{month, name, now, ago, plan, decision}]` from the current month to three months ahead, and
  `monthsAhead.title`: `Only {January} is behind where last year stood on this date.` / `{January and February} are
  behind ...` / `Every month ahead is level with or ahead of last year on this date.`
- `guestScore.best`, `guestScore.worst`: `{houseId, house, text}` (highest and lowest house score).
- `repairs.list[].short`: `{What, shortened}.` plus, when `fixDue` is set, ` New part on {Mon 21 Dec}.`; the
  shortened wording comes from a new `short` field in the ticket record (`Boiler broken`, `Upstairs radiators heat
  slowly`, `Weak Wi-Fi in the top bedroom`), written by the generator.
- `houses[].detail {today, twoWeeks, month, guests}` (one or two sentences each, the patterns of the reference):
  today: closed `Closed. {reason as a sentence}. The new part comes on {fixDue}; guests again from {backInSale}.`,
  arrival `{n} guests arrive today for {nights in words} nights.`, change-over `{n} guests left this morning; {m}
  arrive today for {k} nights.`, free `Free tonight.` plus `The next guests arrive on {date}.` or `{n} guests arrive
  tomorrow for {k} nights.`, plus an open repair without closure `{What}, reported {date}.`; twoWeeks: `{n} free
  nights, worth {value}.` / `No free nights.` plus decision sentences ending `see decision {rank}.`; month: `{n}
  nights sold, plan {p}.` (or `as planned`) ` Revenue {r}, plan {rp}.`; guests: `{score} out of 10 from {count}
  reviews.` plus `, the highest` / `, the lowest` and an unanswered low review `A guest scored {s} on {date}: see
  decision {rank}.`
- `houses[].mapLabel` ('start' | 'end'), `houses[].mapGuests` (`5 guests`, `closed`, or null), and `village.title`:
  `{Three} houses are lit tonight.` plus `The two farmhouses are free.` when both houses outside the walls are free
  (else names them), and `meta.reception.mapLabel`.

- **Added while building the screen (17 Dec 2026, screen builder):** `decisions[].pin` is an **array** for every
  decision (D1 holds two: the broken stay and `{…, move: true}` for the target), each `{houseId, from (date), index (0
  to 13), nights}` or `{houseId}` or `{month}`; the problem words come from the ticket's new `effect` field
  (`problemShort` = `No heating`, headline `has no heating`); `decisions[].details.nights` (the nights to move);
  `twoWeeks.heading` (`Next two weeks, 17 to 30 December`), `twoWeeks.titleStrong` (the straw part of the title),
  `twoWeeks.nights[].named` (24, 25 and 31 Dec), segments also carry `startsBefore` and `guests`; `houses[].buttonLabel`
  (the accessible name of 6.8), `houses[].walkText` (`0.9 km`), `houses[].ranks`; `repairs.list[].reported` (`{short},
  reported {date}.`, used in the house detail); `guestScore.say`, `.scaleText`; `monthsAhead.rows[].nowText`, `.agoText`
  and `monthsAhead.plans` (`Plans: January 99 nights, February 63, March 76.`); `meta.note` (the about text),
  `meta.asOfText` (the footer); `info` and `labels` (see section 5); `RULES.onPlan` 0.01 and `RULES.urgentDays` 1.
  The review topic of the shaped Il Frantoio review is `the heating` (so `scored Il Frantoio 5 out of 10 for the heating`; section 11). The house
  detail of a closed house reads `Closed. {ticket what}. The new part comes on …; guests again from …` (the ticket's
  own words, not the reference's `The boiler is broken: …`). `houses[].line` begins with the house name.

### 9.2 Sentences whose wording changes
- `headline.sentence`: from `Most urgent, tomorrow: Casa del Forno is out of order (boiler broken, ...) ...?` (about
  190 characters) to `headline.month + " " + headline.urgent` (fault 8).
- `today.arrivals[].text`: `2 guests arrive today` in place of `Guests arrive today, 2 guests` (fault 4); the
  same in `houses[].today.text` (`2 guests arrive today`; change-over `4 guests leave and 5 arrive today`).
- `repairs.list[].sentence`: `Boiler broken, no heating or hot water, reported Tue 15 Dec. New part on Mon 21 Dec;
  guests again from Tue 22 Dec.` in place of `..., closed until Sun 20 Dec.` (fault 5).
- `twoWeeks.sentence`: `45 free nights in the next two weeks, worth EUR 16,770 at today’s prices. ...` with a
  typographic apostrophe; the same for every `today’s`, `month’s` in the model and the generator (fault 2).
- `month.sentence`: drops the `46 free nights still to sell` clause (fault 1); it reads `December has 153 nights
  sold: 15 more than last year at this date, five short of the plan. 47% of the revenue came through our website,
  against an aim of 35%.` It is used only in about.html and the info text.

### 9.3 The known faults, decided
1. **Two free-night counts (46 and 45).** The screen shows only the fourteen nights (45). `month.freeNightsLeft`
   stays in the model, is not printed and leaves `month.sentence`.
2. **Straight apostrophes.** All model and generator strings use ’; `tests/dashboard-model.test.mjs` walks the whole
   `buildView` output and fails on `'`; the UI test does the same on the rendered markup.
3. **`0%` against plan.** `vsPlan.text` keeps its value for the info text, but the screen never prints a percentage
   against plan: it prints `month.revenue.verdict` (`on plan` within ±1 per cent) or the amount.
4. **"Guests arrive today, 2 guests".** Now `2 guests arrive today` (9.2).
5. **Casa del Forno's repair dates.** Rule in the generator: a ticket with a part on order carries `fixDue` (21
   Dec); `outOfOrder.backInSale` = `fixDue` + 1 day (22 Dec). The guests' three nights (19, 20, 21) are all in the cold
   house; the house is sold again from Tue 22 Dec, when the next stay (S0948) already arrives. The note becomes `The
   replacement part arrives on Monday 21 December; the house takes guests again from Tuesday 22 December.` No figure
   on the screen changes (the 21st was booked, so the two-week counts stay 93, 45, 2). Tests: the broken stay's every
   night has `problem`; the repair sentence names the part day and the first sellable day.
6. **Website share 47% against 31% last year and an aim of 35%.** Kept. December is mostly Christmas guests who
   came before and book on our website; the screen shows it below the first screen with its aim and last year, and
   it is the one figure that is plainly good news. If the coordinator wants it nearer 40%, the rule to change is
   the channel weights of the festive season in `make.mjs` (move website stays of new guests to booking platforms),
   never the JSON; then commission and the December channel figures in sections 5 and 6 change with it.
7. **No test of `month.website.lastYear`.** Add one: it equals website revenue / revenue of December 2025 as booked
   on 17 Dec 2025 (31%), computed independently in the test from the stays.
8. **Headline too long.** Replaced (9.2); a test keeps it at 130 characters or fewer.

## 10. Changes after the checks (18 Dec 2026)

A cold reader and an engineer checked the built screen. Where this section and sections 6 to 9 disagree, this section holds.

### 10.1 The screen
- **One December.** The lower block "December against the plan" (four bullet rows) is gone; the first-screen block keeps the big
  revenue figure and the verdict, and under it three lines from the new `month.lines`: `153 nights sold, five short of plan.`,
  `EUR 445 a night on average, EUR 13 above plan.`, `47% of revenue through our website, aim 35%.` The plan figures (158 nights,
  EUR 432, EUR 68,300) and the nights already spent (51 of 153) are in the block's info text. `month.compare` and `month.title`
  stay in the model, unprinted.
- **Label.** `labels.monthSoFar` is `December, as booked this morning`: the figures hold nights spent and nights to come.
- **Tonight** gains one quiet line for housekeeping, `today.tomorrow.text`: `Tomorrow, guests arrive at La Canonica.`
  (guests who leave tomorrow are named first when there are any).
- **The book.** No sleeps column (the groups still stand apart; the info text explains them). Header `OPEN A HOUSE`; a hairline
  appears under a house name on hover and focus; long names end in an ellipsis inside their column, the full name in the button's
  label. The key has five entries: booked, arrives today (a dark left edge), free night, minimum stay blocks it (a square crossed
  both ways), closed (hatched). At 1380 px and over it sits in the label row; below that, under the rows. Under 900 px the
  weekdays are one letter. The stay at risk is a booked bar with a brick outline, the marker 1 and `No heating` on it (no hatch:
  hatching means closed). The dashed brick box of the move carries no marker when the broken stay is in the row just above
  (class `linked`): the brick line from marker 1 leads into it and a marker would cover a free night.
- **House detail.** First line: the house name in the serif at 36 px, its guest score and its free nights as straw figures, Close
  on the right; then Today, Next two weeks, December, Guests say. A free house's Today gives tonight's price
  (`Free tonight, at EUR 190.`).
- **Below the first screen**, desktop: columns 1 to 8 the village plan (now with an info button) and under it the note and the
  two links; columns 9 to 12 `The next three months` and `Guests and repairs`. Tablet: the plan full width, the two blocks side by
  side, the note. Phone: plan, months, guests, note.
- **The next three months** (`labels.monthsAhead`, `monthsAhead.next`): January to March only, December is the first-screen
  block. Booked now against a year ago on this date, on one scale; no plan line (section 11: the plans are far off this early and
  are said in the info box). Key: booked now, a year ago on this date. The title is counted over these months.
- **The plan of the village**: the contour lines fade out towards the edge of the drawing (an SVG mask), no hard cut.
- **Rules**: every block rule is the creta hairline; ink only under the masthead and above the decisions.
- **Info buttons** are named after their block (`Tonight: How is this counted?`).
- **No data / no script**: `The figures could not be loaded.` or `This page needs JavaScript to count the figures.`, each with the
  links `How this was made` and `The work sample`. No advice to reload.
- **No decisions**: the decisions block takes only the first row and the book runs the full width (class `calm`).
- **Phone**: the first-screen blocks stretch to the full width at every width up to 760 px; house names in the headline and in
  Arrive and Leave may wrap.

### 10.2 Model and generator
- `month.lines` (above); `labels.monthSoFar` and `labels.monthsAhead`; `monthsAhead.next` and `rows[].planText`;
  `today.tomorrow {leave, arrive, text}`; `info.village`; `info.month` gains the nights spent and to come, the month's plan and
  the website aim and last year.
- Decision 2: `Reply today?` and `Unanswered, it stays at the top of the reviews.`
- `meta.about` in make.mjs: `eight houses in the lanes ... and two farmhouses below its walls, ten in all`.

### 10.3 Tests added
The drawing is checked against the view: every night of every strip is drawn in its state (booked, at risk, free, blocked,
closed); the arrivals' dark edge; the plan lights exactly the houses with guests and hatches exactly the closed one, and keeps the
order of map x and y; Arrive and Leave list today's arrivals and departures; December's figures are printed once and the months
chart starts after this month; straw text is 24 px or more and the other text colours reach 4.5:1 on paper; each info button
has its own name; the failure states link on.

## 11. Last polish (18 December 2026)

After a cold reader's review (three majors, eight minors). What changed on the screen and in the model:

- **The book's key is always above the rows.** At 1380 px and over it sits in the label row; below that it stands between the
  title sentence and the day header (class `key mid`), at every width down to 320 px. The flag `No heating` stays on the
  broken stay at every width from 761 px (it was hidden under 1380 px). On a phone the strip is too narrow for words: the flag
  stands beside the house name (class `nf`, brick 14 px).
- **The proposed move says what it is**: `MOVE HERE?` in brick 12 px capitals on the dashed box's top edge, right of the brick
  line from marker 1; the row taking the guests stands 6 px apart to give it room. On a phone `Move here?` beside the name.
- **Groups named**: each group of houses opens with a quiet capital line `SLEEPS 2`, `SLEEPS 4`, `SLEEPS 6`, `SLEEPS 8`
  (`twoWeeks.groups`). Rows are 25 px high (were 28) and the headline's padding is smaller, so the first screen at 1440 x 900
  still ends with the last house at 898 px.
- **Phone weekdays**: one-letter weekdays above the dates on phones too.
- **Months ahead** without the plan line (see 6); the scale is the larger of booked now and a year ago.
- **December block**: a fourth line, `month.lines[3]`, from the new `fullLine(now, plan)`: `Half full, as planned.` (within two
  points of the plan is "as planned"; a half is said in words; otherwise `62% full, plan 70%.`). `info.month` gains how full
  against plan, the revenue by channel (our website 47%, phone and e-mail 19%, booking platforms 32%, tour operators 2%),
  booked with us 66%, and the commission (`Booking platforms (OTA) and tour operators take a commission: EUR 4,230 so far.`).
- **Decision 2** (model): `A guest scored {house} {score} out of 10 for {topic}. Nobody has answered. Reply today?`; the shaped
  review's topic in make.mjs is `the heating`. Decisions info: `The numbers also sit on the chart of the next two weeks.`
- **Info box labels** on narrow phones: the label wraps and the info button stays beside it.
- **Village plan on the phone**: a free house left of reception with no line under its name has its name on the right
  (Casa del Pievano); the line under a name (guests, CLOSED) lines up with the house's own outer edge, so Casa delle Logge's
  `2 GUESTS` stays inside the wall and Il Granaio's stays on the screen.
- **The made-up note and its two links** run under both lower columns, above the footer, at every width.
- **About page**: the glossary holds only terms the info boxes use (RevPAR and lead time removed); the trade term in ink, its
  definition in grey, both 16 px.
- Tests added: model (fullLine, the fourth line, channels and commission in the info, glossary terms in use, decision 2 words)
  and screen (key above the rows, flags in words, group lines, phone weekdays, months chart on one scale with the plans in its
  info, the note outside the columns, the glossary). 112 tests in all, 65 of them for the dashboard.

## 12. Italian (18 December 2026)

The same screen and the same about page in Italian, for readers whose first language is Italian. Every figure is the
English one; only the words change, written the way an Italian hotel manager writes them, not word for word.

**Pages.** `site/dashboard/it.html` and `about-it.html`: `<html lang="it">`, title `Stamattina a Borgo Montecalendro`,
description, fallback and no-script sentences in Italian (`Non è stato possibile caricare le cifre.`, `Questa pagina usa
JavaScript per calcolare le cifre.`), the ways on `Come è stato fatto` (about-it.html) and `La prova pratica`
(../../index.html), tag `Dati inventati`, footer `Un progetto di Bettina Ballin`. All four pages carry
`<link rel="alternate" hreflang="en|it">` and a language switch EN IT in the masthead, marked up as on the home page
(`nav.lang`, links with `hreflang`, `lang`, `aria-label` English / Italiano, `aria-current` on the page you are on;
`aria-label` Language / Lingua). On the screens `renderMasthead` draws the switch, so it stays after the script runs.

**Model.** `buildView(data, "it")` returns the English view passed through `italianView` (`js/model-it.js`): a copy with the
same shape and every value (numbers, booleans, nulls, ids, dates, states, order) identical, and every text written again in
Italian. New fields: `meta.lang` ("it") and `serifNames` (house names with and without their article, so `al Granaio` sets
`Granaio` in the serif). `buildView(data)` is unchanged: its fields, its JSON and `renderMain` of it are byte for byte
what they were (checked against a saved reference); its one new field is the `it` object inside the copy of the repair
record in `today.byHouse` (the generator's, see below). Codes stay codes (`unit`, `kind`, `key`, `against`, `setting`,
`mapLabel`, `from`), and so do the trade terms, which are international and stand in brackets after the plain Italian word:
`Occupazione (occupancy)`, `Ricavo medio per notte (ADR)`, `Un anno fa (pace)`, `Portali di prenotazione (OTA)`.
- Forms: `16.770 €`, `8,9 su 10`, `47%`, `0,9 km`, `giovedì 17 dicembre 2026`, `gio 17 dic`, deadlines `oggi`, `domani`,
  `mar 22 dic`, `in ritardo di 2 giorni`; weekday heads `lun mar mer gio ven sab dom` (capitals by the CSS, one letter under
  900 px). Small counts in words with their gender (`una notte`, `un ospite`, `tre notti`).
- Grammar: houses named `Casa …` or `La …` are feminine, the others masculine (`Il Granaio è libero`, `Casa del Pievano, che è
  libera`); a preposition meets the article of a name (`al Frantoio`, `agli ospiti di Casa del Forno`).
- Words: `plan` is `il previsto` / `la previsione` (`In linea con il previsto`), the headline `Dicembre è in linea con il
  previsto e supera del 18% l’anno scorso. Urgente: Casa del Forno è senza riscaldamento e sabato arrivano ospiti.`, the book
  heading `Due settimane, dal 17 al 30 dicembre`, the cold stay's bar `Al freddo`, the dashed box `SPOSTARLI QUI?`.

**Records.** The generator writes an `it` object beside every free text that can reach the screen: `meta.it` (madeUp,
about, disclaimer, money, reception), `channels[].it.label`, `closures[].it.reason`, `seasonInfo[].it.label`,
`tickets[].it` (what, short, effect, flag: the two words on the stay's bar, note), `reviews[].it` (topic, and the note of
the shaped review). English fields and every figure unchanged (the random draws are the same).

**Screen.** `render.js` takes every fixed word from `WORDS.en` / `WORDS.it` by the view's language (`wordsOf(v)`), the
language switch from `langSwitch`; `app.js` and `about.js` read `<html lang>`. One style rule for Italian:
`:lang(it) .moves li` gives the capital labels ARRIVI / PARTENZE a wider column (5.6 em).

**Fit (checked).** At 1440 x 900 the last house row ends at 898 px, as in English; at 1280 x 720 the headline, Stanotte and
the whole first decision are visible; no sideways scroll at 1440, 1280, 768, 390, 320; the key stays on one line in the label
row at 1440; `Al freddo` fits its three-night bar from 761 px up; `SPOSTARLI QUI?` stays inside the strip; the plan shows the
same overlaps as the English one (none at desktop and phone width beyond the glyph boxes the English plan has).

**Tests.** `tests/dashboard-it.test.mjs` (8): every value of the Italian view equals the English one (both walked); Italian
forms of numbers and dates; no English word on the Italian screen with every house and info text opened (proper names, Wi-Fi,
e-mail, tour operator and the bracketed trade terms excepted); the wording rules on the Italian text; articles and gender;
the same drawing (strips, plan marks, element for element); the four pages (lang, noindex, fonts, links, the switch,
alternates); app.js and about.js in Italian. The about pages' test count (both pages) counts this file too.
