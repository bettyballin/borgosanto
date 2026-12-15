# 09 · Fact-check of dossiers 01 to 04

Checked on 14 December 2026. Scope: the 40 factual claims in dossiers 01 to 04 most likely to be repeated in the three public deliverables (home page and brand note, dashboard, 90-day page).

## How to read this

- **Method.** Each claim was re-fetched from its primary source with curl and a generic browser user agent, or with the fetch tool where curl was refused: all 60 pages of borgosanto.com, the vendor scripts, the regional law and regulation in their consolidated texts, the abbey's own site, press articles, booking sites, registers of domain and archive data. Nothing was logged into, no form was submitted, no bot check was bypassed.
- **Verdicts.** *Confirmed*: the source says what the dossier says. *Corrected*: the dossier (or the claim as it would be repeated) was wrong or imprecise; the right value is given. *Unverifiable*: I could not reach a source that settles it.
- **Result.** 24 confirmed, 12 corrected, 4 unverifiable. Twenty-one correction notes were added to the dossiers (list in section 4).
- **Confirmed does not mean true on the ground.** For the property's own pages it means the site says so today. Hours, names and products still need Borgo Santo's word.
- **What blocked me.** The second business directory (HTTP 429, twice); Artribune and the Michelin Guide refused curl but answered the fetch tool; Instagram shows a login wall; Google profiles and TripAdvisor were not readable; the Lighthouse runs in dossier 02 could not be repeated; one archived page returned a rate limit. The regulation annexes, wine rules and planning minutes are PDFs and were read with a small text extractor written for the purpose.

## 1. Claims, verdicts, corrections

Dossier numbers in brackets show where the claim appears. Source keys (S1 and so on) are listed in section 5.

