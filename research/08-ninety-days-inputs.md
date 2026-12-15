# 08 · Inputs for "The next 90 days": digital, technology and AI

**Subject:** the first 90 days of Borgo Santo's first dedicated digital, technology and AI person (role title in the project README: Digital Marketing, Technology & AI Specialist) · **Researched:** 14 December 2026 · **Feeds:** the one-page 90-day plan; also the property dashboard (works calendar, baseline measures) and the brand note (what can honestly be claimed).

## Executive summary (10 lines)

1. **Shape of a strong plan.** The first-90-days literature asks for two things, fast learning and a few early wins, and warns against arriving with the answer and attempting too much. A one-page plan for a one-person function should promise three or four outcomes per phase, each with a number, and end in decisions for the owners [C1][C3][C4].
2. **One vendor holds most of the keys.** Blastness supplies the website, the booking engine and its on-page button, the consent manager, both Google Tag Manager containers and a chatbot labelled "AI Agent"; OpenTable books one restaurant; mail runs on Microsoft 365; the domain is registered at Namecheap until 2031. No e-commerce, newsletter sign-up, enquiry form, WhatsApp link or online booking of experiences was found [A1][A4][A6][A7][A11][A13][A18].
3. **Measurement exists but is not visibly the hotel's.** A GA4 property (G-J0RG05Q95E) records page views, clicks on phone and e-mail links and the booking-engine funnel. All 11 advertising tags in the vendor's second container are paused, and no Meta pixel was found. Who administers these accounts is unknown, so "get the keys" is the first outcome [A11][A17].
4. **A concrete week-one hygiene list.** In static HTML the privacy page is empty, although the chatbot's data notice sends visitors to it; the CIN shown on OTA listings is missing from the site; the street number differs between the site (16) and Trip.com (12); the consent set-up runs on a legacy profile that, on a reading of the code, grants every Google consent signal after any banner choice; DMARC is not enforced [A3][A9][A11][A13][A14][A18][X3].
5. **Direct is the natural main channel.** Italy has the lowest OTA share of the 13 European markets studied (21.1% of nights). Hotels under 20 rooms sell 59.1% direct, rural hotels 64.8%, five-star hotels 45.9%. Much of "direct" is phone and e-mail, where complete replies converted at 58% against 4% for bare ones (vendor data) [D2][D3][C9].
6. **Guest data is the missing asset.** Only 34% of guest records in EMEA hold a valid e-mail address; lists under 5,000 names open at 43%; automated messages outperform newsletters. Italian rules require opt-in for marketing e-mail, with a narrow exception for existing customers [D12][D13][G3].
7. **Stack: decide, do not switch.** Use modules already contracted before buying new ones; choose the system of record inside the 90 days and migrate in a quiet season. Public prices are modest for 12 keys: a cloud PMS at about USD 8 to 15 per room per month with a minimum near 300 a month (third-party estimate), experiences booking from USD 49 or EUR 59 a month, Shopify from EUR 27 to 36, a media library from free to about USD 125 [E4][E5][E6][E13][E15].
8. **Wine is a tax project before it is a web shop.** Selling to consumers in other EU countries means excise due in the destination country, normally through a tax representative; the UK and the US collect duty at the border (US tariff reported at 15% in September 2026). Start with Italy and with shipping arranged on site [F1][F2][F5][F6].
9. **AI behind the scenes, people in front.** 89% of surveyed guests want AI in the background or mixed with staff, and people were preferred at every touchpoint tested. EU transparency duties have applied since 2 August 2026 and Italian law requires written notice to staff in defined cases; 41% of hoteliers have no AI policy. Write a one-page policy in month one, test the vendor chatbot that already answers on the site, and add no new guest-facing automation [G1][G2][G9][G10][G15][A18].
10. **Works: say it early, date it, show what is open.** The best cases (Belmond Splendido, The Dorchester, Four Seasons Mexico City, Monteverdi) name what stays open and present each phase as a chapter; the cautionary case (a Hawaiian resort in 2026) said nothing at booking. Borgo Santo's site says nothing about works today [H1][H2][H5][H8][H12][X1].

---

## 0. Method, confidence and limits

