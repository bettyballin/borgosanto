# Brief: the full home page in direction A, and the brand notes

Working material. Nothing in `briefs/` is ever published. Bettina chose direction A, "Sopra le Crete", on
14 December 2026. This brief turns the mock-up into the full home page that Borgo Santo asked for, in English and
Italian, plus the half page on brand choices.

**Binding as before:** `mockups/BRIEF.md` sections 3 (technical rules), 4 (copy rules), 5 (facts), 6 (pictures and
wordmark) and 7 A (the direction). Where this brief says more, this brief wins.

**Starting point:** `mockups/a-crete/` (index.html, it.html, css/style.css, js/main.js). Copy what is good into
`site/home/` and extend it. Do not change anything in `mockups/`.

## 1. Files

```
site/home/index.html     the home page, English (British spelling)
site/home/it.html        the home page, Italian
site/home/brand.html     the brand notes, English only
site/home/css/style.css  one stylesheet for all three
site/home/js/main.js     optional, progressive enhancement only, under 80 lines
shots/home/              screenshots and reports (outside site/, never published)
briefs/home-page-notes.md  notes for Bettina: decisions, open points, what Borgo Santo must supply (40 lines at most)
```

`site/` is the folder that goes online: nothing else goes into it (no notes, no screenshots, no briefs).

## 2. Changes to the mock-up's frame

- **Navigation:** The Houses · The Table · Chiusure · The Land · Getting here (IT: Le Case · La Tavola · Chiusure ·
  La Terra · Come arrivare), each linking to its section on this page. "Journal" goes: there is no journal to show,
  and nothing may be invented.
- **Concept bar:** add a link "Brand notes" (IT: "Note sul marchio") to `brand.html`.
- **Fonts:** keep the Google Fonts link of the mock-up for now, in one place in the head, and keep the family names
  (`Hanken Grotesk`, `Instrument Serif`) unchanged. The fonts will be hosted with the site later; that switch is not
  your task.
- **Accessibility link** in the footer goes to a short section at the end of the page (id `accessibility`):
  "Before you book, ask us about steps, doorways and bathrooms in the house you have in mind: we will tell you
  exactly." with the e-mail and the telephone (IT in the same sense, "voi"). No claims about the houses themselves.

## 3. The page, in order

Every section is set like the mock-up: paper, ink, thin rules, one picture at a time mounted like a print with a
caption and a credit, labels in small capitals, nothing centred, no cards, no icons, no text on pictures. The
rhythm alternates wide prints and text columns so that a long page still breathes. Section ids in brackets.

1. **Hero** (as the mock-up).
2. **In three figures** (as the mock-up).
3. **The houses** (`the-houses`). A heading and two or three sentences: twelve houses in the lanes, each with a
   name, from 30 to 120 m², for two to five guests, every one with a full kitchen, Wi-Fi and air conditioning.
   One large print of `top/1920-PatriziaP_DSC4846.jpg` (Patrizia) and one smaller print of
   `top/1920-Caterina-_DSC4353.jpg` (Caterina), each captioned with the house's name and one true detail from the
   table in BRIEF section 5. Then the twelve names as a quiet list in the text face, in two or three columns, each
   with "sleeps N" and linking to that house's page on the current site. A link "See the twelve houses" to the
   current site's houses page. Do not copy direction B's large italic index.
4. **The pool** (`the-pool`), short: one print of `top/1920-Piscina_DSC4967.jpg` and one sentence from the facts
   (an infinity pool among olive trees and lavender, facing the badlands, for guests only).
5. **The table** (`the-table`). Osteria Il Pozzo, La Bottega di Licia and the bar, two sentences each, only from the
   facts, with links to their pages on the current site (the Osteria link is also where a table is reserved). One
   print of `top/1920-Osteria4.jpg` and one of `top/1920-Bar_DSC5117.jpg`. Then the house label, exactly as the
   facts give it (Amant: organic extra-virgin olive oil, and wines that Amant selects and bottles, a Brunello di
   Montalcino, a Rosso di Montalcino and a white), linking to the current site's shop page.
