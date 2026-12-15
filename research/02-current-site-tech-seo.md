# Borgo Santo: audit of the current website

Technical, SEO, performance, accessibility and coded visual identity.
Target: https://www.borgosanto.com (IT default, EN at `/en/index`). Audit date: 14 December 2026.
Research strand 02. Source tags like [S1] refer to the "Sources" list at the end.

## Executive summary (10 lines)

1. **Platform.** A template build on the Blastness "Cube" hotel CMS (theme "Pegasus"), live in this form since spring 2025; booking engine, consent banner, chatbot, tag containers, fonts and CDN all come from the same vendor, so the brand controls very little of its own stack. [S1][S40][S45]
2. **Weight.** The hero is one 43.2 MB, 60-second 1080p MP4 with an audio track and a solid-black poster; lab runs transferred 17 to 21 MB before the test ended, about 90% of it video, and the chatbot avatar alone is a 1.04 MB PNG. [S32][S33][S35][S42]
3. **Lab scores.** Google's PageSpeed API was rate-limited (HTTP 429), so Lighthouse 13.7 was run through Microlink: home mobile 68 performance / 98 accessibility / 73 best practices / 92 SEO (LCP 2.8 to 3.2 s, TBT 0.9 to 1.2 s); desktop 90 / 98 / 73 / 92. No field (CrUX) data was obtained. [S41][S42]
4. **SEO template.** 60 indexable URLs (30 IT + 30 EN); 56 of 60 titles and 59 of 60 descriptions say "Siena", 54 descriptions promise the best price, while "Crete Senesi", "Monte Oliveto" and "Asciano" appear in no title, description or H1. [S1][S4]
5. **Errors in production.** Isabella carries Ortensia's metadata, La Bottega di Licia carries Osteria Il Pozzo's, `/en` and `/en/` return 404, x-default points to Italian, descriptions contain typos, Italian pages show English template headings, and the home page says 10 residences while the site lists 12. [S6][S8][S10][S11][S23]
6. **Thin content, no capture.** Median 106 (IT) / 95 (EN) words per page, 52 of 60 pages under 200 words; no form, newsletter, FAQ, journal or press page anywhere; the experiences page has 935 words and no call to action. [S12][S16]
7. **Tracking and consent.** Two GTM containers: the paid-media one has 11 of 14 tags paused, the GA4 one records page views, phone/mail clicks and booking-engine e-commerce only; no Meta pixel. Code reading (not runtime-tested) suggests the first scroll or click is stored as a cookie choice and, in the configured "v1" mode, signals full consent to Google. [S26][S27][S28][S29]
8. **Accessibility.** The automated score is high, but the site's own statement declares only partial WCAG 2.1 AA conformance; there is no `<main>`, no skip link, no focus styling, keyboard scrolling is disabled, menu controls are `<div>`s, 390 of 594 image alts are auto-numbered, and the subtitle colour #b3bdb6 on white is 1.93:1. [S1][S27][S42]
9. **Identity as coded.** Two Adobe Fonts serifs (The Seasons for headings, IvyPresto Display for everything else, including 15 px light body text), a sage and stone palette (#657063, #b3bdb6, #efeeec, #f8f5f0, #434343), a 10,000 x 1,000 px raster wordmark, Font Awesome Pro icons from two kits, and fullPage.js snap-scroll panels. [S1][S24][S25][S34]
10. **Search footprint.** Google itself could not be queried (consent and JavaScript walls, not bypassed). In the indexes that could be read, the brand query is shared with or led by Borgo Santo Pietro, the site is absent from the first 20 results for "albergo diffuso Toscana" and "hotel Crete Senesi", and it sits at position 13, behind OTAs, for "hotel Chiusure". [S46][S48][S49]

---

## 0. Method and limits

**How the audit was done.** Read-only fetches of public URLs with curl and a generic browser user agent on 14 December 2026: all 60 sitemap URLs, response headers, the inline CSS, the vendor scripts the page references, HEAD requests on media, and the public Lighthouse and search endpoints listed below. No login, no form submission, no cookie acceptance, no browser automation.

**What was blocked or unavailable (stated plainly).**

| Source | Outcome |
|---|---|
| Google PageSpeed Insights API (mobile and desktop) | HTTP 429 "Quota exceeded ... Queries per day" on three attempts; no PSI scores and no CrUX field data. [S41] |
| Microlink Lighthouse endpoint (substitute) | Worked for 5 runs (home mobile, home desktop, EN home, Osteria page, one residence page), then returned its daily rate limit. [S42] |
| Google Search results | curl received a JavaScript-required page; a second fetcher was redirected to consent.google.com. Consent was not accepted, so no Google result page was read. [S48] |
| Bing | Returned "no results" for every query to this client, including a control query, and unrelated results to a second fetcher. Treated as unusable, not as evidence. [S48] |
| DuckDuckGo (HTML endpoint) | One `site:` query answered, then a bot challenge. Not bypassed. [S47] |
| Startpage | Bot challenge (proof-of-work). Not bypassed. [S48] |
| Brave Search | Seven queries answered, then HTTP 429. [S46] |
| Blastness booking engine | HTTP 403 Cloudflare challenge. Not bypassed; booking pages were not audited. [S31] |
| Booking.com and Tripadvisor listings | JavaScript challenge and HTTP 403. Not read. [S50] |
| Agent search tool | US-based index, not Google; its shared call budget ran out during the session, so two planned queries were not run. |

**Evidence levels used below.** "Measured" = read directly from a response. "Lab" = Lighthouse simulation, one run per page. "Code reading" = inferred from public minified scripts and not observed in a running browser; every such item should be confirmed in dev tools before it is presented as fact. "UNVERIFIED" = could not be checked.

---

## 1. Platform, agency and CMS fingerprints

| Item | Finding | Source |
|---|---|---|
| Agency / vendor | `<meta name="author" content="Blastness S.p.a.">`; footer credit "Website by Blastness" linking to blastness.com. | [S1][S40] |
| CMS | Blastness proprietary CMS "Cube": response header `x-cube-cache: STATIC` on cached pages and `APACHE` on dynamic ones; HTML comment "Cube footer". | [S1] |
| Theme | Body class `body body-2484 ... lingua-it font-testi Pegasus`; one inline `<style class="style_theme_roller">` block holds the whole theme. | [S1] |
| IDs | `window.bulData = {NomeStruttura:"Borgo Santo", IDStruttura:2484, Lingua:"it", Modello:"Home Page"}`; accommodation ID 12209; CDN client folder 1447; booking engine `id_albergo=25442`, `dc=2972`, `id_stile=19345`; consent-manager project 1700. | [S1][S27][S30] |
| Server chain | Cloudflare (HTTP/2) in front of nginx, with a PHP/Apache origin (`PHPSESSID` on uncached responses). HTML is not edge-cached (`cf-cache-status: DYNAMIC`); the origin serves a static copy. | [S1] |
| Cookies set by the server | `acaAffinity` (HttpOnly, Secure, SameSite=None) on every response; `PHPSESSID` on dynamic responses. | [S1] |
| Response time | TTFB 0.39 to 0.44 s over five runs from a northern-European connection; Lighthouse measured 170 to 200 ms server response. | [S1][S42] |
| Redirects | Apex and http variants reach `https://www.borgosanto.com/` in one hop. | [S23] |
| Security headers | No HSTS, no CSP, no frame policy on the cached HTML (Lighthouse reports the same three gaps). Dynamic responses add `x-content-type-options: nosniff` and a referrer policy. `/.well-known/security.txt` is 404. | [S1][S42] |
| Assets | `cdn.blastness.biz` with Cloudflare Image Resizing (`/cdn-cgi/image/format=...,w=...`), one-year cache on images and libraries; video on Azure Blob Storage behind Cloudflare with a 30-minute cache; favicons from `cdn.blastness.info/favico/1447/` (16 px, 32 px, apple-touch); `/favicon.ico` and `/manifest.json` are 404. | [S1][S32][S36] |
| Company | Company-data page names the operator as ELLE OPERATIONS S.R.L., registered at Via Porta Senese 16, Chiusure, Asciano (SI), VAT 02431660972, REA SI212023. | [S17] |
| Site age | The Wayback Machine's first capture of the domain is 28 March 2024; an earlier site with English URL paths such as `/residences/casa-beatrice`, `/dining`, `/directions` was captured in July 2024 (nine residences then); the present URL structure first appears in May and June 2025. The hero video file is dated 27 March 2025. | [S45][S32] |
| Reliability note | 2 of 60 sequential page fetches timed out at 40 s and succeeded on retry; Lighthouse could not load one residence page ("page stopped responding"). One observation each; cause UNVERIFIED. | [S6][S42] |

**Reading.** This is a vendor template with a theme layer, not a bespoke site. Anything structural (heading order, landmarks, scroll behaviour, consent logic, script loading, image pipeline) is set by Blastness and changes through a vendor ticket, not in the CMS. Titles, descriptions, copy, images and alt text are editable content.

---

## 2. URL structure, languages, robots, sitemap

**Structure.** Italian is the default at `/` and `/it/<slug>`; English lives at `/en/index` and `/en/<slug>`. Slugs are keyword strings built around "vicino Siena / near Siena". [S4]

| Section | Italian | English |
|---|---|---|
| About | `/it/albergo-diffuso-vicino-siena-toscana` (+ `/boutique`, `/piscina`) | `/en/country-resort-near-siena-tuscany` (+ `/boutique`, `/pool`) |
| Residences | `/it/appartamenti-per-soggiorno-vicino-siena` + 12 child pages | `/en/holiday-apartments-near-siena-tuscany` + 12 child pages |
| Restaurants | `/it/dove-mangiare-vicino-siena-toscana` (+ `/osteria-il-pozzo`, `/la-bottega-di-licia`) | `/en/where-to-eat-near-siena-tuscany` (+ same children) |
| Bar | `/it/resort-con-bar-vicino-siena` | `/en/resort-with-bar-near-siena-tuscany` |
| Experiences | `/it/esperienze-vicino-siena-toscana` | `/en/experiences-near-siena-tuscany` |
| Oil and wine | `/it/vendita-olio-vino-toscana` | `/en/shopping-wine-oil-tuscany` |
| Chiusure | `/it/cosa-vedere-a-chiusure-toscana` | `/en/what-to-see-chiusure-tuscany` |
| Location | `/it/soggiorno-vicino-siena-toscana` | `/en/stay-near-siena-tuscany` |
| Offers | `/it/offerte-resort-vicino-siena` | `/en/offers-country-resort-near-siena-tuscany` |
| Utility | `/it/gallery`, `/it/contatti`, `/it/dati-societari`, `/it/privacy` | `/en/gallery`, `/en/contacts`, `/en/company-data`, `/en/privacy` |

**Observations.**

- The English site translates "albergo diffuso" as "country resort" in the slug and titles, and calls the residences "holiday apartments" and the property a "resort with bar". The category the business actually belongs to is lost in English, and the vocabulary sits well below five-star positioning. [S4][S13]
- `/en` and `/en/` return **404**; so do `/it`, `/it/` and `/it/index`. A visitor or journalist who types the obvious English address gets an error page. `/index` returns 200 as a duplicate of the home page (canonical points to the root). Unknown URLs return a proper 404. [S23]
- Language switching is a `<div onclick>` wrapper around a `<nav>` holding two real `<a href>` links (to the Italian and English versions of the same page), so crawlers can follow them as well as the hreflang tags; the wrapper itself has no keyboard role. [S1]
  > Corrected by fact-check: was "a `<div onclick>` control, not a link, so the alternate-language URL is exposed to crawlers only through hreflang tags". The server HTML of all 60 pages has `<a title="ita" href="…">` and `<a title="eng" href="…">` inside that wrapper.
- **robots.txt** (71 bytes) allows everything and declares the sitemap. [S3]
- **sitemap.xml** lists 60 URLs, each with it/en `xhtml:link` alternates (no x-default in the sitemap). Every URL is `changefreq daily` and `priority 1.0`, which carries no signal. All `lastmod` dates fall in 2025, the latest being 16 August 2025: by the sitemap's own account no page has changed in 16 months. There are no journal, news, offer-detail or event URLs. [S4]
- **llms.txt** exists (auto-generated list of the Italian pages with their meta descriptions) and is linked from the head with `rel="describedby"`. It reproduces the metadata errors described in section 3, so AI assistants are being fed the same mistakes. [S5]
- **Legacy redirects.** All 14 URLs of the 2024 site that the Wayback Machine knows still answer with a single 301 to a current page. Two flaws: `/residences/suite-luna` lands on the Diana page, and `/bar` and `/chiusure` land on Italian pages although the old paths were English and the other twelve land on English pages. Old URLs are still present in third-party search indexes (section 10). [S45][S23]

---

## 3. Head metadata and structured data

### 3.1 Titles and descriptions

- Home IT: title "Sito ufficiale Borgo Santo vicino Siena, Toscana | Prenota adesso" (65 characters); description is the vendor's best-rate boilerplate (153 characters, with a double space). Home EN: "Official website of Borgo Santo near Siena, Tuscany | Book & stay now" (69 characters); the description contains a grammar slip ("a stay in near Siena"). [S1][S2]
- Every one of the 60 titles follows the same booking template (verb + page + "Borgo Santo vicino Siena, Toscana"). Length runs 49 to 69 characters, average 61; 37 of 60 exceed 60 characters and will be truncated in results. Descriptions run 110 to 155 characters. [S4]
- Keyword census across the 60 pages (title / description / H1 / body text): "Siena" 56 / 59 / 0 / 10; "Crete Senesi" 0 / 0 / 0 / 14; "Monte Oliveto" 0 / 0 / 0 / 8; "Asciano" 0 / 0 / 0 / 6; "Chiusure" 2 / 2 / 2 / 38; "albergo diffuso" 3 / 4 / 0 / 2; "lusso" or "luxury" 0 / 0 / 0 / 1; "Val d'Orcia" 0 / 0 / 0 / 4; "best price" or "miglior prezzo" in 54 descriptions. The metadata sells a discount near Siena; the body copy, where it exists, talks about Chiusure and the Crete Senesi. The two never meet. [S1][S4]
- **Wrong metadata.** The Isabella page (IT and EN) carries Ortensia's title, description and Open Graph image; La Bottega di Licia (IT and EN) carries Osteria Il Pozzo's title and description. Search indexes already show the Isabella URL under the Ortensia title. [S8][S9][S10][S11]
- **Typos.** "avicino" in the Italian experiences description; "cuntry resort" in an English description. [S12][S13]
- No meta robots tag on any page (all indexable). The `<meta charset>` is declared after roughly 160 KB of inline CSS, which Lighthouse flags as too late. Viewport is `initial-scale=1, maximum-scale=2, minimum-scale=1` plus the obsolete `target-densitydpi`; zoom is capped at 200%. [S1][S42]

### 3.2 Canonical and hreflang

- Canonicals are self-referential on all 60 pages (home canonical is the bare origin without a trailing slash). [S1][S4]
- hreflang `it`, `en` and `x-default` on every page; **x-default points to the Italian version**. For a property whose English site targets international guests, the fallback for every non-Italian, non-English user is Italian. Only generic `en` is declared. [S1]

### 3.3 Open Graph and Twitter cards

- Present on all 60 pages: `og:locale` (it_IT / en_US), `og:type=website`, title, description, URL, site name and image. The home image is a 1024 x 768 gallery JPEG, not the 1200 x 630 landscape that link previews are built for. [S1]
- `twitter:card` is `summary` (small thumbnail) on all 60 pages; `twitter:site` is wrongly filled with the page URL and `twitter:creator` is empty. [S1]

### 3.4 Structured data (JSON-LD)

| Page type | Entities present | Quality notes | Source |
|---|---|---|---|
| Home | `Organization`, `WebSite`, `Hotel` in one `@graph` | Address (Via Porta Senese 16, 53041 Chiusure SI), phone, e-mail, logo, two `sameAs` links (facebook.com/borgosanto, instagram.com/borgosanto_chiusure). Phone is "0577 134 1121", not international format. `Hotel.description` equals the meta description. Missing: `geo`, `starRating`, `priceRange`, `amenityFeature`, `numberOfRooms`, `checkinTime`/`checkoutTime`, `aggregateRating`, `containsPlace`. | [S1] |
| Inner pages | `Hotel` (repeated), `WebPage`, `BreadcrumbList` | Breadcrumb "Home" on English pages points to `/index`, the duplicate URL, not `/en/index`. No room or apartment entity for any residence. | [S7] |
| Restaurants | `Restaurant` | Name, address, hotel phone number. Missing `openingHoursSpecification`, `servesCuisine`, `menu`, `acceptsReservations`, `priceRange`, although hours, a menu PDF and an OpenTable link are on the page. | [S10] |
| Offers | `OfferCatalog` | Named in Italian on the English page and empty (`numberOfItems: 0`). | [S14] |
| Contacts | `ContactPage` | Basic. | [S16] |
| Absent everywhere | `FAQPage`, `Product` (oil, wine), `Event`, `TouristAttraction`, `VideoObject`, `ImageObject` with credits | | [S4] |

---

## 4. Content depth and on-page signals

- **Word counts (main content, navigation excluded).** Italian pages total 4,842 words (median 106); English 4,490 (median 95). 13 Italian and 17 English pages have fewer than 100 words; 26 of 30 in each language have fewer than 200. The longest are experiences (919 / 935), Chiusure (732 / 611), Osteria Il Pozzo (371 / 353) and the bar (266 / 225). The "about" page, the one that should explain what Borgo Santo is, has 68 words in Italian and 56 in English. [S12][S13][S20][S10][S21]
- **Headings.** One H1 per page on all 60. On the home page the H1 is "Il Borgo" / "The Village" and sits in the second panel; the hero has no heading or text at all, only the logo. Template strings leak into Italian pages: H2 "Room list" on the residences index, H2 "Photo gallery list" on the gallery. [S1][S6][S19]
- **Inconsistent facts.** Home copy speaks of 10 residences; the menu and index list 12 (Beatrice, Caterina, Diana, Eleonora, Franca, Gina, Jenner, Luna, Maria, Ortensia, Isabella, Patrizia). From the English residence pages: 30 to 120 m², 786 m² in total, maximum occupancy 33 guests (eight residences for 2, three for 4, one for 5). OTA listings describe 10 units. [S1][S6][S50]
- **Italian and English diverge.** The Osteria page links a different menu PDF in each language (`BS_Restaurant_Menu_Booklet.pdf` in Italian, `Menu_Ristorante_Maggio.pdf`, a file named for May, in English). [S10][S38]
- **No conversion path outside rooms.** Across 60 pages there is no `<form>`, no newsletter sign-up, no enquiry form, no reviews or ratings, no FAQ, no press or awards page, no journal, no events or weddings page, no gift vouchers. The experiences page describes seven experiences (truffle hunting, cooking lessons, horse riding, e-bike, hot-air balloon, wine tasting, picnic) and contains no link beyond the breadcrumb, no price, no phone or mail link and no booking or enquiry route. The oil and wine page (house label "Amant": extra-virgin oil, Brunello di Montalcino, Rosso di Montalcino, a Sicilian white) has 97 words, no prices and no way to buy. La Bottega di Licia has 95 words and no hours or contacts. The offers page reads "There are no offers". The contacts page is 19 words. [S12][S15][S11][S14][S16]
  > Corrected by fact-check: "no map embed" removed from the list above. The location page (`/it/soggiorno-vicino-siena-toscana` and its English twin) embeds an interactive Google Maps map through the Maps JavaScript API.
- **Restaurant booking** leaves the site for OpenTable (`restref=325377`). [S10][S39]
- **Outbound links** on the whole site: Google Maps short link, Instagram, Facebook, blastness.com (on all 60 pages), the booking engine (26 pages), OpenTable (2), and one link each to parcodellavaldorcia.com and discovertuscany.com. [S4]
- **Contact hygiene.** The bar page publishes a gmail.com mailbox while the restaurant uses a borgosanto.com one; three different phone numbers appear across hotel, restaurant and bar. [S21][S10][S16]

---

## 5. Analytics, marketing tags and consent

Everything in this section except the Lighthouse cookie observation is **code reading** of public scripts. It was not observed in a running browser and should be confirmed in dev tools before being relied on.

### 5.1 What the markup loads before any choice

- From the HTML: the Blastness consent manager `bcm-public.blastness.com/init.js` (deferred), two Font Awesome kits, the Adobe Fonts stylesheet and eight Blastness libraries. No Google tag is hard-coded in the HTML. [S1]
- `init.js` requests a per-site `processInit.js` (project 1700) which: sets Google Consent Mode defaults (everything denied except security storage), injects the booking widget loader, and immediately injects **GTM-M5VJ9WC**, labelled "Google Tag Manager BLASTNESS SEA". [S26][S27]
- Lab confirmation: in all four completed Lighthouse runs the only Google request was `gtm.js?id=GTM-M5VJ9WC`. Lighthouse also recorded **three third-party cookies set before any choice** by `dbt.blastness.info` (the booking widget host): `XSRF-TOKEN`, `laravel_session`, `ARRAffinitySameSite`. [S42]

### 5.2 The two containers

| Container | Contents | Reading |
|---|---|---|
| GTM-M5VJ9WC (paid media) | 14 tags, **11 paused**: three Google Ads conversion tags, five Microsoft UET tags, Google tag, conversion linker, remarketing. Constants include Ads ID AW-743438941 (also hard-coded in the vendor's generic script, so probably the vendor's account; ownership UNVERIFIED), UET 25442, and a cross-domain list for the booking engine and payment gateways. | No active paid-search or remarketing measurement is visible. Either no campaigns run, or they run unmeasured. [S28] |
| GTM-NJDHKSWF (GA4) | GA4 property **G-J0RG05Q95E** with page view; one custom event ("Clic Contatti") on `tel:` and `mailto:` clicks; pass-through of booking-engine e-commerce events (view_item, add_to_cart, begin_checkout, purchase and others). | Nothing measures the site's own micro-conversions: book-button clicks, OpenTable clicks, menu PDF opens, video play, language switch, scroll depth. [S29] |

Neither container holds a Meta pixel, TikTok, Hotjar or Clarity tag, although the banner's cookie list names `_fbp`, `_clck` and `_hjSessionUser_*`. The list is the vendor's generic one, not a description of this site. [S27][S28][S29]

### 5.3 Consent mechanism

- The banner (Blastness "BCM") offers three buttons, accept all, select, and necessary only; the "x" rejects non-technical cookies; it reopens from the footer link "Cookie". [S27]
- The per-site configuration registers the GA4 container under script category "1" (technical, always on) and registers nothing under the analytics or marketing categories. Consent Mode is set to `consent_mode_version: "v1"`. [S27]
- **Risk 1: scroll and first click are treated as a choice.** `init.js` binds `document.addEventListener("scroll", bcAcceptOnEvent)` and a click listener. With no stored choice, the first scroll calls `bcSaveCookieBannerPreferences(false,false,false)`, which stores the consent cookie `_BL_GFC` and proceeds as if the visitor had answered. [S26]
- **Risk 2: in "v1" mode every stored choice signals full consent to Google.** `addConsentMode` contains the branch `"v1"===bcSettings.consent_mode_version ? i=getDefaultConsent(true)`, which pushes a consent update with `ad_storage`, `ad_user_data`, `ad_personalization` and `analytics_storage` all granted, whatever boxes are ticked. Combined with risk 1, scrolling the page would grant Google's tags full consent. [S26][S27]
- **Risk 3: the first click is intercepted.** For a visitor without a stored choice, `captureClickEvent` cancels the click, stores the choice, and re-fires the click after a 2,000 ms timer. If this runs as written, a new visitor's first tap on the menu or on a "Scopri di più" button is delayed by two seconds. [S26]
- Why it matters: the Italian data-protection authority's cookie guidelines of 10 June 2021 state that scrolling does not amount to valid consent and that closing the banner must leave only technical cookies in place. [S52]
- An Azure Application Insights loader (30% sampling) sits in the vendor script and is armed on the first click, scroll, key press or touch; whether it is switched on for this site is UNVERIFIED. [S26]

---

## 6. Booking and conversion paths

- The booking entry point is injected by JavaScript: the Blastness "DRA" loader (`dbt.blastness.info/dbt/init.js`, 52 KB compressed, 255 KB raw) renders the top-right "Prenota ora" button with a date calendar, a mobile action bar (book, directions, call) and a chatbot labelled "AI Agent". The server HTML holds only an empty placeholder `<div>`, so a crawler or a browser without JavaScript sees no booking control on the home page. [S1][S30]
- The widget is configured with `SmartQrPrice:false` and `SmartQrAvailability:false`: the calendar shows neither live prices nor availability. Currency is EUR only. [S30]
- Only 26 of 60 pages contain a server-rendered link to the booking engine (the residence pages and the offers page). Each residence page's "Check availability" button opens the generic engine start page with no residence or dates pre-selected. [S7][S14]
- Booking happens on `www.blastnessbooking.com`, a third-party domain, so revenue attribution depends on cross-domain tracking that could not be tested because the engine answers automated requests with a Cloudflare challenge. [S31][S28]
- The chatbot's avatar is a 1024 x 1024 PNG of **1,041,415 bytes** served with no cache lifetime, displayed at icon size on every page. It shows the wordmark stacked on two lines in dark olive (#555747), a different lockup and colour from the header logo. [S35]

---

## 7. Page weight and performance

### 7.1 Markup inventory (home, Italian)

| Item | Count / size | Source |
|---|---|---|
| HTML | 219,659 bytes raw, about 26.6 KB with brotli | [S1] |
| Inline CSS | one block of 155,072 characters, about 71% of the document (123 KB framework + 32 KB theme) | [S1] |
| External script tags | 11 (10 deferred, **1 synchronous**: Font Awesome kit `90292dc460.js`, placed at the end of the body) plus 4 inline scripts | [S1] |
| Stylesheets | 4 library stylesheets (swiper, fullPage, simple-lightbox, caos) plus Adobe Fonts | [S1] |
| Media elements | 9 `<img>`, 6 `<picture>` with 19 `<source>`, 1 `<video>`, 0 iframes | [S1] |
| Image attributes | 0 `loading="lazy"`, 0 `fetchpriority`, 0 width/height, 0 `srcset` width descriptors; lazy loading is a custom IntersectionObserver on `data-src` | [S1] |
| DOM | 1,610 elements; 74 links, 3 buttons | [S42][S1] |

### 7.2 Component weights

| Component | Transfer size | Notes | Source |
|---|---|---|---|
| **Hero video** `BorgoSanto_home2.mp4` | **43,231,690 bytes (43.2 MB)** | H.264, 1920 x 1080, 25 fps, 59.75 s, about 5.8 Mbit/s, **with an AAC stereo audio track** although it plays muted; single `<source>`, no mobile rendition, no WebM/AV1, no `preload` attribute; `autoplay loop muted playsinline`; cache 30 minutes | [S32][S1] |
| Video poster `screen.jpg` | 1,134 bytes | A 1024 x 576 image that is **solid black**: until the video starts, the first screen is black with a logo | [S33] |
| Logos | 46.6 KB (header, WebP) and 69.9 KB each (white and footer, PNG) | All three are **10,000 x 1,000 px rasters** displayed 21 to 100 px high; no SVG | [S34] |
| Home section photos (6) | mobile WebP 456 x 812: 42 to 103 KB each, about 487 KB in total; tablet 1024 x 576: about 829 KB; **desktop 1920 x 1080: 270 to 545 KB each, about 2.2 MB** | Sources are 1920 x 1080 JPEGs; the first desktop WebP (545 KB) is about twice the size of its 274 KB source JPEG; the `format=auto` fallback returns AVIF of 259 to 474 KB; no 2x variants | [S36] |
| Chatbot avatar | 1,041,415 bytes | PNG, no caching | [S35] |
| JavaScript | 343 KB compressed, 1.22 MB uncompressed, 15 files before interaction | Largest: GTM 134 KB, booking widget 53 KB, fullPage.js 46 KB (197 KB raw), Swiper 36 KB, consent manager 25 + 15 KB, two Font Awesome bundles 24 + 18 KB plus shims | [S42][S37] |
| Fonts | 98 KB (3 files) on the mobile home run; 178 KB (5 files) on desktop; 215 KB (6 files) on the Osteria page | IvyPresto Display 300, 400 and 600 plus italics 300 and 400 (35 to 41 KB each) and The Seasons 300 (25 KB); the kit uses `font-display: auto` | [S24][S42] |
| Icon data | 66 KB over 19 to 28 fetches | Font Awesome Pro, two kits, JS/SVG method | [S25][S42] |

### 7.3 Lighthouse lab results (13.7.0 through Microlink, one run each, 14 December 2026)

Mobile profile: Moto G Power emulation, simulated slow 4G (1.6 Mbit/s, 150 ms RTT), 4x CPU slowdown. Desktop profile: 10 Mbit/s, 40 ms RTT, no CPU slowdown. [S42]

| Page | Perf | A11y | Best pr. | SEO | FCP | LCP | TBT | CLS | Speed Index | Transferred |
|---|---|---|---|---|---|---|---|---|---|---|
| Home IT, mobile | **68** | 98 | 73 | 92 | 1.3 s | 2.8 s | 1,150 ms | 0.002 | 5.4 s | 17.4 MB in 50 requests |
| Home EN, mobile | **68** | 98 | 73 | 92 | 1.4 s | 3.2 s | 860 ms | 0.002 | 5.5 s | 18.4 MB in 52 requests |
| Home IT, desktop | 90 | 98 | 73 | 92 | 0.7 s | 1.4 s | 40 ms | 0 | 2.4 s | 21.2 MB in 62 requests |
| Osteria Il Pozzo IT, mobile | 85 | 94 | 96 | 100 | 2.1 s | 3.7 s | 170 ms | 0.002 | 2.2 s | 0.69 MB in 41 requests |
| Residence (Beatrice EN), mobile | no result: "page stopped responding" | | | | | | | | | |

- Three of the four completed runs (home EN mobile, home desktop, Osteria) carried the warning that the page loaded too slowly to finish within the time limit. In every home run the test ended while the video was still downloading (15.8 to 16.7 MB of 43.2 MB on mobile, 18.9 MB on desktop), so the byte totals are a floor, not the full cost of a visit. Sizes are decimal megabytes. [S42]
- Split of the mobile home run: video 15.76 MB (91%), images 1.09 MB (of which the chatbot PNG 1.04 MB), scripts 343 KB, fonts 98 KB, icon fetches 66 KB, document 27 KB, CSS 11 KB. Without the video and the avatar PNG the page is about 0.6 MB. [S42]
- The mobile LCP element is the hero `<video>` (painted from the black poster), so the 2.8 s figure measures a black frame; the time at which a visitor first sees a real image is later and depends on the video buffering. [S42][S33]
- Main-thread cost on mobile: 1.3 to 1.7 s of script execution, 4.0 to 4.6 s of main-thread work, time to interactive 6.8 to 7.2 s. Lighthouse attributes unused code mainly to GTM (56% unused) and fullPage.js (60% unused). [S42]
- Failed audits on the home page: total blocking time, speed index, LCP request discovery (no `fetchpriority`), cache lifetimes (about 1.07 MB, dominated by the avatar PNG and the uncached consent scripts), font display, unsized images, enormous payload; best practices: charset declared too late, third-party cookies, an issue logged in the browser Issues panel. On the Osteria page: a render-blocking Font Awesome kit (estimated 660 ms), an LCP image without priority, and one colour-contrast failure. [S42]

### 7.4 Core Web Vitals: estimate

Google's "good" thresholds are LCP at or under 2.5 s, INP at or under 200 ms and CLS at or under 0.1, at the 75th percentile of real visits. [S43]

- **Field data: none obtained** (PSI API rate-limited). Whether Google holds enough Chrome traffic to report on this origin is UNVERIFIED. [S41]
- **LCP:** lab 2.8 to 3.7 s on throttled mobile, above the 2.5 s threshold; desktop 1.4 s. Likely "needs improvement" for mobile visitors on ordinary connections.
- **CLS:** 0 to 0.002 in the lab, because panels are full-viewport and absolutely positioned. Likely good.
- **INP:** not measurable in the lab. The proxies point the wrong way: 0.9 to 1.2 s total blocking time on a mid-range phone, scroll-jacking, and (from code reading) a deliberate 2-second delay on a new visitor's first click. Likely the weakest of the three.
- **Data cost:** at 5.8 Mbit/s the looping hero pulls roughly 0.7 MB per second watched; a visitor who lets it play once downloads 43 MB. On roaming data, which is how many arriving guests browse, that is a real cost.

---

## 8. Accessibility

### 8.1 What the markup shows

| Check | Finding | Source |
|---|---|---|
| `lang` | Correct: `it` on Italian pages, `en` on English. | [S1][S2] |
| Landmarks | 1 `<header>`, 8 `<nav>`, 6 `<section>`, 1 `<footer>`, **no `<main>`**; no skip link. | [S1][S42] |
| Headings | One H1 per page, but the home H1 is the second panel's label and the hero has none. | [S1] |
| Alt text | 594 images across 60 pages: none missing the attribute, 86 empty, 508 filled. Of the filled ones **390 are auto-numbered** ("Beatrice1", "Borgo Santo 2", "La Bottega di Licia3") and 118 are "logo" or "logo-footer". Not one alt describes what the photograph shows. An inline script back-fills missing alt and title from the nearest heading. | [S1][S6] |
| Keyboard | fullPage.js runs with `keyboardScrolling:false` and `autoScrolling:true` at widths above 1024 px, so the page scrolls by snapping and arrow keys do not move it. The hamburger menu and the language switcher are `<div>` elements without `tabindex` or `role`. | [S1][S37] |
| Focus | No `:focus` or `:focus-visible` rule in the site CSS; six `outline:none` rules on booking-form controls. The booking widget's own CSS does define focus rings. | [S1][S30] |
| Motion | No `prefers-reduced-motion` handling. A 60-second autoplaying loop, slide autoplay every 2.5 s, and scroll-reveal animations. The video has pause and mute buttons. | [S1] |
| Labels | `aria-label`s are in English on Italian pages ("Back to home page", "Skip button", "Audio controls"). Lighthouse found eight links whose accessible name does not contain their visible text. One link uses `javascript:void(0)`. | [S1][S42] |
| Zoom | `maximum-scale=2` limits pinch zoom to 200%. | [S1] |
| Type size | Body copy is 15 to 16 px at weight 300 in a high-contrast display serif with 0.5 to 1.5 px letter-spacing; header icon labels are 11 px. | [S1][S42] |

### 8.2 Contrast ratios of the main colour pairs

Computed with the WCAG 2.1 relative-luminance formula; AA requires 4.5:1 for body text and 3:1 for large text and interface components. [S44]

| Pair | Where it is used | Ratio | AA body | AA large / UI |
|---|---|---|---|---|
| #434343 on #ffffff | Body text | 9.89:1 | pass | pass |
| #657063 on #ffffff | Titles, outline buttons, icons | 5.18:1 | pass | pass |
| #ffffff on #657063 | Book button, footer, button hover | 5.18:1 | pass | pass |
| #657063 on #efeeec | Menu links on the stone overlay | 4.47:1 | **fail** (by a hair) | pass |
| #4b514b on #efeeec | Active menu item | 7.03:1 | pass | pass |
| #efeeec on #7b8778 | Sub-menu text | 3.25:1 | **fail** | pass |
| #ffffff on about #768074 | Labels on the scrolled, 89%-opaque header | 4.11:1 (Lighthouse measured 4.22:1 at 11 px) | **fail** | pass |
| #f8f5f0 on about #768074 | Icons on the scrolled header | 3.78:1 | **fail** | pass |
| **#b3bdb6 on #ffffff** | **Subtitles, borders, booking-widget labels, the logo** | **1.93:1** | **fail** | **fail** |
| #b3bdb6 on #efeeec | Menu hover, logo on the header | 1.67:1 | **fail** | **fail** |
| #ffffff on #b3bdb6 | Phone button, calendar hover | 1.93:1 | **fail** | **fail** |
| #ffffff on photo with 50% black overlay | Home panel titles and copy | 3.95:1 worst case (white sky) to above 10:1 | depends on the photo | pass |
| #ffffff on video with 20% black overlay | Hero logo and controls | 1.61:1 worst case | depends on the frame | depends on the frame |

The pale sage #b3bdb6 is the problem colour: it is used for readable text and controls, and it fails wherever it appears. The primary sage #657063 passes on white and only just fails on the stone background.

### 8.3 The site's own accessibility statement

The footer link "Accessibilità" opens a statement in a modal (text delivered by the vendor script; it has no URL of its own). In summary: [S27]

- It declares the website and the booking pages **partially conformant** with UNI CEI EN 301549 and WCAG 2.1 level AA.
- It says conformity is monitored with the MAUVE tool and with PageSpeed.
- It lists known limits: images without meaningful alternative text, reading order that may differ from the visual order, insufficient contrast on some focused elements, components not operable by keyboard, animated content that cannot be stopped or hidden, focus not always visible, accessible names available only in some languages, and status messages not always announced.
- Last updated 25 June 2025. It is a vendor template: the same list would describe any site on this theme.

Context: the European Accessibility Act (Directive (EU) 2019/882) has applied since 28 June 2025 to consumer e-commerce services, with an exemption for micro-enterprises providing services. Whether the operating company falls under the exemption is UNVERIFIED, and the directive text was not re-read in this session. [S53]

---

## 9. Visual identity as coded

### 9.1 Typefaces

| Role | Family and source | Settings in the CSS |
|---|---|---|
| Titles and subtitles | **The Seasons** (`'the-seasons', serif`), Adobe Fonts kit `bvl0ntn` | Titles 54 px desktop, 42 px at 768 px and below; weight declared 100 (the kit only has 300, 400, 700, so 300 renders); letter-spacing 1.5 px; mixed case (an uppercase rule is commented out). Subtitles 30 px, same weight and spacing. |
| Body, menu, buttons, form fields | **IvyPresto Display** (`'ivypresto-display', serif`), same kit | Root `html{font-size:10px}`; body 15 px, line-height 1.5; paragraphs weight 300, letter-spacing 0.5 px, **centred**; home panel copy 16 px with 1.5 px letter-spacing; `strong` at 600. |
| Buttons | IvyPresto Display | 15 px, uppercase, letter-spacing 2 px, 1 px border, padding 10 px 20 px, transparent with sage text; fills sage on hover. |
| Menu | IvyPresto Display | Uppercase; 27 px in the mobile overlay. |
| Footer | IvyPresto Display | 18 px, line-height 32 px; footer menu letter-spacing 1 px; vendor credit 11 px uppercase. |

- The kit declares **42 `@font-face` rules across 11 families** (IvyPresto Display, The Seasons, Larken, Fleur, Fleur Inline, Fleur Display, Anth, and four widths of Map Roman); the site uses two. The other nine look like leftovers from a font trial. [S24][S1]
- The stylesheet is loaded from `use.typekit.net` (a third-party request on every page view, plus a tracking ping to `p.typekit.net`), with `font-display: auto`. The head also pre-connects to `fonts.gstatic.com`, which nothing uses. [S1][S24][S42]
- Both faces are display serifs. IvyPresto Display is drawn for headlines; setting whole paragraphs in it at 15 px and weight 300 is the main legibility weakness of the design. There is no sans-serif or text-grade face anywhere. [S1]

### 9.2 Colour

| Hex | Description | Where it is used |
|---|---|---|
| **#657063** | Sage green-grey (primary) | Titles, menu links, icons, button text and border, button hover fill, book button, footer background, scrolled and mobile header at 88.9% opacity |
| **#b3bdb6** | Pale sage | Subtitles, borders, menu hover, phone button, calendar hover, booking-widget labels; the header logo is this colour |
| **#efeeec** | Warm stone | Header and menu-overlay background |
| **#f8f5f0** | Cream | Header icons after scroll, hamburger lines |
| **#434343** | Charcoal | Body text |
| #4b514b | Dark green-charcoal | Active menu item, language drop-down background |
| #7b8778 | Mid sage | Sub-menu background |
| #596359 | Deep sage | Selected day in the booking calendar |
| #666666 | Grey | Booking-widget text |
| #f8f8f8 | Off-white | Alternate section background |
| #ffffff | White | Text over photographs, footer text |
| Black at 20% / 50% / 30% | Overlays | On the hero video, the home panels and inner-page header sliders respectively |
| #555747 | Dark olive | Only in the chatbot avatar's wordmark (off-palette) |

All values from the inline theme CSS and sampled from the logo files. [S1][S34][S35]

### 9.3 Logo, icons, layout, motion

- **Logo.** A wordmark, "BORGO SANTO", in widely spaced roman serif capitals on one line. It exists only as PNG/WebP rasters of 10,000 x 1,000 px in three files and two colourways (the header and footer files are both pale sage #b3bdb6; the third is near-white #fcfdf8). There is no SVG, no symbol or monogram, and no favicon-specific mark beyond vendor-hosted PNGs. Display heights: 100 px in the header and menu, 30 px when scrolled, 21 px on mobile, 45 px on the hero and footer. A second, stacked two-line lockup in dark olive appears in the chatbot. [S34][S35][S1]
  > Corrected by fact-check: was "three colourways (pale sage #b3bdb6, near-white #fcfdf8, footer)". The palettes of `logo.png` and `logofooter.png` hold the same colour, #b3bdb6; only `logowhite.png` differs.
- **Icons.** Font Awesome Pro, loaded twice: kit `387e82776f` (version 6.7.2, SVG-with-JS, 75 custom icons uploaded) and kit `90292dc460` (version 7.3.1). Styles in use are light and thin: globe, chevrons, play, pause, volume, Instagram, Facebook, and amenity icons (bed, shower, wifi, air conditioner, TV) on residence pages. [S25][S1][S7]
- **Home layout.** A full-viewport video with the white wordmark centred and a down chevron; then six full-viewport photo panels (Il Borgo, Chiusure, Residenze, Esperienze, Ristoranti, Bar), each with a centred white title, subtitle, two or three lines of copy and an outlined "Scopri di più" button; then the footer as a seventh full-screen panel. On desktop the header is hidden above the viewport until the first scroll; at 1024 px and below it is a fixed 85 px bar. Dot navigation on the right edge. [S1]
- **Inner pages.** Header image slider with a 30% black overlay, breadcrumb, centred H1 and text, then alternating image-and-text boxes, icon lists and a lightbox gallery. [S7][S10]
- **Motion libraries.** fullPage.js 3.0.8 (commercial licence key in the page), Swiper 5.1.0 (released 2019), SimpleLightbox, and Blastness's own "Caos" scroll-reveal (2.5 s fade-up, off on mobile), "swalle" carousel, "Moose", "giga-jason" and "bl-lazy" helpers. Animation is done with CSS transitions (172 declarations, no keyframes). [S1][S37]

### 9.4 Reading of the identity

- Worth keeping: the restrained sage-and-stone palette, which suits clay hills and olive groves; the serif wordmark; full-bleed photography as the main carrier.
- Weak for five-star positioning: one display serif doing every job; light, small, centred, tracked body copy; a pale accent that fails contrast; a wordmark that exists only as a bitmap; stock icons; a template rhythm (six identical panels) with no editorial voice; vocabulary such as "country resort", "apartments", "best price"; a black first frame.

---

## 10. Search footprint

**Caveat first.** No Google result page could be read (section 0), so every position below comes from other indexes: Brave Search (independent index; requests were geolocated to a German IP despite the country parameter), DuckDuckGo's HTML endpoint (Bing-derived), and the agent's US-based search tool. Google rankings, the knowledge panel, the Business Profile and the hotel price module are **UNVERIFIED**. The numbers are indicative, not a rank report.

### 10.1 Indexed pages

- Upper bound from the site itself: **60 canonical, indexable URLs** in the sitemap, all returning 200 with self-referential canonicals. [S4]
- Google's count for `site:borgosanto.com`: UNVERIFIED. [S48]
- Other indexes show the domain is indexed in both languages: DuckDuckGo returned 10 results on the first page for the `site:` query; Brave returned 14, including two URLs of the 2024 site (`/residences/suite-maria`, `/residences/casa-diana`); the search tool, restricted to the domain, returned 23 distinct URLs over three queries, four of them legacy (`/residences`, `/dining`, `/bar`, `/residences/studio-jenner`). [S46][S47]
- In the search tool's index some English URLs appear under Italian titles (for example the English "about" and location pages), and the Isabella URL appears under the Ortensia title. The first may be an artefact of that index (low confidence); the second is the metadata error from section 3 showing up in results. [S8][S13][S22]
- Working estimate: 50 to 70 URLs indexed, a mix of current pages and redirected legacy addresses. Twenty months after the rebuild, old titles such as "Suite Maria - Borgo" still surface. [S46]

### 10.2 Brand query "Borgo Santo"

| Index and locale | Position of borgosanto.com | Who else is on the page |
|---|---|---|
| Brave, Italy | 1 (home) and 5 (contacts) | 15 of the other 19 results are **Borgo Santo Pietro** (its Instagram at 2, official site at 4, wines site, Virtuoso, Condé Nast Traveller, Leading Hotels of the World, Michelin Guide, Tripadvisor, Telegraph, Facebook, Amex Fine Hotels); a **"Borgo Santo" Prosecco** on Vivino and a wine shop; a Google Hotels entity for Borgo Santo |
| Brave, United States | **2**, behind borgosantopietro.com at 1 | Borgo Santo Pietro again fills most of the page; Wikipedia's Borgo Santo Spirito (a street in Rome) |
| Brave, UK, "Borgo Santo Tuscany" | **2**, behind borgosantopietro.com | Borgo Santo Pietro's hotel, spa and experiences pages, Telegraph, Tripadvisor, Michelin, Scott Dunn, Leading Hotels, Amex |
| Search tool, US, "Borgo Santo" | **Not in the first 24** | Borgo Santo Spirito (Rome), Sansepolcro (historic name "Borgo Santo Sepolcro"), Borgo Santo Pietro (Michelin, official site, Audley, Hotels.com, Country & Town House) |
| Search tool, US, "Borgo Santo hotel Tuscany" | **Not in the first 15** | 15 of 15 results are Borgo Santo Pietro (Michelin, Amex, Scott Dunn, Mr & Mrs Smith) |

Sources: [S46][S49]

- **The naming collision is real and one-sided.** Borgo Santo Pietro, a long-established five-star estate at Chiusdino in the same province, holding three Michelin Keys according to the Michelin Guide listing returned in search, owns the luxury meaning of the words "Borgo Santo". For an English-speaking searcher the shorter name resolves to the longer one. [S49]
- **Borgo Santandrea** (the other name flagged in the brief) did not appear in any of the sampled result pages for these queries; on this evidence it is not a search competitor for the name. [S46][S49]
- **Other collisions:** Borgo Santo Spirito in Rome, and a Prosecco sold under the label "Borgo Santo", which matters for a property that sells wine (under a different label, Amant). [S46][S15]
- **Third-party listings use a different name and address.** Trip.com, Expedia, Hotels.com, Tripadvisor and Booking.com list the property as "**Albergo Diffuso Borgo Santo**"; Trip.com's structured data gives the address as Via Porta Senese **12** (the website says 16), with a rating of 9.6/10 from 8 reviews on that platform. Name and address consistency across listings is a basic local-search signal and is currently broken. [S50][S1]

### 10.3 Non-brand visibility

| Query | Index and locale | borgosanto.com | Who ranks |
|---|---|---|---|
| "albergo diffuso Toscana" | Brave, Italy | **Absent from the first 20** | Albergo Diffuso Volterra, alberghidiffusi.it, Borgo Giusto, Residenze d'Epoca, **Borgo San Felice (with a dedicated albergo-diffuso landing page)**, Cento Borghi, Borgo dei Corsi, Castello di Porciano, Borgo di Sempronio, Corriere della Sera's travel section, Elle Decor |
| "albergo diffuso Toscana" | Search tool, US | Absent | visittuscany.com listings, Wikipedia, Smithsonian, Booking.com newsroom |
| "albergo diffuso Tuscany luxury village hotel" | Search tool, US | Absent | Castel Monastero, Borgo San Felice, Monteverdi, Il Borro, Borgo Pignano, Michelin Guide, Afar |
| "hotel Crete Senesi" | Brave, Italy | **Absent from the first 20** | Booking.com (five results), Tripadvisor, Hotels.com, Lastminute, Trip.com, Hotel La Pace in Asciano, italytraveller.com, cretesenesi.com |
| "hotel Crete Senesi" | Search tool, US | Absent | Hotels.com, Expedia, Travelocity, Booking.com, Trip.com |
| "hotel Chiusure" | Brave, Italy | **13**, one place below Tripadvisor's page for the property | Hotels.com, Tripadvisor, Booking.com, Hotelmix, InItalia; the query is also polluted by the Italian word "chiusure" (closures, locks) |
| "hotel Chiusure Asciano" | Search tool, US | Absent as a domain; present through OTA listings | Hotels.com, Expedia, Travelmyth, Sembo, Airbnb, Wikipedia |
| "hotel near Monte Oliveto Maggiore" | Search tool, US | **Absent** | Hotels.com, Expedia, Travelocity, Trip.com; none names Borgo Santo, although the abbey is a few minutes away |

Sources: [S46][S49][S50][S51]

**Reading.** The site earns its own brand name in Italy and nothing else. It is invisible for the category it belongs to (albergo diffuso), for its landscape (Crete Senesi) and for its nearest landmark (Monte Oliveto Maggiore), and even for its own village the OTAs come first. The causes are on the page: none of those terms appears in a title, description or H1; the pages are too thin to rank; and there are no inbound editorial pages to speak of. Competing "borgo" hotels have built dedicated landing pages for the category term.

---

## 11. Prioritised problems

### Priority 1: commercial or legal exposure

1. **A 43.2 MB hero video with a black poster frame.** It is the first impression, the largest performance cost, a data cost for travelling guests, and the reason the mobile score is 68. [S32][S33][S42]
2. **Consent logic that appears to treat scrolling and the first click as a choice, and to signal full consent in "v1" mode**, plus a GA4 container classed as technical and third-party cookies set before any choice. To be confirmed in a browser, then raised with the vendor. [S26][S27][S42][S52]
3. **The brand name is not owned in search outside Italy**, and third-party listings use a different name and street number. [S46][S49][S50]
4. **Metadata written for a discount hotel near Siena.** Sixty templated titles, 54 "best price" descriptions, no mention of the Crete Senesi or Monte Oliveto Maggiore, two pairs of pages with each other's metadata, typos. [S1][S4][S8][S11]
5. **Nothing but room bookings is measured, and nothing but room bookings can be captured.** No events for book-button or OpenTable clicks, paid-media tags paused, no form, no newsletter, no enquiry route for experiences, oil or wine. [S28][S29][S12][S15]
6. **Accessibility gaps the site itself admits**: keyboard operation, focus visibility, alt text, unstoppable motion. [S27][S1]

### Priority 2: quality and findability

7. `/en` and `/en/` are 404; x-default points to Italian; `/index` duplicates the home page; breadcrumbs in structured data point to the duplicate. [S23][S1][S7]
8. Thin pages (52 of 60 under 200 words), no content for the category, the landscape, the abbey, getting there, seasons, or questions guests ask; English template headings on Italian pages; 10 versus 12 residences; different menu PDFs per language. [S6][S10][S13]
9. Oversized and unoptimised assets: 10,000 px bitmap logos, a 1 MB chatbot avatar, desktop WebP larger than the source JPEG, no image dimensions, a 42-face font kit, two icon kits (one render-blocking), fullPage.js and a 2019 Swiper. [S34][S35][S36][S24][S25][S37]
10. Structured data without coordinates, amenities, rooms, ratings or opening hours; national-format phone number; an empty offers catalogue. [S1][S10][S14]
11. No booking control in the server HTML; calendar without prices or availability; residence buttons that do not pre-select the residence. [S1][S30][S7]
12. No HSTS or content-security policy. [S1][S42]

### Priority 3: hygiene

13. Sitemap with uniform priority and daily change frequency, last modified 2025; llms.txt repeating metadata errors. [S4][S5]
14. Legacy redirect for Suite Luna points to Diana; two legacy URLs redirect English visitors to Italian pages. [S23][S45]
15. Charset declared late; unused preconnect; obsolete viewport token; `/favicon.ico` 404; Twitter card fields wrong. [S1][S42]
16. Mixed mailboxes and phone numbers across outlets. [S21][S10][S16]

---

## 12. Quick wins

Things that can be done in days, mostly through the CMS or one vendor ticket, with no redesign.

| # | Action | Effect | Who |
|---|---|---|---|
| 1 | Replace the hero with a 6 to 10 second loop under 2.5 MB (720p H.264 plus a WebM or AV1 source), strip the audio track, set a real first-frame poster under 100 KB, and serve a still image on small screens and data-saver connections. | Removes about 90% of page weight; first screen shows a picture, not black. | Content owner + vendor |
| 2 | Correct the metadata errors (Isabella, La Bottega di Licia, the two typos, the English home description) and rewrite all 60 titles and descriptions around name, place and offer: Chiusure, Crete Senesi, Monte Oliveto Maggiore, albergo diffuso. Drop the best-price boilerplate. | Immediate gain in relevance and in how the brand reads in results. | CMS |
| 3 | Redirect `/en` and `/en/` to the English home; decide x-default deliberately (English for an international audience). | Fixes a dead address and the language fallback. | Vendor |
| 4 | Swap the chatbot avatar for an image under 10 KB; ask for SVG logos. | Saves 1 MB on every first visit. | Vendor |
| 5 | Verify the consent behaviour in a browser, then ask the vendor to remove scroll and click as consent, move to Consent Mode v2 semantics, and class the GA4 container as analytics. | Removes a compliance risk; makes analytics data defensible. | Owner decision + vendor |
| 6 | In GA4/GTM, add events for: book-now click, residence "check availability", OpenTable click, phone, mail, menu PDF, language switch. Confirm who owns the GA4, GTM, Ads and Search Console accounts and that the booking-engine purchase event arrives. | A baseline before anything else changes. | Whoever holds the accounts |
| 7 | Enrich the `Hotel` and `Restaurant` structured data (coordinates, amenities, number of rooms, check-in times, opening hours, menu, reservations, international phone format). | Eligibility for richer results; cleaner entity for Google and AI assistants. | Vendor or CMS field |
| 8 | Align name, address (12 or 16?) and phone across Google Business Profile, Booking.com, Expedia group, Trip.com and Tripadvisor. | Local-search consistency; fewer confused guests. | Team |
| 9 | Write real alt text for the roughly 60 hero and lead images; fix "Room list" and "Photo gallery list"; reconcile 10 versus 12 residences; link the same menu in both languages. | Accessibility and credibility. | CMS |
| 10 | Ask the vendor to drop the second Font Awesome kit, set `font-display: swap`, trim the Adobe kit to the faces in use, add `<main>` and a skip link, translate aria-labels, add image dimensions, enable HSTS. | Faster first paint; closes several items on the site's own accessibility list. | Vendor |
| 11 | Stop using #b3bdb6 for text and controls; use #657063 or darker. | Fixes every failing contrast pair in one change. | Theme setting |
| 12 | Add one enquiry route to the experiences and oil-and-wine pages (even a mail link with a subject line) and a newsletter sign-up in the footer. | First lead capture the site has ever had. | CMS + vendor |

---

## 13. What this means for the three deliverables

**Home page.**

- The new page can be defined against measured faults: first screen under 1.5 MB with a real image at once; an H1 that states the positioning and the place; normal scrolling with full keyboard support; a booking control present in the HTML; descriptive alt text; correct `Hotel` structured data; working `/en/`.
- Keep the sage-and-stone palette and the serif wordmark as the thread of continuity; change the type system (a display serif for headlines paired with a text-grade face at 17 px or more, regular weight, left-aligned), retire #b3bdb6 as a text colour, redraw the wordmark as a vector.
- The half page on brand choices can quote before-and-after figures from this audit: 43.2 MB video against the new page weight; black poster against a real first frame; 15 px light centred body against the new setting; contrast 1.93:1 against a passing pair; "country resort / holiday apartments / best price" against the new vocabulary; six identical panels against an editorial sequence.
- A static, self-contained page (one HTML file with optimised images) is the right technical form for "publish it on a link": it demonstrates the performance argument by itself.

**Property dashboard.**

- Not a web matter, but the site supplies realistic material for made-up data in the "already operating" scenario: twelve named residences with their sizes and capacities (786 m², 33 guests), two restaurants, a bar, a pool, a boutique, seven experiences, a house oil and wine label.
- The audit also suggests columns an operating team lacks today: direct versus OTA share per residence, listing consistency, review score per channel, page-level demand (views and booking starts per residence).

**The next 90 days.**

- The first fortnight should be measurement and risk: account ownership, consent verification, event tracking, the hero video, metadata errors, listings alignment. These are the quick wins above and they need no budget.
- Weeks three to eight: content that the positioning needs and search can find (what an albergo diffuso is at this level, the Crete Senesi, Monte Oliveto Maggiore, each residence written properly, the restaurants with hours and menus), plus a capture mechanism (newsletter, enquiries).
- Before the five-star relaunch: a decision on the platform (stay inside the vendor template, or a bespoke front end that keeps the vendor's booking engine), on the brand architecture for a second hotel, villas and restaurants (one domain with sections, or several), and on how to live with the Borgo Santo Pietro collision (always pair the name with Chiusure or Crete Senesi, own the category term, secure editorial coverage that uses the full context).

---

## Sources

All fetched on 14 December 2026 unless noted.

**Site pages**

- [S1] https://www.borgosanto.com/ (Italian home: HTML, response headers, inline theme CSS, JSON-LD)
- [S2] https://www.borgosanto.com/en/index (English home)
- [S3] https://www.borgosanto.com/robots.txt
- [S4] https://www.borgosanto.com/sitemap.xml (60 URLs; every listed URL was fetched and parsed)
- [S5] https://www.borgosanto.com/llms.txt
- [S6] https://www.borgosanto.com/it/appartamenti-per-soggiorno-vicino-siena and https://www.borgosanto.com/en/holiday-apartments-near-siena-tuscany (residence indexes and their 12 child pages each)
- [S7] https://www.borgosanto.com/en/holiday-apartments-near-siena-tuscany/beatrice
- [S8] https://www.borgosanto.com/it/appartamenti-per-soggiorno-vicino-siena/isabella and https://www.borgosanto.com/en/holiday-apartments-near-siena-tuscany/isabella
- [S9] https://www.borgosanto.com/it/appartamenti-per-soggiorno-vicino-siena/ortensia and https://www.borgosanto.com/en/holiday-apartments-near-siena-tuscany/ortensia
- [S10] https://www.borgosanto.com/it/dove-mangiare-vicino-siena-toscana/osteria-il-pozzo and https://www.borgosanto.com/en/where-to-eat-near-siena-tuscany/osteria-il-pozzo
- [S11] https://www.borgosanto.com/it/dove-mangiare-vicino-siena-toscana/la-bottega-di-licia and https://www.borgosanto.com/en/where-to-eat-near-siena-tuscany/la-bottega-di-licia
- [S12] https://www.borgosanto.com/it/esperienze-vicino-siena-toscana and https://www.borgosanto.com/en/experiences-near-siena-tuscany
- [S13] https://www.borgosanto.com/it/albergo-diffuso-vicino-siena-toscana and https://www.borgosanto.com/en/country-resort-near-siena-tuscany (with `/boutique`, `/piscina`, `/pool`)
- [S14] https://www.borgosanto.com/it/offerte-resort-vicino-siena and https://www.borgosanto.com/en/offers-country-resort-near-siena-tuscany
- [S15] https://www.borgosanto.com/it/vendita-olio-vino-toscana and https://www.borgosanto.com/en/shopping-wine-oil-tuscany
- [S16] https://www.borgosanto.com/it/contatti and https://www.borgosanto.com/en/contacts
- [S17] https://www.borgosanto.com/it/dati-societari and https://www.borgosanto.com/en/company-data
- [S18] https://www.borgosanto.com/it/privacy and https://www.borgosanto.com/en/privacy
- [S19] https://www.borgosanto.com/it/gallery and https://www.borgosanto.com/en/gallery
- [S20] https://www.borgosanto.com/it/cosa-vedere-a-chiusure-toscana and https://www.borgosanto.com/en/what-to-see-chiusure-tuscany
- [S21] https://www.borgosanto.com/it/resort-con-bar-vicino-siena and https://www.borgosanto.com/en/resort-with-bar-near-siena-tuscany
- [S22] https://www.borgosanto.com/it/soggiorno-vicino-siena-toscana and https://www.borgosanto.com/en/stay-near-siena-tuscany
- [S23] URL probes: https://www.borgosanto.com/en , https://www.borgosanto.com/en/ , https://www.borgosanto.com/it , https://www.borgosanto.com/it/index , https://www.borgosanto.com/index , http://borgosanto.com/ , and the legacy paths https://www.borgosanto.com/bar , /chiusure , /dining , /directions , /residences and nine `/residences/<name>` URLs

**Assets and vendor scripts**

- [S24] https://use.typekit.net/bvl0ntn.css (Adobe Fonts kit)
- [S25] https://kit.fontawesome.com/387e82776f.js and https://kit.fontawesome.com/90292dc460.js
- [S26] https://bcm-public.blastness.com/init.js?v=2&l=ita (Blastness consent manager)
- [S27] https://bcm-public.blastness.com/processInit.js (per-site configuration returned to init.js for borgosanto.com: consent settings, banner text, cookie list, accessibility statement)
- [S28] https://www.googletagmanager.com/gtm.js?id=GTM-M5VJ9WC
- [S29] https://www.googletagmanager.com/gtm.js?id=GTM-NJDHKSWF
- [S30] https://dbt.blastness.info/dbt/init.js (booking widget and chatbot loader)
- [S31] https://www.blastnessbooking.com/reservations/index.html?lingua_int=eng&id_albergo=25442&dc=2972&id_stile=19345 (HTTP 403 Cloudflare challenge; not read)
- [S32] https://cdn.blastness.biz/video/1447/BorgoSanto_home2.mp4 (headers and first 64 KB only)
- [S33] https://cdn.blastness.biz/cdn-cgi/image/format=webp,w=1920/storage/1447/screen.jpg
- [S34] https://cdn.blastness.biz/cdn-cgi/image/format=auto/logos/1447/2484/logo.png , https://cdn.blastness.biz/cdn-cgi/image/format=auto/logos/1447/2484/logowhite.png , https://cdn.blastness.biz/cdn-cgi/image/format=auto/logos/1447/2484/logofooter.png
- [S35] https://cdnfox.blastness.biz/media/accommodation/12209/754867ae-13de-459d-a234-9efa83f90e84 (chatbot avatar)
- [S36] https://cdn.blastness.biz/cdn-cgi/image/format=webp,w=1920/storage/1447/top/1920-Piscina_DSC4947.jpg (and the five other home panel images served through the same path pattern at widths 456, 1024 and 1920)
- [S37] https://cdn.blastness.biz/assets/libraries/fullPage/2/index.js , https://cdn.blastness.biz/assets/libraries/swiper/6/index.js , https://cdn.blastness.biz/assets/libraries/giga-jason/125/index.js , https://cdn.blastness.biz/assets/libraries/Moose/17/index.js , https://cdn.blastness.biz/assets/libraries/caos/3/index.js , https://cdn.blastness.biz/assets/libraries/swalle/1/index.js , https://cdn.blastness.biz/assets/libraries/bl-lazy/3/index.js , https://cdn.blastness.biz/assets/libraries/simple-lightbox/1/index.js , https://cdn.blastness.biz/assets/libraries/dario/13/index.js
- [S38] https://cdn.blastness.biz/storage/1447/documents/BS_Restaurant_Menu_Booklet.pdf and https://cdn.blastness.biz/storage/1447/documents/Menu_Ristorante_Maggio.pdf (headers only)
- [S39] https://www.opentable.it/restref/client/?restref=325377 (link target on the Osteria page; not opened)
- [S40] https://www.blastness.com/ (footer credit target; not audited)

**Measurement and standards**

- [S41] https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=https://www.borgosanto.com/&strategy=mobile (and `strategy=desktop`): HTTP 429, quota exceeded
- [S42] https://api.microlink.io/?url=https%3A%2F%2Fwww.borgosanto.com%2F&insights.lighthouse=true (Lighthouse 13.7.0 reports: home mobile; home desktop with `insights.lighthouse.preset=desktop`; `/en/index`; the Italian Osteria Il Pozzo page; the English Beatrice page)
- [S43] https://web.dev/articles/vitals
- [S44] https://www.w3.org/TR/WCAG21/#contrast-minimum (thresholds and formula used for the contrast table; ratios computed in this session)
- [S52] https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/9677876 (Garante per la protezione dei dati personali, cookie guidelines of 10 June 2021)
- [S53] https://eur-lex.europa.eu/eli/dir/2019/882/oj (European Accessibility Act; the page could not be read in this session, cited from general knowledge)

**Search footprint**

- [S45] https://web.archive.org/cdx/search/cdx?url=borgosanto.com/*&output=json&collapse=urlkey (Wayback Machine capture index)
- [S46] https://search.brave.com/search?q=site%3Aborgosanto.com ; https://search.brave.com/search?q=Borgo+Santo (country it and us) ; https://search.brave.com/search?q=Borgo+Santo+Tuscany (country gb) ; https://search.brave.com/search?q=albergo+diffuso+Toscana ; https://search.brave.com/search?q=hotel+Crete+Senesi ; https://search.brave.com/search?q=hotel+Chiusure
- [S47] https://html.duckduckgo.com/html/?q=site%3Aborgosanto.com
- [S48] https://www.google.com/search?q=site%3Aborgosanto.com (JavaScript and consent walls; not read) ; https://www.bing.com/search?q=site%3Aborgosanto.com (unusable responses) ; https://www.startpage.com/sp/search?query=site%3Aborgosanto.com (bot challenge)
- [S49] Result pages returned for the brand queries: https://borgosantopietro.com/ ; https://guide.michelin.com/en/hotels-stays/siena/borgo-santo-pietro-7004 ; https://en.wikipedia.org/wiki/Borgo_Santo_Spirito ; https://www.audleytravel.com/us/italy/tuscany/accommodation/borgo-santo-pietro ; https://www.countryandtownhouse.com/travel/borgo-santo-pietro-hotel-review ; https://www.mrandmrssmith.com/luxury-hotels/borgo-santo-pietro ; https://www.scottdunn.com/italy/hotels/borgo-santo-pietro
- [S50] Third-party listings: https://uk.trip.com/hotels/asciano-hotel-detail-108597073/albergo-diffuso-borgo-santo (read: name, address, rating) ; https://www.expedia.com/Asciano-Hotels-Albergo-Diffuso-Borgo-Santo.h96934275.Hotel-Information ; https://www.hotels.com/ho3102896800/albergo-diffuso-borgo-santo-asciano-italy ; https://www.sembo.co.uk/places/chiusure-asciano-italy/hotels/10910698/albergo-diffuso-borgo-santo ; https://www.travelmyth.com/Chiusure/Hotels (these four seen as search results only) ; https://www.booking.com/hotel/it/albergo-diffuso-borgo-santo-asciano.html (JavaScript challenge; not read)
- [S51] Result pages returned for non-brand queries: https://www.booking.com/region/it/crete-senesi.html ; https://hotels.com/re1809793/hotels-in-crete-senesi-italy ; https://uk.hotels.com/de1772959/hotels-near-monte-oliveto-maggiore-abbey-asciano-italy ; https://www.visittuscany.com/it/alloggi/cento-borghi/ ; https://italymagazine.com/featured-story/borgo-san-felice-hamlet-away-home-chianti-classico ; https://reportergourmet.com/en/where-to-sleep/221-castel-monastero-from-a-medieval-village-to-a-luxury-hotel-with-a-michelin-starred-restaurant-and-a-1500-square-meter-spa
