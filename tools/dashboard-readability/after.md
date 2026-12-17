# Dashboard readability: after (build-lower, brought up to date by repair)

Measured with `BASE=http://localhost:8130 node tools/look/text-sizes.mjs <desktop|mobile> /site/dashboard/index.html [open]`.
"Before" = before-*.json in this folder (the frozen screen, cuts/dashboard-0).

| | Before | After | Target |
|---|---|---|---|
| 1440: page height | 7,339 px | 4,334 px | ≤ 7,339 |
| 1440: characters visible without opening anything | 25,523 | 6,949 (27 %) | ≤ 12,761 |
| 1440: words visible | 4,780 | 1,533 | |
| 1440: characters under 14 px | 23,579 | 506, all 13 px labels in capitals | only capitals |
| 1440: smallest visible size | 11.5 px | 13 px (capitals), 14 px otherwise | ≥ 13 |
| 1440: overflowX | 0 | 0 | 0 |
| 390: page height | 17,302 px | 9,204 px (53 %) | clearly shorter |
| 390: characters visible | 25,507 | 6,933 | |
| 390: characters under 14 px | 23,573 | 506, all 13 px capitals | |
| 1440, everything opened: characters | 28,431 | 26,936 | see below |
| 1440, everything opened: height | 7,969 | 12,918 | |
| 390, everything opened: characters | 28,415 | 26,920 | |
| Buttons / details / popovers / svg / table rows | 312 / 4 / 0 / 95 / 138 | 362 / 18 / 50 / 407 / 138 | |

Opened, the visible count is about 1,600 characters lower than before because recurring words became symbols
(Red 33 times, Amber 13, No alert 6, the gate and item states about 100 times, "statutory", "with the authority",
"with us", "Constr.", "Comm."). Each of those words is still in the page as the symbol's visually hidden name
(read out and copied); the tool counts only text wider than 1 px. The 13 px text is the capitals of labels and
table heads only.

## Nothing is lost (checked by build-lower)

Every text node of the frozen screen with everything opened (1,467 nodes) was searched in the new screen with
everything opened (dropdowns, info boxes, the key, hidden symbol words, data-tip). Not found word for word, and why:
- Reworded by the upper builder (same facts): ", forecast ready only on", "over its budget.", "of them on buildings
  with no decision request yet", "Time: + later, − earlier." (now the key's later and earlier arrows), road hint
  "the word rates" (now "the sign rates"), column heads "Progress against plan" and "Forecast cost against budget".
- Moved one tap away into the building detail: use and keys per building ("Second hotel · 14 keys", in the detail's
  head), "waiting on ..." (detail, Facts), "69%" and the other contingency-left shares with their evidence (detail,
  money list), "3 alerts" (detail head; the table shows the sign and the count).
- Symbols in place of words, the word kept as the symbol's name: "of 105" (now "of [statutory term] 105"),
  "of a statutory 105:", "with the authority,", "with us; opinion awaited for" (permit line: elapsed of [term] n ·
  [authority] n d · [us] n d · opinion awaited n days), "Constr." and "Comm." (construction and commercial signs).
- Split or recased, same words: "Each building against its own budget and contingency, which sit on the line:" (info
  box) and "... of contingency free." (open line); the closure line (dates open; "Upgrade works; planned on
  16 Nov 2026." in its info box); "needed for G1" (now "Needed for G1." in the order's info box).
- Replaced as the direction asked: "Hover a cell for owner and date." became "Press a code for what it means, a row
  for owners and dates." (nothing depends on hover).
No sentence or figure needed to be put back.

## Behaviour checked in headless Chrome (1440 and 390)
- A matrix code head (G1) opened by Enter shows "G1 End of works declared (fine lavori)" inside the viewport,
  aria-expanded true; Escape closes it and returns the focus to the button.
- In the building detail an info box (constraint L) opens; Escape closes the box and not the dialog; the key opens
  inside the dialog.
- Print (print media plus beforeprint): 0 closed details, every info box shown in place (code heads print their code;
  their meanings print once in "What the codes mean"), the key printed at the end.
- No console errors.

Tests: `node --test tests/dashboard-data.test.mjs tests/dashboard-model.test.mjs tests/dashboard-ui.test.mjs`:
51 pass, 0 fail (one test added: the foot's reference is five closed dropdowns that keep every rule basis and
assumption; every matrix cell carries its state symbol; every code head opens its meaning).

## Repair round (after the reader and robustness checks)
Measured again after the repairs (figures in the table above). Every blocker and major of the two checks was
verified and corrected; see briefs/dashboard-readability.md, section 9.
- Restored: the statutory term of permits without a running clock (P-02 90 days, P-06 105 days) in the building
  detail; a test now guards it. The text check of the checker found nothing else missing.
- Width checks in headless Chrome (scrollWidth against clientWidth of every .scroll): the Buildings table fits at
  1440, 1366 and 1280 (before the repair 1435/1385 after the head words, 1382/1232 at 1280 in the check); the matrix
  fits 1280. Revenue at risk fits 390. Still wider than its box, as in the frozen screen: Long-lead orders (568 in 504
  at 1280), the Road table and Money per building inside their closed dropdowns at 1280 and 1366 (Money fitted
  before at 1280; its 16 px cells are wider now). They scroll sideways inside their dropdown.
- Print (A4 landscape, emulated at 1045 px): no table clipped; "What the codes mean" prints with its title.
- Behaviour: an open info box closes when its button scrolls out of view (desktop and phone) and when the focus moves
  past it; Escape after an evidence opened from inside "About: Sellable keys" returns the focus to that info button;
  detail alert signs are red and amber; nothing visible under 14 px that is not in capitals; no console error.
- 52 tests pass (dashboard data, model, UI).