- **Date and method.** 14 December 2026. Read-only desk research. Three kinds of evidence: public pages opened and read; outside-in technical checks of borgosanto.com (static HTML, the vendor's public consent scripts, the two public Google Tag Manager container files, public DNS and registry records); and search-result summaries where a page could not be opened. Nothing was logged into, no form was submitted, no optional cookie was accepted, nobody was contacted.
- **No browser.** The browser was in use by another process, so no page was observed after its scripts had run. Every statement about tags, consent and empty pages rests on reading code and static HTML. Behaviour in a live browser is **UNVERIFIED** throughout and each such point says so.
- **Labels.** Keys in square brackets point to the Sources list at the end. **UNVERIFIED** marks what I could not confirm. **Analysis** marks my own reasoning. "Vendor data" marks statistics published by companies that sell the remedy. "Search summary" marks a fact taken from a search-result summary because the page was not opened or refused the request.
- **Search budget.** The web-search allowance shared by all research strands ran out part-way through. I did not work around it. Three planned searches were never run: Booking.com's official commission terms, the share of direct bookings that arrives through metasearch, and hospitality-specific photography and film rates in Tuscany. Later gaps were closed only by opening addresses I already knew.
- **Late check.** After reading dossiers 02 and 03 I fetched one more public script, the vendor's widget loader [A18], to confirm the chatbot first-hand. I read its configuration only; no message was sent to the assistant.
- **Sources that refused or failed.** HTTP 403: Phocuswire, Cendyn, SiteMinder (two pages), Booking.com partner help, Search Engine Land, Prostay, CoStar, Hotel Management, Luxury Travel Advisor (two pages), Business Traveller, AgID, Ropes & Gray, Gambero Rosso. HTTP 404: The Caterer (two pages that search had returned), two guessed TTB addresses, one guessed venture-firm address. No usable content: Booking.com hotel listing (empty response), FareHarbor and Brevo pricing pages, OpenTable plan pages (timeout), UPS tariff page (access denied), ebookers (now redirects to a closure notice). The Blastness booking engine answered with a Cloudflare challenge (403); I did not try to pass it.
- **PDFs.** No PDF tool was available. I extracted text from the Bolzano Chamber of Commerce price lists, the Blastness 2020 brochure and Google's 2026 Business Profile playbook with a small script; layout was lost and the playbook was only partly legible.
- **Sibling dossiers.** This file does not repeat them: 01 (site content inventory) [X1], 02 (technical and SEO audit) [X2], 03 (presence and reputation) [X3], 04 (project and place) [X4], 05 (benchmark sites) [X5], 06 (dashboard groundwork) [X6], 07 (five-star standards and Tuscan law) [X7]. Where I rely on them I say so. Dossier 02 reached the same reading of the tag containers and the consent code independently and adds lab tests I did not run. Section 7.6 shows how this strand's 30/60/90 fits the sequence proposed in 07.
- **Not advice.** The legal and tax passages are a careful reading of public sources, not legal or tax advice.

---

## 1. How strong first-90-day plans are built

### 1.1 What the sources say

| Source | Core guidance | Use on the one-pager |
|---|---|---|
| Watkins and co-authors, IMD, 2014 [C1] | Diagnose the situation first with the STARS model (start-up, accelerated growth, sustaining success, realignment, turnaround, shutdown). Learn how decisions are really made. The first months are a short window for momentum. Bring people into the diagnosis with benchmarks, clear KPIs and customer voices | Open with a one-line diagnosis; show a benchmark next to each baseline |
| Watkins, IMD, 2016, seven traps [C3] | Not adapting to the culture; learning facts but not people; arriving with the answer; keeping the inherited set-up too long; attempting too much; being captured by the wrong people; unrealistic expectations | Cap the number of outcomes; agree expectations with the owners in week one |
| Harvard Business School Working Knowledge on Watkins [C2] (search summary) | Two tasks dominate a transition: accelerate learning and secure early wins | Phase one learns, phase two wins |
| Yes& agency, plan for a new marketing director [C4] | Days 1 to 30: understand before acting (interviews with leadership, sales, the team and customers; audit of campaigns, channels and technology). Days 31 to 60: test data against internal perception, rank opportunities by impact and feasibility, share findings as signals. Days 61 to 90: one visible improvement with an owner and a success measure. Named mistakes: acting before context, overcorrecting, task lists in place of decisions, findings presented as verdicts | A short ranked list; one clearly owned improvement by day 90 |
| CMSWire, first three months as marketing chief [C5] | Month one: review the numbers behind site, social and campaigns and talk to customers. Month two: share data with other teams and begin acting. Month three: first reports and the next wave. Named mistake: transplanting the previous employer's playbook | A reporting rhythm starts inside the 90 days |
| HSMAI digital timeline for a hotel opening [C6] | Twelve months before opening: align PMS, booking engine, channel manager and website; make the CRM ready; book the photographer. Six months: content and SEO. Three months: rates and OTA content. Keep name, address and phone identical everywhere; secure access to answer reviews; shoot within 30 days of opening; 90 days after opening review Search Console, Analytics and Business Profile figures | Every future phase (residence, restaurant, hotel) gets its own count-back |
| LODGING magazine, renovating while open, 2023 [C7] | Tell guests before they book; take areas offline in stages; allow 10 to 20% extra time; put displaced occupancy in the renovation budget so that nobody is pushed to sell disrupted rooms | Honest works communication is a budget decision for the owners |
| Mews renovation guide, 2026 [C8] | Pre-arrival messages, on-site signage and briefed staff; phase works by low occupancy; use the PMS to take rooms out of sale | Channels for the works protocol in section 6 |

### 1.2 Diagnosis: which situation is this? (analysis)

Borgo Santo is two STARS situations at once [C1]:

- **Realignment** for the operating albergo diffuso. It trades, the site and booking engine work, but value leaks: no guest-data capture, no owned measurement, weak listing consistency, no enquiry standard (sections 2 and 4).
- **Start-up** for the digital function itself (nobody dedicated until now) and for the larger project (five-star level, second hotel, villas, new restaurants).

The two need different tempos. Leaks can be fixed in weeks with what is already there. The start-up part needs decisions before spending. A plan that treats everything as a launch will overreach; a plan that only tidies will look timid.

### 1.3 What a reader judging the one-pager is likely to look for (analysis)

This list is my reading of the brief and of the guidance above; it is not sourced to an evaluator.

1. **A diagnosis that could only be about Borgo Santo.** Specific findings (the paused advertising tags, the empty privacy page, the 12 residences sold against "around ten") show the work was done.
2. **Sequence tied to the product.** What can be promoted follows what is finished. The plan should show it knows that works set the calendar.
3. **Few outcomes, each measurable.** Three or four per phase, with a number or a yes/no test.
4. **Decisions asked of the owners.** It shows the candidate knows where the role stops.
5. **Restraint.** An explicit list of what will not be done in 90 days.
6. **Fit with a small team.** Who on site gives how many hours; nothing that needs reception to produce content daily.
7. **Risk awareness.** Legal basics, vendor lock-in, data ownership.
8. **AI as craft.** Named uses with a human check, a policy, and a clear line on what stays human.

### 1.4 Common mistakes, mapped to this case

| Mistake | How it would show up here | Safer move | Basis |
|---|---|---|---|
| Too much | Fifteen initiatives on one page | Three or four outcomes per phase | [C3][C4] |
| Arriving with the answer | Proposing a rebrand and a new website before seeing booking and enquiry data | Present the new home page as a hypothesis to test against baseline numbers | [C3][C5] |
| Tool shopping | Buying a CRM, a chatbot and a new PMS in month two | First list what the current vendor contract already includes (CRM, pre- and post-stay e-mails, vouchers, newsletter platform appear in its range) | [B1][B5] |
| Relaunching before the product is ready | Campaigns, press and a film while residences are building sites | Shoot each space within about 30 days of completion; start press lead times only when dates are fixed | [C6][D23] |
| Ignoring displaced revenue | Selling residences next to works at full price to protect the budget | Owners budget the out-of-sale nights | [C7] |
| No baseline | Wins cannot be shown at day 90 | Five baselines in week one (section 7.2) | [C1][C4] |
| Vanity measures | Reporting follower counts | Report net revenue by channel and enquiry conversion; a consultant panel on a 2025 marketing index recommended adding net revenue to return-on-spend measures | [D11] |
| Forgetting the law | Newsletter sent to past guests without consent; AI tools fed with guest IDs | Consent design and an AI policy first | [G3][G4] |
| Keeping data to oneself | A dashboard only the specialist reads | One page a month to every department head | [C5] |

### 1.5 Calendar anchors

- If the role starts in January or February 2027, day 90 falls in April or early May. The plan then covers the quiet months and ends as the season opens. Easter Sunday is 28 March 2027 (calendar calculation, not a fetched source).
- One OTA listing describes the pool as seasonal, 1 June to 30 September [A16] (search summary). Whether Borgo Santo closes in winter is **UNVERIFIED**.
- Meta changes WhatsApp message prices only on quarter days; the next rate card takes effect on 1 January 2027 [E11].
- Google stopped accepting hotel rates entered through Business Profile on 30 July 2025; prices now need a connectivity partner [D9].
- The AI Act's transparency rules have applied since 2 August 2026 [G9].
- Tuscany's window for use-class conversion of tourist lodgings ends on 30 June 2027 (see dossier 07) [X7]. Not a digital task, but a date the dashboard should carry.

---

## 2. The current stack, seen from outside

### 2.1 Stack map

| Layer | What is detectable | Evidence | Confidence |
|---|---|---|---|
| Website and CMS | Blastness CMS (property ID 2484; dossier 02 identifies it as the vendor's Cube CMS with a stock theme), footer credit to the vendor, assets on the vendor's CDN; 60 URLs (30 Italian, 30 English); sitemap dates run from 26 March to 16 August 2025 | [A1][A2][X2] | High |
| Hosting | Site IP 85.10.154.12, in a TransIP colocation range in Amsterdam (registry entry: Signet B.V.) | [A13] | High |
| Domain and DNS | Registrar NameCheap, Inc.; created 19 February 2022; expires 19 February 2031; transfer lock on; registrar's default name servers | [A13] | High |
| E-mail | Microsoft 365 (mail exchanger and autodiscover point to Outlook). SPF authorises only Microsoft 365 and ends in a hard fail. DMARC policy is "none" with no reporting address. No Microsoft DKIM selectors were found. Two DKIM selectors (s1, s2) are delegated to SendGrid, so some system sends mail in the domain's name | [A13] | High for the records; the sending system is UNVERIFIED |
| Booking engine and CRS | Blastness booking engine on blastnessbooking.com, hotel ID 25442. Automated access is refused by a Cloudflare challenge. The vendor's widget loader adds a booking button with a date picker to the pages by script; its calendar is set to show neither prices nor availability | [A12][A18][X2] | High; rates, minimum stays and terms UNVERIFIED |
| Chatbot | The same loader configures a chat assistant for desktop and mobile, with the header label "AI Agent" and an "Online" status. The welcome text invites questions about check-in, check-out and services. A notice says it uses AI and that data given in the chat are kept for 30 days, and refers to the site's privacy policy. Messages go to the vendor's host; Google reCAPTCHA protects the chat; no scripted flows are configured | [A18]; also [X2] | High that it is configured. What it answers, from which facts, and who reads the conversations: UNVERIFIED (no message was sent) |
| Consent manager | Blastness Consent Manager, project 1700; three categories (necessary, statistics, marketing); the banner offers a necessary-only choice | [A11] | High |
| Tag containers | GTM-NJDHKSWF, labelled in the vendor's code as its GA4 container; GTM-M5VJ9WC, labelled as its search-advertising container | [A11][A17] | High |
| Analytics | One GA4 property, G-J0RG05Q95E: page views on all pages, one custom event for clicks on phone and e-mail links, and pass-through of booking-engine events (view_item, be_see_rates, search_accomodation, begin_checkout, purchase and others) | [A17] | High that the tags exist; who administers the property is UNVERIFIED |
| Advertising tags | In the search-advertising container 11 of 14 tags are paused, and they are all the marketing ones: 3 Google Ads conversion tags, 5 Microsoft Ads tags, 1 Google tag, 1 conversion linker, 1 remarketing tag (container version 7) | [A17] | High for the state on 14 December 2026 |
| Meta pixel, Clarity, Hotjar, Sojern, Adform | Named in the vendor's cookie declaration, but absent from the page source and from both containers | [A1][A11][A17] | Medium: static analysis only |
| Vendor's own tracking | Flags for offline-conversion tracking and for Microsoft Application Insights events on purchases | [A11] | Medium |
| Restaurant booking | OpenTable widget for Osteria Il Pozzo (restaurant reference 325377); menu as a PDF. La Bottega di Licia and the bar have no online booking; the bar publishes a Gmail address | [A4][A5] | High |
| E-commerce | None. The "Amant" olive oil and wines and the boutique items are described and sold on site only | [A6] | High |
| Experiences | Six experiences described (truffle hunt, cooking class, riding, e-bike, balloon, wine tasting); booking through reception | [A7] | High |
| Newsletter, forms, messaging links | No form element and no e-mail field on any sampled page; no newsletter sign-up, enquiry form or WhatsApp link | [A1][A9] | High for static HTML |
| PMS and channel manager | Not detectable from outside | | UNVERIFIED |
| OTAs | Listed on Booking.com, Expedia-group sites and Trip.com. Trip.com shows a 3-star rating, 10 rooms, a score of 9.6 from 8 reviews and street number 12. Dossier 03 records Booking.com at 9.7 from 69 reviews and a CIN on OTA listings | [A14][A15][A16][X3] | High for Trip.com; the others from search summaries or dossier 03 |
| Social | Instagram (borgosanto_chiusure) and Facebook (borgosanto) linked from the footer. Dossier 03 found about 2,300 Instagram followers and 168 posts in an undated search snapshot | [A1][X3] | High for existence; medium for the counts |
| Structured data | JSON-LD for Hotel, Organization and WebSite with name, address, phone, e-mail, logo and social links; no rating, price range, coordinates or amenities. Restaurant markup on the Osteria page | [A1][A4] | High |
| File for AI crawlers | An llms.txt file exists, in Italian only, with two copy-paste errors (one residence and one restaurant described with another's text) | [A2] | High |
| Accessibility | A vendor widget and a statement declaring partial compliance with EN 301 549 and WCAG 2.1 AA | [A11] | High |

### 2.2 What the checks say about measurement and control

**Measurement.** The vendor's standard GA4 set-up is in place. The container fires a page view everywhere, an event when someone clicks a telephone or e-mail link, and forwards the booking engine's funnel events when they appear in the data layer [A17]. If the hotel is given access to property G-J0RG05Q95E, a web-funnel baseline can probably be rebuilt back to spring 2025: the sitemap's earliest date is 26 March 2025 [A2] and dossier 01 dates the relaunch between 24 April and 16 May 2025 [X1]. UNVERIFIED: who owns the property, whether sessions carry across from the site to the booking domain, and how long data is retained.

**Advertising.** No advertising tag is active in the vendor's search-advertising container [A17]. Either paid search and remarketing through the vendor are switched off, or they run without conversion measurement in this container. Ask which.

**Social.** No Meta pixel was found in the page source or in either container [A1][A17]. Instagram and Facebook traffic can be seen in GA4 as referrals at best, and no remarketing audience is being built.

**Consent (code reading; not tested live).** Four observations from the public scripts [A11][A17]:

1. At page load every Google consent signal except security storage is set to "denied", including the two added in consent mode version 2 (ad_user_data, ad_personalization).
2. The GA4 container is registered under the "necessary" category, which is always on. The advertising container is injected at page load. Neither waits for a choice.
3. The site's consent configuration carries the value "v1". Every banner action (accept all, accept selected, necessary only, reject, close) calls the same save routine, and under the "v1" profile that routine sends an update that sets every Google signal to "granted". The script contains a granular mapping (analytics and advertising signals following the visitor's boxes), but only for the other profile.
4. The same applies to the Microsoft Ads consent key.

Dossier 02 read the same scripts independently and adds two points: the first scroll or click appears to be stored as a banner choice, and lab runs recorded three cookies from the booking-widget host before any choice [X2].

If live behaviour matches the code, a visitor who chooses "necessary only" is still measured by Google Analytics with consent flagged as granted. Italy's data-protection authority requires opt-in for third-party analytics unless they are minimised, equal ease of refusal, and a record of the choice [G6]; Google requires consent signals for visitors in the European Economic Area and says tags need collected consent for measurement and personalisation [E18]. This is a 15-minute test in Google's Tag Assistant and a configuration request to the vendor. Until tested it stays **UNVERIFIED**.

**Chatbot (code reading; no message was sent).** The vendor's widget loader places a chat assistant on the site under the label "AI Agent", on desktop and mobile; I checked the configuration returned for the home page, and dossier 02 reports the assistant on every page [A18][X2]. It invites questions about check-in, check-out and services. It tells the visitor that it uses AI and that data given in the chat are kept for 30 days; for everything else it points to the privacy policy in the site footer, which is the empty page of table 2.5. Three things follow. The AI Act's disclosure duty for chatbots (5.4) looks addressed by the vendor's wording. The data notice is incomplete while the privacy page is empty. And nobody outside can tell what the assistant answers, from which facts, or who reads the conversations. On a site that states the wrong number of residences [X1], beside a front desk that OTA listings show open only a few hours a day [X3], that is a week-one test.

**Mail.** DMARC at "none" without a reporting address means nobody sees who sends in the domain's name, and Microsoft 365 mail does not appear to be DKIM-signed with the hotel's domain [A13]. Before any newsletter or automated guest e-mail starts, publish the Microsoft selectors, add a reporting address, identify the SendGrid sender, then tighten the policy. This is cheap and protects confirmations and offers from spam folders (analysis).

**Ownership.** The domain is registered at a retail registrar and not through the web vendor, paid until 2031 [A13]. That is good news: the address can be pointed anywhere. The open point is who holds the registrar account and the Microsoft 365 administrator role.

### 2.3 Blastness: what the vendor provides and how it charges

- **Company.** Founded 2004; offices listed in Milan, Rome, La Spezia, Venice, Alghero, London, Lisbon and Dubai; 114 employees according to a directory profile [B1][B3].
- **Range.** Booking engine (marketed as AI booking engine), channel manager, CRS, CRM, AI chatbot, direct revenue tools, GDS, revenue management system, market intelligence, rate shopper with parity check, business intelligence, a payments product, metasearch and search advertising, websites on its own CMS, SEO and social services [B1]. The suite is presented as nine modules with data on pick-up, competitor rates, conversion and traffic sources [B2].
- **Commercial models.** Three are named on the vendor's site: pay per result, pay per product (monthly fees, no upfront cost) and pay per reservation [B1]. A 2020 brochure describes a partnership arrangement in which the vendor finances development and ties its pay to agreed growth targets within a multi-year plan [B5]. That wording suggests multi-year agreements are normal for this vendor (analysis). Prices are on request [B3].
- **Booking engine and reporting.** Directory profile: rating 4.9 from 141 reviews, clients mostly small Italian luxury and boutique hotels; real-time conversion reports, referral-source analysis, Google Analytics tracking, Excel exports and scheduled report e-mails [B3][B4] (B4 is a search summary).
- **Features listed in 2020.** Pre- and post-stay e-mails with templates, discount and agency codes, gift vouchers, packages and offers, geo-targeted and mobile offers; a channel manager with two-way connections to more than 200 OTAs and wholesalers; links to more than 30 CRS and GDS partners including Relais & Châteaux, Small Luxury Hotels and Preferred; connections to more than 70 PMS; metasearch connections (Google Hotel Ads, Tripadvisor, Trivago, Kayak, Skyscanner); a newsletter platform tied to the booking database; registration and management of domains and mailboxes [B5]. These are the vendor's claims from six years ago; check today's list.
- **Revenue management.** The vendor's RMS is listed in the Mews marketplace, which shows the two firms' systems can be connected [B6].
- **Contract terms.** Length, renewal, exit, data ownership and analytics access are not public. **UNVERIFIED.**

### 2.4 Questions to put to the vendor and the owners

1. Which modules are contracted, and under which of the three commercial models [B1]?
2. Term, renewal date, notice period and exit help. What happens to page content, URLs and photographs if the contract ends?
3. Who owns and administers GA4 property G-J0RG05Q95E and the two containers? Can the hotel hold administrator rights, or run its own property and container alongside?
4. Why are the 11 advertising tags paused? Were campaigns stopped, when, and with what results?
5. Is the "v1" consent profile intended? Can the site move to the granular profile so that Google's signals mirror the visitor's choice?
6. Is there a data-processing agreement? Who are the sub-processors (hosting in the Netherlands, the SendGrid sender)?
7. Can reservation and guest records be exported in full, on what schedule and in which format? Which PMS is connected?
8. Can the booking engine accept links that carry dates, residence and language; show the CIN and a works notice; sell vouchers and add-on experiences?
9. Are Google free booking links live through the vendor's connection [D8]? Which metasearch connections are active?
10. Is the newsletter platform included, and does it carry consent flags from the booking path?
11. Who can edit titles, descriptions, structured data and llms.txt, and how fast? Does the hotel have a CMS login?
12. Which system sends mail through SendGrid in the domain's name?
13. The chatbot: which facts does it draw on and who edits them, where are conversations kept and who reads them, how does it hand over to a person, and can it be restricted or switched off?
14. For the owners: who holds the registrar account and the Microsoft 365 administrator role?

### 2.5 Week-one hygiene list

| # | Finding | Evidence | Why it matters | Likely fix |
|---|---|---|---|---|
| 1 | The privacy page has a heading and an empty text block, in both languages; the cookie banner and the chatbot's data notice both point to it | [A3][A18]; also [X1] | Without a privacy notice there is no lawful base for any new data capture, and the chatbot's own notice is incomplete | Publish the notice; UNVERIFIED whether a script fills the page in a browser |
| 2 | Consent profile "v1" appears to grant all Google signals after any choice; dossier 02 adds that a first scroll or click appears to count as a choice | [A11][A17][X2] | See 2.2 | Test, then ask the vendor to switch profile and to class the GA4 container as statistics |
| 3 | No CIN found on home, residences, contacts or company-data pages, although the code exists and is shown on OTA listings (dossier 03) | [A1][A9][A10][X3] | The national identification code must appear in every listing and outside the building; fines of EUR 500 to 5,000 for not displaying it [G16]; details in dossier 07 [X7] | Footer, booking engine, social bios |
| 4 | Street number 16 on the site, 12 on Trip.com and Booking.com | [A9][A14][A15] | Inconsistent name, address and phone weaken local search [C6] | One canonical form everywhere |
| 5 | Twelve residences in the menu and sitemap, "10 rooms" on Trip.com, a 3-star label on Trip.com | [A2][A14] | An albergo diffuso holds no stars in Tuscany [X7]; mismatched counts confuse guests and advisors | Correct listings; one true number |
| 6 | The offers page says there are no offers | [A8] | It is one of the few paths to the booking engine [X1] | Hide it or fill it |
| 7 | The address /en/ returns 404; the English home is /en/index | [A1] | Typed and linked addresses fail | Redirect |
| 8 | Titles and descriptions follow one template (official site, near Siena, best price); the experiences description has a typo ("avicino"); the English home description has a grammar slip | [A1][A7] | Search results sell price, not place | Rewrite about 60 snippets |
| 9 | llms.txt describes one residence and one restaurant with another's text | [A2] | AI assistants may repeat the error | Correct; add English |
| 10 | No form, newsletter sign-up or messaging link | [A1][A9] | No guest-data capture; enquiries depend on a visitor opening a mail client | Section 7.1, days 31 to 60 |
| 11 | The bar uses a Gmail address while the business runs Microsoft 365 | [A5][A13] | Trust, continuity, data protection | A domain mailbox |
| 12 | DMARC not enforced; no Microsoft DKIM | [A13] | Deliverability and spoofing | See 2.2 |
| 13 | Accessibility statement declares partial compliance and lists gaps (alt text, keyboard use, focus contrast, animations) | [A11] | The European Accessibility Act has applied to e-commerce services since 28 June 2025, with an exemption for service firms under 10 staff and EUR 2 million turnover; Italian fines run from EUR 5,000 to 40,000 [G17]. The separate Tuscan accessibility section is covered in dossier 07 [X7] | Fix list with the vendor; check whether the exemption applies |
| 14 | The sitemap shows no page changed since 16 August 2025 | [A2] | Stale content | An editing routine |
| 15 | Nothing about works, phases or what is open | [A1]; [X1] | Section 6 | A works page and standard wording |
| 16 | No search-console verification tag in the page and no verification record in DNS | [A1][A13] | The hotel may have no access to its own search data (other verification methods exist) | Verify by DNS |
| 17 | Residence URLs contain "appartamenti" and "holiday-apartments" | [A2] | Google removed its vacation-rentals unit in the EEA from 8 September 2026 [D9]; apartment wording also undersells a five-star-level house (analysis) | Decide vocabulary in the brand work; redirect when the site is rebuilt |
| 18 | A vendor chatbot labelled "AI Agent" answers visitors; its facts, sources and supervision are unknown | [A18][X2] | A wrong answer about arrival or services is a service failure, and conversations hold personal data for 30 days | Test 20 real guest questions in both languages; then keep it with checked facts and a hand-over to a person, restrict it, or switch it off |

---

## 3. Target stack for a growing multi-venue destination

### 3.1 Principles (analysis)

1. **One system of record.** Reservations and guest profiles live in one place (normally the PMS); every other tool reads from it.
2. **Use what is contracted first.** The current vendor's range already covers CRM, pre- and post-stay e-mail, vouchers and a newsletter platform [B1][B5]. Find out what is switched on before buying.
3. **Own the accounts and the data.** Company-owned administrator logins, export rights in every contract, a processor agreement for each tool [G7].
4. **Decide in the 90 days, migrate in a quiet season.** A PMS or CRS change during works and high season is the costliest mistake available.
5. **Price for 12 keys now, for a second hotel later.** Minimum fees matter more than per-room prices at this size.

### 3.2 Options and rough prices by layer

Prices are list or third-party figures read on 14 December 2026. "Quote" means the vendor publishes no price.

| Layer | Option A | Option B | Option C | Note for Borgo Santo |
|---|---|---|---|---|
| PMS | **Slope** (Italian; modular PMS, booking engine, channel manager, CRM; unlimited users). Quote [E3] | **Mews.** Quote [E1]; a competitor's estimate puts core PMS at about USD 8 to 15 per room per month, about 300 a month minimum, onboarding a few thousand dollars [E4] | **Apaleo** (API-first; plans named Pro AI, Advanced AI, Enterprise AI). Quote [E2] | At 12 keys the monthly minimum decides. Check each against the current vendor's list of connected PMS [B5] |
| Booking engine and CRS | **Stay with Blastness**; three charging models, price on request [B1][B3] | **The PMS's own engine** (Mews includes one, on the hotel's domain from its middle plan [E4]; Slope has a module [E3]) | **A specialist CRS** such as SynXis or Vertical Booking, both named as supported booking domains in the current vendor's own script [A11]. Prices not researched: UNVERIFIED | Ask for deep links, vouchers, add-ons and export rights before comparing price |
| Channel manager | Blastness (two-way connections to 200+ OTAs claimed in 2020 [B5]) | PMS-native (Slope module [E3]; Mews through its marketplace [E4]) | SiteMinder. Pricing page refused my request: UNVERIFIED | With about a dozen residences and few OTAs, the simplest working link wins |
| CRM and guest data | The vendor's CRM module [B1] | **Revinate** or **Cendyn**. Quote [E9] (search summary) | **Bookboost**, a base rate of USD 600 in one directory comparison, billing period not stated [E9] (search summary, unconfirmed) | Value benchmark: USD 5.89 earned per captured e-mail address in a vendor study [D13] |
| Guest messaging | **WhatsApp Business app**, free, one shared number (general knowledge, not fetched) | **WhatsApp Business Platform** through a provider: per-message pricing since 1 July 2025; from 1 October 2026 service and utility messages are charged again, with 1,000 free service messages per number per month [E11] | **Shared inbox tools**: Duve from USD 120 a month (guest app) or 150 (inbox); HiJiffy from USD 115 (website chat; WhatsApp only on its Pro plan with an add-on) [E10] | Across one vendor's client hotels WhatsApp carried 50.2% of guest messages, and a quarter of all messages came on arrival day [D30]. Start with the free app and one number, and settle what happens to the vendor chatbot first (2.2) |
| Reputation | Free: Google Business Profile, OTA extranets, OpenTable | **ReviewPro (Shiji)**, about USD 299 a month [E12] (search summary, unconfirmed) | TrustYou, Customer Alliance. Prices not retrieved: UNVERIFIED | At this review volume a weekly manual routine is enough for year one |
| Restaurant reservations | **OpenTable** (in use at the Osteria [A4]). A directory lists USD 149, 299 and 499 a month plus a fee per cover booked through OpenTable's network; a Dutch plan page showed EUR 149 and 299 plus EUR 1.50 per network cover [E7] (search summaries) | **TheFork Manager**: three plans; activation fee EUR 300 to 400; a percentage per cover for network bookings based on average spend; bookings from the restaurant's own site and social profiles free of commission; monthly fee not shown [E8] | **SevenRooms**: no public price; estimates of USD 499 to 1,000 a month [E19] (search summary) | Decide per venue: the Osteria needs a diary and a deposit function, the Bottega perhaps none. Guest profiles should reach the hotel record |
| Experiences | **Bókun**: USD 49 a month plus 1.5% of online bookings; USD 149 plus 1.25%; USD 499 plus 1% [E5] | **Regiondo**: EUR 59 a month (three users) or EUR 99 (unlimited); no commission, a small fee per online booking; channel links to GetYourGuide and Viator; vouchers [E6] | **Booking-engine add-ons** (the vendor listed dynamic packaging and bookable services in 2020 [B5]). FareHarbor's pricing page did not load: UNVERIFIED | Six experiences with partner suppliers. Start with add-ons in the booking path and a request form; a dedicated tool only if non-residents are to book |
| E-commerce | **Shopify Italy**: Basic EUR 36 a month (27 on annual billing), Grow EUR 105 (79), Advanced EUR 384 (289); card fees 2.1% plus EUR 0.30 falling to 1.6% plus EUR 0.30; international selling and duty tools included [E13]. A third-party guide quoted lower figures [E14] (search summary); check at sign-up | **WooCommerce** on an owned site. Costs not researched: UNVERIFIED | **A wine-shipping partner or importer** who carries the excise work (3.3) | The shop is the easy part; see 3.3 |
| Analytics | **GA4 with consent mode version 2** and a Google-certified consent platform [E18]; GA4 and Looker Studio carry no licence fee (general knowledge, not fetched) | **The vendor's BI** with scheduled exports [B3] | A single monthly spreadsheet fed by both | Own the property; measure the funnel named in 2.1 |
| Media library | **Air**: free for 3 users and 10 GB; USD 100 to 125 a month for 5 users and 200 GB [E15] | **Dash**: from GBP 79 a month, unlimited users, 10 GB. **Pics.io**: USD 100 a month for one user, on the hotel's own cloud storage [E15] | **Canto, Bynder, Frontify**: quote only [E15]. Or a disciplined SharePoint library inside the existing Microsoft 365 (analysis) | The need is tagging by residence, date, photographer and usage right, so that pre-works images are not published as current |
| Team knowledge | **Microsoft 365**, already in place [A13] | **Notion**: EUR 9.50 or 19.50 per seat per month [E16] | **Google Workspace**: EUR 6.80, 13.60 or 21.10 per user per month, with AI features at each level [E17] | Stay in one suite. A second one is tool sprawl |

### 3.3 Oil and wine: shipping rules inside and outside the EU

| Destination | Rule | What it means | Source |
|---|---|---|---|
| Italy | Domestic sale | A normal web shop | analysis |
| Other EU countries, to consumers | Excise is due in the destination country and the seller is liable. The seller normally appoints a tax representative there, notifies the authority and lodges a guarantee before shipping. The VAT one-stop shop (from 1 July 2021, EUR 10,000 EU-wide threshold) covers VAT only | A registration, or a specialist shipper acting as representative, for each country | [F1][F2] |
| Example: Germany | Representative established in Germany, guarantee, monthly returns; excise on still wine is zero, on sparkling about EUR 1.02 a bottle | Paperwork even where the duty is nil | [F3] (commercial source) |
| Cost and outlook | Excise per bottle is zero in nine countries including Italy, Spain and Portugal, EUR 0.03 in France, about EUR 3 in Sweden and Finland, EUR 3.19 in Ireland. One estimate cited in the article puts the extra compliance cost at EUR 4.16 a bottle. A single excise portal is being prepared for negotiation from early 2027; it needs unanimity and may not arrive before 2029 | Do not wait for the reform | [F4] |
| United Kingdom | The simplified VAT regime for consignments up to GBP 135 excludes excise goods; import VAT, customs duty and excise are due at the border | Ship through a UK importer or a carrier service that pays duties | [F5] |
| United States | A 15% tariff on Italian wine was reported as confirmed in September 2026 (a July report said 10%). Customs lists alcohol among restricted goods that need permits and refers importers to brokers. The low-value exemption ended on 29 August 2025 (carrier page, refused on re-check). State rules on direct shipping: UNVERIFIED. One Italian operator opened a bonded hub in Missouri in 2026 | Use an importer or hub; never post bottles | [F6][F7][F9][F10][F8] |
| Switzerland | Not researched | | UNVERIFIED |
| Olive oil | Not an excise product (general knowledge, not fetched) | Much simpler than wine; a sensible first product for international orders | analysis |

**Recommendation (analysis).** Phase one: sell on site and ship within Italy; for guests from abroad, a shipping partner at the desk. Phase two: an EU shop through a shipper who acts as excise representative. The UK and the US only through an importer or hub. Do not write "we ship worldwide" on the site until the route exists. One open point: which entity sells the Amant products. The hotel company and the wine brand may be different businesses [X4].

---

## 4. Marketing fundamentals and benchmarks

### 4.1 Direct against OTA

- **Europe.** The European hotel association's distribution study (2025 data, 1,882 hotels): direct channels 51.3% of room nights, OTAs 29.9%. Booking Holdings takes 68.8% of OTA bookings (69.4% at independents), Expedia 16.6%. 51% of hotels say OTAs undercut their rates [D1].
- **Italy.** OTA share of 21.1% of nights, the lowest of 13 markets (Spain 35.3%, Germany 31.9%, France 25.5%) [D3].
- **By type of hotel.** Direct share: five-star 45.9%, four-star 50.5%, under 20 rooms 59.1%, rural 64.8%, towns under 10,000 inhabitants 62%, leisure 53.8%; independents in a consortium or soft brand 55.2% against 42.7% for chains [D2].
- **A different lens.** A PMS vendor's report on 90 million bookings puts OTAs at 63.4% of independent-hotel bookings (bookings, not nights, in its own client base), with cancellation at 21.8% on OTAs against 10.6% direct and a booking window of 47 days in EMEA [D4] (vendor data). A second vendor saw lead time in Europe rise from 42 to 53 days in summer 2025 and Google Hotel Ads enter the top five channels; Italy was not in its sample [D29] (vendor data).
- **So what (analysis).** A small rural Italian property should expect most nights to be direct. "Direct" in the association study includes telephone and e-mail. For 12 residences those are probably the largest channel, and OTA listings show the front desk open only a few hours a day [X3], so written replies carry much of the selling. That is why reply quality counts as a revenue lever: in an analysis of about two million hotel e-mails, replies within 15 to 60 minutes converted best (46%), and replies that stated availability, recommended a room, answered every question and asked for the booking converted at 58% against 4% with none of these; one reply in eight had all four [C9] (vendor data).

### 4.2 OTA commissions

- Booking.com commission varies by country, property type and location within a range of roughly 10 to 25%; the United States baseline was about 15% in July 2026. The Preferred programme adds about three points. Genius discounts of 10 to 20% are paid by the property, with commission charged on the reduced price. Payment handling costs 1.1 to 3.1% [D6]. An Italian guide confirms there is no single rate [D5]. Booking.com's own partner page refused my request, so the Italian rate is **UNVERIFIED**.
- Italy's competition authority announced a probe in April 2026 into whether the Preferred programmes rank hotels by commission paid while presenting it as quality [D7].
- **So what (analysis).** Compute the real cost of each OTA booking (headline commission, programme uplift, member discount, payment fee) and set it against the cost of a direct booking. That is baseline number one in section 7.2.

### 4.3 Metasearch and Google

- Free booking links on Google cost nothing; position cannot be bought and depends on signals such as price accuracy and landing page; hotels are usually connected through their reservation-system provider [D8].
- Entering rates by hand in Business Profile ended on 30 July 2025. From September 2025 inaccurate prices can be filtered from both paid and free links. In the EEA Google changed lodging results under the Digital Markets Act, with new feed requirements published in December 2026 [D9].
- The current vendor listed connections to Google Hotel Ads, Tripadvisor, Trivago, Kayak and Skyscanner in 2020 [B5].
- A 2025 marketing index discussed by consultants: Google Hotel Ads cost per click up 14%, media costs up 20 to 40% year on year, desktop 63% of bookings and 71% of revenue [D11] (vendor data).
- The share of direct bookings that arrives through metasearch was not found (search budget). **UNVERIFIED.**
- **So what (analysis).** Confirm that free booking links are live and price-accurate before any paid campaign. Paid metasearch is a later decision, taken with baseline data.

### 4.4 Website conversion

- One vendor blog gives an average of 2.5 to 3.5% (elsewhere on the same page 1.5 to 2.5%), top performers above 5%, desktop 2.5 to 3.5%, mobile 0.5 to 1.5%, traffic from Google Hotel Ads 4.17%, organic 1.55% [D10]. Weak sourcing; definitions differ between vendors. Better sources (SiteMinder, Cendyn, Phocuswire) refused my requests.
- **So what (analysis).** With 12 residences, monthly bookings are small numbers. Report counts at each funnel step (sessions, rate searches, checkout starts, bookings) by device and language, and do not judge the site on one percentage. In the page HTML the booking engine is linked only from the residence pages and the offers page [X1]. A script adds a booking button with a date picker, but its calendar shows neither prices nor availability, and the residence pages' own buttons open the engine without the residence or dates selected [A18][X2]. Fixing that entry is likely worth more than any campaign.

### 4.5 E-mail

- 2026 benchmark for EMEA: newsletters 34.38% opened, 2.59% clicked, average booking value USD 1,017. Southern Europe: newsletter booking value USD 1,649, conversion 0.17%; win-back messages opened at 73.58%; a pre-arrival upsell message earned about USD 189 per campaign. Abandoned-booking messages converted at 8.24%. Lists under 5,000 names: 42.92% opened, 0.50% converted [D12] (vendor data).
- 2025 edition: only 34% of guest records in EMEA held a valid e-mail address; each captured address earned USD 5.89 [D13] (vendor data).
- A vendor guide to guest messaging advises starting with three messages (one pre-arrival, arrival day, a check-in on the second morning), one review request after departure, and four weeks of baseline before changing anything [D30].
- **So what (analysis).** Capture comes first: booking path, check-in, restaurants, a site sign-up, each with a consent record. Then three or four automated messages. A newsletter two to four times a year is enough.

### 4.6 Travel advisors and consortia

- Virtuoso: a preferred portfolio of more than 1,800 hotels in April 2025, average daily rate USD 1,540 in 2024, guest amenities worth more than USD 550 a stay; more than a quarter of its hotels belong to no other consortium [D14]. Acceptance needs references from advisors and clients, a monthly committee of 15, and a record of paying commission on time [D15]. Its programme sheet asks for at least 10% commission and existing advisor business; Serandipians charged EUR 4,000 a year for up to 14 keys in 2021, plus 10% (both from dossier 07) [X7][X7a][X7b].
- Advisors now charge planning fees (USD 350 on average in one survey) but commission is still most of their income [D16].
- American Express ended advisor access to its hotel-programme perks in October 2026 [D17] (search summary).
- **So what (analysis).** In 90 days: a one-page fact sheet, a written commission policy, a named contact, a log of advisor bookings. No applications yet.

### 4.7 Instagram

- Hotel brands, third quarter of 2026, 77 brands: Instagram engagement 0.19% per post (by followers) at 2.5 posts a week; Facebook 0.13%; TikTok 1.65%; video about 60% of posts [D18]. A cross-industry report for 2025 finds Reels outperforming other formats [D19].
- Borgo Santo's account had about 2,300 followers and 168 posts in an undated search snapshot (dossier 03) [X3].
- **So what (analysis).** Two or three good posts a week is the norm, and engagement rates are low everywhere. Treat Instagram as a shop window and an enquiry channel. Measure profile visits, saves, link clicks and direct messages answered, and route messages into the same enquiry standard as e-mail.

### 4.8 Photography and film cost in Italy

- **Photography.** Average prices published by the Bolzano Chamber of Commerce for 2024: EUR 525 for up to one hour, EUR 1,312.50 for a half day, EUR 2,310 for a day, EUR 262.50 per overtime hour. Basic equipment, basic processing and a limited commercial licence are included; wider rights carry surcharges (an EU-wide campaign 50%, worldwide 100%). Drone work starts at EUR 630 for the first hour [D20].
- **Film.** Same source, 2024: director EUR 1,200 a day, camera operator EUR 900, camera assistant EUR 400, lighting technician EUR 500, drone pilot EUR 800 to 1,200, editing EUR 85 an hour, sound design EUR 70 an hour, colour grading EUR 1,500, concept and script EUR 500 to 2,000. The list's example for a 30 to 90 second commercial counts 20 hours of concept, 8 to 16 of direction, 8 to 16 of shooting, 24 of editing and 8 of sound design [D21].
- **My arithmetic from those averages.** A three-day photo shoot is about EUR 6,900 before assistant, retouching and wider rights. A short film with a two-day shoot is about EUR 11,600 (concept 1,200, organisation 500, director 2,400, camera 1,800, assistant 800, one drone day 800, 24 hours of editing 2,040, sound 560, colour 1,500) before equipment charges, travel, music, people on camera and usage rights. These are South Tyrol reference prices. Rates of photographers who specialise in luxury hotels in Tuscany are **UNVERIFIED** (search budget). A consumer price site quotes EUR 150 to 2,500 for generic shoots [D22] (search summary).
- **Timing.** Shoot within about 30 days of a space being finished; book the photographer many months ahead [C6]. Dossier 01 counts about 130 photos on the site, roughly fifteen of them strong [X1]. Dossier 03 found a guest review complaining that the site's photos showed a different unit [X3], which is the argument for tagging every image by residence and date.

### 4.9 SEO for a hamlet, and Google Business Profile

- **State of the site.** Templated titles that lead with price and "near Siena"; one-word headings; correct language tags; sparse hotel markup; no journal or guide content; residence addresses that say "apartments" [A1][A2]. The name is shared in large part with Borgo Santo Pietro, a five-star estate at Chiusdino in the same province. In the search indexes dossier 02 could read, that property led or shared the results for the brand name, and Borgo Santo stood at position 13 for a search on hotels in Chiusure [X2][X3]. The village's name is also the Italian word for closures, which misleads search and AI tools [X3].
- **Approach (analysis).** Own the small places. Chiusure, the abbey of Monte Oliveto Maggiore at 2.7 km [X4], Asciano, the Crete Senesi and "albergo diffuso" are searches a 12-key property can win; "hotel near Siena" is not. Build one accurate page for each real question (how to arrive, where to park, what is open when, the abbey's hours, the artichoke festival, truffle season), in both languages. Complete the structured data (coordinates, amenities, restaurant details). Keep name, address and phone identical on every listing [C6]. Cut page weight; dossier 01 measured a 43 MB home video [X1].
- **Business Profile rules.** Hotels edit amenities under hotel details, cannot set opening hours, and receive their class rating from Google, which is corrected only through support; restaurants, bars and shops inside a hotel may have their own profiles if non-residents can visit them; prices come through Hotel Ads or free booking links [D26].
- **Google's 2026 hotel playbook** asks for accurate details and category, linked profiles for businesses inside the hotel, photos and video, social links, replies to reviews, hotel highlights, posts (updates, offers, events), free booking links through a partner, and chat links for WhatsApp or SMS [D27] (partly legible PDF). An older report said hotel posts were limited to updates [D28] (search summary; page refused).
- **So what.** The Osteria, the Bottega and the bar already have their own Google listings, with hours and phone numbers that disagree with the website (dossier 03) [X3]. Claim them, align them and link them to the hotel. Use update posts for "what is open". Keep a weekly review-reply slot.

### 4.10 PR timing around a reopening

- A 2026 agency guide: start six months before the first night; trade and local press three to four months out; travel and lifestyle media once the date is confirmed; hosted creators two to four weeks before; follow-up stories 30 to 60 days after. On delays: tell booked guests and partners first, update every public channel the same day, one spokesperson [D23].
- An older practitioner list: start at least nine months ahead because magazines may need up to a year; plan news month by month for at least three months after opening; hold a press photo shoot straight after opening [D24].
- Long-lead print suits a planned major renovation; glossy features work best once the result can be shown [D25].
- Condé Nast Traveler's Hot List is chosen by editors from the previous year's openings after visits [D31] (search summary); submission rules **UNVERIFIED**.
- **So what (analysis).** Nothing goes to the press in the first 90 days. Build the kit (facts, images, the story of the place from dossier 04) and a phase calendar. If a phase is to be revealed in spring 2028, long-lead outreach starts in mid-2027.

---

## 5. AI: uses, limits and governance

### 5.1 What guests and hoteliers say

- Guest survey, 3,250 travellers in eight countries including Italy, July 2026: 89% want AI working in the background or alongside staff. People were preferred at all nine touchpoints tested (bar and restaurant 72%, front-desk welcome 66%, check-in 58%). 75% say hospitality depends on human staff [G1] (vendor survey).
- Hotelier survey, more than 500 properties, 2026: 98% used AI in the previous six months; 41% have no formal AI policy; trust in AI output was 92% where a policy exists and 49% where it does not; 59% say welcome and check-in should stay human-led [G2] (vendor survey).
- A messaging vendor advises starting AI in suggestion mode, where staff approve each draft, keeping billing and complaints with people, and judging AI by staff time freed [D30].

### 5.2 Low-risk, high-leverage uses in the first 90 days (analysis)

| Use | What it does | Guardrail |
|---|---|---|
| Enquiry reply drafts | Drafts a reply with the four elements that convert [C9], in the guest's language | A person edits and sends. Business-grade tool under a processor agreement. No IDs or card data pasted in |
| Translation and tone parity | Italian and English at the same quality on site, menus and messages; later a third language | A native speaker proofreads anything published |
| Review replies and review mining | Drafts replies; summarises themes each month by residence and venue | A person approves each reply; reviews are already public text |
| House book | One knowledge base of residence facts, hours, routes and suppliers that staff can query | A single owner; a correction routine; internal use only at first |
| Content repurposing | One shoot becomes captions, alt text, a newsletter and listing copy | No synthetic images of the property |
| Media library tagging | Tags photos by residence, season and subject; flags images that pre-date works | A person confirms usage rights |
| Reporting | Turns monthly exports into the one-page report; drafts meeting notes | Figures checked against the source system |
| Listing and markup audits | Compares name, address, counts and descriptions across OTAs; keeps structured data and llms.txt correct | A person makes the changes |
| Standards and training material | Drafts procedures and scenario scripts from the five-star standard in dossier 07 | The department head signs off |

Revenue-management automation exists in the vendor's range [B6]. It is a later decision and needs a year of clean data.

### 5.3 What not to automate at five-star level (analysis)

- The welcome, check-in, the restaurant and the bar: the touchpoints where guests most clearly prefer people [G1][G2].
- Complaints, billing questions, special occasions, anything that needs judgement [D30].
- More guest-facing automation. A vendor chatbot already answers on the site (2.2). Test it before anything else: give it checked facts and a clear hand-over to a person, restrict it, or switch it off. Add no second bot and no AI voice on the telephone; at this size the volume does not justify the risk.
- Replies sent without a person reading them, including review replies.
- Images or video of the property made or materially altered by AI and shown as real.
- Marketing sent to people who have not agreed to it.
- Identity documents. The Italian authority told the sector in April 2026 not to keep copies after the police registration, to delete them once the receipt arrives, and it strongly discouraged sending ID photos by WhatsApp; the background was a 2025 sale of ID scans stolen from about ten Italian hotels [G4][G5].

### 5.4 Governance

**Guest data (GDPR and Italian rules)**

- **Marketing by e-mail or SMS needs prior consent.** The exception: e-mail only, to an existing customer, for the firm's own similar services, if the customer was told and did not object [G3].
- **Separate consents** for marketing, profiling and passing data to third parties. No pre-ticked boxes. Consent must be provable; the authority suggests confirmation by e-mail [G3].
- **Legitimate interest.** A GDPR recital says direct marketing may count as a legitimate interest [G8]. For electronic messages the stricter Italian rule above governs, and for cookies the authority rules legitimate interest out [G6]. Analysis: treat consent as the base for every newsletter and every non-essential cookie; keep legitimate interest for service messages about a booked stay. Confirm with the company's privacy adviser.
- **Cookies.** The X that closes the banner must mean refusal; accept and refuse need equal weight; scrolling is not consent; no new prompt for at least six months after a refusal; choices must be recorded [G6].
- **Processors.** Each tool that handles guest data needs a written contract covering instructions, confidentiality, security, sub-processors, help with guests' rights, deletion or return at the end, and audits [G7]. Candidates here: the web and booking vendor, OpenTable, the system sending through SendGrid, Microsoft, any AI tool.
- **Minimise.** Collect what the stay needs. Dietary and health details are sensitive: keep them in the guest record, not in chats or prompts (analysis).

**EU AI Act**

- **Dates.** In force 1 August 2024. Prohibitions and AI literacy from 2 February 2025. General-purpose model duties from 2 August 2025. Transparency rules and general application from 2 August 2026. A 2026 amending regulation moved high-risk duties to December 2027 and August 2028. The Commission published guidelines on the transparency duties in July 2026 [G9][G14].
- **Article 50.** A system that talks to people must make clear that it is AI unless that is obvious, at the latest at the first interaction. Synthetic media must carry machine-readable marking. Whoever deploys a system must disclose deepfakes, and AI-written text on matters of public interest unless a person reviewed it and takes editorial responsibility [G10]. Law firms confirm these duties are in force and cite fines of up to EUR 15 million or 3% of turnover [G12][G13].
- **Article 4.** Firms that use AI must take measures so that staff who use it understand it well enough [G11]; law-firm notes say the 2026 amendment softened the wording towards measures that support AI literacy [G12][G13][G14].
- **Reading for a hotel (analysis).** Borgo Santo is a deployer. Drafting tools with a human check carry little duty. A public chatbot must announce itself; the vendor's one does so in its label and notice, on a reading of its code [A18]. An image of a residence that AI has altered so that it could pass for real needs a label. The brand answer is simpler than the legal one: no synthetic pictures of the place.

**Italian AI law (Law 132/2025, in force 10 October 2025)**

- Article 11 requires employers to inform workers in writing when AI affects hiring, task assignment, monitoring, evaluation or termination. The notice covers purpose, logic, data and controls. It goes to new hires before they start, at least 24 hours before a change for existing staff, with a copy to union representatives [G15].
- Reading (analysis): a drafting assistant does not obviously trigger this; AI-assisted rostering or performance scoring would. Check with the labour consultant before any such tool.

**A one-page staff AI policy (proposal)**

1. The approved tools, and who may use them.
2. Never paste: identity documents, card data, health or dietary data, full guest lists, contracts, staff records.
3. A person reads everything before it reaches a guest, a listing or the press.
4. Tell the guest when they are dealing with a machine. Today that is only the website chatbot, which says so. Nothing else reaches a guest without a person reading it.
5. No AI-made or AI-altered pictures of the property, people or food shown as real.
6. A simple register of uses: tool, purpose, data, owner.
7. Short training for everyone who uses the tools; repeat for new starters [G11].
8. Report mistakes the same day; correct what was published.
9. Owner: the digital specialist. Review every quarter. Signed off by the owners.

---

## 6. Communicating works and phased openings

### 6.1 What the good cases share (analysis from the cases below)

1. **Say it before the guest pays.** On the site, in the booking path and in the confirmation.
2. **Lead with what is open.** Name every venue and service that carries on.
3. **Date each phase** and finish before the peak.
4. **Frame it as a chapter in a longer story** and keep the vocabulary of restoration.
5. **Move, do not remove.** A displaced service gets a temporary home.
6. **Reveal in steps.** Each finished space is a small piece of news.
7. **Protect the guest physically.** Buffer rooms, limited hours, routes that avoid the site.
8. **Pay for honesty.** Affected rooms are out of sale or priced down, and the budget carries it.

Dossier 05 shows the same habit on benchmark sites: what is not yet open is labelled and dated, with an enquiry route, and never hidden [X5].

### 6.2 Cases

| Case | What they did | Lesson | Source |
|---|---|---|---|
| Belmond Splendido, Portofino | Announced a multi-year, multi-phase project in January 2023, described by the brand as "as much a restoration, as a rejuvenation"; new spaces shown at each summer reopening; full reopening in 2025 | A grand hotel can turn works into anticipation if each season brings something | [H1]; reopening year from [H14] (search summary) |
| The Dorchester, London | Stayed open; afternoon tea moved to another room; a rooftop pop-up; the release names the outlets that continue | Move, do not remove | [H2] |
| Four Seasons Mexico City, April 2025 | The release states the hotel is fully open, lists every outlet that stays available, and calls the project a next chapter | Lead with what is open | [H5] |
| Four Seasons Vail, May 2019 | Phased project timed to finish before the mid-December peak | Date the phases around demand | [H6] |
| Raffles Singapore | Three-phase restoration from February 2017, reopened August 2019. Open during the first two phases, closed from December 2017, with a progress microsite and a relocated gift shop | Stay open while it is honest to do so; close when it is not | [H3]; details in the second sentence from [H4] (search summary; page refused) |
| Monteverdi Tuscany | A hamlet restored over about 15 years; opened with 7 rooms in 2012; in August 2019 announced a further phase of 6 suites, a culinary academy and a spa, reaching 29 rooms | The closest precedent: a village that grows in announced phases | [H8] |
| Castelfalfi, Tuscany | Reopened in April 2022 under new ownership after a redesign of rooms, lobby and public spaces, with more than 40 new excursions; reports of a pop-up spa during works and further reveals into 2023 | A relaunch can lead with experiences while buildings follow | [H9]; pop-up spa from [H10] (search summary; page refused) |
| Gleneagles, Scotland, 2016 | Stayed open and unveiled a first phase | | [H7] (search summary; page now 404). Treat as UNVERIFIED |
| Opus Hotel, Vancouver, 2009 | Told the truth at booking; a letter from the general manager in each room; affected rooms out of order or discounted; calm factual wording | The operating playbook | [H11] |
| Hilton Hawaiian Village, 2026 (cautionary) | Guests reported no warning at booking or at digital check-in, with jackhammering on the floors above and below their room | Silence at booking is the failure | [H12] |

Operational notes from trade sources: disclose before booking even if it costs some bookings; keep the hotel open in stages if possible; add 10 to 20% to the timetable; budget displaced occupancy [C7]. Use pre-arrival messages, signage and briefed staff; take rooms out of sale in the PMS [C8]. Put renovation information on the website first [H13] (search summary; page refused).

### 6.3 A protocol for Borgo Santo (analysis)

- **One source of truth.** A dated works calendar by residence and public space: what, from when to when, working hours, which neighbouring residences are affected. This is the same data the "under construction" dashboard needs.
- **A page called something like "What is open now".** Open venues first, then the works calendar in plain words, then what is coming. Linked from the home page and the booking path. Updated on a fixed day each month, with the date shown. Keep the Italian word for closures out of its title and address: it is the village's name and already misleads search tools [X3].
- **The same paragraph everywhere.** Booking engine, confirmation, the pre-arrival message three days before, OTA information fields, Google update posts [D27], a card in the residence.
- **Allocation rules.** Residences beside active works are out of sale or sold with a stated reduction. Owners decide the rule and carry the cost [C7].
- **Quiet hours** for contractors, published.
- **Staff script.** Three sentences that everyone can say, and a named person for complaints.
- **A restoration journal.** Short entries with craftspeople, materials and before-and-after pictures. It becomes the content for newsletters, advisors and, later, the press.
- **Reveal sequence** for each finished space: past guests and neighbours first, then advisors, then press.
- **Neighbours.** Chiusure has roughly a hundred residents, and press in 2024 reported unease among them about the project [X4]. A notice channel for the village is part of works communication.
- **Reviews.** Answer every review that mentions works with the facts and what was done for that guest.
- **Delays.** Booked guests and partners first, every channel the same day, one spokesperson [D23].
- **Claims.** No star rating, and no date that the owners have not approved [X7].

---

## 7. Conclusions for the one-pager

### 7.1 Candidate 30/60/90 structure

**Days 1 to 30: listen, get the keys, make it true**

| Outcome | Evidence that it is done |
|---|---|
| 1. Keys and ownership | An access register: registrar and DNS, Microsoft 365, GA4 property, both tag containers, Search Console, Business Profiles, Meta business assets, OTA extranets, OpenTable, the vendor's back office. Each has a company-owned administrator and two-step login |
| 2. Listening and baseline | A conversation with every department and with the owners; two weeks of enquiry logging; the five baselines of 7.2 on one page next to their benchmarks |
| 3. Legal and factual hygiene shipped | Privacy notice live; consent tested and corrected; CIN in footer and booking engine; one address and one residence count everywhere; the vendor chatbot tested, then corrected, restricted or switched off; domain mailbox for the bar; llms.txt and snippets corrected (table 2.5; legal items detailed in dossier 07) |
| 4. Works truth agreed | A dated works calendar signed off by the owners; one standard paragraph in confirmations and pre-arrival messages |

**Days 31 to 60: foundations and visible wins**

| Outcome | Evidence that it is done |
|---|---|
| 1. Guest data switched on | Consent-based sign-up on the site, in the booking path, at check-in and in the restaurants; one guest list; three automated messages live (pre-arrival, second-morning check-in, thank-you with review request), using contracted modules first |
| 2. Enquiries answered like a five-star house | One shared inbox and one WhatsApp Business number; reply templates with the four elements; AI drafts, a person sends; median first-response time and enquiry-to-booking rate reported weekly |
| 3. Found and consistent | Google listings of the hotel, the Osteria, the Bottega and the bar claimed and aligned on hours, phones and addresses; reviews answered within 48 hours; OTA content corrected; free booking links confirmed live; the "what is open now" page published |
| 4. Assets and rules | A tagged media library with rights and dates; a shot list and photographer brief timed to finished spaces; the house book started; staff AI policy signed and a first training session held |

**Days 61 to 90: roadmap and decisions**

| Outcome | Evidence that it is done |
|---|---|
| 1. Stack decision paper | Options and three-year cost for PMS, CRS, CRM, restaurants, experiences and shop; the vendor contract reviewed; a recommendation to keep, renegotiate or tender, with a migration window |
| 2. Brand and website brief sequenced to the phases | What launches when; the new home page tested against baseline numbers; restoration journal running |
| 3. Trade and press groundwork | Advisor fact sheet, commission policy and booking log; press kit skeleton; a phase-reveal calendar with lead times counted back |
| 4. First monthly report and a 12-month roadmap with budget | One page to every department head; the owners' decisions of 7.3 taken or dated |

### 7.2 The five metrics to baseline in week one

| # | Metric | Definition | Where the number comes from | Benchmark to show beside it |
|---|---|---|---|---|
| 1 | Channel mix and net revenue by channel | Share of room nights and room revenue over the last 12 months by channel (website, phone and e-mail, each OTA, advisors), and average rate after commission, programme uplift and payment fees | PMS or CRS reports; OTA extranets | Italy: OTAs 21.1% of nights. Direct share 59.1% under 20 rooms, 64.8% rural, 45.9% five-star [D2][D3] |
| 2 | Web funnel | Sessions, rate searches, checkout starts and bookings per month, by device and language; Search Console clicks for brand and place names; Business Profile views, calls and direction requests | GA4 property G-J0RG05Q95E and the vendor's booking-engine report [A17][B3]; Search Console; Business Profile | Desktop 63% of bookings in one index [D11]; conversion claims of 1.5 to 3.5% are weak [D10] |
| 3 | Enquiry handling | Enquiries per week by channel; median first-response time; share of replies with all four elements; enquiry-to-booking rate | Two weeks of logging from the shared inbox, the phone and Instagram messages | 46% booking rate for replies in 15 to 60 minutes; 58% against 4% for complete replies [C9] |
| 4 | Contactable guests | Unique past guests; share with a valid e-mail; share with recorded marketing consent; list size | PMS, booking engine, OpenTable | 34% of EMEA records hold a valid e-mail [D13]; small lists open at 42.92% [D12] |
| 5 | Reputation | Score, review count, last-90-day volume, reply rate and reply time on Google, Booking.com, Tripadvisor and OpenTable, for the hotel and each restaurant | The platforms themselves | Starting points in dossier 03: Booking.com 9.7 from 69 reviews, three to five reviews on the hotel's Google profile, the Osteria at 4.5 from 95 on Google [X3]; Trip.com 9.6 from 8 [A14] |

Runner-up if a sixth is wanted: spend per stay outside the room (restaurants, experiences, oil and wine).

### 7.3 Decisions the owners must take within the 90 days

1. **The public works calendar.** What can be said, with which dates, and the rule for residences beside works (out of sale or reduced), with the lost nights in the budget [C7].
2. **What "five-star" means in public.** The albergo diffuso cannot carry stars [X7]. Agree the claims policy and the private benchmarks to aim for.
3. **Brand architecture.** How Borgo Santo, Amant, the Osteria, the Bottega, the future hotel, villas and restaurants relate; one master brand or several; domain plan; how to live with the near-namesake [X4].
4. **System of record and vendor strategy.** Keep, renegotiate or replace the current vendor; on which terms for data and tag ownership; which PMS; when to migrate.
5. **Account and data ownership.** Every account in company-owned administrator logins; who holds them.
6. **Year-one budget and people.** Photography and film, press, paid media (apparently paused), tools; an hour a week from one person in each department.
7. **Distribution policy.** OTA programmes, parity and direct benefits, advisor commission.
8. **Commerce.** Whether to sell oil and wine online, in which markets, through which entity.
9. **Policies to sign.** Privacy notice and consent wording, the staff AI policy, the works disclosure rule.

### 7.4 What not to do in the first 90 days

1. No website relaunch and no rebrand before the phases and the brand architecture are fixed. The work-sample home page is a proposal to test, and should be presented as one.
2. No PMS or CRS switch.
3. No new tool before the contracted modules are known.
4. No new guest-facing automation: no second chatbot, no AI voice, no unsupervised automatic replies. The vendor chatbot already on the site is tested in month one (7.1).
5. No paid campaigns or press push for spaces that are still building sites.
6. No flagship photo or film shoot of spaces that will change.
7. No wine shipping abroad before the excise route exists.
8. No newsletter to past guests without a consent record or a documented exception; no bought lists.
9. No AI-made images of the property.
10. No consortium or award applications. Collect references first [X7].
11. No star claims and no dates the owners have not approved.

### 7.5 Rough 90-day cost envelope (estimate from the list prices above)

| Item | Order of magnitude | Basis |
|---|---|---|
| Tools | Under EUR 300 a month: WhatsApp Business app free; media library free to USD 125; Notion optional at EUR 9.50 to 19.50 a seat; reporting on free tools; e-mail through contracted modules | [E11][E15][E16] |
| Photography | About EUR 6,900 for three days at reference rates, before assistant, retouching and wider rights; schedule only for finished spaces | [D20] |
| Film | About EUR 11,600 for a short film at reference rates; hold until a phase is ready | [D21] |
| Privacy and labour advice | A few hours each; cost UNVERIFIED | |
| Stack changes | None in the 90 days; the decision paper prices them | section 3 |

### 7.6 Fit with dossier 07

Dossier 07 proposes: days 1 to 30 comply and tell the truth; days 31 to 60 answer like a five-star house; days 61 to 90 make arrival and the trade easy, and measure [X7]. The structure above is compatible. It adds four things 07 does not cover: account ownership, owned measurement and consent, guest-data capture, and the stack and brand decisions. It moves "measure" to week one so that day-90 results have a starting point. On one page the two merge under the three headings of 7.1.

---

## 8. Implications for the three deliverables

**Home page and brand note**

- Give the page what the current one lacks: a booking entry, a contact choice (telephone, e-mail, WhatsApp), a consent-based sign-up, a "what is open now" line, and a footer with company data and the CIN.
- Make no star claim and show no synthetic image; say so in the brand note.
- Write titles and snippets about the place (Chiusure, the abbey, the Crete Senesi); drop the price-led template.
- Keep the demo free of trackers, or give it a correct consent banner; the note can say why.
- Keep it light: the present home video weighs 43 MB [X1].
- Say in the note that a real launch waits for the phase calendar and the brand architecture.

**Property dashboard**

- If the scenario is "under construction" (the choice dossier 06 recommends [X6]): for each property carry works dates and hours, residences affected, out-of-sale nights and their value [C7], communication status (works page, OTA notice, pre-arrival wording), date ready to photograph (within 30 days of completion [C6]), and the press count-back [D23].
- If the scenario is "operating": the five baselines of 7.2 by residence or venue, with listing consistency and CIN status as yes/no fields.
- Either way the dashboard is the source of truth for the works page.

**The next 90 days**

- Use the three headings of 7.1 with three or four outcomes each; the five baselines as a side column; owner decisions and the not-to-do list as two short boxes.
- Open with the one-line diagnosis of 1.2 and two or three findings that only an outside-in audit could produce (paused advertising tags, a GA4 property not visibly owned, an AI chatbot whose data notice points to an empty privacy page).
- State assumptions plainly: start date, season, what the vendor contract includes.

---

## 9. Open questions (only Borgo Santo or the candidate can answer)

1. When does the role start, and is the property open all winter?
2. Which works are under way, on which residences, with what dates and hours? What may be said publicly?
3. Which Blastness modules are contracted, on what terms, until when? (Full list in 2.4.)
4. Is there a PMS? Which one, and where do guest records live today?
5. Who administers the GA4 property, the tag containers, the Business Profiles, the Meta assets, the registrar account and Microsoft 365?
6. Were paid search campaigns run and stopped? With what result?
7. What is the real channel mix, and what do the OTAs cost after programmes and discounts?
8. How many enquiries arrive each week, through which channels, and who answers them? Who set up the website chatbot, and does anyone read its conversations?
9. How many past guests are on record, with which consents?
10. Who sells the Amant oil and wine (which company), in what volumes, and is there a wish to ship abroad?
11. Is there a privacy adviser or data-protection officer, and a labour consultant?
12. What budget exists for photography, film, press and tools in year one, and who on site can give time?
13. What do the owners mean by five-star level, and by when (see dossier 07)?
14. The candidate's own choices: how far to present AI as a personal working method, and how much of the plan to state as assumption.

---

## 10. What remains unverified

- Live behaviour of the consent banner and tags; whether the privacy page is filled by a script; whether the CIN appears inside the booking engine.
- Ownership of the GA4 property and containers; the vendor contract; the PMS and channel manager.
- The system sending through SendGrid.
- Booking.com's commission for Italy. Review scores and social audience sizes were not checked by me; the figures quoted come from dossier 03.
- What the website chatbot answers, which facts it uses and who reads its conversations (no message was sent).
- The metasearch share of direct bookings; a conversion benchmark specific to luxury properties.
- Photography and film rates of hotel specialists in Tuscany.
- Prices for SiteMinder, SynXis, Vertical Booking, TrustYou, Customer Alliance, FareHarbor, WooCommerce and general e-mail tools.
- United States rules on direct shipping by state; Switzerland; the current US tariff (two reports differ).
- Details marked "search summary" in section 6.2 (Raffles phasing, Castelfalfi pop-up spa, Gleneagles).
- Condé Nast Traveler Hot List submission rules; trade-show dates.

---

## Sources

All addresses were opened or checked on 14 December 2026 unless marked otherwise.

**A. Borgo Santo: own checks**

- [A1] Home pages: https://www.borgosanto.com and https://www.borgosanto.com/en/index (https://www.borgosanto.com/en/ returned 404)
- [A2] https://www.borgosanto.com/sitemap.xml ; https://www.borgosanto.com/robots.txt ; https://www.borgosanto.com/llms.txt
- [A3] https://www.borgosanto.com/it/privacy ; https://www.borgosanto.com/en/privacy
- [A4] https://www.borgosanto.com/it/dove-mangiare-vicino-siena-toscana/osteria-il-pozzo (links to an OpenTable widget, restaurant reference 325377)
- [A5] https://www.borgosanto.com/it/dove-mangiare-vicino-siena-toscana/la-bottega-di-licia ; https://www.borgosanto.com/it/resort-con-bar-vicino-siena
- [A6] https://www.borgosanto.com/it/vendita-olio-vino-toscana ; https://www.borgosanto.com/it/albergo-diffuso-vicino-siena-toscana/boutique
- [A7] https://www.borgosanto.com/it/esperienze-vicino-siena-toscana
- [A8] https://www.borgosanto.com/it/offerte-resort-vicino-siena
- [A9] https://www.borgosanto.com/it/contatti ; https://www.borgosanto.com/it/dati-societari
- [A10] https://www.borgosanto.com/it/appartamenti-per-soggiorno-vicino-siena ; https://www.borgosanto.com/it/appartamenti-per-soggiorno-vicino-siena/beatrice
- [A11] Blastness Consent Manager scripts loaded by the site: https://bcm-public.blastness.com/init.js?v=2&l=ita and the site-specific configuration served from https://bcm-public.blastness.com/ (project 1700)
- [A12] Booking engine: https://www.blastnessbooking.com/reservations/index.html?lingua_int=ita&id_albergo=25442&dc=2972&id_stile=19345 (HTTP 403, Cloudflare challenge)
- [A13] Public DNS records for borgosanto.com (name servers, mail exchanger, SPF, DMARC, DKIM selectors, address record), domain registry record (registrar and dates only) and the RIPE registry entry for 85.10.154.12, queried with standard command-line tools; no web address
- [A14] Trip.com listing: https://ae.trip.com/hotels/asciano-hotel-detail-108597073/albergo-diffuso-borgo-santo
- [A15] Booking.com listing: https://www.booking.com/hotel/it/albergo-diffuso-borgo-santo-asciano.html (empty response to direct requests; address and breakfast score from a search summary)
- [A16] Other listings, search summaries only: https://www.sembo.co.uk/places/chiusure-asciano-italy/hotels/10910698/albergo-diffuso-borgo-santo ; https://www.bookabach.co.nz/pdp/lo/96934275 ; https://www.expedia.com.sg/h13451695.Hotel-Information
- [A17] Public Google Tag Manager container files: https://www.googletagmanager.com/gtm.js?id=GTM-NJDHKSWF ; https://www.googletagmanager.com/gtm.js?id=GTM-M5VJ9WC
- [A18] Vendor widget loader for the booking button and the chatbot, requested with the home page's public parameters: https://dbt.blastness.info/dbt/init.js

**B. Blastness**

- [B1] https://www.blastness.com/
- [B2] https://www.blastness.com/en/blastness-suite-platform
- [B3] HotelTechReport profile: https://hoteltechreport.com/marketing/hotel-booking-engine/blastness-booking-engine
- [B4] Capterra profile (search summary): https://www.capterra.com/p/10017563/Booking-Engine/
- [B5] Blastness brochure, 2020, PDF (text extracted by script): https://media.blastness.info/345/documents/Blastness_big_brochure_2020_ITA.pdf
- [B6] Mews marketplace listing: https://www.mews.com/en/products/marketplace/blastness-rms

**C. First 90 days, sequencing, reply quality**

- [C1] IMD, "Hit the ground running" (2014): https://www.imd.org/research-knowledge/articles/hit-the-ground-running-transitioning-to-new-leadership-roles/
- [C2] Harvard Business School Working Knowledge (search summary): https://www.library.hbs.edu/working-knowledge/a-fast-start-on-your-new-job
- [C3] IMD, seven traps (2016): https://imd.org/research-knowledge/organizational-behavior/articles/the-seven-biggest-traps-in-the-first-90-days-and-how-to-avoid-them
- [C4] Yes& agency: https://yesandagency.com/30-60-90-day-marketing-plan/
- [C5] CMSWire (2023): https://www.cmswire.com/digital-marketing/what-you-should-do-in-your-first-3-months-as-chief-marketing-officer/
- [C6] HSMAI: https://global.hsmai.org/insight/digital-marketing-timeline-for-a-new-hotel-opening/
- [C7] LODGING (2023): https://lodgingmagazine.com/renovating-the-right-way-ensuring-projects-succeed-while-protecting-the-guest-experience/
- [C8] Mews (2026): https://mews.com/en/blog/renovating-a-hotel
- [C9] Hospitality Net, contributed analysis of hotel e-mail replies (vendor data): https://www.hospitalitynet.org/opinion/4135156/the-fastest-reply-isnt-the-one-that-wins-the-booking

**D. Distribution and marketing benchmarks**

- [D1] Hospitality Net on the European hotel distribution study 2026: https://www.hospitalitynet.org/opinion/4135022/hotel-distribution-in-2026-the-otas-still-sell-your-rooms
- [D2] Hosteltur, direct share by segment: https://www.hosteltur.com/179424_los-hoteles-independientes-asociados-superan-en-125-puntos-la-venta-directa-de-las-cadenas.html
- [D3] Hosteltur, OTA share by country: https://www.hosteltur.com/179496_los-hoteles-de-hungria-espana-y-dinamarca-los-mas-dependientes-de-las-ota.html
- [D4] Cloudbeds 2026 report: https://www.cloudbeds.com/articles/2026-hotels-report-reveal/
- [D5] Smoobu guide: https://www.smoobu.com/it/guides/booking-com/commissioni-booking-com/
- [D6] Hostfully (November 2026): https://www.hostfully.com/blog/booking-com-host-fees/
- [D7] PYMNTS (April 2026): https://www.pymnts.com/cpi-posts/italy-opens-antitrust-probe-into-booking-com-over-hotel-ranking-practices/
- [D8] Google, free booking links: https://support.google.com/hotelprices/answer/10472393?hl=en
- [D9] Google, hotel announcements: https://support.google.com/hotelprices/announcements/9652284
- [D10] RoomStay blog: https://www.roomstay.io/blog/optimising-hotel-average-conversion-rate
- [D11] Hospitality Net on a 2025 marketing performance index: https://www.hospitalitynet.org/opinion/4129162/hotels-must-rethink-their-marketing-mix-leading-industry-consultants-interrogate-cendyn-performance-index
- [D12] Revinate 2026 benchmark, EMEA e-mail: https://www.revinate.com/hospitality-report/email-channel-emea/
- [D13] Hospitality Net on the Revinate 2025 benchmark: https://www.hospitalitynet.org/opinion/4126623.html
- [D14] Hospitality Net, Virtuoso portfolio (2025): https://www.hospitalitynet.org/news/4126847/virtuosos-growing-hotels-and-resorts-portfolio-features-exclusive-properties-in-demand-villas-and-vip-amenities
- [D15] Travel Market Report (2026): https://www.travelmarketreport.com/hotels-resorts/articles/what-consortia-hotel-programs-do-for-travel-advisors
- [D16] Hospitality Net, advisor fees: https://www.hospitalitynet.org/opinion/4134153/she-charges-350-to-plan-the-trip-your-front-desk-decides-if-it-was-worth-it
- [D17] TravelAge West (search summary): https://www.travelagewest.com/Industry-Insight/Business-Features/amex-ends-advisor-access-travel-perks
- [D18] Socialinsider, hotels benchmark: https://www.socialinsider.io/industry-benchmarks/global/hotels
- [D19] Rival IQ 2025: https://rivaliq.com/blog/social-media-industry-benchmark-report/
- [D20] Bolzano Chamber of Commerce, photography prices 2024, PDF (text extracted by script): https://www.camcom.bz.it/sites/default/files/uploaded_files/Regolazione_mercato/fotografie_2024_it.pdf
- [D21] Bolzano Chamber of Commerce, film prices 2024, PDF (text extracted by script): https://www.camcom.bz.it/sites/default/files/uploaded_files/Regolazione_mercato/film_2024_it.pdf
- [D22] Cronoshare (search summary): https://www.cronoshare.it/quanto-costa/prezzo-fotografo
- [D23] 5WPR (2026): https://www.5wpr.com/new/hotel-opening-pr-strategy/
- [D24] Hospitality Net (2009): https://www.hospitalitynet.org/opinion/4043703/top-ten-must-dos-for-a-successful-luxury-hotel-opening-and-product-launch-in-the-digital-age
- [D25] 4Hoteliers (2013): https://www.4hoteliers.com/features/article/8004
- [D26] Google Business Profile help for hotels: https://support.google.com/business/answer/9177958?hl=en
- [D27] Google, hotel Business Profile playbook 2026, PDF (partly legible): https://services.google.com/fh/files/helpcenter/hotels_gbp_best_practices_playbook_2026.pdf
- [D28] Search Engine Land (HTTP 403; search summary): https://searchengineland.com/google-posts-open-to-hotels-for-update-notices-but-not-promotions-377232
- [D29] Hospitality Net, RoomRaccoon summer 2025 report: https://www.hospitalitynet.org/news/4129155/europes-independent-hotels-see-earlier-bookings-longer-stays-and-rising-add-on-revenue-despite-pricing-pressures
- [D30] Hospitality Net, guest communication guide by a messaging vendor (updated October 2026): https://www.hospitalitynet.org/news/4135602/the-complete-guide-to-hotel-guest-communication
- [D31] Hospitality Net coverage of the Condé Nast Traveler Hot List (search summary): https://www.hospitalitynet.org/news/4082274/conde-nast-traveler-unveils-2017-hot-list-awards ; https://www.hospitalitynet.org/opinion/4104315.html

**E. Stack and prices**

- [E1] https://www.mews.com/en/pricing
- [E2] https://apaleo.com/pricing
- [E3] https://www.slope.it/prezzi/
- [E4] Roommaster, estimate of a competitor's prices: https://www.roommaster.com/blog/mews-pricing
- [E5] https://www.bokun.io/pricing
- [E6] https://go.regiondo.com/pricing
- [E7] OpenTable prices (search summaries; plan pages timed out): https://www.capterra.com/p/17313/OpenTable-for-Restaurants/pricing/ ; https://restaurant.opentable.nl/plans/
- [E8] https://www.theforkmanager.com/it-it/prezzi
- [E9] HotelTechReport comparison (search summary): https://hoteltechreport.com/compare/revinate-marketing-vs-bookboost-crm
- [E10] Visito, guest messaging tools (a vendor's comparison, updated November 2026): https://www.visitoai.com/en/blog/best-guest-messaging-solutions-and-software
- [E11] Meta, WhatsApp Business Platform pricing: https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing
- [E12] Software Advice, ReviewPro profile (search summary): https://www.softwareadvice.com/reputation-management/reviewpro-hotel-reputation-management-profile/
- [E13] https://www.shopify.com/it/pricing
- [E14] Promarketer (search summary): https://www.promarketer.it/tool/e-commerce/shopify-costi/
- [E15] Rework, media-library tools (updated December 2026): https://resources.rework.com/tools/design-creative/best-digital-asset-management-software-2026
- [E16] https://www.notion.com/pricing
- [E17] https://workspace.google.com/pricing
- [E18] Google, consent mode: https://support.google.com/google-ads/answer/13695607?hl=en
- [E19] Capterra, SevenRooms pricing (search summary): https://www.capterra.com/p/165480/SevenRooms/pricing/

**F. Wine shipping**

- [F1] Your Europe, paying excise duties: https://europa.eu/youreurope/business/taxation/excise-duties-eu/paying-excise-duties/index_en.htm
- [F2] Il Sole 24 Ore NT+ Fisco (2021): https://ntplusfisco.ilsole24ore.com/art/e-commerce-vino-ingresso-nell-oss-senza-effetti-accise-AERWtSi
- [F3] Eurofiscalis, excise in Germany (commercial source): https://www.eurofiscalis.com/it/accise-germania/
- [F4] Vinetur (November 2026): https://www.vinetur.com/it/20261106110510/european-wine-groups-press-brussels-for-a-single-excise-portal-for-cross-border-sales.html
- [F5] GOV.UK: https://www.gov.uk/guidance/vat-and-overseas-goods-sold-directly-to-customers-in-the-uk
- [F6] Vinetur (September 2026): https://www.vinetur.com/en/amp/20260904106635/us-confirms-15-tariff-on-italian-wine-imports.html
- [F7] Vinetur (July 2026; search summary): https://www.vinetur.com/en/amp/20260728104959/new-us-tariffs-leave-european-wine-duties-unchanged-at-10.html
- [F8] Vinetur (June 2026; search summary): https://www.vinetur.com/en/20260630103539/fieramente-opens-a-us-wine-hub-for-italian-producers.html
- [F9] US Customs and Border Protection: https://www.cbp.gov/trade/basic-import-export/internet-purchases
- [F10] UPS tariff page (search summary; access denied on re-check): https://www.ups.com/ng/en/shipping/international-shipping/tariffs

**G. Law and AI**

- [G1] Hospitality Net, guest survey (2026): https://www.hospitalitynet.org/news/4134791/89-of-guests-want-ai-working-behind-the-scenes-not-running-the-front-desk-mews-finds
- [G2] Hospitality Net, hotelier survey (2026): https://www.hospitalitynet.org/news/4132496/most-hoteliers-use-ai-daily-but-guest-experience-still-needs-a-human-touch
- [G3] Italian data-protection authority, marketing guidelines of 4 July 2013: https://www.garanteprivacy.it/garante/document?ID=2542348
- [G4] Cybersecurity360 on the authority's note of 29 April 2026: https://www.cybersecurity360.it/legal/foto-dei-documenti-su-whatsapp-e-archivi-insicuri-il-garante-privacy-bacchetta-hotel-e-bb/
- [G5] The note itself, document 10244289 (address from search results; not opened): https://garanteprivacy.it/garante/doc.jsp?ID=10244289
- [G6] Italian data-protection authority, cookie guidelines of 10 June 2021: https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/9677876
- [G7] GDPR Article 28: https://gdpr-info.eu/art-28-gdpr/
- [G8] GDPR recital 47: https://gdpr-info.eu/recitals/no-47/
- [G9] European Commission, AI Act page: https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai
- [G10] AI Act Article 50: https://artificialintelligenceact.eu/article/50/
- [G11] AI Act Article 4: https://artificialintelligenceact.eu/article/4/
- [G12] Goodwin (August 2026): https://www.goodwinlaw.com/en/insights/publications/2026/08/alerts-technology-dpc-eu-ai-act-transparency-obligations-now-in-force
- [G13] Morgan Lewis (August 2026): https://www.morganlewis.com/ru/blogs/sourcingatmorganlewis/2026/08/eu-ai-acts-transparency-rules-what-went-into-effect-on-2-august
- [G14] Mayer Brown (July 2026): https://www.mayerbrown.com/en/insights/publications/2026/07/eu-ai-act-news-digital-omnibus-on-ai-new-guidance-on-risk-classification-gpai-and-transparency-obligations
- [G15] Informazione Fiscale on Law 132/2025 (October 2025): https://www.informazionefiscale.it/Obbligo-informativa-uso-IA-intelligenza-artificiale-datori-di-lavoro
- [G16] TeamSystem on the CIN (January 2025): https://www.teamsystem.com/magazine/horeca/codice-identificativo-nazionale-regole
- [G17] Il Sole 24 Ore NT+ Diritto on the European Accessibility Act (2024): https://ntplusdiritto.ilsole24ore.com/art/eaa-quali-sono-nuovi-requisiti-l-accessibilita-digitale-facciamo-punto-AF5BO7WC

**H. Works and phased openings**

- [H1] Belmond media hub (2023): https://mediahub.belmond.com/splendido-a-belmond-hotel-portofino-announces-multi-phase-renovation-a-new-era-for-the-grande-dame-of-liguria
- [H2] Hospitality Net, The Dorchester (2022): https://www.hospitalitynet.org/announcement/41008233/the-dorchester-to-complete-first-stage-of-renovation-in-september-2022.html
- [H3] Hospitality Net, Raffles Singapore reopening (2019): https://www.hospitalitynet.org/announcement/41003382/the-return-of-a-legend-raffles-hotel-singapore-officially-reopens
- [H4] Business Traveller (HTTP 403; search summary): https://www.businesstraveller.com/business-travel/2017/10/24/heres-know-raffles-singapores-renovation/
- [H5] Four Seasons press room, Mexico City (2025): https://press.fourseasons.com/mexico/hotel-news/2025/renovation-project
- [H6] Hospitality Net, Four Seasons Vail (2019): https://www.hospitalitynet.org/announcement/41002852/four-seasons-resort-and-residences-vail-commences-phased-resort-enhancement-project
- [H7] The Caterer (now 404; search summary): https://www.thecaterer.com/news/hotel/first-phase-of-new-look-gleneagles-unveiled
- [H8] Hospitality Net, Monteverdi Tuscany (2019): https://www.hospitalitynet.org/announcement/41003483/monteverdi-tuscany-unveils-latest-phase-of-renovation
- [H9] Hospitality Net, Castelfalfi (2022): https://www.hospitalitynet.org/announcement/41008313/castelfalfi-reopens-for-the-summer-season-with-a-new-contemporary-aesthetic
- [H10] Luxury Travel Advisor (HTTP 403; search summary): https://www.luxurytraveladvisor.com/hotels/toscana-resort-castelfalfi-reopens-after-renovation
- [H11] Hospitality Net, Opus Hotel case (2009): https://www.hospitalitynet.org/opinion/4041463.html
- [H12] Beat of Hawaii (2026): https://beatofhawaii.com/you-booked-a-7k-hawaii-resort-and-got-a-construction-zone/
- [H13] CoStar (HTTP 403; search summary): https://www.costar.com/article/1016995140/tip-off-guests-to-renovations-before-check-in
- [H14] LVMH news on the Splendido reopening (search summary): https://www.lvmh.com/en/news-lvmh/belmond-fetes-reopening-of-splendido-in-portofino-reimagined-by-martin-brudnizki

**X. Sibling dossiers in this folder and sources taken from them**

- [X1] 01-current-site-content.md (site inventory)
- [X2] 02-current-site-tech-seo.md (technical, SEO, tag and consent audit; lab tests)
- [X3] 03-presence-reputation.md (OTA listings, reviews, social, press)
- [X4] 04-project-and-place.md (operator, place, competitors)
- [X5] 05-benchmarks.md (benchmark sites)
- [X6] 06-dashboard-domain.md (dashboard groundwork)
- [X7] 07-five-star-standards.md (Tuscan tourism law, CIN, five-star benchmarks, enquiry standard)
- [X7a] Virtuoso programme one-sheet, as cited in dossier 07: https://preferrednet.net/media/mgcnzq5j/hotels-resorts-program-one_sheet_updatedjuly25.pdf
- [X7b] Serandipians programme flyer (2021), as cited in dossier 07: https://preferrednet.net/media/1299026/2021-phr-serandipians-program-flyer.pdf
