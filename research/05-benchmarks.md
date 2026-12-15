# 05 · Benchmarks: digital flagships for restored villages, estates and alberghi diffusi at five-star level

Working dossier for the Borgo Santo work sample. Pages captured in the session ending 14 December 2026. Not for publication.

## Executive summary (10 lines)

1. Scope: 15 named flagships plus 5 closer matches (Crillon le Brave, Castello di Postignano, Babylonstoren, Vignamaggio in part, and the current Borgo Santo site as baseline), read from page HTML and CSS; Passalacqua blocked every request (HTTP 403) and Borgo Egnazia gave text only, so both are partly UNVERIFIED; imagery was read from markup, never seen.
2. The top tier (Reschio, Heckfield Place, Aman, Barrocal, The Newt) wins by subtraction: two type families, off-white paper, near-black ink, one accent, a header of two to six items and a single reservation verb.
3. They say "luxury" to search engines, not to guests: the word sits in the title tag at Heckfield, Aman, Monteverdi and Castelfalfi, yet appears 0 times in the visible home copy of Reschio, Barrocal, Sextantio and The Newt, against 16 times at Borgo Santo Pietro.
4. Navigation is moving from departments to verbs: Stay / Belong / Live (Castelfalfi), Stay / Visit / Taste / Shop (The Newt), Stay / Design / Collections (Reschio).
5. Reservation is a calm chooser with two speeds, instant and human: Reschio's numbered panel (room, villa, table, each "book online" or "contact us"), Castelfalfi's concierge route, Crillon le Brave's room / table / brunch.
6. What is not open yet is labelled, not hidden: Aman's "Coming soon" and "Opening 2028" tags with enquiry pages, Borgo Pignano Florence's enquiry button, Heckfield's dated refurbishment notice. This is the model for Borgo Santo's works, second hotel, villas and restaurants.
7. The current Borgo Santo site is a Blastness template of the same family as Borgo San Felice: ten top-level menu items, twelve house names buried in keyword slugs, copy that says 10 residences while listing 12, "Discover more" eight times in 292 words, six font families in the kit, and a sage-and-IvyPresto look that sits next to Monteverdi.
8. Green is the category colour: five of the eight Tuscan and Umbrian flagships whose palette was recorded carry a green, and so does Borgo Santo today. Clay grey and sky blue are unused; brick reds are the second cluster.
9. White space: a living hamlet beside an active abbey rather than a gated estate, the Crete Senesi rather than postcard Tuscany, houses that carry women's names, an honest works chapter, and plain provenance for oil and wine (today's shop page credits an "Amant" label with Montalcino and Sicilian wines, so the word "own" needs checking).
10. Three directions follow: A "Sopra le Crete" (land-led, sans-serif, clay and sky), B "Le case hanno un nome" (portrait-led, warm serif italic, terra di Siena and olive), C "Il libro del borgo" (typographic almanac, book serif with small caps and a mono, parchment and rubric red). Recommended lead: B, with the works chapter and a dated monthly note kept as modules whichever direction is chosen.

---

## 1. Scope, method and limits

**What was studied.** Home page, navigation and at least one inner page of: Monteverdi Tuscany, Castello di Reschio, Borgo Santo Pietro, Castelfalfi, Borgo Pignano, Il Borro, Borgo San Felice, Rosewood Castiglion del Bosco, Borgo Egnazia, Sextantio, Passalacqua, São Lourenço do Barrocal, The Newt in Somerset, Heckfield Place, Aman (Aman Venice, plus the unopened Amansanu and the village-island Aman Sveti Stefan). Closer matches added: Crillon le Brave (village hotel, Provence), Castello di Postignano (restored hamlet, Umbria), Babylonstoren (farm, shop and hotel), Vignamaggio (Chianti estate in the same family as The Newt; only its error page was reached), and the current Borgo Santo site as baseline.

**How.** Each page's HTML and linked stylesheets were fetched as text with a generic browser user agent and parsed for title, meta, headings, navigation, links, forms, `@font-face`, `font-family`, custom properties, hex colours, letter-spacing, text-transform and font sizes. No browser was used. No images, video or font files were downloaded. No forms were submitted, nothing was logged into, no optional cookies were accepted.

**Limits, stated plainly.**