| # | Claim | Verdict | Correct value | Source | Note |
|---|---|---|---|---|---|
| 1 | Operator: ELLE OPERATIONS S.R.L., registered office Via Porta Senese 16, Chiusure, 53041 Asciano (SI); VAT 02431660972; REA SI212023; paid-up capital 10,000; founded 18 October 2018; activity code ATECO 55.10.00 (01, 02, 03, 04) | Confirmed | As stated. The company page gives the capital as 10.000 with no currency | S1, S2 | Founding date and activity code come from a business-directory mirror, not a register extract: medium confidence |
| 2 | 2023 accounts: value of production EUR 148,998; loss EUR 537,200; staff cost EUR 373,563; 10 to 19 employees (04) | Confirmed | As shown by the directory | S2 | One commercial mirror of the filed accounts, not the filing. Private-company finances: keep out of public copy |
| 3 | 2023 sales were about fourteen times the 2022 figure (+1,298%), so 2023 was the first trading year (04) | Unverifiable | n/a | S3 | The directory that carries the figure refused two attempts (HTTP 429). The first-trading-year reading is an inference |
| 4 | Press names collector and Amant founder Lonti Ebers and Brookfield chief executive Bruce Flatt as the buyers behind Borgo Santo; Artribune counts 14 residences (03, 04) | Confirmed | Artribune, 23 August 2024; La Nazione, 6 August 2024 (two articles; the mayor of Asciano is quoted on seven or eight properties bought and restored, several million dollars invested, a restaurant and wine shop opening); Gazzetta di Siena, 24 August 2024; Fondi&Sicav, 9 September 2024 (ten residences) | S4 to S8 | Confirmed as press reporting only. The owner gave Artribune no statement |
| 5 | The legal link between those owners and Elle Operations; Elle Farms as a sister company; a first registration in Prato (04) | Unverifiable | n/a | none | No register extract was obtained and the official site names no owner. The last two points are the dossier's own inferences |
| 6 | Amant: non-profit founded in 2019 in Brooklyn; research residency in Chiusure launched in summer 2020; one ten-week session between June and August; nomination only; apartments, studios, shared kitchen, terrace over the abbey; open-studios evening and a publication (03, 04) | Confirmed | As stated | S9, S10 | La Nazione dates the residencies to 2018; Amant's own pages say 2019 and 2020. Amant's pages never mention Borgo Santo |
| 7 | Amant residency: 6 to 9 residents a year and 42 alumni by 2025 (03) | Corrected | 5 to 9 a year; 42 listed through 2025 and 47 through summer 2026 (9, 7, 7, 7, 6, 6, 5) | S9 | One 2021 entry is a duo. Fixed in dossier 03 |
| 8 | The current site went live between late April and mid-June 2025; first archive captures of the new URLs on 16 June 2025 (01). Dossier 02 says May and June 2025 | Corrected | Domain registered 19 February 2022 (expires 19 February 2031). First archive capture 28 March 2024. Old site last captured 24 April 2025; first new-structure capture 16 May 2025. All 14 legacy URLs answer 301; the old Luna URL lands on Diana. chiusure.com redirects to borgosanto.com | S11, S12, S13 | Dossier 02 was right. Switch-over between 24 April and 16 May 2025. Fixed in dossier 01 |
| 9 | Brand identity by the New York studio L&L, built on the muted greens of the landscape and the engraved stone markers of the piazzas (03) | Corrected | L&L gives Brooklyn, NY as its base. Its case study cites muted greens and traditional engraved markers lining the region's piazzas, names no material, calls the place a boutique hotel, and credits visual identity plus digital work | S14 | The live site is credited to Blastness, so the digital credit probably refers to the 2024 site (my inference). Ask who holds the identity files and guidelines. Fixed in dossier 03 |
| 10 | Site basics: 60 URLs (30 Italian, 30 English) on a Blastness template; latest sitemap date 16 August 2025; the hero is one 43.2 MB, 60-second 1080p video with a sound track and a black poster; six panels follow; the H1 is Il Borgo / The Village (01, 02) | Confirmed | 43,231,690 bytes; 59.75 s; 1920 x 1080 at 25 frames a second, with an audio track; poster 99% black; 52 of 60 sitemap dates fall between March and May 2025 | S15, S16 | The poster's size differs between dossiers because one measured the original JPEG (8,731 bytes) and the other the WebP rendition the page requests (1,134 bytes) |
| 11 | The copy says 10 residences; the site lists and sells 12, from 30 to 120 m², 786 m² in total, for 33 guests (01 to 04) | Confirmed | As stated. The 2024 site had nine residence pages plus a Studio Angelica, which returns 404 today | S15, S12 | Other counts in circulation: 10 (Trip.com, Fondi&Sicav), 13 (a Booking-fed page), 14 (Artribune). Only Borgo Santo can say how many are on sale |
| 12 | No booking button on the home page or in the header, and no chat (01) | Corrected | True for the server HTML only. The vendor script is configured for this site to add a Prenota ora / Book now button with a date form on every page, a mobile bar (book, directions, call) and a chatbot headed AI Agent | S17 | Read in the vendor's configuration payload, not seen in a rendered browser. Dossier 02 was right. Fixed in dossier 01 (six places). Say the booking entry is a vendor overlay, not that there is none |
| 13 | Typefaces: The Seasons for headings, IvyPresto Display for body, menu and buttons, from Adobe Fonts kit bvl0ntn (01, 02) | Confirmed | As stated. The kit declares 42 font faces in 11 families, of which the site uses two; body text is set at 15 px | S18, S15 | The fonts are served from the current site's Adobe Fonts kit. A new page should not load that kit without permission (my reading; licence terms not checked) |
| 14 | Colours: sage #657063, pale sage #b3bdb6, #efeeec, #f8f5f0, text #434343; footer grey #F4F4F4 (01); logo in three colourways (02) | Corrected | Palette confirmed. The footer is sage #657063 with white text. The 10,000 x 1,000 px wordmark exists as three files in two colours: #b3bdb6 (header and footer) and #fcfdf8 | S15, S19 | #f4f4f4 is a framework default that the theme overrides. Fixed in dossiers 01 and 02 |
| 15 | Metadata: Siena in 56 of 60 titles and 59 of 60 descriptions; best-price wording in 54 descriptions; Crete Senesi, Monte Oliveto and Asciano in no title, description or H1. Isabella carries Ortensia's metadata and photos; the Bottega carries the Osteria's; /en returns 404; x-default points to Italian (01, 02) | Confirmed | As stated. x-default is Italian on 60 of 60 pages; llms.txt repeats both mislabels | S15, S20 | |
| 16 | Content volume: about 4,500 Italian and 4,200 English words (01) or 4,842 and 4,490 (02); 52 of 60 pages under 200 words; an about page of roughly 60 words | Confirmed | My count: 4,773 and 4,460; 52 of 60 pages under 200 words. Safe wording: under 5,000 words per language | S15 | The gap comes from whether breadcrumbs, headings and link text are counted |
| 17 | Tracking: no tag in the static HTML (01, 03); two Google Tag Manager containers and GA4 loaded through the vendor consent script, 11 of 14 paid-media tags paused, no Meta pixel (02) | Confirmed | Both statements are true. Containers GTM-M5VJ9WC and GTM-NJDHKSWF; GA4 property G-J0RG05Q95E | S21 | What fires before a consent choice is code reading only. Confirm in a browser before stating it anywhere |
| 18 | Accessibility: the site's own statement declares partial WCAG 2.1 AA conformance; no main landmark, no skip link, no focus styling; 390 of 594 image alts are auto-numbered; #b3bdb6 on white is 1.93:1 (02) | Confirmed | As stated. #657063 on white is 5.18:1; the statement was last updated on 25 June 2025 | S15, S21 | |
| 19 | Lighthouse lab scores: mobile 68 / 98 / 73 / 92, desktop 90 / 98 / 73 / 92 (02) | Unverifiable | n/a | none | One lab run each through a third-party endpoint that is now rate-limited; no field data. If quoted, say one lab run on 14 December 2026 |
| 20 | The language switch is not a link; the site has no map embed (02) | Corrected | The switch is a div wrapper around two real links to the Italian and English versions of the page (60 of 60 pages). The location page embeds an interactive Google map in both languages | S15 | Fixed in dossier 02 |
| 21 | Nine experiences (04) | Corrected | Seven: truffle hunting, cooking lessons, horse riding, e-bike, hot-air balloon, wine tasting, picnic service | S15 | The lunch or dinner box is a line inside the picnic block. Fixed in dossier 04 |
| 22 | Published venue and product facts: Osteria Il Pozzo closed on Tuesdays, lunch 12:30 to 14:30, dinner 19:30 to 22:00, a named chef, bookings on OpenTable; bar 8:00 to 14:00 and 17:30 to 22:00, closed on Tuesdays, Gmail contact; pool 10:00 to 19:00 from April, guests only; Amant organic olive oil; Amant selects and bottles Brunello, Rosso di Montalcino and a Sicilian white (01, 03, 04) | Confirmed | As published on 14 December 2026. The two menu PDFs were created on 24 May and 1 June 2023 | S15, S22 | Confirmed as what the site says. The English bar page calls the wines locally produced, which the shop page contradicts |
| 23 | The site's own statements about the place are wrong or unsupported: Siena under Lombard kings in the 13th century; the Val d'Orcia as a national park; the Palio as annual and dating from 1650; Chianti and Brunello from the valleys around Chiusure; the highest relief of the Crete Senesi (01, 04) | Confirmed | Published as described. The Lombard kingdom ended in 774 and Siena's republic ran from the 12th century to 1555; the Val d'Orcia is a World Heritage landscape and a locally managed park; the Palio is run on 2 July and 16 August, in its modern form since the 17th century | S15, S23 | The highest-relief claim could not be checked either way: do not reuse it |
| 24 | Booking.com: 9.7 from 69 reviews (03) | Confirmed | 9.7, 69 reviews, on Booking's Asciano page | S24 | The 8.8 to 9.6 range in dossier 04 came from older search snippets |
| 25 | Booking's default lead-in price is EUR 275 (03) | Corrected | EUR 304.50 for one night and two adults on the same page, re-fetched the same day | S24 | The figure moves with Booking's default dates. Quote a dated range, never one number, and never as Borgo Santo's rate |
| 26 | Expedia-fed listings: 9.6 from 8 reviews; 3 stars on Trip.com and a 4.5-star aparthotel on Vrbo; street number 12; 10 rooms; licence code IT052002A1WHVCHB97; front desk Wednesday to Monday, 9:00 to 11:30 (03) | Confirmed | As stated. Vrbo adds 15:30 to 18:30 at the desk, breakfast at about EUR 20, 10 from 3 reviews | S25, S26 | Stars are the intermediaries' own labels. Number 16 is the registered office on the official site. The licence code is not shown on the official site |
| 27 | Google ratings: Osteria 4.5 from 95, bar 4.9 from 38, Bottega 4.8 from 25 (03) | Confirmed | As shown by the Restaurant Guru mirror, updated 11 November 2026 (Bottega: 1 November) | S27 | Mirror data, not read on Google. Re-read in the Google profiles before use |
| 28 | Instagram: about 2,336 followers and 168 posts; the hotel's Google rating of 5.0 from 3 to 5 reviews; TripAdvisor ratings (03) | Unverifiable | n/a | none | Login wall, consent wall and HTTP 403. The dossier's figures are undated search snapshots. Read them in the accounts in week one |
| 29 | Tuscan rules: an albergo diffuso needs single management, at least 12 beds, units in at least two buildings, reception within 200 m on foot, a village of at most 3,000 inhabitants; restaurant and breakfast may be delegated within 500 m; tourist-accommodation land use from 1 July 2026; it is absent from the star-classification list; fine of EUR 600 to 3,600 for advertising a higher class; reception staffed 8 hours plus 4 on call (03, 04) | Confirmed | Regional law 61/2024, articles 47, 51 and 145, plus article 22 (units with kitchens capped at 40% of a hotel's capacity) and the sanctions article; regulation 47/R/2025, articles 17, 51 and 61 and Annexes J and C. Five-star hotels: reception and luggage 24 hours, bar 16 hours, three languages at reception, parking for every unit. Existing hotels must meet Annex C by 31 October 2027; other existing establishments had twelve months from the regulation's entry into force | S28, S29 | Read in the consolidated texts, as amended in August 2026. Not legal advice. The licence Borgo Santo actually holds is unknown |
| 30 | Chiusure: 401 m; 116 residents in census data; 101 according to the mayor's office in 2024 (04) | Corrected | 401 m; 116 at the 2011 census (115 in 2001); 101 is La Nazione's figure, attributed to Istat's latest census and not to the mayor | S30, S31, S5 | Safe wording: about a hundred residents. Fixed in dossier 04 |
| 31 | Chiusure history: documented since 715; frontier castle of Siena in 1265; bought by Antonio di Meo Tolomei in 1333; parish under the abbey since 1527; no longer a commune from 1777 (04) | Confirmed | The 8th-century church, 1333, 1527 and 1777 are in Italian Wikipedia. 715 and 1265 appear only on the FAI page | S30, S32 | Source keys fixed in dossier 04. Treat 715 and 1265 as medium confidence; since the 8th century is the safe form |
| 32 | Abbey of Monte Oliveto Maggiore: 2.7 km and about 6 minutes away; begun in 1313, founding charter of 26 March 1319, papal approval in 1344; about 30 monks; open every day, 9:30 to 12:20 and 14:30 to 16:40, to 17:40 in summer time (04) | Confirmed | As stated; routing gives 2.7 to 2.8 km | S33, S34 | The site's English page says consecrated in 1319 and its Italian page completed in 1526; 1526 is the year the gatehouse was finished |
| 33 | Sung offices every day at 07:30, 18:30 and 20:45 (04) | Corrected | Weekdays: Lauds and conventual Mass 07:30, Vespers 18:30, Compline 20:45 (21:00 in summer). Sundays and feast days: Lauds 08:15, sung Mass 11:00, Vespers 18:30, Compline 20:45 | S33 | Fixed in dossier 04. Re-read the abbey's page before printing any time |
| 34 | Great Cloister: 35 scenes of the life of St Benedict, eight by Signorelli (1497 to 1498), the rest by Sodoma from 1505, one repainted by il Riccio in 1534; inlaid choir by Fra Giovanni da Verona, 1503 to 1505 (04) | Confirmed | As stated (8 + 26 + 1) | S35 | Wikipedia-level sources. More than thirty scenes is the safe form |
| 35 | Siena is 20 miles or 35 km away (site, 01); 36 km and 52 to 56 minutes (04) | Corrected | About 36 to 38 km by road, which is 22 to 23 miles, in 52 to 56 minutes without traffic. San Giovanni d'Asso 6 km and 10 minutes; Buonconvento station 11 km and 15 minutes; Montalcino 24 km and 35 minutes; Pienza 25 km and 38 minutes | S34 | 20 miles is 32 km, so the site's two figures disagree with each other. Dossier 04 said the site's figures match the road distance: fixed there. Routing estimates from approximate coordinates: check on a consumer map before publishing |
| 36 | UNESCO: Val d'Orcia inscribed in 2004 (five municipalities, Asciano not among them), Pienza in 1996, Siena's historic centre in 1995; Chiusure lies outside the Val d'Orcia site (04) | Confirmed | As stated | S23 | From Wikipedia; UNESCO's own pages were not read. The exact boundary and buffer zone remain unchecked |
| 37 | Festa del Carciofo: four days, 23 to 26 April 2026, run by the Pro Loco of Asciano; white truffle fair at San Giovanni d'Asso on 7 to 8 and 14 to 15 November 2026 (04) | Confirmed | As stated; the fair was in its 40th edition | S36, S37 | 2027 dates are not published yet |
| 38 | Wine geography: Asciano belongs to the Grance Senesi DOC (decree of 31 May 2010; red with at least 60% Sangiovese); the Orcia DOC stops at Asciano's border; Brunello comes only from Montalcino (04) | Confirmed | As stated | S38 | The Chianti rules name Asciano once, as a boundary line with Rapolano. That supports the dossier's reading that Chiusure is outside the zone; it is not proven parcel by parcel |
| 39 | Landscape: ministerial decree of 23 May 1972 covering the abbey's surroundings, Chiusure and its belvedere; Natura 2000 site; regional geosite; clays laid down 5.3 to 2.6 million years ago (04) | Corrected | Decree, Natura 2000 site (Monte Oliveto e Crete di Asciano) and geosite confirmed. The cited sources date the Pliocene sea to between 2.5 and 4.5 million years ago | S39, S23 | Clay age fixed in dossier 04 |
| 40 | Competitors: Borgo Santo Pietro is a five-star hotel at Chiusdino with 22 rooms and Three Michelin Keys; Monteverdi has Two Keys, Rosewood Castiglion del Bosco Three, Lupaia One; entry rates of EUR 836 (Monteverdi), EUR 670 (Rosewood) and EUR 2,700 (Borgo Santo Pietro) (03, 04) | Confirmed | As stated. The Keys are the 2025 Italian selection, published on 7 October 2025. Booking's town page for Chiusdino shows from EUR 1,100 | S40, S41, S42 | Prices are one-day snapshots built on different methods. Cite Keys and room counts; leave prices out of public copy |

## 2. Contradictions between dossiers, resolved

1. **Booking entry.** Dossier 01 saw none on the home page or in the header; dossier 02 described a script-injected button. Both read the same page. The server HTML has no booking link there; the vendor widget is enabled for every page in the vendor's configuration. Dossier 02 stands, with the caveat that nobody saw it in a rendered browser.
2. **Chat.** Dossier 01 said no chat; dossier 02 described a chatbot. The widget payload contains one, headed AI Agent. Dossier 02 stands.
3. **Analytics.** Dossiers 01 and 03 saw no tag in the static HTML; dossier 02 found two tag containers and GA4. Both are true: the tags arrive through the vendor's consent script.
4. **Go-live date.** Dossier 01 put the first archive captures of the new site at 16 June 2025; dossier 02 at May and June. The first is dated 16 May 2025, so the site changed between 24 April and 16 May 2025.
5. **Footer colour.** #F4F4F4 (01) against #657063 (02). The theme overrides the framework default: the footer is #657063 with white text.
6. **Logo colours.** Three colourways (02) against one sage and one near-white (01). Three files, two colours.
7. **Poster frame.** 8.7 KB (01) against 1,134 bytes (02). Two renditions of the same black frame.
8. **Words on the site.** About 4,500 and 4,200 (01) against 4,842 and 4,490 (02). A counting difference; say under 5,000 words per language. The about page is roughly 60 words on any count.
9. **Experiences.** Seven (02) against nine (04). Seven.
10. **Map.** Dossier 01 mentions the map on the location page; dossier 02 said no map embed. There is an interactive Google map.
11. **Language switch.** Dossier 02 said it is not a link. It wraps two real links.
12. **Hotel markup.** On every page (01) against my census: Hotel on 56 of 60 pages, Restaurant on the other four.
13. **Number of residences.** 10 (site copy, Trip.com, Fondi&Sicav), 12 (site menu), 13 (a Booking-fed page), 14 (Artribune). The site lists and sells 12 today; 14 is a 2024 press count that may include units not on sale. Open question for Borgo Santo.
14. **Stars.** 3 (Trip.com, a Booking-fed affiliate), 4.5 (Vrbo), none (official site). These are intermediaries' labels. Under regional law an albergo diffuso has no star class.
15. **Booking score.** 9.7 from 69 (03) against 8.8 to 9.6 (04, snippets). Booking shows 9.7 from 69 today; Expedia-fed sites show 9.6 from 8.
16. **Rates on intermediaries.** Dated reads of EUR 198 to 450 (03) against a snippet range of EUR 220 to 413 (04). Use dossier 03's dated figures, and note that Booking's default lead-in moved from EUR 275 to EUR 304.50 within the day.
17. **Borgo Santo Pietro's price.** EUR 2,700 (04, cheapest double in the next 60 days on Mr & Mrs Smith) against about EUR 1,100 (03, headline of Booking's town page). Both are real snapshots of different things.
18. **Residents of Chiusure.** 116 (2011 census), 115 (2001 census), 101 (La Nazione, citing the latest census), about 120 (a blog). Dossier 04 credited the 101 to the mayor; the article does not.
19. **Distance to Siena.** 20 miles and 35 km (site), 36 km (04), 39 km (English Wikipedia). By road it is 36 to 38 km, 22 to 23 miles, a little under an hour.
20. **When Amant started.** 2018 (La Nazione) against 2019 for the organisation and 2020 for the Chiusure residency (Amant). Amant's own pages prevail.
21. **Street number.** 16 (official site, company data, TripAdvisor snippet) against 12 (Expedia-fed listings). Not resolvable from outside: 16 is the registered office; which door is the reception is a question for Borgo Santo.
22. **Osteria address.** Piazza del Pozzo 5 (Google mirror) against Vicolo del Pozzo 5 (OpenTable snippet); the site gives only the hotel address. Not resolvable from outside.
23. **Pool.** Daily 10:00 to 19:00 from April (site) against 10:30 to 18:00 in a summer season (Expedia feed). Conflicting published information; ask.

