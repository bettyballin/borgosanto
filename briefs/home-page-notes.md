# Home page, direction A (Sopra le Crete): notes

Files: site/home/index.html, it.html, brand.html, css/style.css, js/main.js. Screenshots and reports: shots/home/.

## Decisions
- Kept from mockups/a-crete: the first screen, type, palette, header, chooser and footer. The section ids from §3
  are used in both languages, so the nav and the language switch land on the same section.
- One 12-column grid, with axes at columns 1, 5 and 9 on desktop and 1 and 7 on tablet. Pairs of prints, the ledger,
  the diptych and the distances align to it through subgrid.
- Prints come in three sizes (band, major, minor) with one caption pattern: name in ink, one sentence, then the
  photographer on a new line, or on the column-9 axis under a full-width print.
- Phone: minor prints at 75% width, set against the major one; the twelve names in two columns; reserve as three
  large words, stacked.
- Twelve pictures, none twice. The twelfth, the aerial of Chiusure, gives Getting here a picture of the place.
  Every alt is a full sentence; the houses are named as houses ("In Patrizia", "Nella casa Patrizia").
- Stoppia is #A28148, not #B8975A: 3.2:1 on Biancana, used only for the three large figures.
- Italian: "voi" throughout, "Fuori porta" for "Out on the land", capacity as "N ospiti".
- Brand notes (about 470 words, hex values and labels counted): "not graded like a hotel" because BRIEF §4 bans
  "stars"; pictures "stand alone" with "a credit", as prints are paired and ten of twelve credits read Borgo Santo.

## Last check: tools/shot.mjs, review round 3 of 3, "no faults found" on all three pages
- EN first load: 575 KB at 1440, 312 KB at 768, 311 KB at 390, 202 KB at 320. IT: 562 KB at 1440, 297 KB at 390.
- Brand notes: 117 KB. Whole EN page at 1440: about 2.1 MB, of which 1.94 MB images (HEAD Content-Length).

## Links (curl HEAD)
- 43 links to borgosanto.com (the root, 21 EN and 21 IT pages, among them all 12 + 12 house pages) and the Google
  Maps link: 200, no redirects. Nonsense paths answer 404, so the 200s are real. All 72 image variants: 200.
- Booking engine, EN and IT: 403 to curl (HEAD and GET), probably bot filtering. Kept exactly as BRIEF §1.4 gives
  it; it needs one click-test in a browser.

## Open points
- site/home/fonts/ existed before this run (woff2 files and OFL texts). Left untouched and unused: the pages still
  link Google Fonts, as §2 asks. As it stands, the folder would go online with site/.
- The page counts Osteria Il Pozzo and La Bottega di Licia as the two restaurants, as the mock-up did.
- The figures and The houses both give 30 to 120 m² and two to five guests, as their briefs ask; one could vary.
- The Italian needs one read by a native speaker, the link formula "Di più su …" above all.

## What Borgo Santo would need to supply
- Photographs of every house; the CIN; which two places count as the two restaurants; confirmation of the house count.