- **Imagery and motion were not seen.** Every statement about them comes from markup: video tags, file names, alt text, script libraries. Treat them as leads to confirm by eye.
- **Passalacqua** (https://www.passalacqua.it/en/) answered HTTP 403 to both fetch methods. An archived copy was not used. Its record is UNVERIFIED apart from one secondary source.
- **Borgo Egnazia** (https://www.borgoegnazia.com/en/) failed on direct fetch (protocol error, then 520). Text came through a text-only fetch; the stylesheet did not, so typography and palette are UNVERIFIED.
- **Hex values** are those present in each stylesheet. Frequency in CSS is not the same as prominence on screen. Roles are given only where selectors made them clear.
- **Copy is paraphrased.** Only interface labels, section names and page titles are given verbatim.
- **Word counts** are crude: English home pages only, navigation and button labels included.
- **Tech and agency credits** come from strings in markup and footers; anything inferred is marked UNVERIFIED.
- Raw captures sit in a temporary scratch folder that a reboot may clear: /private/tmp/claude-501/s/517817672198/scratchpad/bench/dl

---

## 2. At a glance

### 2.1 First idea, hero, header, reservation

| Site | First idea (paraphrased) | Hero | Always-visible header | Reservation label and path |
|---|---|---|---|---|
| Monteverdi Tuscany | A restored medieval village offered as the dream version of Tuscany | Muted Vimeo loop; package promo strip above it | Menu, Book, Reserve a Table, EN/IT | "Book" to own booking subdomain (instant); table and spa handled separately |
| Castello di Reschio | A private estate between Umbria and Tuscany, steered by design, tradition and nature | Three full-screen video panels (Stay, Design, Collections) with sound toggle | Hotel, Villas to Rent, Architecture & Design, E-Shop, Book, language | "Book" opens a numbered panel: room, villa, table; rooms and villas offer "book online" or "contact us" |
| Borgo Santo Pietro | A hotel plus restaurants, a yacht and skincare | Awards ticker, then a course promo, then a plain welcome | Hotel, Restaurants, Estate, Seed to Skin, Satori Yacht, About, Book now, Why book direct? | "Book now" to SynXis (instant) |
| Castelfalfi | One destination, many ways to live a Tuscan dream | Loop with a four-season switcher and a link to the full film | Menu, Stay, Belong, Live, Private Events, Borgo, Book now, ENG/ITA | Modal with availability search or a concierge request |
| Borgo Pignano | From hills to city: a two-hotel collection | Collection chooser | The Collection, Volterra, Florence, Shop, Book | "Book" dialog with destination picker and a best-rate line; the Florence card uses "Make an enquiry" |
| Il Borro | A place unlike any other: a thousand-year hamlet restored since 1993 | Autoplay mp4 loop | About a dozen items plus Book | "Book" pop-up to SynXis |
| Borgo San Felice | A historic hamlet and winery in Chianti | Slider with titles in a script face at 100px | Eight items plus "book now" | "book now" to Blastness, with a list of direct-booking benefits |
| Rosewood Castiglion del Bosco | An old estate rooted in its legacy | Autoplay loop (file name says drone) | Eight property tabs plus RESERVE | "RESERVE" (group engine); "Make an Inquiry" in the footer |
| Borgo Egnazia | "Nowhere else" (tagline, per secondary sources) | UNVERIFIED | Booking, Rooms, Bar and Restaurants, Bottega Egnazia, Vair Spa, Events & Offers | "Check availability" widget |
| Sextantio, Santo Stefano di Sessanio | The memory of a simple mountain life, kept by restoring an abandoned village | Stills with a two-line title | Eleven items plus book, phone, WhatsApp | "book" pop-up to Ingenia Direct |
| Passalacqua | BLOCKED (403) | UNVERIFIED | UNVERIFIED | UNVERIFIED |
| São Lourenço do Barrocal | A hotel and farm village where farm and landscape become home | Muted Vimeo loop; name plus a two-word local descriptor | Ten items including Residences and Shop | "Check availability" (GuestCentric), with reservations phone and email shown beside it |
| The Newt in Somerset | A working farm with rooms and gardens; seasonal campaign headline | Autoplay loop; opening-times strip and five-day weather | Stay, Visit, Taste, Shop, plus Become a Member, Book a Room, Book a Table, Member Login | Separate room and table buttons |
| Heckfield Place | Natural by conviction, evolving with elegance: a Georgian house on a working estate | Background loop under wide-tracked capitals | Menu, logo, Book your stay | "Book your stay" to a hosted engine |
| Aman Venice | Place name, property name, one third-person paragraph | Still-image carousel | Global menu and Reserve; nine-item property sub-navigation | "Reserve"; enquiry forms for unopened properties |
| Crillon le Brave | The Provençal art of living in a dozen village houses round a church | not recorded | Menu, Book | "Book" chooser: a room, a table, the brunch |
| Castello di Postignano | A restored hamlet entered through five numbered tiles | not recorded | Village, Stay, Wellness, Kitchen, Events and Culture, Territory, News and Press | "book a suite" |
| Babylonstoren | Farm, garden, hotel | Autoplay loops | Book Your Stay, Shop Online, Plan Your Visit | Three intent buttons |
| **Borgo Santo today** | "The Village", in the heart of Tuscany | Autoplay mp4 loop with audio control | Ten items | Blastness engine; residence pages say "Check availability" |

### 2.2 Typography

| Site | Display | Text and labels | Source | Families loaded |
|---|---|---|---|---|
| Monteverdi | IvyPresto Headline 300/400, 35px headings, 18px italic sub-heads | EB Garamond 15px; 12-13px uppercase buttons | Adobe Fonts kit | 2 |
| Reschio | Canela Condensed, uppercase, tracking -3%, line-height 90%, fluid sizes up to 320px | Scala Sans 16-24px; condensed bold labels 12-21px uppercase, 1.7px tracking | Self-hosted, commercial | 2 |
| Borgo Santo Pietro | Hypatia Sans Pro, weight 300 | Raleway, Open Sans, Droid Serif, Alex Brush script; nav 11px uppercase, 3px tracking | Mixed | 5 |
| Castelfalfi | Custom "Castelfalfi Sans", fluid 42-80px, tracking -.01em | Fakt 15px weight 350; Geist for interface; custom "Castelfalfi Floral" script; eyebrows 13-16px uppercase at .16em | Custom plus commercial plus open | 4 |
| Borgo Pignano | Sang Bleu Sans Light, tracking -.03em, h1 2.81rem, quotes 3.75rem | PP Neue Montreal 1rem | Commercial | 2 |
| Il Borro | Trajan Pro, Plus Jakarta Sans 600 | Montserrat, Inter 18px; 13px labels at 1.5px tracking | Mixed, mostly open | 4 |
| Borgo San Felice | "ninna" script at 100px, Cinzel | Söhne light and regular, Gentium Plus; 11-14px uppercase labels | Mixed | 4 |
| Rosewood CdB | Austin Light, tracking -.48 to -.8px | Engravers Gothic Bold uppercase labels at .6-3.6px tracking | Commercial | 2 Latin |
| Borgo Egnazia | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED |
| Sextantio | Playfair Display SC, Roboto Slab | Montserrat, Open Sans, Roboto | Google Fonts | 5 |
| Barrocal | Chronicle Display, h1 80px weight 300 | Chronicle SSm; Substance Light labels 10-12px uppercase at 2px tracking | Commercial | 3 |
| The Newt | Adobe Caslon Pro, 1px tracking | Avenir Next with Nunito Sans fallback, line-height 1.625 | Adobe Fonts plus Google | 2-3 |
| Heckfield Place | Johnston ITC Std, small sizes, very wide tracking (.35 to .85rem on a 10px root) | Johnston light and medium, 16px, line-height 1.6 | Self-hosted, commercial | 1 in use (Times Ten also declared) |
| Aman | Lyon Display Light | Lyon Text; Whitney SSm uppercase labels at .722rem; line-height 1.45 | Commercial | 3 |
| Crillon le Brave | Gotham uppercase at .18rem tracking (Moulin and Self Modern also declared) | Mrs Eaves | Commercial | 2 main |
| Castello di Postignano | Benton Modern Display | Neue Haas Unica | Commercial | 2 |
| Babylonstoren | Cormorant Garamond | Nunito Sans | Open | 2 |
| Vignamaggio (error page) | Bodoni | Lato | Mixed | 2 |
| **Borgo Santo today** | The Seasons (titles and subtitles) | IvyPresto Display (body, inputs, buttons); 36 uppercase rules | Adobe Fonts kit `bvl0ntn` | 6 in the kit (Larken, Anth, Map Roman and Fleur appear only as kit utility classes) |

### 2.3 Colour (hex values present in each stylesheet)

| Site | Paper | Ink | Accents and notes |
|---|---|---|---|
| Monteverdi | #E3E8E5, #F1F3F2 | #2A2A23 | Sage #91A396, #C8D1C9; greys #666657, #707070 |
| Reschio | #f1f0ef, #ffffff | #1d2120 | Greys #ceccc2, #6d7472, #313534; #ff4c24 appears 13 times, role UNVERIFIED |
| Borgo Santo Pietro | #ffffff | #222222 | Rose terracotta #c99c88, #b17053, #eadbd4 |
| Castelfalfi | #fffdf0 | #1e1e1e | Estate green #024d3e; tints #c2d1c0, #d4dfd3, #f5f3e5 |
| Borgo Pignano | #fafbf7 | #3e3830 | Sand #e1daca; per-property themes #5e6d5b (Volterra), #6d5965 (Florence) |
| Il Borro | #f3f0eb | #808080 text greys | Burgundy #76323f (links, selection); brown #584a49 |
| Borgo San Felice | #f5f1e9 | #183029 | Green #285c4d; burgundy #912f46; sand #efdbb2, #eacd95; blue #003c71 |
| Rosewood CdB | #fafbf5 | #000000 | #cfcbaf, #f0eee0; #9e2e2e and #013d2d present, roles UNVERIFIED |
| Sextantio | white | black | Oxblood #9F302B |
| Barrocal | #f5f4f3 | #636567, #707070 | Burnt orange #af6824 (headings, one button style); navy #182943 (buttons) |
| The Newt | white | #4A4A4A | Navy #12365A, #00375c; grey-greens #869791, #778c9d |
| Heckfield Place | #ffffff, #f8f8f8 | not isolated | Named swatches: plum #614e5d, red #cc2a22, beige #e3ded7, "white bothy" #eae8df, dark green #526251, "blue moon" #222649 |
| Aman | #f3eee7 | #313131 | Bronze #b38b5b; #e6e2db, #dad9d7 |
| Crillon le Brave | not isolated | #262628 | Navy #082952; gold #b0a06c; sand #d8c0a2 |
| Babylonstoren, Vignamaggio | white | #4a4a4a | Shared primary #65756e; #879098; #bdbfbe |
| **Borgo Santo today** | #efeeec, #f8f5f0 | #4b514b | Sage #657063, #7b8778, #b3bdb6 |

### 2.4 Architecture, what is not open, shop, newsletter, languages

| Site | Brand architecture | Not open yet / works | Shop | Newsletter | Languages |
|---|---|---|---|---|---|
| Monteverdi | Single brand; restaurants keep own names (Oreade, Zita) | none found | none found | Mailchimp, email plus privacy tick | EN, IT |
| Reschio | One name across hotel, villas, design studio, collections and houses to own | Houses to own by enquiry only, no listings or prices | Separate domain (reschiocollections.com) in the header | Name, email, interests | EN, IT, FR, DE |
| Borgo Santo Pietro | House of brands: hotel, Saporium, Trattoria sull'Albero, Seed to Skin, Satori Yacht, PN Homes | none found | Skincare as a sister brand | not recorded | EN, IT |
| Castelfalfi | One destination brand; venues named beneath it | none found | Wine shop on a subdomain | "Letters from Castelfalfi": name, email, country, date of birth | EN, IT |
| Borgo Pignano | Endorsed collection: Volterra and Florence, each with its own colour | Florence carries a "Now open" label and an enquiry button | Subdomain; farm goods | not recorded | EN, IT, DE |
| Il Borro | Estate brand plus sister sites (wines, concept store, farm produce, Viesca) and bistros in Florence, Dubai and Crete | none found | Sister sites | "Join the family" wording | EN, IT seen; others not recorded |
| Borgo San Felice | Hotel site, separate winery site, separate site for the gourmet restaurant; insurer-group policies in the footer | none found | Winery site | not recorded | IT, EN |
| Rosewood CdB | Property page inside the group site; winery and golf under Experiences | none found | Group shop | "Join our mailing list" | group switcher, not recorded |
| Borgo Egnazia | Property inside a group; sub-brands for spa, shop, magazine and a local association | not recorded | Separate domain (bottegaegnazia.com) | present | IT, EN |
| Sextantio | Group home leading to three projects, each a sub-site | "Real Estate" page for a village for sale | "Bottega" section | not recorded | IT, EN |
| Barrocal | One estate brand over hotel, wine, shop and residences | Plots and houses by enquiry, with a 24-hour reply promise | Shopify | Mailchimp | EN, PT |
| The Newt | Estate brand with membership; sister-estates page | none found | Subdomain: hampers, wine and cyder, membership gifts | "Newt News" | EN |
| Heckfield Place | Single brand; named venues and a wellbeing sub-brand | Two dated closures for refurbishment in early 2027, in the brand voice | Gifts | "Our occasional newsletter" | EN |
| Aman | One global brand; status labels on destinations; sister brands in the menu | "Coming soon", "Opening 2028", "Opening 2030", "Reopening soon"; enquiry page for Amansanu | Group shop | not recorded | EN, ZH, JA, FR, IT, ES |
| Crillon le Brave | Endorsed by Maisons Pariente; sister houses in the footer | none found | none found | not recorded | EN, FR, PT |
| Castello di Postignano | Single brand | residences for sale: UNVERIFIED (no link on the home page) | none found | not recorded | EN, IT |
| **Borgo Santo today** | Single brand; two named restaurants and a bar | nothing about the works or what is coming | "Shopping" page; goods sold on site only | no form detected on the home page | IT (default), EN |

---

## 3. Site records

### 3.1 Monteverdi Tuscany (Castiglioncello del Trinoro, Val d'Orcia)

Pages: https://monteverdituscany.com/ · https://monteverdituscany.com/about-us/the-village/ · https://monteverdituscany.com/accommodation/private-village-houses/ · https://monteverdituscany.com/about-us/community/

- **Positioning.** A restored medieval village presented as the Tuscany people dream of. The eyebrow invites a personal renaissance; the H1 is a plain welcome. Title tag: "Monteverdi | Luxury Hotel in the Val d'Orcia, Tuscany".
- **Hero.** Muted background loop from Vimeo. A promotional strip for a truffle package sits above it.
- **Navigation.** Behind a menu button: About us (Our Story, The Village, Beyond, Community); Accommodation (Village Rooms, Village Suites, Tuscan View Suites, Monte Cetona Suite, Private Village Houses); Food & Wine (Oreade, Zita, Lobby Lounge & Terrace, Library Bar, Culinary Academy, Culinary Experiences); Spa & Wellness; Things to do; Celebrations & Meetings; Experiences; Gallery; Find Us; Contact Us.
- **Booking.** Persistent "Book" to bookings.monteverdituscany.com with chain and hotel parameters (engine vendor UNVERIFIED). "Reserve a Table" is separate. The spa is by "Inquire" (email link).
- **Type and colour.** IvyPresto Headline with EB Garamond; sage greys on #E3E8E5.
- **Imagery (markup).** Alt attributes are empty. File names suggest village, interiors and some people.
- **Motion.** Carousels (Splide) and the hero loop.
- **Tone.** Lyrical American English, imperatives. Each block is eyebrow, heading, three or four sentences, then "Learn More" or "Book".
- **Culture and heritage.** A concert series in the village church, artists and scholars in residence, a gallery. The restoration is described through reclaimed stone and beams and names Foster + Partners.
- **Houses.** Three private village houses (two, three and six bedrooms) are sold on the idea of living like a local.
- **Other.** Footer badges for Michelin Keys 2026, Virtuoso and Serandipians. Credit: 80 DAYS.
- **Take-away.** The nearest like-for-like in the set (a village, not an estate), and the look Borgo Santo currently resembles. Its culture programme is the content engine; Borgo Santo needs its own, not a copy.

### 3.2 Castello di Reschio (Umbria-Tuscany border)

Pages: https://www.reschio.com/ · https://www.reschio.com/hotel · https://www.reschio.com/villas-to-rent · https://www.reschio.com/own-a-house · https://www.reschio.com/reschio-dna · https://www.reschio.com/whats-on

- **Positioning.** A private estate where design, tradition and the natural world guide each decision. Title tag: "A Private Estate between Umbria and Tuscany | Reschio". The word luxury is absent from the home page.
- **Hero.** Three full-screen video panels: Stay (a thousand years in the making), Design (the in-house architecture and design studio), Collections (things the estate makes, uses and loves). Sound toggle and a "View video" link.
- **Navigation.** Header: Hotel, Villas to Rent, Architecture & Design, logo, E-Shop, Book, language. Full menu in four groups: Stay (Hotel, Villas to Rent, The rooms, Eat & Drink, Bathhouse & Sport, Household Traditions, Things To Do, 3-Day Workshops, Offers); Reschio (Reschio DNA, Horses, Our Natural Environment, Things We Love, Own a House); Collections; Others (What's on, Gifts, Celebrations, Careers, Contact us).
- **Booking.** "Book" opens a numbered panel: 01 Book a Room, 02 Rent a Villa, each with "Book online" (own reservations subdomain) or "Contact us" (request form); 03 Reserve a Table for two restaurants (SevenRooms). A "Check rates" bar appears on hotel and villa pages.
- **Type and colour.** Canela Condensed capitals at very large fluid sizes over Scala Sans; charcoal #1d2120 on #f1f0ef.
- **Motion.** Smooth scroll (Lenis), Lottie, Vimeo. Built on Craft CMS.
- **Tone.** British understatement with wit; paragraphs often end without a full stop; the owning family speaks as author.
- **Editorial layer.** A monthly "Things We Love" piece (December 2026: tap dancing) and a filterable "What's on" with categories Only@Reschio, Events, Press Coverage.
- **Villas and ownership.** Villas to rent (six seen on the page), each with sleeps, bedrooms, pool size and a public nightly "from" price (for example from 5,087 euros). "Own a House" is one page: buying there usually means a house already restored and furnished by the estate's studio, with care continuing afterwards. Enquiry form only.
- **Heritage.** Reschio DNA page with a timeline from the Etruscans; home page cites 3,700 acres, a thousand-year-old castle and more than 50 farmhouses.
- **Take-away.** The benchmark for voice, for a two-speed booking panel and for one name stretched across hotel, villas, houses for sale and shop.

### 3.3 Borgo Santo Pietro (Chiusdino, Siena)

Pages: https://borgosantopietro.com/ · https://borgosantopietro.com/estate/ · https://borgosantopietro.com/destinations/

- **Positioning.** The title tag lists four businesses: "Borgo Santo Pietro | Luxury Hotel in Tuscany, Restaurants, Yacht & Skincare".
- **Hero.** An awards ticker, then a course promotion, then a plain welcome heading.
- **Navigation.** Hotel (Accommodations, Packages); Restaurants (Saporium Chiusdino, Trattoria sull'Albero); Estate; Seed to Skin Tuscany; Satori Yacht; About (Founders, History, Community, Contact, Work with us, Press & Awards); "Book now"; "Why book direct?".
- **Booking.** SynXis, instant.
- **Type and colour.** Five families including a script; rose terracotta on white.
- **Tone.** Long blocks of 100 to 200 words with bolded search phrases and a search-text block in the footer. "Luxur-" appears 16 times on the home page; awards, Michelin and five-star mentions about 22 times together.
- **Estate.** Farm, dairy, culinary gardens and vineyards on 300 acres.
- **Tech.** WordPress with YOOtheme, WPML, iubenda.
- **Take-away.** A strong product presented as a holding company. It shows what happens when brand extension leads the home page: the place recedes. It also shares two words of its name with Borgo Santo, so the two must not look alike.

### 3.4 Castelfalfi (Montaione, Florence)

Pages: https://www.castelfalfi.com/ · https://www.castelfalfi.com/stay · https://www.castelfalfi.com/belong-in-the-borgo · https://www.castelfalfi.com/sustainability · case study https://basedesign.com/work/castelfalfi · trade press https://italiabsolutely.com/news/hospitality/castelfalfi-renews-its-image-with-a-new-logo-that-combines-past-and-future

- **Positioning.** One destination with many ways to live a Tuscan dream. Title tag: "Castelfalfi | Luxury Resort in the Heart of Tuscany".
- **Hero.** Loop with a season switcher (Spring, Summer, Fall, Winter) and a link to the estate film.
- **Navigation.** Header: Menu, **Stay, Belong, Live**, logo, Private Events, Borgo (an estate map), Book now, language. Stay holds rooms, villas and penthouse, spa, dining, events, services. Belong holds the borgo, the agricultural estate, local events, workshops, shopping, surroundings. Live holds experiences, sport, pools, gym. Also Wine Shop, Offers, Gallery, News & Magazine, What's on.
- **Booking.** Modal with two halves: an availability search (hotel or villa, dates, guests) and a concierge request for a room, villa, penthouse or private event.
- **AI assistant.** A floating icon introduces "Costanza", a guide to the estate, linking to https://castelfalfiaiassistant.com/it/ (link seen in markup; the assistant itself was not opened). No other site in the set has one.
- **Type and colour.** Custom display face, Fakt for text, Geist for interface, a custom script; estate green #024d3e on cream #fffdf0.
- **Motion.** Page transitions (Barba), smooth scroll (Lenis), Swiper, Vimeo. Built on Craft CMS; class names resemble Reschio's (same builder UNVERIFIED).
- **Content.** Interactive estate map (hotel with 146 rooms and suites, borgo, wine shop, lake, adventure park); more than forty experiences; organic wines, oils and honey; village shops; a history timeline and virtual tour; sustainability page with a report since 2025 and a "Green Journal".
- **Rebrand precedent.** The design studio's case study describes repositioning a former four-star resort of about 2,700 acres as a five-star destination, with a logotype drawn from 15th-century Florentine stone lettering, a handwritten face for wine and oil, and digital design and build. Trade press dates the new logo and site to October 2023, after renovation that began in 2022.
- **Take-away.** The clearest precedent for a Tuscan borgo moving up to five stars with a new identity, and the best verb navigation. Its scale (146 keys) is the opposite of Borgo Santo's.

### 3.5 Borgo Pignano (Volterra, and Florence)

Pages: https://www.borgopignano.com/en/ · https://www.borgopignano.com/en/the-collection/ · https://www.borgopignano.com/en/volterra/ · https://www.borgopignano.com/en/florence/

- **Positioning.** From hills to city. Title tag: "Our 5-Star Hotels in Tuscany | Borgo Pignano".
- **Structure.** The group home is a chooser between two properties. Header: The Collection, Volterra, Florence, Shop, Book. Each property has its own colour (#5e6d5b and #6d5965).
- **Booking.** "Book" dialog with destination picker, dates, guests, code and a best-rate line.
- **New opening.** The Florence page carries a "Now open" label (32 rooms and suites, five hectares, eleven historic buildings likened to a borgo). On the collection page Florence gets "Make an enquiry" where Volterra gets "Book now".
- **Volterra.** Stay types: rooms and suites, La Canonica, maisonettes, villas. Three dining venues. Farm products link to the shop: oil, pasta, medicinal herbs, wines, beers, gins.
- **Type and colour.** Sang Bleu Sans Light with PP Neue Montreal on #fafbf7. A sans-led system, rare in this set.
- **Imagery (markup).** File names on the group and Florence pages include three stock libraries. Worth checking by eye.
- **Credit.** Positioner. Languages EN, IT, DE.
- **Take-away.** A model for adding a second property under one name without a second site, and for the enquiry-first treatment of a new opening.

### 3.6 Il Borro (San Giustino Valdarno, Arezzo)

Pages: https://www.ilborro.it/en/ · https://www.ilborro.it/en/hospitality/

- **Positioning.** Welcome to a place unlike any other. Title tag: "Il Borro | Relais & Châteaux".
- **Hero.** Autoplay muted mp4 loop.
- **Navigation.** Accommodation (the Relais, farmhouses, a second property on its own domain); The estate and its history; Organic farm; Wines; Tuscan tastes (four venues at the estate and bistros in Florence, Dubai and Elounda); Spa; Experiences; Events; Offers; Gallery; News and Press; Book.
- **Booking.** Pop-up to SynXis.
- **Type and colour.** Trajan Pro capitals with Montserrat, Inter and Plus Jakarta Sans; burgundy #76323f.
- **Tone.** Reads as translated corporate Italian, with typos in English labels ("Accomodation"; a transposed "Form Farm to table"). The English page declares `lang="it"`. The news list is mostly awards.
- **Sustainability.** A sustainability report and a GSTC certificate are linked.
- **Tech.** WordPress with Elementor. Credit: Estrogeni.
- **Take-away.** A first-rate estate whose site shows the mid-market habits to avoid: Roman capitals, four families, a dozen menu items, awards as news.

### 3.7 Borgo San Felice (Castelnuovo Berardenga, Chianti Classico)

Pages: https://www.borgosanfelice.com/en/index · https://www.borgosanfelice.com/en/5-star-hotel-chianti-tuscany

- **Positioning.** Title tag: "Official site Borgo San Felice nel Chanti | Book now" (typo in the original). The same title pattern as Borgo Santo's.
- **Template.** "website by Blastness". Keyword slugs such as /en/5-star-hotel-chianti-tuscany and /en/gourmet-restaurant-chianti.
- **Navigation.** Rooms & Villas; Restaurants (the gourmet restaurant on its own site, an osteria, chef, kitchen garden, wine cellar, bar, herb garden); Gallery; Exclusive Offers; Botanic Spa; Events and Weddings; Experiences; Wine Estates (separate winery site).
- **Booking.** "book now" to book.blastness.com with a benefits list.
- **Copy.** A hamlet and winery whose piazza, chapel and lanes once held a school, bakery and olive press; 23 suites and 40 rooms in village houses; Relais & Châteaux since 1992; two villas.
- **Type and colour.** Söhne, a script face at 100px in hero titles, Gentium Plus, Cinzel; dark green and burgundy on #f5f1e9.
- **Take-away.** Proof that a five-star, 63-key hamlet hotel runs on the same vendor as Borgo Santo, and a preview of that template's ceiling.

### 3.8 Rosewood Castiglion del Bosco (Montalcino)

Pages: https://www.rosewoodhotels.com/en/castiglion-del-bosco · https://www.rosewoodhotels.com/en/castiglion-del-bosco/overview/our-story

- **Positioning.** An old estate rooted in its legacy. Title tag: "Luxury Hotel in Tuscany | Castiglion del Bosco, A Rosewood Hotel".
- **Hero.** Autoplay muted loop; the file name indicates drone footage.
- **Navigation.** Overview (Our Story, Gallery, Services, Location, Awards, Media Hub); Offers; Accommodation (Suites, Villas); Dining (two restaurants, lobby, cooking school, pool bar, in-villa dining); Wellness; Experiences (What's On, Winery, Golf); Events; Shop; "RESERVE".
- **Type and colour.** Austin Light with Engravers Gothic capitals on #fafbf5.
- **Story page.** 5,000 acres and a 900-year-old borgo restored by the Ferragamo family. The page says "hospitality is lived not performed" (Rosewood Castiglion del Bosco, Our Story) and describes a Sunday gathering of guests and locals.
- **Take-away.** The group-brand version of quiet luxury: "Reserve", light serif, capitals for labels. Its one line about locals is the nearest any estate comes to Borgo Santo's living-hamlet story.

### 3.9 Borgo Egnazia (Savelletri di Fasano, Puglia) — partly UNVERIFIED

Pages: https://www.borgoegnazia.com/en/ (text only) · brand-system case study https://borromeodesilva.it/borgo-egnazia.html · listings found in search but not opened: https://www.lhw.com/hotel/borgo-egnazia-savelletri-di-fasano-italy , https://eturbonews.com/borgo-egnazia-puglia-nowhere-else/

- **Navigation (from text).** Booking, Rooms, Bar and Restaurants, Bottega Egnazia (separate domain), Vair Spa, Events & Offers. Secondary: Foglie Magazine, Accolades, the group, a hotel-alliance loyalty club, Associazione Clara, Media Hub, Travel trade, Voucher, Sustainability. Two tiles invite the visitor to look inside and to shape their own stay.
- **Booking.** "Check availability" widget. Newsletter sign-up present. IT and EN.
- **Brand system (secondary).** The studio's case study describes a scalable identity covering the hotel, a spa, a starred restaurant, a beach club, a magazine, a home line and drinks, later extended to sister hotels in Maratea and Cortina. The page presents the place as a tribute to a Puglian village in form and materials.
- **Tagline.** "Nowhere else", per search results for a hotel-alliance listing and a trade article (not opened; medium confidence).
- **UNVERIFIED.** Typography, palette, hero treatment, room categories (search results name three ways to stay: La Corte, Il Borgo, Le Ville; not confirmed on the site).
- **Take-away.** The Italian reference for a purpose-built village with a magazine, a shop and a social association as brand pillars. Needs a visual check before it is cited in the brand note.

### 3.10 Sextantio (Santo Stefano di Sessanio, Abruzzo)

Pages: https://www.sextantio.it/en/ · https://www.sextantio.it/en/santostefano/abruzzo/

- **Positioning.** Conservation as mission: a fortified village at 1,250 m that abandonment kept intact; modern technology hidden; interiors rebuilt from 1920s photographs; a film about the stone.
- **Structure.** Group home with three panels (Santo Stefano; the Matera caves; a project in Rwanda). Group links: Mission, Philosophy, a film, Foundation, Career; footer "Real Estate" (a village for sale).
- **Sub-site navigation.** Home, Albergo Diffuso, explore, Our Rooms, Dining (Cucina, Cantina, Tisaneria), Bottega, Leisure, Offers, Wellness, Events, Tales; "book" pop-up to Ingenia Direct; phone and WhatsApp in the header.
- **Type and colour.** Five Google families; oxblood #9F302B on black and white.
- **Tone.** The only site in the set with no use of "experience" on its home page and almost none of the stock vocabulary.
- **Tech.** WordPress with Elementor. Credit: Ingenia Direct.
- **Take-away.** The strongest manifesto in the set on the weakest execution. The original albergo diffuso shows that the idea can carry a brand; its template shows that the idea alone does not make a five-star site.

### 3.11 Passalacqua (Moltrasio, Lake Como) — BLOCKED

Page attempted: https://www.passalacqua.it/en/ (HTTP 403 to both fetch methods; archive copy not used) · secondary: https://www.awwwards.com/inspiration/thumbnail-submission-63a58b1db1427710610316

- A design-showcase listing credits a desktop design for the site to Positioner, the agency credited on Borgo Pignano's footer. The listing gives no date or detail.
- Positioning line, hero, navigation, booking, typography, palette, imagery, shop and newsletter: all UNVERIFIED. Someone should look at it in a browser before the brand note cites it.

### 3.12 São Lourenço do Barrocal (Monsaraz, Alentejo)

Pages: https://barrocal.pt/en/ · https://barrocal.pt/estate/about/ · https://barrocal.pt/estate/farming/ · https://barrocal.pt/residences/plots-architecture/

- **Positioning.** The H1 is the name with a two-word local descriptor, "Hotel & Monte Alentejano"; the supporting line says farm and landscape soon feel like home.
- **Hero.** Muted Vimeo loop. Reservations email and phone are printed beside "Check availability".
- **Navigation.** Estate (About, Farm Village, Farming, Weddings, Events, Nature, Alentejo, Sustainability); Guest rooms; Wine (Legacy, Winery, Cellar); Restaurants; Activities; Spa; Gallery (Photos, Films, Instagram); Shop; **Residences (Plots & Architecture, a model house)**; Reservations.
- **Type and colour.** Chronicle Display at 80px, weight 300, with Substance Light labels; burnt orange and navy on #f5f4f3.
- **Proof.** "The estate in numbers": 7.8 million square metres, 275 days of sun, 16 dolmens, 160,000 kg of olives, 100,000 kg of grapes, 75 bird species, 220 cows. Same family for over 200 years.
- **Residences.** Presented as a continuation of the landscape rather than a development, with a site plan and an enquiry form that promises a reply within 24 hours.
- **Details.** Photographer credits appear as captions. GuestCentric booking, Shopify shop, Mailchimp. Home-page vocabulary count: zero for luxury, exclusive, unique, authentic and discover.
- **Take-away.** The best model for telling land, produce and property for sale under one quiet name, and for numbers as storytelling.

### 3.13 The Newt in Somerset

Pages: https://thenewtinsomerset.com/ · https://thenewtinsomerset.com/hotel · https://thenewtinsomerset.com/taste · https://thenewtinsomerset.com/sister-estates

- **Positioning.** A working farm with rooms and formal gardens. The hero H1 is a seasonal campaign line about the estate's winter keepers.
- **Hero.** Autoplay loop, an opening-times strip and a five-day weather widget.
- **Navigation.** Four pillars, **Stay, Visit, Taste, Shop**, with four persistent utilities: Become a Member, Book a Room, Book a Table, Member Login. Taste covers cyder, bakery, butchery and five restaurants. Footer: podcast, journal, a live garden camera, "Sign Up for Newt News".
- **Type and colour.** Adobe Caslon Pro with Avenir Next; navy #12365A.
- **Shop.** Subdomain with hampers, wine and cyder, membership gifts; a quarterly cyder club.
- **Sister estates.** Babylonstoren, Vignamaggio in Chianti and others share ownership; Babylonstoren and Vignamaggio share the same primary colour (#65756e) in their stylesheets.
- **Tech.** Statamic, Cloudinary, HubSpot, ResDiary.
- **Take-away.** The benchmark for produce as a navigation pillar and for small live signals (weather, opening times, a camera) that prove the place is running today.

### 3.14 Heckfield Place (Hampshire)

Pages: https://www.heckfieldplace.com/ · https://www.heckfieldplace.com/regenerative/ (the path /home-farm/ returns 404; the farm page lives under /house-grounds/home-farm/ and was not fetched)

- **Positioning.** Two paired phrases about being natural and evolving, set in wide-tracked capitals; a restored Georgian family home at the centre of a working estate. Title tag: "Heckfield Place | Luxury 5-Star Hotel in Hampshire".
- **Header.** Menu, logo, "Book your stay". Nothing else.
- **Menu.** About Us (Getting Here, Regenerative, House & Grounds, Awards); Stay (six room types, cottages); Food & Drink; Wellbeing; Things to do; The Assembly (films and happenings); Gifts; Home Farm; Gallery.
- **Works notice.** A line at the top of the home page announces two short closures for refurbishment, 16-18 January and 26 February-4 March 2027, introduced as the season when the land rests.
- **Type and colour.** One family, Johnston ITC Std, at small sizes with very wide tracking; a set of named swatches (plum, red, beige, "white bothy", dark green, "blue moon").
- **Sustainability.** A page in six numbered chapters that begins with the soil: 438 acres, a biodynamic market garden, a dairy opened in 2020, a plan framed over 250 years.
- **Newsletter.** Titled "Our occasional newsletter".
- **Take-away.** The benchmark for restraint: one typeface, a three-item header, a closure turned into a sentence worth reading.

### 3.15 Aman (Aman Venice; Amansanu; Aman Sveti Stefan)

Pages: https://www.aman.com/hotels/aman-venice · https://www.aman.com/resorts/amansanu · https://www.aman.com/resorts/aman-sveti-stefan

- **Positioning.** Eyebrow with the place, H1 with the property name, one third-person paragraph of about 80 words. Title tag: "Luxury 5-Star Hotel on the Grand Canal - Aman Venice".
- **Hero.** A still-image carousel, no video.
- **Navigation.** Global menu of destinations with status labels ("Coming soon", "Opening 2028", "Opening 2030", "Reopening soon"), plus Experiences, Residences, a yacht, shop, interiors and two sister brands. Property sub-navigation: Gallery, Accommodation, Dining, Experiences, Shop, Wellness, Celebrations, Exclusive Offers, Getting Here.
- **Booking.** "Reserve".
- **Type and colour.** Lyon Display Light and Lyon Text with Whitney capitals at about 11.5px; ink #313131 on #f3eee7, bronze #b38b5b.
- **Unopened property.** The Amansanu page is written in the future tense in three themed paragraphs, with an enquiry form and branded residences.
- **Village precedent.** Aman Sveti Stefan splits accommodation between the village-island and a villa on the mainland.
- **Details.** Image alt texts are full descriptive sentences. Six languages. Drupal.
- **Take-away.** The grammar of quiet luxury at its most reduced, and the cleanest way to show a pipeline of openings.

### 3.16 Closer matches

**Crillon le Brave (Provence)** — https://www.crillonlebrave.com/
A village hotel of 26 rooms and 17 suites in a dozen old houses round the church. "Book" opens a three-way choice (a room, a table, the brunch) with reassurance ticks; D-EDGE for rooms, Zenchef for tables. Endorsed by Maisons Pariente, with sister houses listed by destination in the footer. Gotham capitals with Mrs Eaves; navy #082952 and gold #b0a06c. EN, FR, PT. Take-away: the three-way reservation chooser suits a hamlet with two restaurants.

**Castello di Postignano (Valnerina, Umbria)** — https://www.castellodipostignano.it/en/
A restored hamlet. Navigation: Village, Stay, Wellness, Kitchen (four venues), Events and Culture (a music festival), Territory, News and Press. Call to action: "book a suite". Five numbered entry tiles (01 to 05). Benton Modern Display with Neue Haas Unica. Elementor; credit Vox Creativa. No for-sale link on the home page, so how it handles residences for sale is UNVERIFIED. Take-away: "Village" and "Territory" as top-level words, and numbering as a quiet ordering device.

**Babylonstoren (Cape Winelands)** — https://babylonstoren.com/
Header of three intents: Book Your Stay, Shop Online, Plan Your Visit. Menu: Hotel, Restaurants, Garden, Farm (Wine, Olive Oil, Tea), Spa, Day Visits, Shop, Functions. A live garden camera and a stories section to read and listen to. Cormorant Garamond with Nunito Sans. Take-away: farm produce as a first-level word; Cormorant with grey-green is by now a recognisable farm-hotel look and should be avoided.

**Vignamaggio (Chianti)** — https://vignamaggio.com/en/ (404; only the error page's navigation and stylesheet were read)
Listed as a sister estate on The Newt's site. Navigation on the error page: Book a table, Book your Stay, Products, Weddings, What's on, Shop Online. Bodoni with Lato. Vendor strings include Blastness, which suggests a bespoke front end can sit on the same booking vendor Borgo Santo uses (string match only; medium confidence).

### 3.17 Baseline: Borgo Santo today

Pages: https://www.borgosanto.com/en/index · https://www.borgosanto.com/en/country-resort-near-siena-tuscany · https://www.borgosanto.com/en/holiday-apartments-near-siena-tuscany · https://www.borgosanto.com/en/holiday-apartments-near-siena-tuscany/beatrice · https://www.borgosanto.com/en/shopping-wine-oil-tuscany

- **Title and meta.** "Official website of Borgo Santo near Siena, Tuscany | Book & stay now". The meta description promises best rates and exclusive benefits and ends on best price.
- **Hero.** Autoplay muted mp4 loop with an audio control. H1 "The Village", H2 "In the heart of Tuscany".
- **Home sections.** The Village, Chiusure, Residences, Experiences, Restaurants, Bar. Each ends in "Discover more". The page has 292 words, of which "discover" is 8.
- **Navigation.** Ten top-level items: Borgo Santo (Boutique, Pool), Chiusure, Residences, Experiences, Restaurants (Osteria Il Pozzo, La Bottega di Licia), Bar, Shopping, Where we are, Gallery, Offers. All twelve residence names hang under Residences.
- **Residences.** The copy says 10 residences; the list shows 12: Beatrice (80 m², 2 guests), Caterina (72, 4), Diana (70, 2), Eleonora (70, 4), Franca (30, 2), Gina (120, 5), Jenner (47, 2), Luna (95, 4), Maria (42, 2), Ortensia (40, 2), Isabella (40, 2), Patrizia (80, 2). Sum of the list: 786 m², 33 guests at most.
- **A residence page.** Casa Beatrice is described as two storeys with one bedroom, facing the abbey, with period furniture and Sienese terracotta floors, followed by an amenity list (Wi-Fi, air-conditioning, LCD TV) and "Check availability". The address is a keyword slug.
- **Produce.** The Shopping page credits an "Amant" label: organic, cold-pressed extra-virgin olive oil, and wines that the label selects and bottles (Brunello di Montalcino, Rosso di Montalcino, a Sicilian white). Goods are sold on site, at the bar, restaurant and store. No online shop.
- **Type and colour.** Adobe Fonts kit with six families. Site rules apply The Seasons to titles and IvyPresto Display, a display face, to body text. Sage #657063 and #7b8778 on #efeeec.
- **Other.** Generic alt text ("Borgo Santo 2"). Typo in a meta description ("cuntry resort"). No newsletter form on the home page. Instagram and Facebook links in the footer. "Website by Blastness". The social-share image file name appears to carry a photographer's name, so image rights need checking.
- **Reading.** Nothing here is wrong for a comfortable country residence. Nothing here says five stars, Chiusure, or the abbey next door with any force.

---

## 4. Cross-site evidence

### 4.1 Vocabulary on the home page

Counts of word stems in visible English home-page text, navigation and buttons included. Crude, but the pattern is clear.

| Site | Words | luxur- | exclusive | unique | authentic | experience | discover |
|---|---|---|---|---|---|---|---|
| Reschio | 909 | 0 | 1 | 0 | 0 | 1 | 14 |
| Barrocal | 458 | 0 | 0 | 0 | 0 | 2 | 0 |
| Sextantio (Santo Stefano) | 803 | 0 | 0 | 0 | 1 | 0 | 2 |
| The Newt | 901 | 0 | 2 | 0 | 0 | 4 | 4 |
| Heckfield Place | 537 | 1 | 0 | 0 | 0 | 2 | 5 |
| Aman Venice | 1,123 | 1 | 4 | 1 | 0 | 5 | 9 |
| Monteverdi | 770 | 1 | 1 | 0 | 2 | 5 | 4 |
| Castelfalfi | 1,455 | 2 | 0 | 0 | 2 | 12 | 19 |
| Rosewood CdB | 1,180 | 3 | 0 | 0 | 1 | 6 | 30 |
| Il Borro | 1,623 | 0 | 2 | 3 | 4 | 15 | 27 |
| Borgo San Felice | 751 | 0 | 4 | 0 | 1 | 4 | 11 |
| Borgo Santo Pietro | 1,736 | 16 | 4 | 2 | 2 | 4 | 3 |
| **Borgo Santo today** | 292 | 0 | 0 | 1 | 1 | 5 | 8 |

Per 1,000 words the current Borgo Santo home has the highest density of "discover" in the set (27) and, with Borgo Pignano, the highest of "experience" (17). Its H2 and body also carry "heart of" and "nestled". The title tags of Monteverdi, Castelfalfi, Heckfield, Aman and Rosewood contain "Luxury" or "5-Star" even though the pages hardly use the word.

### 4.2 Fonts

- Sites with one to three families: Heckfield (1), Reschio (2), Monteverdi (2), Pignano (2), Rosewood (2), Postignano (2), Babylonstoren (2), Aman (3), Barrocal (3), The Newt (2-3).
- Sites with four to six: Castelfalfi (4, two of them custom), Il Borro (4), San Felice (4), Borgo Santo Pietro (5), Sextantio (5), Borgo Santo kit (6).
- Almost every top-tier face is commercial or custom: Canela, Scala Sans, Lyon, Whitney, Austin, Engravers Gothic, Chronicle, Johnston, Sang Bleu, Neue Montreal, Fakt, IvyPresto, Adobe Caslon, Gotham, Mrs Eaves, Benton Modern, Neue Haas Unica.
- Open faces appear mainly on the weaker executions (Sextantio, Il Borro, Borgo Santo Pietro) and, used with more care, at Babylonstoren (Cormorant Garamond), Monteverdi (EB Garamond for text) and Castelfalfi (Geist for interface).
- Script faces appear only below the top tier: San Felice, Borgo Santo Pietro, the Borgo Santo kit. Roman inscriptional capitals appear at Il Borro (Trajan Pro) and San Felice (Cinzel).
- Light display serifs are the convention at the top: Lyon Display Light (Aman), Austin Light (Rosewood), Chronicle Display 300 (Barrocal), IvyPresto 300 (Monteverdi). Sans-led systems are the minority: Heckfield, Borgo Pignano.

### 4.3 Colour: green is the category default

Greens in the stylesheets: Castelfalfi #024d3e, San Felice #183029 and #285c4d, Rosewood #013d2d (role UNVERIFIED), Borgo Pignano Volterra #5e6d5b, Monteverdi #91A396, Heckfield #526251, Babylonstoren and Vignamaggio #65756e, and Borgo Santo itself #657063. Among the eight Tuscan and Umbrian flagships whose palette was recorded (Monteverdi, Reschio, Borgo Santo Pietro, Castelfalfi, Borgo Pignano, Il Borro, San Felice, Castiglion del Bosco), five carry a green. Reds and terracottas are the second cluster: Borgo Santo Pietro #b17053, Il Borro #76323f, San Felice #912f46, Sextantio #9F302B. Navy belongs to the non-Italian set (The Newt, Crillon le Brave, Barrocal). No site in the set uses a clay grey or a pale sky blue as its lead colour.

### 4.4 Reservation verbs and paths

- "Book": Monteverdi, Reschio, Borgo Pignano, Il Borro, Crillon le Brave. "Book now": Castelfalfi, Borgo Santo Pietro, San Felice. "Book your stay": Heckfield, Babylonstoren. "Reserve": Aman, Rosewood. "Reservations": Barrocal. "book a suite": Postignano.
- Two-speed paths (instant or human): Reschio, Castelfalfi, Barrocal (phone and email beside the button), Aman and Pignano for unopened or new properties.
- Intent choosers: Reschio (room, villa, table), Crillon le Brave (room, table, brunch), The Newt (room, table, membership), Babylonstoren (stay, shop, visit).
- Persuasion devices (benefit lists, best-rate lines, "why book direct"): Borgo Santo Pietro, San Felice, Borgo Pignano, and Borgo Santo's meta description. Absent at Reschio, Heckfield, Aman, Barrocal.

### 4.5 Editorial layers

Reschio (monthly piece; What's on with three categories), The Newt (journal, podcast, live camera, weather, seasonal headline), Heckfield (The Assembly: films and happenings), Castelfalfi (What's on, Magazine, Green Journal; newsletter with a name), Monteverdi (concert series, residencies), Borgo Egnazia (a magazine), Sextantio (Tales), Babylonstoren (stories to read and listen to). None found on the pages read: San Felice, Borgo Santo.

### 4.6 What is not open yet

Aman (status labels in the menu; future-tense page with enquiry form), Borgo Pignano (label on the new property; enquiry instead of booking on the collection page), Heckfield (dated refurbishment notice in the brand voice), Reschio (ownership by enquiry), Barrocal (plots by enquiry with a response-time promise). No site in the set publishes a running account of works in progress.

---

## 5. Synthesis 1: ten patterns that signal five-star quiet luxury online

1. **One idea first, in ten words or fewer, in a voice only that place could use.** Heckfield's hero is two short phrases. Aman's is a place and a name. Barrocal's is its name and a local word for what it is. Reschio's three panels carry a handful of words each. The counter-example is a title tag that lists four businesses.
2. **Luxury is left unsaid.** The best keep the word for the title tag, where search needs it, and out of the page. Reschio, Barrocal, Sextantio and The Newt use it zero times on the home page.
3. **A header you can read in one glance.** Two to six items and one reservation verb, everything else behind a full menu: Heckfield (2), Babylonstoren (3), Reschio and Pignano (5). Borgo Santo shows 10; Il Borro about 12.
4. **Navigation that names a world, not departments.** Verbs or pillars (Stay / Belong / Live; Stay / Visit / Taste / Shop; Stay / Design / Collections) and always one word for the place itself: "Belong", "The Village", "Estate", "Reschio".
5. **Reservation as a calm chooser with two speeds.** Instant engine and human contact side by side, sorted by intent (room, villa or house, table). No urgency, no benefit lists, phone and email in plain sight.
6. **Two type families with a wide range of scale.** Display large and light, labels tiny, uppercase and tracked (10-13px, .08 to .2em and wider at Heckfield), body 15-18px at line-height 1.45 to 1.6. Licensed or custom faces. No script.
7. **Paper, ink, one accent.** Warm off-white (#fffdf0, #f3eee7, #fafbf5, #fafbf7, #f5f4f3, #f1f0ef), soft near-black (#1d2120, #313131, #1e1e1e, #2A2A23, #3e3830) and one colour with a reason behind it. Heckfield even names its swatches after its own places.
8. **Moving image as atmosphere.** A muted loop behind few words, with the full film as a separate, chosen link (Reschio, Castelfalfi, Sextantio). Aman abstains and uses stills.
9. **A dated editorial layer.** A monthly piece, a what's-on list, a seasonal headline, a weather strip: small signals that the place is alive this month. This is the clearest dividing line between the top of the set and the rest.
10. **Proof and honesty.** Numbers from the land (Barrocal), chapters on the soil (Heckfield), produce as a pillar (The Newt), and plain labels for what is not open yet (Aman, Pignano, Heckfield). Craft details complete it: alt text written as sentences (Aman), photographers credited (Barrocal), a newsletter with a name and a modest promise (Castelfalfi, Heckfield).

---

## 6. Synthesis 2: clichés of mid-market Tuscan hotel sites to avoid

Each is observed on at least one site in the set, most on the current Borgo Santo site.

1. **Template titles and keyword addresses.** "Official site … | Book now"; paths such as /holiday-apartments-near-siena-tuscany/beatrice or /5-star-hotel-chianti-tuscany (Borgo Santo, San Felice).
2. **Stock Tuscan phrases.** Heart of Tuscany, nestled, rolling hills, unique, authentic, breathtaking sunsets, best price. The current home, borgo and residence pages use all of them.
3. **"Discover more" as the only verb.** Eight times in 292 words on the current home page.
4. **Awards and persuasion above the fold.** An awards ticker and "Why book direct?" (Borgo Santo Pietro), benefit lists (San Felice), a best-rate line in the booking dialog (Pignano), a news list made of prizes (Il Borro).
5. **Script and inscriptional type.** A script at 100px (San Felice), Alex Brush (Borgo Santo Pietro), Trajan Pro (Il Borro), Cinzel (San Felice), decorative families in the Borgo Santo kit.
6. **Font pile-ups.** Four to six families, and a display face used for body text (IvyPresto Display at Borgo Santo).
7. **Sage and serif sameness.** IvyPresto with sage (Monteverdi, Borgo Santo), Cormorant with grey-green (Babylonstoren), dark green with cream (Castelfalfi, San Felice). It is the category's default look.
8. **Postcard Tuscany as the promise.** Dream language (Monteverdi, Castelfalfi) and drone openings (Rosewood's file name). Cypress roads, sunset pools and clinking glasses are the likely pictures; UNVERIFIED by eye.
9. **Anonymous imagery.** Stock-library file names (Pignano), numbered alt text (Borgo Santo), empty alt text (Monteverdi).
10. **Amenity lists as description**, and "apartments" or "country resort" as the product word (Borgo Santo titles and slugs). Both undersell a five-star ambition.
11. **Everything in the menu.** Ten to twelve top-level items, twelve room names as menu children, Offers and Gallery at the top level.
12. **Translated corporate copy and typos.** Misspelt labels and place names in titles and meta descriptions (Il Borro, San Felice, Borgo Santo); an English page declared as Italian (Il Borro).
13. **The holding company on the home page.** Yacht, skincare and homes (Borgo Santo Pietro); bistros in Dubai (Il Borro). The place recedes.
14. **A jarring hand-off to the booking engine.** A third-party domain with a different look (Blastness, SynXis). Soften it with a chooser before the jump and a skinned engine.

---

## 7. Synthesis 3: the white space

What none of the benchmarks does and Borgo Santo credibly could. Each item states what must be true first.

1. **A hamlet that is still a hamlet.** Reschio (3,700 acres), Castelfalfi (about 2,700), Castiglion del Bosco (5,000) and Il Borro own their villages. Monteverdi, Crillon le Brave and Sextantio tell a village story, and Monteverdi programmes the village's cultural life itself (concerts, residencies). Borgo Santo sits inside Chiusure, a place with a parish, neighbours and its own calendar (the regional tourism site lists an artichoke festival for 23-26 April 2026; https://www.visittuscany.com/it/eventi/chiusure-festa-del-carciofo-23-26-aprile-2026/ , from search results, not opened). No benchmark gives the village's own life a first-level place in its navigation. Must be true: neighbours and the parish are content to be shown, and the hotel shows them as hosts, not as scenery.
2. **An active abbey as neighbour.** Monte Oliveto Maggiore stands in the locality of Chiusure; founded in 1313, still the seat of its congregation, with a fresco cycle of the life of St Benedict by Signorelli (1497-98) and Sodoma (from 1505), an inlaid choir of 1503-05, a library begun in 1515, a brick gatehouse with a drawbridge and a cypress avenue (https://it.wikipedia.org/wiki/Abbazia_di_Monte_Oliveto_Maggiore). No benchmark has a monument of that weight on its doorstep that it does not own. Must be true: the relationship is one of respect and, ideally, agreement; the word is "beside", never "our".
3. **The Crete instead of postcard Tuscany.** Across the roughly 45 benchmark pages read, "hills" and "vineyards" recur and five of eight Tuscan and Umbrian flagships carry a green; not one page mentions clay, calanchi, biancane or the Crete Senesi. Grey clay ridges under a wide sky are unclaimed, in words at least (pictures were not seen). Must be true: photography of the Crete at hero quality exists or can be commissioned.
4. **Houses with women's names.** Elsewhere rooms are categories (Village Rooms, Suites, Deluxe) or place names. Borgo Santo's twelve names are already in the menu, used only as slugs. Scale makes it workable: twelve names fit on one screen; 146 rooms do not. Must be true: someone knows who these women are, or it is stated honestly as a naming custom; no biography is invented. "Jenner" and "Luna" need explaining.
5. **An honest works chapter.** Heckfield writes one sentence about a closure; Aman labels openings. Nobody publishes a dated account of a restoration in progress: what is being done, by which trades, in which materials, and what opens when. Borgo Santo has works under way, a five-star target, a second hotel, villas and restaurants to come. Must be true: ownership agrees which dates and facts are public.
6. **A map of a real village as navigation.** Castelfalfi maps an estate; Barrocal draws a plan of plots. A plan of Chiusure where hotel houses, osteria, bottega, bar, church and neighbours interleave, with the twelve houses pinned by name, would be new. Must be true: an accurate plan and permission to show private buildings only in outline.
7. **Provenance in plain numbers.** Barrocal's figures and Heckfield's chapters, applied to oil and wine. Today's shop page credits an "Amant" label with wines from Montalcino and Sicily, so "our own wine" may mean selected and bottled rather than grown. Must be true: exact wording agreed for each product (grown by, pressed by, selected by, bottled for), with harvest figures if the groves are theirs.
8. **Italian first.** Most benchmarks write in English and translate back. Borgo Santo's default language is already Italian. Keeping Italian words where English has none (casa, bottega, osteria, piazza) with one consistent typographic treatment would set it apart. Must be true: one writer owns both languages.
9. **Small as the luxury.** Twelve houses and at most 33 guests on the current list, against 63 keys at San Felice or 146 at Castelfalfi. Reservation can start as a conversation, and the site can say so. Must be true: the team can answer enquiries quickly; Barrocal promises 24 hours.
10. **A page for the month.** The Newt changes its headline with the season and Castelfalfi offers a season switch. A single dated note for the month, written once and reused each year, is an editorial layer a team with nobody dedicated to digital can sustain. Must be true: twelve notes a year, an owner for them, and an approval route.

---

## 8. Synthesis 4: three creative directions for the home page

**Shared constraints.** Two families at most, plus a mono only where it does a job. Green appears as a minor accent, never the lead. No script, no Roman inscriptional capitals, no IvyPresto with sage, no Cormorant with grey-green. Palettes are proposals named after materials of the place; they were not sampled from photographs and must be tuned against real pictures of Chiusure. Contrast ratios were computed against each palette's paper colour (WCAG 2 formula). Google Fonts families named below are under the SIL Open Font License per the google/fonts repository. Fontshare families were confirmed as available through its API; the Fontshare licence page is script-rendered and could not be read here, so check the licence file in each download before production.

### 8.1 Direction A — "Sopra le Crete" (Above the clay hills)

**Rationale.** The land is the luxury. Lead with the least-photographed Tuscany: grey clay ridges, pale eroded ground, a wide sky, and the hamlet as a dark line on top. The Tuscan competitors write about hills and vineyards and mostly brand themselves green; none of the pages read mentions the Crete or clay at all. The direction is quiet and modern, closest in spirit to Heckfield and Aman, and it breaks cleanly with the current sage-and-serif look that sits beside Monteverdi. A sans-led system is the minority choice in this set (Heckfield, Borgo Pignano), which helps it read as new.

- **Fonts (open).** Switzer (Fontshare) for display, text and labels: Light for display, Regular for text, Medium for labels (weights to confirm on Fontshare). Instrument Serif Italic (Google Fonts, OFL) only for Italian words and short quotations at display size; its own description calls it a condensed display face for large sizes. All-Google fallback: Hanken Grotesk (OFL, variable 100-900) in place of Switzer.
- **Commercial alternative.** Suisse Int'l with Suisse Works (Swiss Typefaces).
- **Settings.** Display in sentence case, weight 300, about 40px to 104px fluid, tracking -0.02em, line-height 1.02. Labels 11px uppercase at 0.16em. Body 17px at 1.55, measure under 62 characters.
- **Palette.**
  - Biancana #F3F1EB: page
  - Creta #D5D3CA: panels and image mats
  - Mattaione #666C64: secondary text and rules (4.8:1)
  - Cielo #4F6B7C: links and accents (5.0:1)
  - Stoppia #B8975A: one warm note for graphics and large type only (2.4:1, not for body text)
  - Calanco #20262A: ink and dark panels (13.6:1)
- **Imagery rules.** Land before buildings. One horizon per frame. Flat, raking or overcast light; winter and ploughed-field months welcome; no sunset saturation and no warm "Tuscan" grade, so the clay stays grey. The hamlet seen from the land, small, at least once. People small or absent outdoors; indoors, hands and gestures rather than posed faces. No cypress-road postcard, no pool at dusk, no drone fly-over. If video, a locked-off loop of eight to twelve seconds (cloud shadow crossing clay, wind in stubble). Every picture captioned with place and month. Alt text written as a sentence.
- **Hero.** One full-viewport still or loop. Small logo, three or four words of navigation, headline low on the left, caption with place and month. The reservation line appears on scroll.
- **Sample headline.** EN: "A hamlet above the clay hills." IT: "Un borgo sopra le Crete." Support line, EN: "Twelve houses, two tables and a bar in Chiusure, beside the Abbey of Monte Oliveto Maggiore." IT: "Dodici case, due tavole e un bar a Chiusure, accanto all'Abbazia di Monte Oliveto Maggiore." (House count to be confirmed.)
- **Risks.** It lives or dies on eight to twelve exceptional landscape frames. With average pictures it reads cold and generic. It says least about the houses, which are the product.

### 8.2 Direction B — "Le case hanno un nome" (The houses have names)

**Rationale.** A hamlet is its houses and the people they are named for. Each residence is introduced by name, as a person would be: Beatrice, Caterina, Diana. The site reads as a set of portraits: warm, domestic, Italian first. No benchmark has a naming system that can carry narrative, and Borgo Santo already has one, hidden in its menu. It also puts the product at the centre: a guest chooses a house by name, size and outlook, which is what a direct-booking site most needs. It gives social media a ready rhythm (one house at a time) and gives the dashboard its natural unit (twelve named houses, each with a status).

- **Fonts (open).** Fraunces (Google Fonts, OFL; variable weight 100-900, optical size 9-144, softness and "wonk" axes) for names and headings: weight 300, optical size at maximum, softness 0, wonk off, italic for the names. Figtree (Google Fonts, OFL; variable 300-900) for text and labels. Quieter fallback for the serif: Newsreader (OFL; optical size 6-72, weight 200-800). Fontshare pairing if preferred: Gambetta with General Sans (availability confirmed; character to judge by eye).
- **Commercial alternative.** GT Alpina with its Typewriter cut for labels (Grilli Type).
- **Settings.** Names in italic from about 56px to 160px fluid, tracking -0.02em. Labels 11-12px uppercase at 0.14em. Body 17px at 1.6.
- **Palette.**
  - Calce #F7F1E8: page
  - Travertino #E3D5C0: panels
  - Rosa cotto #CF9C87: tints and large blocks only
  - Terra di Siena #96452E: accent and links (5.9:1)
  - Olivo #5F6647: secondary text and details (5.4:1)
  - Noce #2A201B: ink (14.2:1)
  - Note: Borgo Santo Pietro uses a paler rose terracotta (#c99c88, #b17053). Keep this accent deeper and browner, use it sparingly, and compare the two side by side before committing.
- **Imagery rules.** Portrait format (4:5) leads. Thresholds and interiors: a door, a window, a stair, a table, linen, the terracotta floor. One detail per house that only that house has. Window light, no flash, no wide-angle distortion. People only if real (residents, staff, makers), photographed with consent and named with their role; never models, never stock, never an invented biography. Until the stories behind the names are verified, the name itself is the image: set large, with size, guests and outlook beneath.
- **Hero.** Split screen. On one side a very large italic name that changes with each visit; on the other a portrait-format picture of that house's door or window. One line of fact beneath, for example the house's size, guests and what it faces. Below the fold, all the names as a typographic list.
- **Sample headline.** EN: "Every house here has a woman's name." IT: "Qui ogni casa porta un nome di donna." Support line, EN: "Choose one by name, not by category." IT: "Sceglietela per nome, non per categoria."
- **Risks.** Only as strong as the truth behind the names. Sentimental if overwritten. Needs a rule for how a second hotel and villas join the system. Fraunces must be held to its plainest settings or it turns folksy.

### 8.3 Direction C — "Il libro del borgo" (The hamlet's book)

**Rationale.** The home page is the current page of a book the hamlet keeps: dated, seasonal, typographic. Its chapters are the navigation: the houses, the table, the land, the abbey next door, the works, what comes next. Next door stands a monastery with a library begun in 1515 and a fresco cycle begun in 1497; the direction borrows the discipline of the page (margins, rubrics, numbered chapters), not religious imagery. It turns the dated editorial layer, the clearest mark of the top tier, into the structure itself, sized for a team with nobody dedicated to digital: twelve entries a year. It gives unopened parts an honest home as chapters still being written. It depends least on photography.

- **Fonts (open).** Spectral with Spectral SC for small capitals (Google Fonts, OFL; seven weights from 200 to 800 with italics) for display, text and chapter labels. DM Mono (Google Fonts, OFL; 300, 400, 500) for dates, figures and ledger lines.
- **Commercial alternative.** Arno (Adobe Originals, on Adobe Fonts): named after the river of Florence, in the tradition of Venetian and Aldine book faces, with five optical sizes and small capitals. A Renaissance book face is a fitting companion for a place whose neighbour holds a fresco cycle and a library of that period.
- **Settings.** Text 19px at 1.6. Display weight 300 from about 36px to 72px fluid, sentence case. Chapter labels in small capitals at 13px, 0.08em. Dates and figures in mono at 12-13px. Old-style figures in text, tabular figures in ledgers.
- **Palette.**
  - Pergamena #F3ECDD: page
  - Velina #DDD0B8: panels and margins
  - Rubrica #B0321C: dates, initials and links (5.4:1)
  - Cipresso #2D3B32: dark panels and footer (10.0:1)
  - Azzurro #4F7083: captions, map lines and large type (4.5:1, borderline for small text)
  - Inchiostro #211D1A: ink (14.2:1)
- **Imagery rules.** Pictures as plates: small to medium, set in wide margins, numbered and captioned with place, month and subject. One plate per chapter; full-bleed only for a frontispiece. Objects and evidence photographed straight on in soft light: an oil tin, a harvest crate, a house key, a page of a working drawing, the abbey's avenue. The village plan drawn, not photographed, by one commissioned illustrator. No aged-paper textures, no blackletter, no monks, no stock engravings. The abbey appears from outside, as a neighbour; interiors and frescoes only with permission.
- **Hero.** No full-bleed video. A date and place line ("Chiusure · 14 dicembre 2026 · Crete Senesi"), a two- or three-sentence entry for the month in large serif, one plate to the side. Below it the contents list, numbered I to VI, which is the navigation. A fixed, quiet line for reservation and for writing to the team.
- **Sample headline.** EN: "The hamlet keeps a book. This is the page for December." IT: "Il borgo tiene un libro. Questa è la pagina di dicembre."
- **Risks.** Can look precious or backward-looking if ornament creeps in. Less immediate than a full-screen picture. Needs a writer's discipline and an owner. Must never borrow the abbey's religious identity.

### 8.4 How the three compare, and which to build

| | A Sopra le Crete | B Le case hanno un nome | C Il libro del borgo |
|---|---|---|---|
| Lead asset | Landscape | The twelve houses | The calendar and the page |
| Nearest benchmarks | Heckfield, Aman, Pignano | Monteverdi's village houses, Crillon le Brave | Reschio's monthly piece, Heckfield's chapters, The Newt's seasonal headline |
| Distance from today's look | Furthest | Middle: keeps a warm serif, drops sage | Far, by concept |
| Dependence on new photography | Highest | Medium (names can stand in) | Lowest |
| Upkeep | Low | Low | One entry a month |
| Sells the product (the houses) | Least | Most | Medium |
| Stretches to second hotel, villas, restaurants | Easily | Needs a naming rule | Easily, as new chapters |
| Main thing that must be true | Hero-grade pictures of the Crete | Who the women are | A named writer and approver |

**Recommendation.** Build B. It is the only direction resting on something no competitor can copy, it is already true on the current site, it makes the product the hero, and it can be shown convincingly in a work sample without a photo shoot because the names carry the layout. Keep two modules whichever direction is chosen: the works chapter with status labels (from the logic of C and of Aman and Heckfield) and a single dated note for the month. Choose A instead if excellent landscape photography exists and the owners want the cleanest break. Choose C if the team will commit to a monthly entry and wants the site itself to be the content plan.

### 8.5 Modules common to all three

- **Navigation.** Five words and one verb. IT: Le Case · La Tavola · Chiusure · La Terra · Diario · Prenota. EN: The Houses · The Table · Chiusure · The Land · Journal · Reserve. Everything else (gallery, offers, where we are, experiences detail) moves into the full menu or into these five.
- **Reservation chooser.** One button opens three intents: a house, a table, write to us. The first goes to the booking engine, the second to the restaurants, the third to a short form or email. Phone and email shown in plain text. No benefit lists.
- **Home page order.** 1 Hero. 2 The houses by name. 3 The table: Osteria Il Pozzo, La Bottega di Licia, the bar. 4 The land: oil and wine with exact provenance. 5 Chiusure and the abbey next door. 6 Works and what comes next, with status labels (Aperto, In restauro, Apre nel …, In progetto) and a "keep me posted" route. 7 This month, one dated note. 8 Newsletter with a name, for example "Lettere da Chiusure", asking for email and language only. 9 Footer with plain facts.
- **Metadata.** Title in the pattern "Borgo Santo | Albergo diffuso a Chiusure, Crete Senesi" and its English twin. The words luxury and five stars stay in metadata, and the star claim appears only once the classification is official.
- **Details.** Alt text as sentences. Photographers credited. Addresses of pages in plain words (/case/beatrice). One spelling of every name across both languages.

---

## 9. Implications for the three deliverables

**Home page and half-page brand note.**

- The redesign has to move away from two neighbours at once: Monteverdi (same type family, same sage) and Borgo San Felice (same vendor template and title pattern).
- A "what changed" list writes itself from the baseline: ten menu items to five; twelve names from slugs to headlines; "Discover more" times eight to specific verbs; six kit families to two; sage to a palette drawn from clay, brick and sky; a title that names Chiusure and the Crete; alt text and captions that say what is shown; a works chapter and a monthly note where there was nothing; a newsletter where there was none.
- Use open-licensed fonts for the published prototype. The Adobe kit on the current site belongs to an unknown account and must not be reused.
- Do not claim five stars, "own wine" or stories about the women until each is confirmed. Write the prototype so that these lines can be swapped without redesign.
- Pictures are the main execution risk. B and C can be built with few images; A cannot. If images from the current site are used in the prototype, say so and treat rights as unconfirmed.

**Property dashboard.**

- The honest unit for the dashboard is the named house: twelve on the current list, 786 m² and 33 guests in total, each of which can carry a status (operating, under works, coming). The "under construction" situation matches the works chapter and lets one data set feed both the dashboard and the public "what comes next" module.
- Status vocabulary should be the same in the dashboard and on the site (Aperto, In restauro, Apre nel …, In progetto), as Aman uses one set of labels across its menu.

**The next 90 days.**

- The benchmarks' dividing line is a dated editorial layer. A small team can afford exactly one: a monthly note that also becomes the newsletter and three or four social posts.
- Fix the reservation path before any redesign ships: a three-way chooser in front of the existing engine costs little and removes the weakest moment of the current journey.
- Quick repairs on the current site need no redesign: the 10-versus-12 residence count, the meta-description typo, generic alt text, the "best price" wording, unused font families in the kit.
- An online shop is not a 90-day item. Every benchmark runs its shop on a separate platform with its own operations. A "La Terra" page with exact provenance and a way to ask for shipping is enough for now.
- German is the first language to weigh after Italian and English: two Italian benchmarks carry it (Reschio, Borgo Pignano).
- An AI assistant on the site exists at one benchmark only (Castelfalfi). It is a talking point, not a pattern; a small property is better served by a fast human reply.

---

## 10. Open questions

For Borgo Santo:

1. Who are the women the houses are named after: people of Chiusure, family, or a naming custom? May their stories be told? Why "Jenner" and "Luna"?
2. Is it ten residences or twelve? Which are bookable today and which are in works?
3. Oil and wine: whose groves and vineyards, who presses and bottles, what is the "Amant" label, and which words are accurate (grown, pressed, selected, bottled for)?
4. Who owns the photographs and video on the current site, and is there landscape photography of the Crete at hero quality? Is there a budget for a shoot?
5. What is the relationship with the abbey, and what may be named, photographed or linked?
6. Do neighbours and the parish in Chiusure want to appear, and on what terms?
7. Is the Blastness contract fixed? Can a new front end sit in front of its engine, or must the page be built inside its template? Whose Adobe Fonts kit is it?
8. Which facts about the works are public: dates, the timing of five-star classification, the name and place of the second hotel, the villas, the new restaurants?
9. Will the second hotel and villas carry the Borgo Santo name, and do they continue the naming system?
10. Guest mix by country and language, and the share of direct bookings today.
11. Who will write and approve one note a month, and how quickly can enquiries be answered?
12. Is there an existing logo and identity owner whose work must be respected?

For the candidate:

13. Which direction to show, and whether to show the two rejected ones in the brand note as paths considered.
14. Which dashboard situation to choose; "under construction" aligns best with the works chapter.
15. Whether to look at Passalacqua and Borgo Egnazia by eye before citing either.

---

## Sources

Benchmark sites (fetched as HTML and CSS unless noted):

- Monteverdi Tuscany: https://monteverdituscany.com/ · https://monteverdituscany.com/about-us/the-village/ · https://monteverdituscany.com/accommodation/private-village-houses/ · https://monteverdituscany.com/about-us/community/
- Castello di Reschio: https://www.reschio.com/ · https://www.reschio.com/hotel · https://www.reschio.com/villas-to-rent · https://www.reschio.com/own-a-house · https://www.reschio.com/reschio-dna · https://www.reschio.com/whats-on
- Borgo Santo Pietro: https://borgosantopietro.com/ · https://borgosantopietro.com/estate/ · https://borgosantopietro.com/destinations/
- Castelfalfi: https://www.castelfalfi.com/ · https://www.castelfalfi.com/stay · https://www.castelfalfi.com/belong-in-the-borgo · https://www.castelfalfi.com/sustainability · assistant link seen in markup, not opened: https://castelfalfiaiassistant.com/it/
- Borgo Pignano: https://www.borgopignano.com/en/ · https://www.borgopignano.com/en/the-collection/ · https://www.borgopignano.com/en/volterra/ · https://www.borgopignano.com/en/florence/
- Il Borro: https://www.ilborro.it/en/ · https://www.ilborro.it/en/hospitality/
- Borgo San Felice: https://www.borgosanfelice.com/en/index · https://www.borgosanfelice.com/en/5-star-hotel-chianti-tuscany
- Rosewood Castiglion del Bosco: https://www.rosewoodhotels.com/en/castiglion-del-bosco · https://www.rosewoodhotels.com/en/castiglion-del-bosco/overview/our-story
- Borgo Egnazia (text only; stylesheet not obtained): https://www.borgoegnazia.com/en/
- Sextantio: https://www.sextantio.it/en/ · https://www.sextantio.it/en/santostefano/abruzzo/
- Passalacqua (HTTP 403, not read): https://www.passalacqua.it/en/
- São Lourenço do Barrocal: https://barrocal.pt/en/ · https://barrocal.pt/estate/about/ · https://barrocal.pt/estate/farming/ · https://barrocal.pt/residences/plots-architecture/
- The Newt in Somerset: https://thenewtinsomerset.com/ · https://thenewtinsomerset.com/hotel · https://thenewtinsomerset.com/taste · https://thenewtinsomerset.com/sister-estates
- Heckfield Place: https://www.heckfieldplace.com/ · https://www.heckfieldplace.com/regenerative/ · https://www.heckfieldplace.com/home-farm/ (404)
- Aman: https://www.aman.com/hotels/aman-venice · https://www.aman.com/resorts/amansanu · https://www.aman.com/resorts/aman-sveti-stefan
- Crillon le Brave: https://www.crillonlebrave.com/
- Castello di Postignano: https://www.castellodipostignano.it/en/
- Babylonstoren: https://babylonstoren.com/
- Vignamaggio (404 page only): https://vignamaggio.com/en/
- Borgo Santo: https://www.borgosanto.com/en/index · https://www.borgosanto.com/en/country-resort-near-siena-tuscany · https://www.borgosanto.com/en/holiday-apartments-near-siena-tuscany · https://www.borgosanto.com/en/holiday-apartments-near-siena-tuscany/beatrice · https://www.borgosanto.com/en/shopping-wine-oil-tuscany

Secondary sources:

- Castelfalfi identity case study: https://basedesign.com/work/castelfalfi
- Castelfalfi new logo and site, 24 October 2023: https://italiabsolutely.com/news/hospitality/castelfalfi-renews-its-image-with-a-new-logo-that-combines-past-and-future
- Borgo Egnazia brand system case study: https://borromeodesilva.it/borgo-egnazia.html
- Borgo Egnazia listings found in search, not opened: https://www.lhw.com/hotel/borgo-egnazia-savelletri-di-fasano-italy · https://eturbonews.com/borgo-egnazia-puglia-nowhere-else/
- Passalacqua design-showcase listing crediting Positioner: https://www.awwwards.com/inspiration/thumbnail-submission-63a58b1db1427710610316
- Abbey of Monte Oliveto Maggiore: https://it.wikipedia.org/wiki/Abbazia_di_Monte_Oliveto_Maggiore
- Chiusure artichoke festival listing, from search results, not opened: https://www.visittuscany.com/it/eventi/chiusure-festa-del-carciofo-23-26-aprile-2026/

Fonts:

- Google Fonts repository metadata (licence, designer, weights, axes), in the pattern https://raw.githubusercontent.com/google/fonts/main/ofl/FAMILY/METADATA.pb for: fraunces, figtree, newsreader, instrumentserif, hankengrotesk, spectral, spectralsc, dmmono, ebgaramond, cormorantgaramond, geist
- Descriptions for Fraunces, Instrument Serif, Newsreader, Hanken Grotesk, DM Mono, in the pattern https://raw.githubusercontent.com/google/fonts/main/ofl/FAMILY/DESCRIPTION.en_us.html
- Fontshare availability checks, in the pattern https://api.fontshare.com/v2/css?f[]=SLUG@400 for: switzer, general-sans, gambetta. Licence page, script-rendered and not readable here: https://www.fontshare.com/licenses/itf-ffl
- Arno: https://fonts.adobe.com/fonts/arno
- GT Alpina: https://www.grillitype.com/typeface/gt-alpina
- Suisse: https://www.swisstypefaces.com/fonts/suisse/
