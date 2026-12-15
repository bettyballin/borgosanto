# Mock-up brief: three first screens for the Borgo Santo home page

Working material. Nothing in `mockups/` is ever published.

**Purpose.** Three alternative directions for the new home page, each built by a different person, so that the
candidate (Bettina Ballin, applying as Digital Marketing, Technology & AI Specialist) can choose one. They must read
as three different answers to the same brief, not as three skins of one layout. Each mock-up is the first screen plus
two further sections and a footer, in English and in Italian. It is not the full home page.

**What the new page has to do that the current one does not.** Say in one sentence what Borgo Santo is; put the
reservation entry on the first screen; show a real picture at once (the current site opens with a 43 MB video behind
a black frame); set text on paper instead of on darkened photographs; read as five-star through exactness and quiet,
never through the word.

**Positioning to express.** Borgo Santo is an albergo diffuso: its rooms are houses in the lanes of Chiusure, a
living hamlet of about a hundred people on a ridge of the Crete Senesi, beside the Abbey of Monte Oliveto Maggiore.
Reception, two restaurants and a bar are on the square. A guest stays as a neighbour for a while. The village is
never spoken of as the hotel's property.

---

## 1. What every mock-up contains, in this order

1. **Skip link** to the main content.
2. **Concept bar**, slim, at the very top. EN: "Concept study for Borgo Santo by Bettina Ballin. Not the official
   website: that is borgosanto.com." IT: "Studio di concept per Borgo Santo, di Bettina Ballin. Non è il sito
   ufficiale: quello è borgosanto.com." The domain links to `https://www.borgosanto.com`.
3. **Header.** The existing wordmark (section 6) with the descriptor "Chiusure · Crete Senesi" beside or under it;
   navigation of five words: The Houses · The Table · Chiusure · The Land · Journal (IT: Le Case · La Tavola ·
   Chiusure · La Terra · Diario), linking to `#` anchors; a language switch made of two real links (`index.html`,
   `it.html`); and **Reserve** (IT: Prenota).
4. **Reserve chooser.** Reserve opens three choices, never a benefit list:
   - A house (IT: Una casa): `https://www.blastnessbooking.com/reservations/index.html?lingua_int=eng&id_albergo=25442&dc=2972&id_stile=19345` (IT page: `lingua_int=ita`)
   - A table (IT: Un tavolo): `https://www.borgosanto.com/en/where-to-eat-near-siena-tuscany/osteria-il-pozzo` (IT: `https://www.borgosanto.com/it/dove-mangiare-vicino-siena-toscana/osteria-il-pozzo`)
   - Write to us (IT: Scriveteci): `mailto:info@borgosanto.com`, with the phone number in plain text, `+39 0577 134 1121` (`tel:+3905771341121`)
   It must work with the keyboard and without JavaScript (`<details>` or the `popover` attribute).
5. **Hero**: the first screen. One `h1` of ten words or fewer, one sentence that explains what Borgo Santo is, and
   the reservation entry, all visible without scrolling at 1440×900 and at 390×844. No video, no carousel.
6. **Two further sections**, given per direction in section 7.
7. **Footer of plain facts**: Borgo Santo, Via Porta Senese 16, 53041 Chiusure, Asciano (SI) · +39 0577 134 1121 ·
   info@borgosanto.com · ELLE OPERATIONS S.R.L., P.IVA 02431660972 · "CIN: to be supplied by Borgo Santo" · a link
   labelled Accessibility (IT: Accessibilità) · "Photographs: Borgo Santo, from the current website, shown here for
   a private concept study."

Target length: about 2,400 to 3,600 px page height at 1440 px width.

## 2. Files

```
mockups/<dir>/index.html      English (British spelling), lang="en"
mockups/<dir>/it.html         Italian, lang="it"
mockups/<dir>/css/style.css   all styles
mockups/<dir>/js/main.js      optional, under 60 lines, progressive enhancement only
mockups/<dir>/shots/          screenshots and reports written by tools/shot.mjs
mockups/<dir>/NOTES.md        40 lines at most, see section 9
```

`<dir>` is `a-crete`, `b-case` or `c-libro`. Touch nothing outside your own folder. Do not run git commands.

## 3. Technical rules

- Hand-written HTML, CSS and plain JavaScript. No framework, no build step, no library, no icon font, no tracker.
- CSS: design tokens as custom properties in `:root` (colour, type, space, measure), section comments, fluid sizes
  with `clamp()`, `text-wrap: balance` on headlines, body text 17 px or larger, measure 68 characters at most.