## 3. Claims nobody should repeat without confirmation from Borgo Santo

1. Who owns Borgo Santo, and any wording that links the hotel to the Amant founder's family, the Amant residency or a planned exhibition space. Press reports it; the hotel's own channels never say it.
2. The number of residences on sale, their names, and whether Angelica still exists.
3. Any star rating or official category, the licence type and the national licence code.
4. The street number guests should use, and the Osteria's address.
5. Reception hours, the Tuesday closure, check-in and check-out times, pool season and hours, breakfast, parking, pets, Wi-Fi.
6. Any rate, price range or comparison of prices.
7. Our wine and our olive oil: who grows, mills, makes and certifies them. The site says the wines are selected and bottled, and one is Sicilian.
8. The chef's name and the menus. The site names Giovanni Della Coletta; both menu PDFs date from spring 2023.
9. Company finances, headcount, the first-trading-year reading, the Prato and Elle Farms inferences.
10. The opening year of the hotel and the date La Bottega di Licia joined.
11. Follower counts and the Google and TripAdvisor ratings.
12. Anything about the five-star plan, the second hotel, villas, new restaurants or works: nothing is public.
13. That L&L designed the current identity, until Borgo Santo confirms it and the rights.
14. Relations with residents and the municipality since 2024.
15. How tags behave before cookie consent, and the Lighthouse scores: code reading and single lab runs.
16. Place claims taken from the current site without a second source: the highest relief of the Crete Senesi, more than thirteen centuries unchanged, the Palio's 1650 date.

