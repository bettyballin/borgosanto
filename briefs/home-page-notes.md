# Home page, direction A (Sopra le Crete): notes

Files: site/home/index.html, it.html, brand.html, css/style.css, js/main.js, js/motion.js. Screenshots: shots/home/.

## Decisions
- Kept from mockups/a-crete: the first screen, type, palette, header, chooser and footer. The section ids from §3
  are used in both languages, so the nav and the language switch land on the same section.
- One 12-column grid, with axes at columns 1, 5 and 9 on desktop and 1 and 7 on tablet. Pairs of prints, the ledger,
  the diptych and the distances align to it through subgrid.
- Prints come in three sizes (band, major, minor) with one caption pattern: name in ink, one sentence, then the
  photographer on a new line, or on the column-9 axis under a full-width print.
- Phone: minor prints at 75% width against the major one; names in two columns; reserve as three large words, stacked.
- Twelve pictures, none twice. The twelfth, the aerial of Chiusure, gives Getting here a picture of the place.
  Every alt is a full sentence; the houses are named as houses ("In Patrizia", "Nella casa Patrizia").
- Stoppia is #A28148, not #B8975A: 3.2:1 on Biancana, used only for the three large figures.
- Italian: "voi" throughout, "Fuori porta" for "Out on the land", capacity as "N ospiti".
- Brand notes (cut on 17 December to the half page the task asks for: at most 300 words with hex values and labels counted, in the task's order, with print rules for one sheet of A4; what follows describes the longer first version): "not graded like a hotel" because BRIEF §4 bans
  "stars"; pictures "stand alone" with "a credit", as prints are paired and ten of twelve credits read Borgo Santo.

## Motion (briefs/home-motion.md; the reasons in its section 8)
- Large and slow like the current site's film and panels, made of photographs: a five-photograph film that settles
  into the page on scroll, titles rising from a mask, prints wiping up, the pool and the abbey edge to edge, a Pause
  button; still with reduced motion, without JavaScript and in print. Left out: 3.9, as the header does not stick.
- Film: the Crete, the pool from the air, a lane, dough, the abbey; each caption names only what every crop shows.
- Review: a hold lets a dissolve finish, panel pictures wait enlarged, panels fill tall screens, sources fit (§8).

## Last check, 16 December 2026: tools/shot.mjs --strict --full, five sizes, with and without reduced motion
- No faults. EN first load: 605 KB at 1440 and 342 KB at 390 (576 and 312 before motion); IT 591 and 328 KB.
- Brand notes 128 KB. A full visit at 1440, the film once through: about 3.1 MB (2.0 MB before); phone 2.8 MB.
- Links (curl HEAD): 43 to borgosanto.com and the Google Maps link: 200, no redirects (nonsense paths answer 404);
  all 95 image variants: 200. Booking engine: 403 to curl, probably bot filtering; it needs one click-test.

## Open points
- Fonts: Hanken Grotesk and Instrument Serif from site/home/fonts/ (SIL OFL, licences beside them), not Google Fonts.
- The page counts Osteria Il Pozzo and La Bottega di Licia as the two restaurants, as the mock-up did.
- The figures and The houses both give 30 to 120 m² and two to five guests, as their briefs ask; one could vary.
- The Italian needs one read by a native speaker, the link formula "Di più su …" above all.
- What Borgo Santo would need to supply (no longer in the brand notes): photographs of every house; the CIN; which
  two places count as the two restaurants; confirmation of the house count; a lighter web cut of the film.