- Fonts: two families at most (direction C may add one mono for dates and figures). In the mock-up they load from
  Google Fonts with `display=swap` and `preconnect`; the final site will host them itself. Use only the families
  named for your direction. After your first render, check that the tool's report lists them under `fonts`; an empty
  list means the font URL is wrong.
- Head: `<meta name="viewport" content="width=device-width, initial-scale=1">`,
  `<meta name="robots" content="noindex, nofollow">`, `<meta name="referrer" content="no-referrer">`, a title in the
  pattern "Borgo Santo | Albergo diffuso in Chiusure, Crete Senesi (concept)" (IT: "Borgo Santo | Albergo diffuso a
  Chiusure, Crete Senesi (concept)"), a meta description of 155 characters at most about the place and the offer,
  `link rel="alternate" hreflang` for both languages, `theme-color`.
- Semantics: `header`, `nav` with `aria-label`, `main id="main"`, `footer`; exactly one `h1`; headings in order;
  the language switch marks the current language with `aria-current="true"`; Italian words inside English text carry
  `lang="it"` (and the reverse).
- Mark the wordmark element with `data-wordmark` and the reservation control that is visible on the first screen
  with `data-reserve`. The checking tool looks for both.
- Images: `width` and `height` attributes, `srcset` and `sizes`, `loading="lazy"` below the first screen,
  `fetchpriority="high"` on the first-screen picture, `decoding="async"`, and an `alt` that is a full sentence saying
  what is in the picture. Captions name the place and credit the photographer.
- No text on photographs. If a design needs a label on a picture, the picture gets a paper-coloured plate under the
  text; never a dark overlay.
- Interaction: visible `:focus-visible` outline on every control, targets 44 px or larger on touch widths,
  `@media (prefers-reduced-motion: reduce)` switches every transition off. Motion is optional and small.
- No horizontal scrolling from 320 px to 1920 px. Cap first-screen heights (for example
  `min-height: min(100svh, 920px)`) so that a very tall window does not stretch the hero.
- Contrast: WCAG AA for all text (4.5:1, large text 3:1). The tool computes it for you.
- Budget: the first load at 1440 px stays under 900 KB in total, at 390 px under 600 KB; the tool reports both.

## 4. Copy rules

- Quiet, exact, host-like. Short declarative sentences. Concrete nouns and numbers instead of adjectives.
- The accommodation is "houses" (IT: "case"), each called by its name. Never apartments, suites, rooms or units.
- Always "Borgo Santo" together with Chiusure or the Crete Senesi near its first mention (there is a five-star hotel
  called Borgo Santo Pietro in the same province).
- "albergo diffuso" stays Italian in the English text and is explained in plain words.
- The abbey is "beside", "next door" or "a few minutes away". Never "our abbey", "our village", "our hills".
- English: British spelling. Italian: written as Italian, not translated word for word; address guests as "voi";
  correct accents and typographic apostrophes (È, non E'; l’abbazia).
- **Banned words and their relatives, in both languages:** luxury, lusso, five-star, stars, stelle, exclusive,
  esclusivo, unique, unico, authentic, autentico, breathtaking, mozzafiato, unforgettable, indimenticabile, oasis,
  oasi, nestled, immerso, heart of Tuscany, cuore della Toscana, hidden gem, timeless, enchanting, incantato,
  paradise, paradiso, discover / scopri as a call to action, resort, suite, apartment, appartamento, best price,
  miglior prezzo, experience as a verb or as filler.
- Calls to action are specific verbs: Reserve, Read about Beatrice, See the twelve houses.
- No dash as punctuation between clauses, in either language: use a comma, a colon or a full stop. Ranges are
  written with "to" (IT: "da ... a"). No exclamation marks. No ellipses.
- The same content in both languages, sentence for sentence. The Italian may be shorter or differently built.

## 5. Facts

Everything below was checked on 14 December 2026 (see `research/09-fact-check.md`). **Use only these facts.** If a
sentence needs a fact that is not here, rewrite the sentence. Invent nothing: no people, quotations, awards, dates,
events, prices, opening hours or histories.

**The place**
- Chiusure is a hamlet of Asciano (province of Siena) in the Crete Senesi, at 401 m, with about a hundred residents
  (say "about a hundred", never an exact figure). It is documented since the eighth century.
- The Crete Senesi are clay hills south-east of Siena, the bed of an ancient sea. Below Chiusure the clay is eroded
  into badlands (IT: calanchi). The landscape around the abbey and the village is protected.
- The Abbey of Monte Oliveto Maggiore is 2.7 km away by road. It was begun in 1313 and is still a working
  monastery. Its Great Cloister holds a cycle of more than thirty frescoes of the life of St Benedict by Luca
  Signorelli (1497 to 1498) and Sodoma (from 1505). It is open to visitors every day, and the monks sing Vespers at
  18:30 (the abbey's own published time; if you print it, add that guests should check the abbey's page).
- The Chiusure artichoke (IT: carciofo di Chiusure) is a local variety. The village holds a four-day artichoke
  festival at the end of April (in 2026: 23 to 26 April; 2027 dates are not published yet).
- San Giovanni d'Asso, about 6 km away, holds a white-truffle fair in November (in 2026: 7 to 8 and 14 to 15
  November) and has a truffle museum.
- Siena is 36 to 38 km away by road, a little under an hour by car. Montalcino is about 35 minutes away.
- Chiusure is in the Crete Senesi, just north of the Val d'Orcia. It is not in the Val d'Orcia.

**Borgo Santo**
- It presents itself as an albergo diffuso in Chiusure.
- The current site lists twelve houses (the count is to be confirmed by Borgo Santo; use twelve). In alphabetical
  order: Beatrice, Caterina, Diana, Eleonora, Franca, Gina, Isabella, Jenner, Luna, Maria, Ortensia, Patrizia.
  They measure from 30 to 120 m² and sleep two to five guests. Every house has a full kitchen, Wi-Fi and air
  conditioning.
- Per house (use these and nothing else; give guests but no floor area for Caterina, Eleonora, Gina and Luna,
  whose published sizes conflict):

  | House | m² | Sleeps | May be said |
  |---|---|---|---|
  | Beatrice | 80 | 2 | Two floors; faces the abbey; Sienese terracotta floor; period furniture |
  | Caterina | n/a | 4 | Built against the old walls, beside the main square; beamed bedrooms; a fireplace |
  | Diana | 70 | 2 | Above the abbey; sunsets over the badlands; a study |
  | Eleonora | n/a | 4 | On the village square; view of the abbey; beams |
  | Franca | 30 | 2 | A studio facing the square |
  | Gina | n/a | 5 | Two floors on Piazza del Pozzo; furniture by craftsmen from Chiusure and the Val d'Orcia; a bathtub |
  | Isabella | 40 | 2 | First floor of a medieval building beside the main square |
  | Jenner | 47 | 2 | A studio on Piazza del Pozzo with room to work |
  | Luna | n/a | 4 | Steps from the main square; beamed bedrooms; a masonry kitchen with white marble |
  | Maria | 42 | 2 | First floor of a medieval building on the main square; a study corner |
  | Ortensia | 40 | 2 | A studio reached from the lane beside the main square |
  | Patrizia | 80 | 2 | Two floors; beams, terracotta and decorative ceramics; views of the square and the hills |

- Osteria Il Pozzo is on the main square. La Bottega di Licia is the village's historic bar and grocery, with
  boards of local cured meats and cheeses. The bar has an interior of wood, felt and marble.
- The pool is an infinity pool among olive trees and lavender, facing the badlands, for guests only.
- The house label is Amant: organic extra-virgin olive oil, and wines that Amant selects and bottles (a Brunello di
  Montalcino, a Rosso di Montalcino and a white). Say exactly that.
- Contact, as published: Via Porta Senese 16, 53041 Chiusure, Asciano (SI); +39 0577 134 1121; info@borgosanto.com.

**Never state or imply**
- Stars, classifications, awards, ratings, review scores, rates, offers, opening hours, seasons, check-in times.
- Who owns Borgo Santo, anything about art, a residency or an exhibition space, anything from the press.
- Works, restoration in progress, a second hotel, villas, new restaurants, or anything about the future.
- That the houses are named after women or after anyone; no story behind any name.
- "Our" wine or oil, wine "from here", an estate, a cellar, vineyards. Chianti or Brunello "from around Chiusure".
- The chef's name, menus, dishes with prices. Reception, breakfast, parking, pets, housekeeping.
- That Chiusure is in the Val d'Orcia, is the highest point of the Crete, or has stayed unchanged for centuries.

## 6. Pictures and wordmark

All pictures come straight from Borgo Santo's own image server and are only linked, never copied into the project.
Pattern, with any width up to the original:

```
https://cdn.blastness.biz/cdn-cgi/image/format=auto,w=<WIDTH>/storage/1447/<FILE>
```

| File | Original | What it shows | Credit |
|---|---|---|---|
| `top/1920-_1177118-Alessandro-Coyle.jpg` | 1920×1080 | The red-brick abbey among cypresses in a fold of the hills, ridge after ridge behind it, evening light | Alessandro Coyle |
| `top/1920-_1177122-Alessandro-Coyle.jpg` | 1920×1080 | Grey clay badlands falling away below green fields and woods, low sun | Alessandro Coyle |
| `gallery/1024-_1177115-Alessandro-Coyle.jpg` | 1024×768 | Crete Senesi ridges with a farmhouse and a line of cypresses | Alessandro Coyle |
| `top/1920-_DSC4081-Alessandro-Coyle.jpg` | 1920×1080 | A brick lane in the village: a round brick turret on the left, a ramp, houses with dark green shutters | Alessandro Coyle |
| `top/1920-Chiusure_1355138.jpg` | 1920×1080 | Looking down between two brick walls to the small square with its well, rooftops and haze beyond | Borgo Santo |
| `top/1920-PiscinaDJI_0001.jpg` | 1920×1080 | From the air: the pool on its terrace among olive trees, the village and its church on the ridge above, blue sky | Borgo Santo |
| `gallery/1024-ChiusureDJI_0062.jpg` | 1024×768 | The whole hamlet straight from above: terracotta roofs along a curved ridge, lanes, fields around | Borgo Santo |
| `top/1920-Piscina_DSC4967.jpg` | 1920×1080 | The still edge of the pool with olive trees and one cypress, hills in haze beyond | Borgo Santo |
| `top/1920-_DSC0031.jpg` | 1920×1080 | A hand laying dark purple artichokes in a wicker basket in long grass | Borgo Santo |
| `top/1080-Passeggiateacavallo.jpg` | 1080×1080 | Riders on a white road through yellow broom in flower, the abbey among trees behind | Borgo Santo |
| `top/1920-Osteria4.jpg` | 1920×1080 | The Osteria's terrace under a parasol on the square, a brick house with green shutters opposite, midday | Borgo Santo |
| `verticali/1080-Bottega4.jpg` | 1080×1350 | A brick-walled room with a brick vault, a long wooden table laid with boards of cured meats and wine | Borgo Santo |
| `top/Bottega13.jpg` | 1920×1080 | The Bottega's shop: wooden counter, a red slicer, shelves of groceries under a brick vault | Borgo Santo |
| `top/1920-Bar_DSC5117.jpg` | 1920×1080 | A lit wall of wine bottles behind two green marble tables in the bar | Borgo Santo |
| `top/1920-Bar_DSC3443.jpg` | 1920×1080 | From above: a teapot, biscuits and an open book of old photographs on green marble | Borgo Santo |
| `top/1920-_DSC4314_Alessandro_Coyle.jpg` | 1920×1080 | A lounge with tall windows from floor to ceiling over the valley, the abbey in the distance, wicker chairs | Alessandro Coyle |
| `top/1920-PatriziaP_DSC4846.jpg` | 1920×1080 | Patrizia: dark beams, patterned tile floor, teal armchairs, arched windows, kitchen beyond | Borgo Santo |
| `top/1920-Caterina-_DSC4353.jpg` | 1920×1080 | Caterina: a lit fireplace, two pale armchairs, white kitchen and dining table beyond | Borgo Santo |

Rules: use five pictures at most per mock-up; no picture twice; crop with `object-fit` and a chosen
`object-position`, never by stretching. Do not use any other picture from the current site.

**Wordmark.** The existing wordmark is a wide image of the words BORGO SANTO in roman capitals, 10:1.

```
https://cdn.blastness.biz/cdn-cgi/image/format=auto,w=800/logos/1447/2484/logo.png        pale sage (#b3bdb6)
https://cdn.blastness.biz/cdn-cgi/image/format=auto,w=800/logos/1447/2484/logowhite.png   near white
```

The pale sage has too little contrast on paper. On a light background use `logo.png` with `filter: brightness(0)`
and an opacity near 0.88, which renders it in ink; on a dark background use `logowhite.png`. Give it
`width="800" height="80"`, `alt="Borgo Santo"`, and show it 150 to 240 px wide. Do not redraw or retype it.

## 7. The three directions

### A · `a-crete` · Sopra le Crete (the land first)

*Bet:* the land is the reason to come. The quietest and most modern of the three, and the cleanest break with the
current sage-and-serif look.

- **First screen.** Header on paper. Under it one photograph almost the full width of the page, sitting on the
  paper with a narrow margin like a print in a mount: no text on it, no overlay, a fine caption under its lower
  edge. Below the photograph, still on the first screen: the `h1` on the left in large light type, and on the right
  the explanatory sentence and the reservation line. At 1440×900 the picture takes roughly half of the height. On a
  phone: wordmark, picture, headline, sentence.
- **Picture.** `top/1920-_1177118-Alessandro-Coyle.jpg` (the abbey in the hills) or
  `top/1920-_1177122-Alessandro-Coyle.jpg` (the badlands). Try both, keep the stronger, use the other further down.
- **Type.** Hanken Grotesk for headline, text and labels: headline weight 300, sentence case, about 40 to 96 px
  fluid, tracking -0.02em, line-height 1.02; text 17 to 18 px at 1.55; labels 11 to 12 px, uppercase, tracking
  0.16em, weight 500. Instrument Serif Italic only for Italian words and place names at display size (for example
  *albergo diffuso*, *Crete*).
- **Palette.** Biancana `#F3F1EB` page · Creta `#D5D3CA` mats and rules · Mattaione `#666C64` secondary text ·
  Cielo `#4F6B7C` links and the one accent · Stoppia `#B8975A` large figures or one fine rule only, never text ·
  Calanco `#20262A` ink. No green beyond Mattaione. Tune the values against the photographs if needed and keep AA.
- **Headline.** EN "A hamlet above the clay hills." IT "Un borgo sopra le Crete."
- **Section 2, in three figures.** A row of three large light figures with small labels, each with one sentence:
  12 houses in the lanes of Chiusure; 2 restaurants and a bar on the square; about 100 neighbours.
- **Section 3, the land.** Two pictures of unequal size with captions (the other landscape and the artichokes), and
  about 90 words on the clay, the badlands, the Chiusure artichoke and the white truffle of San Giovanni d'Asso.
- **Feel.** A well-printed landscape book: a lot of paper, one picture at a time, thin rules, nothing centred.

### B · `b-case` · Le case hanno un nome (the houses first)

*Bet:* the product is twelve houses, and they already have names. Warm, domestic, Italian first.

- **First screen.** Two columns. Left, on paper: a small label "Albergo diffuso · Chiusure, Crete Senesi", the `h1`
  in a light warm serif, the explanatory sentence, the reservation line. Right: one picture in portrait format (4:5)
  with a caption, `top/1920-Chiusure_1355138.jpg` (the view down to the well) or
  `top/1920-_DSC4081-Alessandro-Coyle.jpg` (the lane). Along the bottom of the first screen the twelve names begin:
  one running line in large italic that continues below. On a phone: label, headline, sentence, reservation line,
  then the picture.
- **Type.** Fraunces for names and headings at its plainest: weight 300 to 400, softness 0, wonk off, optical size
  following the font size; italic for the house names. Figtree for text and labels. Text 17 px at 1.6; labels 11 to
  12 px, uppercase, tracking 0.14em. Held back, Fraunces is elegant; pushed, it turns folksy. Hold it back.
- **Palette.** Calce `#F7F1E8` page · Travertino `#E3D5C0` panels · Rosa cotto `#CF9C87` tints and large blocks
  only · Terra di Siena `#96452E` the accent and links (the earth pigment named after the city) · Olivo `#5F6647`
  secondary text and details · Noce `#2A201B` ink. Use the accent sparingly.
- **Headline.** EN "Here the houses have names, not numbers." IT "Qui le case hanno un nome, non un numero."
- **Section 2, the twelve houses.** A typographic index in alphabetical order: each row carries the name in large
  italic, how many it sleeps, the floor area where the table gives one, and one true detail from the table. Three
  rows show a picture (Patrizia, Caterina, and for Beatrice or Diana a view picture such as the lounge with tall
  windows, captioned as a view from the village and not attributed to a house). Every row is a link target with a
  specific label such as "Read about Beatrice".
- **Section 3, the table.** Three columns: Osteria Il Pozzo, La Bottega di Licia, the bar, each with two sentences
  from the facts and one picture between them (`verticali/1080-Bottega4.jpg` or `top/1920-Bar_DSC3443.jpg`).
- **Feel.** A set of portraits. The names are the pictures. Nothing about who the names belong to.

### C · `c-libro` · Il libro del borgo (the page first)

*Bet:* exactness is the luxury. The home page is set like the page of a well-made book: an opening sentence, a
contents list that is the navigation, a calendar of the year. It depends least on photography.

- **First screen.** No large photograph. A text page with generous margins: a folio line at the top of the content
  ("Chiusure · Crete Senesi · December 2026" in small capitals or mono), then the `h1` as an opening sentence in
  large light serif, then a lead paragraph of two or three sentences that explains the albergo diffuso. In a
  narrower right-hand column: Plate I, a small captioned picture (`gallery/1024-ChiusureDJI_0062.jpg`, the hamlet
  from above, captioned "Tav. I · Chiusure from above"), and under it the reservation entry as a ruled box with its
  three choices in plain text. On a phone: folio line, headline, lead, reservation box, plate.
- **Type.** Spectral for headline and text: headline weight 300, sentence case, about 36 to 72 px fluid; text 19 px
  at 1.6 with old-style figures. Spectral SC for small-capital labels at 13 px, tracking 0.08em. DM Mono for dates
  and figures at 12 to 13 px.
- **Palette.** Pergamena `#F3ECDD` page · Velina `#DDD0B8` panels and margins · Rubrica `#B0321C` numerals,
  initials, dates and links, as a rubricator would use red · Cipresso `#2D3B32` footer and dark panels · Azzurro
  `#4F7083` captions and map lines (large text only) · Inchiostro `#211D1A` ink.
- **Headline.** EN "Twelve houses in a village of about a hundred people." IT "Dodici case in un borgo di circa
  cento abitanti."
- **Section 2, the contents.** The navigation as a numbered contents list, I to V, each with one sentence and a
  ruled line: The Houses, The Table, Chiusure, The Land, Journal.
- **Section 3, the year in Chiusure.** A calendar of four or five dated entries, all from the facts: every day
  (Vespers at the abbey), the end of April (the artichoke festival, with the 2026 dates), November (the white-truffle
  fair, with the 2026 dates), and one or two plates in the margin, numbered and captioned.
- **Feel.** Margins, rubrics, numbered plates, tabular dates. No aged-paper texture, no blackletter, no ornament, no
  monks, no religious imagery. Discipline of the page, nothing antique.

## 8. Checking your own work

The project has a checking tool that opens a page in the installed Chrome at real device sizes, saves screenshots
and reports faults (overflow, contrast, broken or unlabelled images, failed requests, console errors, bytes loaded,
what is visible on the first screen).

```bash
cd /Users/bettinaballin/Documents/code/borgo-santo
SHOT_TMP=/private/tmp/claude-501/s/517817672198/scratchpad \
  node tools/shot.mjs mockups/<dir>/index.html --out mockups/<dir>/shots --name en \
  --sizes desktop,tablet,mobile,small --full --click "[data-reserve]"
SHOT_TMP=/private/tmp/claude-501/s/517817672198/scratchpad \
  node tools/shot.mjs mockups/<dir>/it.html --out mockups/<dir>/shots --name it \
  --sizes desktop,mobile --full --click "[data-reserve]"
```

Per size it writes `<name>-<size>.jpg` (the first screen), `<name>-<size>-full.jpg` (the whole page) and
`<name>-<size>-open.jpg` (the first screen after the reservation control has been pressed), plus
`<name>-report.json` with every measurement. Sizes: desktop 1440×900, tablet 768×1024, mobile 390×844,
small 320×640.

Then open the screenshots with the Read tool and look at them as a critical art director would: hierarchy,
alignment, rhythm of space, line breaks in the headline, widows, crops, caption style, whether the first screen
says what the place is, whether the opened reservation chooser is readable and inside the screen. Fix and render
again. Do at least three rounds. The tool must end with "no faults found" for both languages; the first-screen
line must report `h1 visible`, `reserve visible` and `wordmark visible` at desktop and mobile size. The tool also
lists controls smaller than 44 px on touch sizes: enlarge their hit area with padding.

## 9. NOTES.md

Forty lines at most: what the direction bets on; which pictures and why; each fact used, with the line of this
brief it comes from; assumptions and open points; what a full build in this direction would need that the mock-up
does not have (photography, copy, decisions by Borgo Santo).