## 4. Edits made to the dossiers

Each edit carries a line beginning "> Corrected by fact-check:" at the changed spot.

- **01-current-site-content.md** (10): go-live window in the summary; booking entry on the home page (summary points 2 and 7, header, home calls to action, booking path); footer colour; first archive capture of the new URLs; Hotel markup count; chat.
- **02-current-site-tech-seo.md** (3): language switch; map embed; logo colourways.
- **03-presence-reputation.md** (2): wording of the L&L case study; Amant residents per year and alumni total.
- **04-project-and-place.md** (6): number of experiences; attribution of the 101 residents; source keys for 715 and 1265; age of the clays; the remark that the site's Siena distance matches the road distance; times of the sung offices.

Not edited, because they are judgements or moving snapshots rather than errors: dossier 01's recommendations to add a booking entry (they still hold for a designed, fixed entry as opposed to a vendor overlay); dossier 03's EUR 275 lead-in and the percentages built on it; dossier 04's snippet-based price range of EUR 220 to 413 and score range of 8.8 to 9.6, which that dossier already marks as low confidence.

## 5. Sources re-fetched on 14 December 2026

- S1 Borgo Santo, company data: https://www.borgosanto.com/it/dati-societari
- S2 Company Reports: https://m.companyreports.it/elle_operations_srl-02431660972
- S3 Informazione Aziende (HTTP 429): https://www.informazione-aziende.it/Azienda_ELLE-OPERATIONS-SRL
- S4 Artribune, 23 August 2024 (curl refused, read with the fetch tool): https://www.artribune.com/arti-visive/arte-contemporanea/2024/08/borgo-senese-chiusure-centro-arte-contemporanea/
- S5 La Nazione, 6 August 2024: https://www.lanazione.it/cronaca/miliardari-borgo-artisti-4af1b47a
- S6 La Nazione Siena, 6 August 2024: https://www.lanazione.it/siena/cronaca/le-residenze-per-artisti-a-chiusure-il-progetto-dei-mecenati-americani-86455002
- S7 Gazzetta di Siena, 24 August 2024: https://www.gazzettadisiena.it/miliardari-comprano-location-nel-borgo-di-chiusure-per-realizzare-centro-di-arte-contemporanea/
- S8 Fondi&Sicav, 9 September 2024: https://www.fondiesicav.it/la-rinascita-di-chiusure/
- S9 Amant, Siena residency: https://www.amant.org/residencies/siena
- S10 Amant, about: https://www.amant.org/about
- S11 Domain registration data (RDAP): https://rdap.verisign.com/com/v1/domain/borgosanto.com
- S12 Wayback Machine capture index and archived pages: https://web.archive.org/cdx/search/cdx?url=borgosanto.com/* , https://web.archive.org/web/20240714162647/https://borgosanto.com/ , https://web.archive.org/web/20240714162039/https://borgosanto.com/residences/casa-beatrice
- S13 https://chiusure.com/ and the 14 legacy paths on borgosanto.com (for example /residences/suite-luna)
- S14 L&L: https://www.landl.us/work/borgo-santo and https://www.landl.us/info
- S15 borgosanto.com: sitemap.xml, robots.txt and all 60 pages, both languages
- S16 Hero video and poster: https://cdn.blastness.biz/video/1447/BorgoSanto_home2.mp4 and https://cdn.blastness.biz/storage/1447/screen.jpg
- S17 Vendor booking-widget loader, requested with the site's own parameters: https://dbt.blastness.info/dbt/init.js
- S18 Adobe Fonts kit: https://use.typekit.net/bvl0ntn.css
- S19 Logo files: logo.png, logowhite.png and logofooter.png under https://cdn.blastness.biz/logos/1447/2484/
- S20 https://www.borgosanto.com/llms.txt
- S21 Vendor consent manager and its per-site configuration (https://bcm-public.blastness.com/init.js), the two tag containers, and the accessibility statement inside the consent script
- S22 Menu PDFs: https://cdn.blastness.biz/storage/1447/documents/BS_Restaurant_Menu_Booklet.pdf and https://cdn.blastness.biz/storage/1447/documents/Menu_Ristorante_Maggio.pdf
- S23 Wikipedia: Val d'Orcia (Italian and English), Pienza, Siena (Italian and English), Palio di Siena, Kingdom of the Lombards, Crete Senesi (Italian and English), Accona Desert
- S24 Booking.com, Asciano: https://www.booking.com/city/it/asciano.html
- S25 Trip.com: https://uk.trip.com/hotels/asciano-hotel-detail-108597073/albergo-diffuso-borgo-santo
- S26 Vrbo: https://www.vrbo.com/pdp/lo/96934275
- S27 Restaurant Guru: https://restaurantguru.com/Osteria-il-Pozzo-Italy , https://restaurantguru.com/Bar-di-Borgo-Santo-Chiusure , https://restaurantguru.com/Bar-Alimentari-La-Bottega-di-Licia-Chiusure
- S28 Regione Toscana, regional law 61/2024, consolidated text: https://raccoltanormativa.consiglio.regione.toscana.it/articolo?urndoc=urn:nir:regione.toscana:legge:2024-12-31;61
- S29 Regione Toscana, regulation 47/R/2025, consolidated text and Annexes J and C: https://raccoltanormativa.consiglio.regione.toscana.it/articolo?urndoc=urn:nir:regione.toscana:regolamento.giunta:2025-08-11;47/R
- S30 Wikipedia, Chiusure: https://it.wikipedia.org/wiki/Chiusure_(Asciano) and https://en.wikipedia.org/wiki/Chiusure
- S31 Italia in dettaglio: https://italia.indettaglio.it/ita/toscana/siena_asciano_chiusure.html
- S32 FAI: https://fondoambiente.it/luoghi/chiusure
- S33 Abbey of Monte Oliveto Maggiore: https://www.monteolivetomaggiore.it/abbazia/orario-di-apertura , https://www.monteolivetomaggiore.it/abbazia/orari-ss-messe-e-liturgia-monastica , https://www.monteolivetomaggiore.it/chi-siamo , https://www.monteolivetomaggiore.it/lavoro/azienda-agricola
- S34 Open routing service: https://router.project-osrm.org/
- S35 Wikipedia: Storie di san Benedetto di Monte Oliveto Maggiore, Abbazia di Monte Oliveto Maggiore, Territorial Abbey of Monte Oliveto Maggiore, Luca Signorelli, Bernardo Tolomei
- S36 Il Cittadino Online: https://www.ilcittadinoonline.it/cronaca/provincia/la-festa-del-carciofo-accende-chiusure-quattro-giorni-di-pubblico-gusto-e-territorio/ and https://www.ilcittadinoonline.it/enogastronomia/festa-del-carciofo-di-chiusure-4-giorni-nelle-crete-senesi-tra-gusto-natura-e-spettacoli/
- S37 Visit Tuscany: https://www.visittuscany.com/en/events/san-giovanni-d-asso-white-truffle-fair-november-2026/
- S38 Wine rules: https://aisitalia.it/Disciplinari/Toscana/DOC/Grance%20Senesi.pdf , https://aisitalia.it/Disciplinari/Toscana/DOC/Orcia.pdf , https://aisitalia.it/Disciplinari/Toscana/DOCG/Chianti.pdf
- S39 Comune di Asciano, landscape conference minutes: https://www.comune.asciano.siena.it/dam/jcr:0f6b47ed-f775-4b1e-ad4e-7b5e91d2ab38/Verbali%20del%2023-11-2022%20e%20del%207-12-2022.pdf
- S40 Michelin Guide: https://guide.michelin.com/en/hotels-stays/chiusdino/borgo-santo-pietro-7004 and https://guide.michelin.com/en/article/travel/all-the-key-hotels-italy
- S41 Mr & Mrs Smith: https://www.mrandmrssmith.com/luxury-hotels/borgo-santo-pietro , https://www.mrandmrssmith.com/luxury-hotels/monteverdi-tuscany , https://www.mrandmrssmith.com/luxury-hotels/rosewood-castiglion-del-bosco
- S42 https://www.booking.com/city/it/chiusdino.html , https://borgosantopietro.com/ , https://monteverdituscany.com/

## Addendum: direct checks in a browser (14 December 2026)

Two items the fact-check could not reach were read directly in Google's search results (no log-in, consent banner left unanswered, nothing clicked).

| Item | Dossier value | Read directly | Note |
|---|---|---|---|
| Hotel's Google listing | 5.0 from 3 to 5 reviews (03, undated snippets) | 4.9 from 37 reviews, listing "Borgo Santo", type Hotel | The bar is a separate listing: "Bar di Borgo Santo", 4.9 from 38. Dossier 03 corrected in three places. |
| Brand query "Borgo Santo" on Google, English interface, US region parameter | Not measured on Google (02 used other indexes) | Google shows the knowledge panel of Borgo Santo Pietro; 5 of the first 6 organic results are Borgo Santo Pietro; borgosanto.com is fourth | One read from one machine; results vary by place and person. |
| Brand query "Borgo Santo" on Google, Italian interface, Italian region parameter | Not measured on Google | borgosanto.com is first; 3 of the first 8 results are Borgo Santo Pietro | Same caveat. |
| Query "Borgo Santo Chiusure", Italian | Not measured | Clean: the six results read are Borgo Santo's own or about the village; none is Borgo Santo Pietro | Supports the fixed descriptor "Borgo Santo, Chiusure". |

Also seen on those pages, to re-check before use: Google's AI summary gives the address as "Via Porta Senese 12 / 16" and the residences as 30 to 100 m2 (the site lists up to 120 m2), so the listing conflicts already surface in machine-written answers; and paid placements of other Tuscan hotels appeared above the results for the hotel's and the bar's names.