6. **Chiusure** (`chiusure`). The village: a hamlet of Asciano at 401 m, documented since the eighth century, about a
   hundred residents. The abbey 2.7 km away: begun in 1313, still a working monastery, the Great Cloister with more
   than thirty frescoes of the life of St Benedict by Luca Signorelli and Sodoma, open to visitors every day,
   Vespers sung at 18:30 (add that guests should check the abbey's own page). Prints: `top/1920-Chiusure_1355138.jpg`
   (the view down to the well) and `top/1920-_1177118-Alessandro-Coyle.jpg` (the abbey).
7. **The land** (`the-land`). As the mock-up (the clay, the badlands, the artichoke and its festival, the white
   truffle of San Giovanni d'Asso), followed by **out on the land**: the seven things Borgo Santo arranges, as a
   plain list with one line each and no promise of price, duration, partner or season: truffle hunting with local
   hunters and their dogs; a cooking class on fresh pasta and ragù with the house cook; riding on the white roads of
   the Crete Senesi and the Val d'Orcia, for beginners and experienced riders; outings on e-bikes, with a guide on
   request; wine tastings, in the house or on visits to estates in Montalcino and Chianti Classico; picnic baskets
   and boxes for walkers and cyclists; a hot-air balloon flight. "Ask us" links to the e-mail. Prints:
   `top/1920-_1177122-Alessandro-Coyle.jpg` is the hero, so use `top/1080-Passeggiateacavallo.jpg` (riders on a
   white road through yellow broom, the abbey among trees behind; credit Borgo Santo) and
   `top/1920-_DSC0476.jpg` (two cyclists riding out through the village gate; credit Borgo Santo), plus the
   artichokes as in the mock-up.
8. **Getting here** (`getting-here`). The address; Siena 36 to 38 km by road, a little under an hour by car;
   Montalcino about 35 minutes; a plain link "Open in a map" to
   `https://www.google.com/maps/search/?api=1&query=Via%20Porta%20Senese%2016%2C%2053041%20Chiusure%20SI`
   (no embedded map). A link to the current site's "where we are" page.
9. **Reserve** (`reserve`): the three choices again, set large, with the telephone and the e-mail.
10. **Accessibility** (`accessibility`), see section 2.
11. **Footer** as the mock-up.

Pictures: up to twelve on the page, never one twice, all from BRIEF section 6 or named here. Everything below the
first screen loads lazily. Weight: first load under 900 KB at 1440 px and under 600 KB at 390 px (as before); the
whole page after scrolling under 3 MB at 1440 px.

## 4. Links to the current site

Inner pages are linked to Borgo Santo's current pages so that the concept can be used. Base
`https://www.borgosanto.com`. Paths with a leading "…" continue the index path above them.

| Page | Italian | English |
|---|---|---|
| Houses (index) | `/it/appartamenti-per-soggiorno-vicino-siena` | `/en/holiday-apartments-near-siena-tuscany` |
| One house | index path + `/beatrice`, `/caterina` … (lower case) | index path + `/beatrice` … |
| Pool | `/it/albergo-diffuso-vicino-siena-toscana/piscina` | `/en/country-resort-near-siena-tuscany/pool` |
| Restaurants (index) | `/it/dove-mangiare-vicino-siena-toscana` | `/en/where-to-eat-near-siena-tuscany` |
| Osteria Il Pozzo | index path + `/osteria-il-pozzo` | index path + `/osteria-il-pozzo` |
| La Bottega di Licia | index path + `/la-bottega-di-licia` | index path + `/la-bottega-di-licia` |
| Bar | `/it/resort-con-bar-vicino-siena` | `/en/resort-with-bar-near-siena-tuscany` |
| Shop (oil and wine) | `/it/vendita-olio-vino-toscana` | `/en/shopping-wine-oil-tuscany` |
| Chiusure | `/it/cosa-vedere-a-chiusure-toscana` | `/en/what-to-see-chiusure-tuscany` |
| Experiences | `/it/esperienze-vicino-siena-toscana` | `/en/experiences-near-siena-tuscany` |
| Where we are | `/it/soggiorno-vicino-siena-toscana` | `/en/stay-near-siena-tuscany` |

Check every one with `curl -sI -o /dev/null -w '%{http_code} %{url_effective}\n' -L <url>` and use only those that
answer 200; for any that does not, link the index page instead and note it. The Italian page links the Italian
paths.

## 5. The brand notes (`brand.html`)

Half a page for the people at Borgo Santo who set the task, in English, in the first person singular (Bettina
writes it; she will adjust the voice), plain and confident, never more than 300 words in `<main>` (swatches and table counted), set in the same
design so that the page itself is the specimen. Title: "Brand notes". It answers the brief's four points, then
says what changed:

- **Positioning in the opening sentence, no section of its own:** a hotel of twelve houses in a living village, shown through exactness and quiet;
  nothing claims stars (an albergo diffuso has no star class in Tuscany, so the level has to show in the details).
- **Tone:** quiet, exact, host-like; concrete nouns and numbers instead of adjectives; the houses by their names;
  English and Italian written for each language, not translated.
- **Colours:** paper and ink instead of sage and stone; the names come from the Crete (Biancana, Creta, Mattaione,
  Cielo, Stoppia, Calanco). Show the six swatches with their hex values; contrast meets WCAG AA.
- **Typefaces:** one family for reading and display (Hanken Grotesk, light at display size), Instrument Serif
  Italic only for Italian words and place names; both open-licensed and hosted with the site.
- **Imagery:** the land first, then the houses and the table; one picture at a time, mounted on paper like a print,
  with a caption and the photographer's name; no text on a photograph except the film's subtitle on the opening; no AI images of the place.
- **Imagery and motion:** the page cut like a slow film, in one sentence under Imagery.
- **What stays:** no section; only the wordmark, now in ink, in a table cell.
- **What changed**, as a short two-column table, before and after. Only these figures may be used for "before":
  the first screen is a 43.2 MB, 60-second video whose poster frame is plain black; titles in The Seasons and all
  other text in IvyPresto Display (two serifs from an Adobe Fonts kit), body text at 15 px in a light weight; a sage
  and stone palette (#657063 for titles, buttons and the footer, #B3BDB6 for the wordmark); text set over
  photographs; the first screen does not say what an albergo diffuso is; the houses appear only on an inner page.
  "After" comes from the new page as built (measure the first load with the tool and state it).
- **What Borgo Santo would need to supply:** not in the notes (not asked for); kept under open points in
  `briefs/home-page-notes.md`.

Do not mention trackers, consent, e-mail security, the platform vendor, review scores or the owners.

## 6. Checking

As in BRIEF section 8, with the output in `shots/home/`:

```bash
cd /Users/bettinaballin/Documents/code/borgo-santo
SHOT_TMP=/private/tmp/claude-501/s/517817672198/scratchpad node tools/shot.mjs site/home/index.html --out shots/home --name en --sizes desktop,tablet,mobile,small --full --click "[data-reserve]"
SHOT_TMP=/private/tmp/claude-501/s/517817672198/scratchpad node tools/shot.mjs site/home/it.html --out shots/home --name it --sizes desktop,mobile --full --click "[data-reserve]"
SHOT_TMP=/private/tmp/claude-501/s/517817672198/scratchpad node tools/shot.mjs site/home/brand.html --out shots/home --name brand --sizes desktop,mobile --full
```

All three must end with "no faults found". The brand page needs no `data-reserve`; it does need `data-wordmark`
and one `h1`.
