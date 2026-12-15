# 01 · Current website: content and information-architecture inventory

**Subject:** <https://www.borgosanto.com> (Italian by default, English mirror) · **Researched:** 14 December 2026 ·
**Feeds:** new home page and brand note, property dashboard, 90-day page.

## Executive summary (10 lines)

1. The live site is a 30-page Blastness template site with a full English mirror (60 URLs in `sitemap.xml`). It replaced an English-first Next.js site between late April and mid-May 2025 and, by its own sitemap dates, has not been edited since 16 August 2025.
   > Corrected by fact-check: was "mid-June 2025". The Wayback Machine's first capture of a new-structure URL is dated 16 May 2025; its last capture of the old site is 24 April 2025.
2. It tells a facilities story: a wordless 60-second video, then six full-screen panels (Il Borgo, Chiusure, Residenze, Esperienze, Ristoranti, Bar). No proposition, no people, no rates and no booking entry in the home page's own HTML (a vendor script adds a "Prenota ora" booking widget).
   > Corrected by fact-check: was "no booking entry on the home page". That holds only for the server HTML. The Blastness widget script is configured for this site to add a "Prenota ora / Book now" button with a date form on every page (read in the vendor's configuration for the site, not seen in a rendered browser; dossier 02 reports the same).
3. "10 residences" is outdated. The site lists and sells **12** (786 m² in total, 33 guests at most). The "10" sentence was copied word for word from the 2024 site, which showed nine houses plus a "Studio Angelica"; Ortensia, Isabella and Patrizia were added in 2025.
4. The whole site holds about 4,500 words in Italian and 4,200 in English. The brand's own "about" page has about 60. "Luxury" appears once (boutique), "hotel" never, "albergo diffuso" once in body copy.
5. Two layers of copy with opposite translation directions: 2024 English originals turned into awkward Italian (distances in miles), and 2025 Italian originals turned into calque English with typos.
6. Data hygiene is weak: the Isabella page is a clone of Ortensia (title tag and all six photos), three residences carry conflicting sizes or bedroom counts (Gina, Caterina, Luna), the Bottega page has the Osteria's title tag, the two menu PDFs are different documents from spring 2023, and the privacy page is empty.
7. Booking: a Blastness engine reached from the 12 residence pages and the empty Offers page through one generic link with no room or dates, and from a script-injected "Prenota ora" widget configured for every page. The engine blocks automated access, so rates and minimum stays are UNVERIFIED. The Osteria books through OpenTable. Experiences and products cannot be booked or bought online.
   > Corrected by fact-check: was "reached only from the 12 residence pages and the empty Offers page". Those are the only links in the server HTML; the vendor widget is a further entry point (see the note under point 2).
8. A five-star guest or travel advisor finds nothing on arrival, reception, breakfast, housekeeping, parking, wellness, weddings, buy-outs, sustainability, the estate behind the Amant oil and wine, or the people. The 2024 site had an arrival page and luxury room details (king beds, named toiletries, Egyptian cotton) that were dropped.
9. Media: one 43 MB hero video with a black poster frame; about 130 distinct photos capped at 1920×1080 (headers) or 1024×768 (galleries), half of them empty interiors; about twenty usable, authentic images and nine stock-looking ones.
10. The raw material (a real village, the abbey next door, twelve houses, an osteria, a bottega, a pool in the olive terraces below the village, an artichoke festival) is stronger than the site presenting it. Section 5(f) lists the facts a new home page can reuse truthfully, and those it must not.

---

## 1. Method, coverage and limits

- **Fetched and parsed** on 14 December 2026: all 60 URLs in `sitemap.xml` (30 Italian, 30 English), `robots.txt`, `llms.txt`, the 404 page, both restaurant menu PDFs, the Adobe Fonts stylesheet and the site's scripts. Word counts exclude navigation and footer.
- **Media** were probed with partial HTTP requests against the CDN originals (pixel dimensions, file size). About 55 images were viewed at preview size to describe content.
- **History**: Wayback Machine captures of the previous site (March 2024 to April 2025) for comparison.
- **Blocked or unverified**:
  - Booking engine `blastnessbooking.com`: HTTP 403 with a Cloudflare challenge page for both fetch methods. Rates, minimum stays, cancellation terms and room mapping are **UNVERIFIED**. The challenge was not bypassed.
  - OpenTable (widget and listing) and Hotels.com: no response. Booking.com: empty response. Trip.com listing loaded.
  - Web search: only four queries ran before the shared search budget was used up, and they returned third-party hotel listings only. Press, company-register and social-media context are not covered here. A search for the Amant label found nothing.
- **Quotation**: copy is paraphrased throughout. One short verbatim line is quoted in section 5(b); other examples are given as single terms.
- Raw HTML snapshots sit in a temporary folder that may be cleared: `/private/tmp/claude-501/s/517817672198/scratchpad/bs/pages`.

---

## 2. Information architecture

### 2.1 Navigation (same structure in both languages)

**Header:** logo, a hamburger labelled "menu" (desktop and mobile), language switch (ita / eng). No booking button, phone number or date picker in the server HTML; the vendor script fills an empty header placeholder with a "Prenota ora" button and date form.
> Corrected by fact-check: was "No booking button, phone number or date picker." The header holds an empty placeholder (`<div class="qrdra …">`) that the Blastness widget script is configured to fill; read in the vendor configuration, not seen in a rendered browser.

**Menu:**

- Borgo Santo → Boutique, Piscina (EN: Pool)
- Chiusure
- Residenze (EN: Residences) → Beatrice, Caterina, Diana, Eleonora, Franca, Gina, Jenner, Luna, Maria, Ortensia, Isabella, Patrizia
- Esperienze (Experiences)
- Ristoranti (Restaurants) → Osteria Il Pozzo, La Bottega di Licia
- Bar
- Shopping
- Dove siamo (Where we are)
- Gallery
- Offerte (Offers)

**Footer:** address linked to Google Maps, phone, email, VAT number; Contatti, Dati societari, Privacy, Cookie (opens the consent panel), Accessibilità (opens a widget); Instagram and Facebook icons; "Website by Blastness".

The residence list is alphabetical from Beatrice to Ortensia, then Isabella and Patrizia are appended out of order. That ordering is one of the clues for section 5(c).

### 2.2 URL map

All paths are on `https://www.borgosanto.com`. Dates are `lastmod` values from `sitemap.xml`.

| Page | Italian path | English path | lastmod |
|---|---|---|---|
| Home | `/` | `/en/index` | 2025-03-27 |
| Borgo Santo | `/it/albergo-diffuso-vicino-siena-toscana` | `/en/country-resort-near-siena-tuscany` | 2025-03-26 |
| Boutique | `…/boutique` | `…/boutique` | 2025-05-07 |
| Piscina | `…/piscina` | `…/pool` | 2025-05-07 |
| Chiusure | `/it/cosa-vedere-a-chiusure-toscana` | `/en/what-to-see-chiusure-tuscany` | 2025-04-30 |
| Residenze (index) | `/it/appartamenti-per-soggiorno-vicino-siena` | `/en/holiday-apartments-near-siena-tuscany` | 2025-08-16 |
| 12 residence pages | `…/beatrice`, `…/caterina`, `…/diana`, `…/eleonora`, `…/franca`, `…/gina`, `…/jenner`, `…/luna`, `…/maria`, `…/ortensia`, `…/isabella`, `…/patrizia` | same slugs | Beatrice 2025-08-16; Diana, Eleonora, Franca 2025-04-16; the rest 2025-04-30 |
| Esperienze | `/it/esperienze-vicino-siena-toscana` | `/en/experiences-near-siena-tuscany` | 2025-04-30 |
| Ristoranti (index) | `/it/dove-mangiare-vicino-siena-toscana` | `/en/where-to-eat-near-siena-tuscany` | 2025-05-07 |
| Osteria Il Pozzo | `…/osteria-il-pozzo` | `…/osteria-il-pozzo` | 2025-04-30 |
| La Bottega di Licia | `…/la-bottega-di-licia` | `…/la-bottega-di-licia` | 2025-05-02 |
| Bar | `/it/resort-con-bar-vicino-siena` | `/en/resort-with-bar-near-siena-tuscany` | 2025-03-26 |
| Shopping | `/it/vendita-olio-vino-toscana` | `/en/shopping-wine-oil-tuscany` | 2025-04-30 |
| Dove siamo | `/it/soggiorno-vicino-siena-toscana` | `/en/stay-near-siena-tuscany` | 2025-04-30 |
| Gallery | `/it/gallery` | `/en/gallery` | 2025-03-26 |
| Offerte | `/it/offerte-resort-vicino-siena` | `/en/offers-country-resort-near-siena-tuscany` | 2025-03-26 |
| Contatti | `/it/contatti` | `/en/contacts` | 2025-07-09 |
| Dati societari | `/it/dati-societari` | `/en/company-data` | 2025-07-09 |
| Privacy | `/it/privacy` | `/en/privacy` | 2025-03-26 |

The slugs describe the place four different ways: albergo diffuso (IT), country resort (EN), holiday apartments (both) and resort (both).

### 2.3 Platform and technical notes

- **Platform:** Blastness CMS (meta author "Blastness S.p.a.", template class `Pegasus`, structure ID 2484, media under `cdn.blastness.biz/storage/1447`). The home page uses fullPage.js: one full-screen panel per scroll step.
- **Typefaces** (Adobe Fonts kit `bvl0ntn`): **The Seasons** for titles (`the-seasons`), **IvyPresto Display** for body, menu and buttons (`ivypresto-display`).
- **Colours in the CSS:** sage green `#657063` (titles, buttons), light sage `#B3BDB6` (logo wordmark), text grey `#434343`, white. The footer is sage `#657063` with white text. The logo is a wordmark in roman capitals, supplied as a 10000×1000 px PNG, with a near-white version `#FCFDF8` for use on images.
  > Corrected by fact-check: was "footer grey `#F4F4F4`". That value is the framework default; the theme CSS overrides it later with `.footer { background: #657063 }` and white text, as dossier 02 reports.
- **Languages:** `it` (also `x-default`) and `en`, with hreflang on every page. `/en`, `/en/`, `/it` and `/it/index` return 404; only `/en/index` works for English.
- **Legacy URLs** of the 2024 site redirect with 301: `/residences`, `/residences/casa-…`, `/dining` and `/directions` go to English pages, `/bar` to the Italian one.
- **Switch-over:** the Wayback Machine still shows the old site on 24 April 2025; its first capture of a new URL is dated 16 May 2025 (most others 16 June 2025). The new pages carry sitemap dates from 26 March 2025, so they were prepared before going live.
  > Corrected by fact-check: was "its first captures of the new URLs are dated 16 June 2025". The capture index lists `/en/holiday-apartments-near-siena-tuscany/franca` on 16 May 2025, so the switch-over fell between 24 April and 16 May 2025.
- **Structured data:** Organization and WebSite on every page, Hotel on 56 of 60 (all but the two restaurant pages in each language, which carry Restaurant instead), BreadcrumbList. No room types, star rating, coordinates, amenities, price range or reviews.
  > Corrected by fact-check: was "Organization, WebSite and Hotel on every page". A census of the 60 pages finds Hotel on 56.
- **`/llms.txt`** exists, in Italian only: an auto-generated page list that repeats the meta descriptions, including the Isabella and Bottega mislabels.
- **Tracking:** no analytics or advertising tag is hard-coded. A Blastness consent script loads on every page; which tags it fires after consent is UNVERIFIED.
- **Forms:** there is no `<form>` on any page. No contact form, enquiry form or newsletter sign-up.
- **Metadata boilerplate:** "prenota" appears in 30 of 30 Italian meta descriptions, best-price wording in 26 of 30 (English: 28 of 30), "esclusivo" in 23 of 30.

---

## 3. Page-by-page inventory

### 3.1 Home

- **URLs:** <https://www.borgosanto.com/> · <https://www.borgosanto.com/en/index>
- **Purpose:** brand entry and router to six sections.
- **Summary:** a full-screen autoplay video (muted loop, audio toggle, no headline or text overlay) is followed by six full-screen panels. Each has a title, a generic subtitle, a blurb of about 25 words and one "Scopri di più / Discover more" link. Order: Il Borgo, Chiusure, Residenze, Esperienze, Ristoranti, Bar. Pool, boutique, oil and wine, location and offers have no panel.
- **Hard facts:** 20 miles from Siena; Chiusure has kept its character for more than thirteen centuries; 10 residences (outdated); experiences named are horse riding, e-bike tours, tastings and cooking classes.
- **Calls to action:** six "discover more" links and the footer contacts. No booking link in the page's own HTML; the script-injected "Prenota ora" widget, where it renders as configured, is the only booking entry.
  > Corrected by fact-check: was "No booking link." See the note under point 2 of the executive summary.
- **Assets:** the hero video (section 4.1) and six panel photos, all 1920×1080 under `https://cdn.blastness.biz/storage/1447/top/`:
  - Il Borgo: `1920-Piscina_DSC4947.jpg` (pool edge, stone wall, lavender), 274 KB.
  - Chiusure: `1920-_1177118-Alessandro-Coyle.jpg` (the abbey in evening light), 250 KB.
  - Residenze: `1920-Caterina-_DSC4353.jpg` (living room with lit fireplace), 349 KB.
  - Esperienze: `1920-Chiusure_DSC5388.jpg` (a couple walking in the village), 309 KB.
  - Ristoranti: `1920-_DSC1784-HDR.jpg` (empty dining room, heavy HDR), 247 KB.
  - Bar: `1920-Bar429.jpg` (green marble tables under a brick arch), 297 KB.
- **Notes:** the H1 is "Il Borgo" / "The Village", not the brand name. The panel titled Il Borgo shows the pool. The Italian restaurant blurb is missing a noun; the English intro stops mid-construction. Subtitles are stock phrases (heart of Tuscany, enchanted village, welcoming and comfortable, flavours of tradition, moments of relaxation).

### 3.2 Borgo Santo ("about")

- **URLs:** `/it/albergo-diffuso-vicino-siena-toscana` · `/en/country-resort-near-siena-tuscany`
- **Purpose:** the property's own page.
- **Summary:** two short paragraphs (61 words in Italian, 49 in English) that repeat the home intro: a hilltop refuge 20 miles from Siena where guests meet Tuscany through nature, history, art and food. Then a link to the Chiusure page and three photos. Nothing explains what an albergo diffuso is, how the houses, reception and services fit together, who runs it or when it opened.
- **Hard facts:** the 20-mile distance only.
- **Call to action:** link to the Chiusure page.
- **Assets:** header slider of eight images (four of the pool including a drone view, two of the bar, two interiors); mini gallery of three (badlands landscape, village lane, pool).

### 3.3 Boutique

- **URLs:** `…/albergo-diffuso-vicino-siena-toscana/boutique` · `…/country-resort-near-siena-tuscany/boutique`
- **Summary:** announces a boutique inside Borgo Santo and lists the range.
- **Hard facts:** scarves, foulards and stoles in linen, wool and cashmere; hand-painted Tuscan linen tea towels; table runners, placemats, towels and homeware.
- **Missing:** location, opening hours, makers or brands, prices, any photo of the shop. The only image shows a wine bottle and a book at a residence window.
- **Calls to action:** none.

### 3.4 Piscina / Pool

- **URLs:** `…/piscina` · `…/pool`
- **Summary:** a panoramic infinity pool in the Crete Senesi, set in a garden of olive trees and lavender, facing the badlands (calanchi and biancane) around Chiusure.
- **Hard facts:** open-air; open daily 10:00 to 19:00 from April; for Borgo Santo guests only.
- **Missing:** closing month, dimensions, heating, service and towels, distance from the houses.
- **Calls to action:** none.
- **Assets:** one header image and three gallery images.

### 3.5 Chiusure

- **URLs:** `/it/cosa-vedere-a-chiusure-toscana` · `/en/what-to-see-chiusure-tuscany`
- **Purpose:** destination page; second-longest page (726 words in Italian, 601 in English).
- **Summary:** five blocks: introduction; the village (between Buonconvento and Asciano, clay geology, eighth-century origins around the church of Sant'Angelo in Luco, a lookout on what the site calls the highest relief of the Crete Senesi); Monte Oliveto Maggiore; the Chiusure artichoke and its festival; the surroundings (Val d'Orcia, Pienza, Montalcino, Bagno Vignoni, Radicofani, Siena).
- **Hard facts as the site states them:**
  - Origins in the eighth century; rock formations more than 2.5 million years old; olive trees, vines, orchards and white truffles.
  - Abbey: a monastery ordered in 1313 by the Sienese family that administered Chiusure. Italian page: founded 1319, completed 1526. English page: consecrated 1319. Frescoes by Luca Signorelli and Sodoma; cloister, library, pharmacy; monks make wine and herbal liqueurs. The Italian page adds Gregorian chant several times a day.
  - Artichoke festival every year at the end of April, lasting four days.
  - Val d'Orcia on the UNESCO list since 2004. Siena 20 miles or 35 km away, its centre on the UNESCO list since 1995.
- **Accuracy flags (my assessment from general knowledge, not web-verified):**
  - The English page calls the Val d'Orcia a national park, which it is not.
  - Both versions place Siena's flowering under Lombard rule in the thirteenth century, which does not hold.
  - The intro speaks of limestone cliffs while the pool page describes the same slopes as clay badlands.
  - The abbey dates differ between languages, and the founding story is told loosely. The usual account credits Bernardo Tolomei, who withdrew here in 1313, with a foundation charter in 1319. Check against the abbey's official history before reuse.
  - Both versions date the Palio to 1650, a figure to check before reuse.
- **Calls to action:** none. The English page has two outbound text links (a Val d'Orcia park site and discovertuscany.com).
- **Assets:** header slider of six (badlands, village lane, two of the abbey church interior, artichoke harvest, Siena skyline) and one Pienza photo.

### 3.6 Residenze (index and twelve pages)

- **URLs:** `/it/appartamenti-per-soggiorno-vicino-siena` · `/en/holiday-apartments-near-siena-tuscany`, plus one page per residence.
- **Summary:** the index repeats the "10 residences" sentence, then shows 12 cards with name, size, maximum guests and a "discover more" link. There is no filter, map, price or booking link on the index. Each residence page has two or three short paragraphs, a "Verifica disponibilità / Check availability" button, an amenities list and six photos.

| Residence | m² | Guests | Beds | Bathrooms | Position and features (paraphrased) | Flags |
|---|---|---|---|---|---|---|
| Beatrice | 80 | 2 | 1 double | 1 with shower, plus guest WC | Two floors; faces the Abbey of Monte Oliveto; open kitchen, dining and lounge; period furniture; Sienese terracotta floor; bedroom upstairs by wrought-iron stair or outside door | English bathroom line mistranslated |
| Caterina | 72 | 4 | 2 doubles | 2 with shower, mosaic details | On the little square of the former post office, beside the main square; built against the old walls; beamed bedrooms; living room with fireplace; can be joined with Beatrice and "Angelica" for up to 8 | English text says 56 m²; "Angelica" has no page |
| Diana | 70 | 2 | 1 double, solid wood | 1, mosaic details | Above the abbey; sunsets over the badlands; living room with lounge and study | 2024 site: up to 3 guests |
| Eleonora | 70 | 4 | 2 doubles | 1 with shower, mosaic details | On the village square; view of the abbey; beams; Tuscan craft furniture | English amenities list omits beds and bathroom; 2024 site: 80 m² |
| Franca | 30 | 2 | 1 double | 1, mosaic details | Studio facing the piazza | none |
| Gina | 120 | 5 | 2 doubles, 1 sofa bed | 2 with shower and tub, plus guest WC | Two floors on Piazza del Pozzo; furniture by craftsmen from Chiusure and the Val d'Orcia; living room with study | Text gives both 100 m² and 120 m², and both two and three bedrooms |
| Jenner | 47 | 2 | 1 double | 1, mosaic details | Studio on Piazza del Pozzo with room to work | none |
| Luna | 95 | 4 | 2 doubles | 1 with shower | Called a suite; steps from the main square; beamed bedrooms; masonry kitchen with white marble | Text says 96 m² |
| Maria | 42 | 2 | 1 double | 1 with shower, mosaic details | First floor of a medieval building on the main square; study corner | none |
| Ortensia | 40 | 2 | 1 double | 1 with shower, mosaic details | Studio reached from the lane beside the main square; walk-in wardrobe | none |
| Isabella | 40 | 2 | 1 double | 1 with shower, mosaic details | First floor of a medieval building beside the main square, up one flight of stairs | Title tag, meta description and all six photos belong to Ortensia; the description closely follows Maria's |
| Patrizia | 80 | 2 | 1 double | 2 with shower | Two floors; lounge with study corner, beams, terracotta and decorative ceramics; dining room, kitchen and bedroom upstairs; views of piazza and hills | 80 m² sold for two guests only |

- **Totals computed from the index:** 12 residences, 786 m², 33 guests, 16 double beds and one sofa bed. Sizes run from 30 to 120 m². Eight sleep two, three sleep four, one sleeps five. Bathrooms: 15, plus two guest WCs.
- **Amenities common to all twelve:** fully equipped kitchen, Wi-Fi, air conditioning, LCD TV, hairdryer.
- **Not stated for any residence:** floor level and steps, bed size, linen, toiletries, coffee or minibar, heating, housekeeping, outdoor space, parking, check-in and check-out.
- **Call to action:** every "Check availability" button uses the same generic booking URL (section 5e).
- **Assets:** three header images (1920×1080) and three gallery images (1024×768) per residence. Interiors only, no people, no bed or bathroom details, no front doors or façades.

### 3.7 Esperienze / Experiences

- **URLs:** `/it/esperienze-vicino-siena-toscana` · `/en/experiences-near-siena-tuscany`
- **Purpose:** activities catalogue; the longest page on the site (about 935 words).
- **Summary of the seven blocks:**
  - Truffle hunting with local hunters and their dogs; varieties, habitat and sustainable harvesting explained.
  - Cooking class on fresh pasta and ragù with the house cook, in a room the site calls the artists' kitchen; tasting with wine; a personalised recipe notebook to take home.
  - Horse riding through the Crete Senesi and Val d'Orcia on white roads, for beginners and experienced riders.
  - E-bike outings on recent mountain e-bikes, with a guide on request.
  - Hot-air balloon flight, booked through reception.
  - Wine tasting: in-house from the wine list, or organised visits in Montalcino and Chianti Classico including organic and biodynamic estates, with a shuttle service.
  - Picnic baskets, and lunch or dinner boxes for walkers and cyclists.
- **Hard facts:** none on price, duration, season, group size, meeting point, partners or notice needed.
- **Calls to action:** none. No button, link or form; the text only tells the reader to book, once naming reception.
- **Assets:** eleven images. Authentic: hands kneading pasta dough, riders on a white road with the abbey behind, two cyclists leaving the village gate, a couple in the village carrying an Amant tote bag. Stock-looking: truffle close-up, balloon, wine glasses, picnic crate.

### 3.8 Ristoranti (index)

- **URLs:** `/it/dove-mangiare-vicino-siena-toscana` · `/en/where-to-eat-near-siena-tuscany`
- **Summary:** two teasers of one sentence each, linking to the Osteria and the Bottega (72 words).
- **Asset worth noting:** the Osteria terrace on the square under parasols (`1920-Osteria4.jpg`).

### 3.9 Osteria Il Pozzo

- **URLs:** `…/dove-mangiare-vicino-siena-toscana/osteria-il-pozzo` · `…/where-to-eat-near-siena-tuscany/osteria-il-pozzo`
- **Summary:** the restaurant on the main square, described in elevated terms (refined elegance, a sensory journey, a gastronomic offer of high level, dishes as works of art). Blocks cover the room, the cooking (local seasonal produce, tradition reworked), the chef and the wine list.
- **Hard facts:**
  - Lunch 12:30 to 14:30, dinner 19:30 to 22:00, closed on Tuesdays.
  - Telephone +39 334 288 0780 (shown with a WhatsApp icon, but not linked) and 0577 134 1123; ilpozzo@borgosanto.com. None of the three is clickable.
  - Chef Giovanni Della Coletta: 20 years of experience, worked in Europe and North America and in restaurants in Siena.
  - Wine list: Brunello di Montalcino, Chianti Classico, Vino Nobile di Montepulciano, Supertuscans, plus other Italian and international labels.
- **Calls to action:** "Prenotazioni / Reservations" opens OpenTable (restaurant reference 325377) in a new tab; "Scopri il menu / See the menu" opens a PDF.
- **Menus are two different documents:**
  - Italian button: `BS_Restaurant_Menu_Booklet.pdf`, two pages, Italian only, created 24 May 2023. Starters €11 to €15, first courses €9 to €13, mains €11 to €18, desserts €8, cover and bread €2.50, allergen list.
  - English button: `Menu_Ristorante_Maggio.pdf`, four pages, English, created 1 June 2023. Different dishes, including fish and seafood. Starters €9 to €15, first courses €12 to €27, mains €18 to €25, desserts €8, cover €2.50.
  - Both are spring menus from 2023. Whether they reflect today's kitchen is UNVERIFIED.
- **Third-party note (search-result summary, page not opened):** OpenTable lists the Osteria at Vicolo del Pozzo 5 with a €31 to €50 price band and 4.8 from 17 reviews.
- **Assets:** dining room (heavy HDR, empty tables, exit sign visible), an empty professional kitchen, a plated beef dish, a black-and-white portrait of two chefs, a wine pour that looks like stock.

### 3.10 La Bottega di Licia

- **URLs:** `…/la-bottega-di-licia` (both languages)
- **Summary:** the village's historic bar and grocery, for coffee, a light lunch, an informal dinner and small purchases. Boards of local cured meats and cheeses, traditional dishes and local wines; meat grilled in the fireplace on request; a corner selling preserves, vegetables in oil and artisan pasta.
- **Hard facts:** none on hours, telephone, address or prices.
- **Calls to action:** none.
- **Flags:** the title tag and meta description are the Osteria's. The English subtitle mistranslates the Italian shop category.
- **Assets:** two header images of the counter, red slicer and stocked shelves (1920×1080) and three small gallery images (768×824). The best Bottega picture, a brick-vaulted room with a laid table (1080×1350), sits on the restaurants index instead.

### 3.11 Bar

- **URLs:** `/it/resort-con-bar-vicino-siena` · `/en/resort-with-bar-near-siena-tuscany`
- **Summary:** the village meeting place. Coffee in the morning (espresso, caffè shakerato, marocchino, pastries), wines, sparkling wines and cocktails later; an interior of wood, felt and marble; local wines and oils on sale.
- **Hard facts:** open 08:00 to 14:00 and 17:30 to 22:00, closed on Tuesdays; telephone +39 0577 134 1115; the contact email is a Gmail address (the 2024 site used an address on the borgosanto.com domain). The wine list includes Amant Brunello, Rosso and Bianco.
- **Calls to action:** none. The 2024 site linked a bar menu PDF; this one does not.
- **Assets:** six images: interiors with green marble tables, a lit wall of bottles, a tea service seen from above.

### 3.12 Shopping

- **URLs:** `/it/vendita-olio-vino-toscana` · `/en/shopping-wine-oil-tuscany`
- **Summary:** 112 words on the Amant label. Organic extra-virgin olive oil, cold extracted. Wines that Amant selects and bottles each year: Brunello di Montalcino, Rosso di Montalcino and Bianco Sicilia. They can be tasted in the square, the restaurant and the bar, and bought in the shop on site.
- **Missing:** prices, formats, vintages, where the grapes and olives grow, hectares, mill, shipping, any way to order.
- **Tension:** the title tag promises buying directly from Borgo Santo's own cellar; the body says "selects and bottles", and one of the three wines is Sicilian.
- **Calls to action:** none.
- **Assets:** the bar's bottle wall, a generic olive-oil cruet and a generic wine pour. No picture of an Amant bottle or label.

### 3.13 Dove siamo / Where we are

- **URLs:** `/it/soggiorno-vicino-siena-toscana` · `/en/stay-near-siena-tuscany`
- **Summary:** the address, one paragraph duplicated from the Chiusure page, a Google Maps link and an embedded grey-styled Google map at regional zoom.
- **Hard facts:** Via Porta Senese 16, 53041 Chiusure (SI); map centred on 43.1761071, 11.5577785.
- **Missing:** directions, drive times, airports, railway stations, parking, transfers.
- **Asset:** a view down a brick lane to the well and rooftops (`1920-Chiusure_1355138.jpg`).

### 3.14 Gallery

- **URLs:** `/it/gallery` · `/en/gallery`
- **Summary:** 47 photos with four filters: Dintorni / Surroundings (6), Esterni / Outdoors (6, all pool), Interni / Indoors (9, all bar), Camere / Rooms (26).
- **Missing subjects:** food, the Osteria, the Bottega, the boutique, products, experiences, people.
- **Notes:** every image is 1024×768; alt texts read "Gallery 49" to "Gallery 95".

### 3.15 Offerte / Offers

- **URLs:** `/it/offerte-resort-vicino-siena` · `/en/offers-country-resort-near-siena-tuscany`
- **Summary:** an empty state saying there are no offers, with a "Prenota Ora / Book now" button to the engine. The page still sits in the main menu and is one of two recovery links on the 404 page.

### 3.16 Contatti, Dati societari, Privacy, 404

- **Contatti** (`/it/contatti` · `/en/contacts`): address, 0577 134 1121, +39 334 847 8846, info@borgosanto.com. No form, map, hours or named contact. Numbers and email in the page body are plain text. Only the footer number is a tap-to-call link, and it lacks the +39 prefix.
- **Dati societari** (`/it/dati-societari` · `/en/company-data`): ELLE OPERATIONS S.R.L.; registered office Chiusure, Via Porta Senese 16, 53041 Asciano (SI); VAT 02431660972; REA SI212023; paid-up share capital 10.000 (currency not stated). Its header photo, a lounge with floor-to-ceiling windows over the valley and the abbey, is one of the best interiors on the site and appears nowhere else.
- **Privacy** (`/it/privacy` · `/en/privacy`): a heading with an empty body in both languages in the served HTML. I found no script that fills it. This is a compliance exposure.
- **404:** bilingual text with links to Home and Offers.

---

## 4. Media assets

### 4.1 Video

| Asset | What it is | Technical facts | Judgement |
|---|---|---|---|
| <https://cdn.blastness.biz/video/1447/BorgoSanto_home2.mp4> | Home hero, autoplay, muted, looped | 1920×1080, 59.8 s, H.264 with an audio track, **43.2 MB**, last modified 27 March 2025 | Far too heavy for a first screen. Content not viewed frame by frame: UNVERIFIED. |
| <https://cdn.blastness.biz/storage/1447/screen.jpg> | Video poster | 1024×576, 8.7 KB, a plain black frame | The first impression on a slow connection is a black screen with a logo. |

### 4.2 Image stock in numbers

- 157 photo files, about **130 distinct shots**. By subject: residence interiors 66, bar 13, village and landscape 11, pool 10, experiences 8, Bottega 7, restaurant 5, wine 4, abbey 2, surroundings 2, oil 1, artichoke 1.
- Dimensions of the CDN originals: 69 at 1920×1080, 80 at 1024×768, a few odd formats (1080×1920, 1080×1350, 1080×1080, 768×824).
- File sizes: headers 92 to 415 KB (one at 787 KB), gallery images 56 to 290 KB. Good enough on screen up to 1920 px wide; not enough for sharp full-bleed display on high-density screens or for print. Whether larger masters exist is an open question.
- Alt texts are the page name plus a counter ("Borgo Santo 2", "Gallery 49"). None describes the picture.
- Ten files (seven distinct shots) carry a photographer credit in the file name (Alessandro Coyle): landscapes, village lanes and one interior. Licence terms are UNVERIFIED.
- People appear in about eight shots: a couple in the village (two frames), two guests in the pool, riders, cyclists, hands making pasta, a hand picking artichokes, and one black-and-white portrait of two chefs. There is no picture of a host, housekeeper, gardener or artisan.

### 4.3 Shortlist worth reusing

Base path for all files: `https://cdn.blastness.biz/storage/1447/`. Prefix with `https://cdn.blastness.biz/cdn-cgi/image/format=auto,w=1600/` for a resized copy.

| File | Shows | Used on | Original | Verdict |
|---|---|---|---|---|
| `top/1920-PiscinaDJI_0001.jpg` | Drone view: pool and pool house in olive terraces, village and church above | Borgo Santo | 1920×1080, 366 KB | Best establishing shot; explains the place in one frame |
| `gallery/1024-ChiusureDJI_0062.jpg` | Top-down drone view of the whole hamlet | Gallery | 1024×768, 221 KB | Ideal base for a map of the houses; low resolution |
| `top/1920-_1177118-Alessandro-Coyle.jpg` | The red-brick abbey among cypresses, hills in evening light | Home (Chiusure panel) | 1920×1080, 250 KB | Strong, specific to the place |
| `gallery/1024-_1177115-Alessandro-Coyle.jpg` | Crete Senesi ridges, farmhouse and cypresses | Open Graph image, Gallery | 1024×768, 200 KB | Strong; small |
| `top/1920-_1177122-Alessandro-Coyle.jpg` | Clay badlands below green fields at sunset | Chiusure | 1920×1080, 320 KB | Strong; shows the geology the copy talks about |
| `top/1920-_DSC4081-Alessandro-Coyle.jpg` | Brick lane, ramp and shuttered houses in the village | Chiusure, Gallery | 1920×1080, 357 KB | Good sense of arrival on foot |
| `top/1920-Piscina_DSC4967.jpg` | Waterline of the pool, olive trees, one cypress, haze beyond | Borgo Santo | 1920×1080, 341 KB | Calm and clean; good with text over it |
| `top/1920-Piscina_DSC0380.jpg` | Two guests in the pool seen through lavender | Borgo Santo, Pool, Contacts | 1920×1080, 341 KB | Rare image with people at ease |
| `top/1920-Chiusure_DSC5410.jpg` | Couple walking through the village, Amant tote bag in hand | Experiences | 1920×1080, 787 KB | Lifestyle shot that also shows the house brand |
| `top/1920-_DSC0031.jpg` | A hand placing artichokes in a wicker basket in the field | Chiusure | 1920×1080, 353 KB | The local product, unposed |
| `top/1080-Passeggiateacavallo.jpg` | Riders on a white road among broom in flower, abbey behind | Experiences | 1080×1080, 314 KB | Authentic; square crop limits use |
| `top/1920-_DSC0476.jpg` | Two cyclists riding out through the village gate | Experiences | 1920×1080, 332 KB | Authentic |
| `top/1920-_DSC4395.jpg` | Two pairs of hands kneading pasta dough on marble | Experiences | 1920×1080, 315 KB | Authentic, warm |
| `top/1920-Osteria4.jpg` | Osteria terrace on the square, brick house with green shutters | Restaurants index | 1920×1080, 415 KB | Better than the interior shot used on the home page |
| `verticali/1080-Bottega4.jpg` | Brick-vaulted room, wooden table laid with cured meats and wine | Restaurants index | 1080×1350, 281 KB | Most atmospheric food image on the site |
| `top/Bottega13.jpg` | Bottega counter, red slicer, shelves of products | Bottega | 1920×1080, 326 KB | Honest village shop |
| `top/1920-Bar_DSC5117.jpg` | Lit wall of bottles behind green marble tables | Borgo Santo, Bar, Shopping | 1920×1080, 389 KB | Good; the closest thing to a product shot |
| `top/1920-Bar_DSC3443.jpg` | Tea, biscuits and an old photo book on green marble, from above | Bar | 1920×1080, 351 KB | Useful detail shot |
| `top/1920-_DSC4314_Alessandro_Coyle.jpg` | Lounge with tall windows over the valley and abbey | Company data only | 1920×1080, 342 KB | Best interior with a view; currently hidden |
| `top/1920-PatriziaP_DSC4846.jpg` | Patrizia: beams, patterned cement tiles, teal sofas, arched windows | Patrizia, Residences index | 1920×1080, 343 KB | Warmest residence interior |
| `top/1920-Caterina-_DSC4353.jpg` | Caterina: lit fireplace, armchairs, kitchen beyond | Home (Residenze panel), Caterina, Residences index | 1920×1080, 349 KB | Usable; slightly over-processed |
| `top/1920-Chiusure_1355138.jpg` | View down a brick lane to the well and rooftops | Where we are | 1920×1080, 364 KB | Good scene-setter for an arrival section |

### 4.4 Images to avoid

- `top/1920-Mongolfiera.jpg`: vertical, heavily processed balloon over flat green meadows that do not look like the Crete Senesi.
- `top/1920-Vini10.jpg`, `top/1920-Vini3.jpg`, `top/1920-Vini4.jpg`, `top/1920-Vini8.jpg`: generic wine pours and glasses.
- `gallery/1024-OlioOliva2.jpg`: generic oil cruet with olives, not the house oil.
- `top/1080-tartufobianco.jpg`, `top/1920-Picnic.jpg`, `top/1920-Siena.jpg`: stock-looking.
- `top/1920-_DSC1784-HDR.jpg`: empty yellow dining room in heavy HDR with an exit sign.
- Most residence interiors: bright, wide-angle, empty rooms in a holiday-rental style.

---

## 5. Analysis

### (a) The story the site tells today, and what it leads with

- **It leads with atmosphere without words.** The first screen is a minute of video with a logo and no sentence. The first text a visitor meets is a panel called Il Borgo with a stock subtitle and a picture of the pool.
- **The sequence is an inventory of facilities:** place, village, rooms, activities, restaurants, bar. Each panel says what exists, in about 25 words, and sends the visitor away to an inner page.
- **The strongest material is one click down and borrowed from the village:** the abbey, the badlands, the artichoke festival, eighth-century origins. The Chiusure page is twelve times longer than the page about Borgo Santo itself.
- **The concept is never explained.** "Albergo diffuso" appears once in body copy, inside a paragraph on wine tasting. "Hotel" never appears. Nothing says that the houses are scattered around a living village, where reception is, or what service a guest receives.
- **What the story leaves out:** who is behind it, how the houses were restored, the people who cook and host, the house label Amant, any view of the future. The larger project in the brief (five-star level, works under way, second hotel, villas, new restaurants) is invisible.
- **Commercial frame:** title tags and meta descriptions sell "best price" and "exclusive benefits", while the page for offers is empty and no rate is shown anywhere.

### (b) Tone of voice

**Italian**

- **Register:** brochure Italian, heavy on evaluative adjectives. Counts across roughly 4,500 words, by word stem: tipic- 14, unic- 13, tradizion- 13, comfort 13, autentic- 11, relax 9, perfett- 9, mozzafiato 8, indimenticabil- 7, raffinat- 7, accoglient- 7, incantevol- 6, splendid- 6, esclusiv- 5, oasi 4, magia 4.
- **Mixed address:** informal singular and plural address alternate (about 28 "tu" forms against 43 "voi" forms). On the Experiences page one sentence about the balloon flight opens with a singular imperative and ends with a plural pronoun.
- **Translated-from-English layer:** the opening line of the site is the clearest case. It reads: "Arroccato in una medievale Toscana, a 20 miglia da Siena, un'oasi di serenità." (borgosanto.com, Italian home page). The adjective has moved from the hilltop to the region, the distance is in miles, and the sentence has no verb. The same layer gives a calque for "mesmerizing" on the Borgo Santo page and a rare literary word for "vernacular" on the Chiusure page.
- **Native layer (2025):** fluent but inflated, with English-style capitals in the picnic paragraph, a misspelt "rinomato" in the wine-tasting block, a missing noun in the home-page restaurant blurb and a typo in the Experiences meta description.
- **Anglicisms as labels:** Shopping, Gallery, Wine tasting, E-bike, lunch/dinner box. Hidden headings in English ("Room list", "Photo gallery list") sit inside Italian pages.

**English**

- **Legacy layer (2024, written in English):** the home intro, the Chiusure page, the bar and the oil and wine text. Assured, lightly ironic in places (the aside about Florentines on the Chiusure page), with concrete detail. This is the best writing on the site.
- **Translated layer (2025):** boutique, pool, experiences, Osteria, Bottega and every residence. Readable but stiff, with false friends and calques: "suggestive" for evocative (twice), "comfort zone" as a room amenity (on nine residence pages), "chopping boards" for meat and cheese platters, "Food Bars" for the Bottega, "Balloon" as a heading, lavender described as trees.
- **Typos and slips:** "from" misspelt twice in the Osteria hours, "country" misspelt in the Borgo Santo meta description, a misspelt "luscious" on two pages, a doubled preposition in the home meta description, and several misspellings in the English menu PDF.
- **Inconsistent spelling:** British and American forms alternate, once within a single home-page panel.
- **Counts across roughly 4,200 words, by stem:** comfort- 19, unique 14, relax- 13, discover 13, tradition- 10, typical- 10, perfect 10, authentic 9, breathtaking 7, unforgettable 7, enchant- 6, exclusive 5.
- **Verdict:** the English reads as two authors, one of them a machine. A luxury advisor would notice within two pages.

**A loss worth naming:** the 2024 English residence pages described real things (bed type, a named toiletries brand, cotton quality, heated towel rails, views of Montalcino and Siena). The 2025 rewrite replaced them with an amenity list of Wi-Fi, LCD TV and hairdryer.

### (c) Inconsistencies and gaps

**Ten or twelve residences?**

Twelve is what the site publishes and sells today. Ten is a leftover.

- The menu, the residences index, `sitemap.xml` and `llms.txt` all list twelve, each with its own page and booking button.
- The "10 residences" sentence appears four times: Italian and English home, Italian and English residences index.
- The same English sentence, including the phrase about casas, suites and studios, is on the 2024 home page in the Wayback Machine.
- The 2024 residences page lists nine: five casas (Beatrice, Caterina, Diana, Eleonora, Gina), two suites (Luna, Maria) and two studios (Franca, Jenner). It names a tenth, Studio Angelica, as connectable to Beatrice and Caterina. Nine plus Angelica gives the ten.
- Ortensia, Isabella and Patrizia are new on the 2025 site (captured from June 2025). Isabella's page is cloned from Ortensia's, and Isabella and Patrizia are appended after the alphabetical list.
- Angelica has no page today (404 in both languages) but is still named on Caterina's page.
- Occupancy has shifted too. The 2024 Casa Beatrice page offered up to 3 guests with a sofa bed, and up to ten when joined with Caterina and Angelica. Today Beatrice is sold for 2, and Caterina's page says up to eight for the joined houses.
- Third-party listings still say 10 rooms (Trip.com, loaded; Travelocity, via a search summary).
- **Open point:** whether Angelica still exists as a separate unit, which would make thirteen, and which houses are closed for works.
- **Observation (inference, not a site statement):** the names run through the alphabet, A to P (Angelica, Beatrice, Caterina, Diana, Eleonora, Franca, Gina, Isabella, Jenner, Luna, Maria, Ortensia, Patrizia), with H, K and N unused.

**Other inconsistencies**

| Where | Problem |
|---|---|
| Isabella (both languages) | Title tag, meta description, Open Graph image and all six photos are Ortensia's |
| La Bottega di Licia (both languages) | Title tag and meta description are the Osteria's |
| Gina | 100 m² and 120 m² in the same text; two bedrooms and three bedrooms |
| Caterina | English text says 56 m² (the 2024 figure); list says 72 m² |
| Luna | 96 m² in the text, 95 m² in the list |
| Eleonora | English amenities list lacks beds and bathroom |
| Osteria menu | Italian and English buttons open two different menus, both dated spring 2023 |
| Chiusure page | Abbey dates differ between languages; several historical and geographical slips (section 3.5) |
| Bar | Contact email on a free webmail domain; other outlets use the house domain |
| Shopping | "Own cellar" in the title tag against "selects and bottles" in the text; a Sicilian white in a Tuscan estate range; bar page calls the range locally produced |
| Positioning words | Albergo diffuso, country resort, holiday apartments and resort used for the same place |
| Offers | Empty page in the main menu while metadata promises best rates and exclusive benefits |
| Privacy | Empty in both languages |
| `/en` | Returns 404 |
| Address | Site: Via Porta Senese 16. Trip.com: number 12. OpenTable (Osteria): Vicolo del Pozzo 5 |
| Pool hours | Site: 10:00 to 19:00. Third-party listings: 10:30 to 18:00 (search summary) |
| Freshness | Latest sitemap date is 16 August 2025, sixteen months before this audit |

### (d) What a five-star guest or luxury travel advisor looks for and does not find

Each "not found" below was checked by searching the body copy of all 60 pages.

| Topic | What they look for | On the site today |
|---|---|---|
| Category | Star rating, affiliations, awards, press | Nothing. No mention of stars, awards or press. Third-party sites disagree: Trip.com shows 3 stars, a Travelocity search summary says 4 (low confidence; the official classification is an open question) |
| Arrival | Drive times, airports, private aviation, rail, transfers, where to leave the car in a walled village, luggage help, where reception is | Address and a map. The words parking, airport, transfer and taxi never appear. Third-party listings say there is no on-site parking |
| Reception and service | Hours, concierge, pre-arrival contact, check-in and check-out | Nothing. Trip.com shows check-in 14:00 to 18:30, check-out by 10:30 and limited front-desk hours with Tuesday closure (third-party, low confidence) |
| In the house | Bed size, linen, toiletries, coffee, minibar, bathrobes, daily housekeeping, turndown | Kitchen, Wi-Fi, air conditioning, TV, hairdryer. The 2024 site named king beds, Salvatore Ferragamo toiletries, Egyptian cotton and heated towel rails |
| Breakfast | Where, what, included or not | Never mentioned. Third-party listings show a continental breakfast for a fee, 08:00 to 10:00 |
| Dining detail | Current menus, tasting menu, sourcing, private dining, dining in the house, dietary needs | Two 2023 PDFs with osteria prices under copy that promises high-level gastronomy. No private or in-house dining |
| Wellness | Spa, treatments, yoga, gym, pool details | The pool only, without size, heating or service |
| Privacy and exclusivity | Buy-out of the village or a group of houses, villas, private pool | One line about joining Caterina with two neighbours for eight guests |
| Rates and availability | From-rates, seasons, minimum stay, cancellation, advisor contact and terms | Nothing on the site; the engine could not be read |
| Weddings and events | Venues, capacity, exclusive use, the abbey as a setting | Nothing |
| Estate oil and wine | Land, production, tasting, purchase, shipping | 112 words, no origin, no way to buy |
| Sustainability | Restoration approach, energy, local employment, community | Nothing |
| People | Owner, general manager, hosts, artisans, founding story | The chef only |
| Families, pets, access | Cots, extra beds, pet policy, step-free houses | Nothing; several houses are reached by stairs |
| Season | Opening period, winter closure | Only "pool from April" |
| Trust | Guest reviews, press quotes | Nothing |
| The project | Restorations, what opens when | Nothing |

### (e) The booking path

- **Engine:** Blastness, at `https://www.blastnessbooking.com/reservations/index.html?lingua_int=ita&id_albergo=25442&dc=2972&id_stile=19345` (English: `lingua_int=eng`).
- **Entry points:** 13 per language. The 12 residence pages ("Verifica disponibilità / Check availability", same tab) and the Offers page ("Prenota Ora / Book now"). None in the server HTML of the home page, the header, the menu or the residences index. A fourteenth comes from the vendor widget script, configured to add a "Prenota ora / Book now" button with a date form on every page and, on mobile, a bar with book, directions and call.
  > Corrected by fact-check: was "None on the home page, in the header, in the menu or on the residences index." The widget is enabled in the vendor's configuration for this site (read in the script payload, not seen in a rendered browser). The click count in the next line describes the in-page links only.
- **Clicks from the home page:** scroll three panels, open Residenze, pick a house, click the button. Three clicks and a long scroll before any date can be entered.
- **No context is passed:** all twelve buttons carry the same URL, with no residence and no dates. A guest who chose Gina lands on a generic start.
- **First step:** Blastness's consent script labels `/reservations/index.html` with the page code `IBECAL` in engine type `ADV`, followed by `risultato.html` (results) and `dati.html` (guest details). I read that as a calendar-first flow; this is an inference from code names. I could not load the page (HTTP 403, bot challenge), so the look of the first step, visible rates, minimum stays and cancellation terms are **UNVERIFIED**.
- **Rates on the site:** none. No price, currency sign, "per night", minimum stay or cancellation term appears in any page body.
- **Third-party price signal:** Trip.com showed an average "from" price of GBP 255, based on its own data for 15 to 21 December (page fetched 14 December 2026; third-party, low confidence, not a published rate).
- **Restaurant:** Osteria Il Pozzo takes reservations through OpenTable. The Bottega and the bar have no online booking; the Bottega page gives no telephone number.
- **Experiences:** no booking link, price or enquiry form.
- **Products:** oil, wine and boutique items cannot be bought online.
- **Other contact routes:** no form, no newsletter, no WhatsApp link. A vendor chatbot labelled "AI Agent" is configured in the booking-widget script.
  > Corrected by fact-check: was "no chat". The widget payload for this site contains a chatbot with the header "AI Agent" and a welcome message about check-in, check-out and services (read in the script, not seen in a rendered browser).

### (f) Verified on-site facts a new home page can reuse

Each fact is stated by the current site. "Verified" means verified as published there, not independently.

| # | Fact | Source |
|---|---|---|
| 1 | Borgo Santo presents itself as an albergo diffuso in Chiusure | <https://www.borgosanto.com/it/albergo-diffuso-vicino-siena-toscana> |
| 2 | Address: Via Porta Senese 16, 53041 Chiusure (SI) | <https://www.borgosanto.com/it/contatti> |
| 3 | Telephone 0577 134 1121, mobile +39 334 847 8846, info@borgosanto.com | <https://www.borgosanto.com/it/contatti> |
| 4 | Map position 43.1761071, 11.5577785 | <https://www.borgosanto.com/it/soggiorno-vicino-siena-toscana> |
| 5 | Chiusure lies between Buonconvento and Asciano in the Crete Senesi, south of Siena | <https://www.borgosanto.com/it/cosa-vedere-a-chiusure-toscana> |
| 6 | Siena is 35 km away | <https://www.borgosanto.com/it/cosa-vedere-a-chiusure-toscana> |
| 7 | The village dates from the eighth century and grew around the church of Sant'Angelo in Luco | <https://www.borgosanto.com/it/cosa-vedere-a-chiusure-toscana> |
| 8 | The Abbey of Monte Oliveto Maggiore stands on a wooded hill next to the village, with frescoes by Luca Signorelli and Sodoma | <https://www.borgosanto.com/it/cosa-vedere-a-chiusure-toscana> |
| 9 | Chiusure holds a four-day artichoke festival at the end of April | <https://www.borgosanto.com/it/cosa-vedere-a-chiusure-toscana> |
| 10 | The village borders the Val d'Orcia, on the UNESCO list since 2004 | <https://www.borgosanto.com/it/cosa-vedere-a-chiusure-toscana> |
| 11 | The land around grows olives, vines, orchards and white truffles | <https://www.borgosanto.com/it/soggiorno-vicino-siena-toscana> |
| 12 | Twelve residences are listed, from 30 to 120 m², for two to five guests | <https://www.borgosanto.com/it/appartamenti-per-soggiorno-vicino-siena> |
| 13 | Every residence has a full kitchen, Wi-Fi and air conditioning | <https://www.borgosanto.com/it/appartamenti-per-soggiorno-vicino-siena/beatrice> (and the other eleven) |
| 14 | Materials named: Sienese terracotta floors and period furniture (Beatrice), exposed beams and mosaic bathroom details (Caterina and others) | <https://www.borgosanto.com/it/appartamenti-per-soggiorno-vicino-siena/beatrice> · <https://www.borgosanto.com/it/appartamenti-per-soggiorno-vicino-siena/caterina> |
| 15 | Beatrice and Eleonora look onto the abbey; Diana sits above it, facing the badlands at sunset | <https://www.borgosanto.com/it/appartamenti-per-soggiorno-vicino-siena/beatrice> · <https://www.borgosanto.com/it/appartamenti-per-soggiorno-vicino-siena/diana> |
| 16 | Gina and Jenner are on Piazza del Pozzo; Eleonora, Franca, Maria and Patrizia are on or overlook the village square | <https://www.borgosanto.com/it/appartamenti-per-soggiorno-vicino-siena/gina> · <https://www.borgosanto.com/it/appartamenti-per-soggiorno-vicino-siena/jenner> |
| 17 | Gina's furniture was made by craftsmen from Chiusure and the Val d'Orcia | <https://www.borgosanto.com/it/appartamenti-per-soggiorno-vicino-siena/gina> |
| 18 | Caterina has a fireplace; Gina has a bathtub | <https://www.borgosanto.com/it/appartamenti-per-soggiorno-vicino-siena/caterina> |
| 19 | The pool is a panoramic infinity pool among olive trees and lavender, facing the badlands, open daily from April, 10:00 to 19:00, for guests only | <https://www.borgosanto.com/it/albergo-diffuso-vicino-siena-toscana/piscina> |
| 20 | Osteria Il Pozzo is on the main square: lunch 12:30 to 14:30, dinner 19:30 to 22:00, closed Tuesdays | <https://www.borgosanto.com/it/dove-mangiare-vicino-siena-toscana/osteria-il-pozzo> |
| 21 | Its chef is Giovanni Della Coletta | <https://www.borgosanto.com/it/dove-mangiare-vicino-siena-toscana/osteria-il-pozzo> |
| 22 | The Osteria takes bookings on OpenTable | <https://www.borgosanto.com/it/dove-mangiare-vicino-siena-toscana/osteria-il-pozzo> |
| 23 | La Bottega di Licia is the village's historic bar and grocery, with boards of local cured meats and cheeses and meat grilled in the fireplace on request | <https://www.borgosanto.com/it/dove-mangiare-vicino-siena-toscana/la-bottega-di-licia> |
| 24 | The bar opens 08:00 to 14:00 and 17:30 to 22:00, closed Tuesdays, in an interior of wood, felt and marble | <https://www.borgosanto.com/it/resort-con-bar-vicino-siena> |
| 25 | The house label is Amant: organic cold-extracted extra-virgin olive oil; Brunello di Montalcino, Rosso di Montalcino and a white | <https://www.borgosanto.com/it/vendita-olio-vino-toscana> |
| 26 | A boutique sells linen, wool and cashmere scarves, hand-painted linen tea towels and homeware | <https://www.borgosanto.com/it/albergo-diffuso-vicino-siena-toscana/boutique> |
| 27 | Experiences offered: truffle hunting, pasta class, horse riding, e-bikes, balloon flights, wine tastings with shuttle, picnic baskets | <https://www.borgosanto.com/it/esperienze-vicino-siena-toscana> |
| 28 | Operating company: ELLE OPERATIONS S.R.L., VAT 02431660972, REA SI212023 | <https://www.borgosanto.com/it/dati-societari> |
| 29 | Instagram `borgosanto_chiusure`, Facebook `borgosanto` | <https://www.borgosanto.com/> (footer) |

**Do not reuse without confirmation from Borgo Santo**

- The figure of ten residences, and any total until the current count is confirmed.
- Sizes for Caterina, Gina, Luna and Eleonora.
- The abbey's dates and founding story, the Lombard reference, the Palio date, the national-park label, the limestone cliffs, and the claim that Chiusure is the highest point of the Crete Senesi.
- Best-rate and exclusive-benefit promises.
- Any wording that presents Amant as the estate's own cellar or as locally grown, above all for the Sicilian white.
- Menu content, prices and chef details, since both menus date from 2023.
- Pool hours, which differ on third-party listings.
- Details found only on the archived 2024 site: king beds, Salvatore Ferragamo toiletries, Egyptian cotton linen, heated towel rails, and the arrival figures in section 6.

---

## 6. What the 2024 site had that the 2025 site lost

Source: Wayback Machine captures of `borgosanto.com` from March 2024 to April 2025 (Next.js with a Sanity CMS, English-first with an Italian toggle, roughly 15 pages: home, residences, Chiusure, directions, dining, bar).

- **An arrival page.** Scenic route from Siena through Taverne d'Arbia and Asciano in about 50 minutes; Florence about 1 h 50 min by car. Airports: Florence 147 km, Pisa 155 km, Rome Fiumicino 243 km. Private aviation: Siena Ampugnano 49 km, Perugia 101 km. Railway stations at Asciano and Buonconvento, 15 minutes each, with taxis. All of this needs reconfirming before reuse.
- **A typology.** Residences were sorted into casas, suites and studios with a filter.
- **Luxury details per residence.** Bed type, a named toiletries brand, cotton quality, heated towel rails, antique furniture, specific views.
- **Livelier English.** Short, concrete, confident sentences written by someone at home in the language.
- **Own-domain email for the bar,** a bar menu PDF and the bar's location (Piazza del Pozzo).
- **Product formats.** The bar page listed Amant olive oil at 500 ml and wine at 750 ml. The live site gives no formats.
- **A chef's story.** The dining page said the chef works with his son and that bread and pasta are made by hand every day.
- **What it lacked:** an Italian-first version, experiences, pool, boutique, Bottega, gallery and any booking-engine link. The captured pages offer only email, telephone and a map link.

---

## 7. Implications and recommendations

### For the home page and brand note

1. **Say what it is in the first screen.** One sentence that explains the idea: a medieval hill village run as a hotel, with its houses around Piazza del Pozzo, an osteria, a bottega, a bar, a pool in the olive terraces below and the abbey next door. Every element is on the current site; the pool's position is read from the drone photograph.
2. **Give the booking entry a fixed place.** Dates and "check availability" in the header on every screen, linking to the existing Blastness URL or to a clearly labelled placeholder.
3. **Replace the facility carousel with a narrative order:** the village and the idea; the houses (with a plan of the hamlet, three or four featured, real sizes); the table (Osteria, Bottega, bar, with hours); the land (Amant, artichoke, truffle, only what is verified); days out by season; arrival; the next chapter; contact.
4. **Add "the next chapter" honestly.** A short block on the restoration programme and the five-star ambition, worded from the brief only, with no invented dates.
5. **Write to rules that fix today's faults.** One form of address per language. Kilometres in Italian. One English spelling standard. A fixed noun for the accommodation (case or residenze, never apartments). A banned list built from the counts in section 5(b). Nouns and numbers before adjectives.
6. **Choose images from the shortlist in 4.3** and state in the brand note which were dropped and why (stock look, HDR, empty rooms). Use a still or a short light loop in place of the 43 MB video.
7. **In "what changed", cite evidence:** 10 corrected to 12, the concept explained, booking moved to the first screen, arrival restored, clichés cut, stock images removed, two languages written rather than translated.

### For the dashboard

8. **"Already operating" is the scenario the public site supports best.** It gives a realistic shape: twelve units of 30 to 120 m² for two to five guests, three food and drink outlets, a pool, a boutique and a shop.
9. **Use made-up data, as the brief asks, and label it on screen,** so that invented figures are not mistaken for Borgo Santo's results.
10. **Include a data-quality view.** The site's own conflicts (sizes, bedroom counts, cloned pages, differing hours and addresses on third-party listings) show why one record per unit, feeding the site and the channels, belongs on a management dashboard.

### For the 90-day page

11. **Open with a two-week repair list,** all from this audit: residence count; Isabella and Bottega metadata and photos; conflicting sizes; current menus as web pages; privacy policy; `/en` redirect; bar email on the house domain; tap-to-call numbers; poster image and lighter video; alt texts; hide or fill Offers; historical slips on the Chiusure page.
12. **Put a booking entry on every page** and pass the chosen residence and dates to the engine if Blastness allows it.
13. **Measure before changing more.** No analytics tag is visible in the page source; confirm what is tracked and set a baseline.
14. **Restore what advisors need:** arrival, reception hours, breakfast, housekeeping, parking, season, and a contact for the trade.
15. **Align third-party listings** with the site: number of units, address, pool hours, check-in times.
16. **Commission the missing photographs:** people, food, beds and bathrooms, front doors, Amant products, the boutique, winter.
17. **Set a translation routine:** written Italian and edited English, with one glossary for the place names and house terms.

---

## 8. Open questions

**For Borgo Santo**

1. How many residences can be sold today, and is Angelica still a separate unit? Which houses are closed for works, and until when?
2. What is the official classification today, and what may be said in public about the five-star project, the second hotel, the villas and the new restaurants?
3. Is Amant grown and pressed on land belonging to the estate, or selected and bottled under the label? Why a Sicilian white?
4. Are the 2024 room details (king beds, toiletries brand, linen) still true?
5. Is the chef named on the site still in post, and what are today's menus and prices?
6. What are the rates, seasons, minimum stays and opening period? Is the property open in winter?
7. Is breakfast served, where, and is it included? Where do guests park?
8. Who owns the photographs and the video, and do larger masters exist?
9. Is the site bound to the Blastness template and engine, or can the front end change?
10. Is the privacy page meant to be empty?

**For the candidate**

11. Should the prototype use Borgo Santo's own photographs from the CDN, with a credit line, or placeholders?
12. Which language leads on the published prototype: Italian, as on the live site, or English for the reviewers?
13. Should the dashboard carry the real residence names, or fictional ones in the same style?

---

## Sources

**Borgo Santo website (fetched 14 December 2026)**

- [Home, Italian](https://www.borgosanto.com/) · [Home, English](https://www.borgosanto.com/en/index)
- [sitemap.xml](https://www.borgosanto.com/sitemap.xml) · [robots.txt](https://www.borgosanto.com/robots.txt) · [llms.txt](https://www.borgosanto.com/llms.txt)
- [Borgo Santo, IT](https://www.borgosanto.com/it/albergo-diffuso-vicino-siena-toscana) · [EN](https://www.borgosanto.com/en/country-resort-near-siena-tuscany)
- [Boutique, IT](https://www.borgosanto.com/it/albergo-diffuso-vicino-siena-toscana/boutique) · [EN](https://www.borgosanto.com/en/country-resort-near-siena-tuscany/boutique)
- [Piscina, IT](https://www.borgosanto.com/it/albergo-diffuso-vicino-siena-toscana/piscina) · [Pool, EN](https://www.borgosanto.com/en/country-resort-near-siena-tuscany/pool)
- [Chiusure, IT](https://www.borgosanto.com/it/cosa-vedere-a-chiusure-toscana) · [EN](https://www.borgosanto.com/en/what-to-see-chiusure-tuscany)
- [Residenze, IT](https://www.borgosanto.com/it/appartamenti-per-soggiorno-vicino-siena) · [Residences, EN](https://www.borgosanto.com/en/holiday-apartments-near-siena-tuscany)
- Residence pages, IT: [Beatrice](https://www.borgosanto.com/it/appartamenti-per-soggiorno-vicino-siena/beatrice) · [Caterina](https://www.borgosanto.com/it/appartamenti-per-soggiorno-vicino-siena/caterina) · [Diana](https://www.borgosanto.com/it/appartamenti-per-soggiorno-vicino-siena/diana) · [Eleonora](https://www.borgosanto.com/it/appartamenti-per-soggiorno-vicino-siena/eleonora) · [Franca](https://www.borgosanto.com/it/appartamenti-per-soggiorno-vicino-siena/franca) · [Gina](https://www.borgosanto.com/it/appartamenti-per-soggiorno-vicino-siena/gina) · [Jenner](https://www.borgosanto.com/it/appartamenti-per-soggiorno-vicino-siena/jenner) · [Luna](https://www.borgosanto.com/it/appartamenti-per-soggiorno-vicino-siena/luna) · [Maria](https://www.borgosanto.com/it/appartamenti-per-soggiorno-vicino-siena/maria) · [Ortensia](https://www.borgosanto.com/it/appartamenti-per-soggiorno-vicino-siena/ortensia) · [Isabella](https://www.borgosanto.com/it/appartamenti-per-soggiorno-vicino-siena/isabella) · [Patrizia](https://www.borgosanto.com/it/appartamenti-per-soggiorno-vicino-siena/patrizia)
- Residence pages, EN: same slugs under [/en/holiday-apartments-near-siena-tuscany/](https://www.borgosanto.com/en/holiday-apartments-near-siena-tuscany/caterina)
- [Esperienze, IT](https://www.borgosanto.com/it/esperienze-vicino-siena-toscana) · [Experiences, EN](https://www.borgosanto.com/en/experiences-near-siena-tuscany)
- [Ristoranti, IT](https://www.borgosanto.com/it/dove-mangiare-vicino-siena-toscana) · [Restaurants, EN](https://www.borgosanto.com/en/where-to-eat-near-siena-tuscany)
- [Osteria Il Pozzo, IT](https://www.borgosanto.com/it/dove-mangiare-vicino-siena-toscana/osteria-il-pozzo) · [EN](https://www.borgosanto.com/en/where-to-eat-near-siena-tuscany/osteria-il-pozzo)
- [La Bottega di Licia, IT](https://www.borgosanto.com/it/dove-mangiare-vicino-siena-toscana/la-bottega-di-licia) · [EN](https://www.borgosanto.com/en/where-to-eat-near-siena-tuscany/la-bottega-di-licia)
- [Bar, IT](https://www.borgosanto.com/it/resort-con-bar-vicino-siena) · [EN](https://www.borgosanto.com/en/resort-with-bar-near-siena-tuscany)
- [Shopping, IT](https://www.borgosanto.com/it/vendita-olio-vino-toscana) · [EN](https://www.borgosanto.com/en/shopping-wine-oil-tuscany)
- [Dove siamo, IT](https://www.borgosanto.com/it/soggiorno-vicino-siena-toscana) · [Where we are, EN](https://www.borgosanto.com/en/stay-near-siena-tuscany)
- [Gallery, IT](https://www.borgosanto.com/it/gallery) · [EN](https://www.borgosanto.com/en/gallery)
- [Offerte, IT](https://www.borgosanto.com/it/offerte-resort-vicino-siena) · [Offers, EN](https://www.borgosanto.com/en/offers-country-resort-near-siena-tuscany)
- [Contatti, IT](https://www.borgosanto.com/it/contatti) · [Contacts, EN](https://www.borgosanto.com/en/contacts)
- [Dati societari, IT](https://www.borgosanto.com/it/dati-societari) · [Company data, EN](https://www.borgosanto.com/en/company-data)
- [Privacy, IT](https://www.borgosanto.com/it/privacy) · [EN](https://www.borgosanto.com/en/privacy)
- [/en/ (returns 404)](https://www.borgosanto.com/en/)

**Documents and media on the site's CDN**

- [Menu PDF linked from the Italian page](https://cdn.blastness.biz/storage/1447/documents/BS_Restaurant_Menu_Booklet.pdf)
- [Menu PDF linked from the English page](https://cdn.blastness.biz/storage/1447/documents/Menu_Ristorante_Maggio.pdf)
- [Hero video](https://cdn.blastness.biz/video/1447/BorgoSanto_home2.mp4) · [Video poster](https://cdn.blastness.biz/storage/1447/screen.jpg)
- [Logo](https://cdn.blastness.biz/logos/1447/2484/logo.png)
- [Adobe Fonts stylesheet](https://use.typekit.net/bvl0ntn.css)
- [Blastness consent script, with the booking-step map](https://bcm-public.blastness.com/init.js?v=2&l=ita)

**Booking and reservation links (not readable by automated fetch)**

- [Blastness booking engine, Italian](https://www.blastnessbooking.com/reservations/index.html?lingua_int=ita&id_albergo=25442&dc=2972&id_stile=19345) (HTTP 403, bot challenge)
- [OpenTable reservation link for Osteria Il Pozzo](https://www.opentable.it/restref/client/?restref=325377&lang=it-IT) (no response)

**Archived versions of the previous site (Wayback Machine)**

- [Home, 28 March 2024](https://web.archive.org/web/20240328145344/https://borgosanto.com/)
- [Home, 24 April 2025](https://web.archive.org/web/20250424160421/https://borgosanto.com/)
- [Residences, 14 July 2024](https://web.archive.org/web/20240714162230/https://borgosanto.com/residences)
- [Casa Beatrice, 14 July 2024](https://web.archive.org/web/20240714162039/https://borgosanto.com/residences/casa-beatrice)
- [Directions, 14 July 2024](https://web.archive.org/web/20240714174526/https://borgosanto.com/directions)
- [Dining, 14 July 2024](https://web.archive.org/web/20240714163704/https://borgosanto.com/dining)
- [Bar, 14 July 2024](https://web.archive.org/web/20240714174933/https://borgosanto.com/bar)

**Third-party listings (cross-check only)**

- [Trip.com listing](https://uk.trip.com/hotels/asciano-hotel-detail-108597073/albergo-diffuso-borgo-santo) (loaded)
- [Booking.com listing](https://www.booking.com/hotel/it/albergo-diffuso-borgo-santo-asciano.html) (search summary only; page returned empty)
- [Hotels.com listing](https://www.hotels.com/ho3102896800/albergo-diffuso-borgo-santo-asciano-italy) (search summary only)
- [Travelocity listing](https://www.travelocity.com/Asciano-Hotels-Albergo-Diffuso-Borgo-Santo.h96934275.Hotel-Information) (search summary only)
- [OpenTable listing for Osteria Il Pozzo](https://www.opentable.com/r/osteria-il-pozzo-chiusure?lang=it) (search summary only)
- [ViaMichelin listing](https://www.viamichelin.pl/maps/hotels/poi/asciano-53041-2e7a7386) (search summary only)
