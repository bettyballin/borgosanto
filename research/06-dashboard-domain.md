# 06 · Domain groundwork for the property-portfolio dashboard

Research strand 06. Data as of Monday 14 December 2026. Working material, not for publication.

## Executive summary (10 lines)

1. Build the dashboard for the **under-construction** situation, framed as "from building site to first sellable night"; runner-up is **already operating**; **under acquisition** comes third.
2. Reason: the brief itself stresses works under way on several properties to reach five-star level, and construction is where the money, the dates and the weekly decisions sit; the commercial-readiness layer (photography, booking-engine loading, first sellable date) is the part only a digital and technology profile would think to add.
3. The spine is one gate chain per building: fine lavori, collaudo, agibilità (filed within 15 days), SCIA at the SUAP (within 15 days) and CIN, FF&E and OS&E, snagging, photography, content and rates loaded, on sale, first arrival [T24][LR61][CIN].
4. Chiusure lies inside a 964.77-hectare landscape-protection decree of 23 May 1972, so exterior works need a landscape authorisation: about 105 days by statute in the ordinary procedure, 60 in the simplified one; a listed building adds a Soprintendenza authorisation with a 120-day term [PIT][C146][DPR31][C22]. Real lead times are UNVERIFIED.
5. Tuscan tourism law changed in 2024-2026: albergo diffuso units must be within 200 m on foot of the reception, must have "turistico-ricettiva" use class from 1 July 2026, and alberghi diffusi are not among the star-classified categories; advertising a classification higher than the one held is fined €600-3,600 [LR61].
6. The implementing regulation requires an accessibility section on the property's website with the link clearly highlighted on the home page, and national law requires the CIN in every listing: two hard inputs for the home page and for the 90-day plan [REG47][CIN].
7. Cost benchmarks for the made-up data: Horwath HTL puts the average Italian hotel renovation at about €1,300/m² (projects 2015-2019, turn-key with FF&E, VAT excluded) and says luxury renovation in a top destination can cost more than new build; a 66-room five-star resort near Arezzo is reported at about €30m [HORWATH][NAZ-LORO]. The fictional portfolio uses €3,000-5,000/m² as a flagged assumption.
8. Earned-value indices (SPI = EV/PV, CPI = EV/AC) give an objective status with conventional thresholds (green from 0.95, red below 0.90), but SPI ignores the critical path, so the dashboard pairs it with slip in days on the first sellable date [W-EVM][FEMA][INFOR].
9. Design follows Stephen Few (one screen, context for every number, bullet graphs and sparklines, colour only for exceptions) and owner's-representative reporting, whose section on instructions needed from the client becomes the top-left widget "needs a decision this week" [FEW-DC][FEW-CP][DB-REPORT].
10. Proposed fictional dataset: ten buildings in the invented hill town of Montelarco, €14.4m budget, 25 keys, four planted problems. Limit: the shared web-search budget ran out during research, so several practitioner ranges are marked UNVERIFIED (list in section 11).

---

## 0. How to read this dossier

- **Sourced facts** carry a tag in square brackets, for example [LR61]; every tag resolves to a URL in the Sources list at the end.
- **PROPOSAL** marks my own design judgment: audiences, decisions, questions, widgets, and the thresholds chosen for the made-up data. These are not facts about Borgo Santo.
- **UNVERIFIED** marks practitioner knowledge that I could not check against a page in this session. Do not present these as facts in an interview without checking.
- Laws are read from the Tuscan Region's Raccolta Normativa (primary coordinated text) and from article pages on Brocardi and Normattiva. This is orientation for a dashboard, not legal advice.
- Nothing here comes from Borgo Santo's internal data. The only facts about the real property come from its public website and one newspaper article.

## 1. The setting the dashboard has to be believable in

| Fact | Detail | Source |
|---|---|---|
| Inventory shown on the public site | Home copy says "10 residenze"; the menu and the list page show 12 named residences. Sizes 30 to 120 m² (80, 72, 70, 70, 30, 120, 47, 95, 42, 40, 40, 80: total about 786 m²). Maximum guests per residence 2 to 5, sum 33. | [BS-HOME][BS-RES] |
| Outlets | Two restaurants (Osteria Il Pozzo, La Bottega di Licia), a bar, a pool, a boutique, a shopping section. | [BS-HOME] |
| Scale of the hamlet | Chiusure: about 30 houses, 101 residents at the 2021 census, per La Nazione, 6 August 2024, which also reports investors buying and restoring houses there. The link between that report and Borgo Santo was not verified in this strand. | [NAZ-CHI] |
| Landscape protection | D.M. 23/05/1972 (G.U. 14/1973), "Zona circostante l'abbazia di Monte Oliveto", 964.77 ha in the comune of Asciano, regional code 9052051. The decree text names the walled centre of Chiusure; the regional sheet notes exceptional panoramic views from Chiusure. | [PIT] |
| Seismic class | Asciano is zone 3 under regional resolution 421 of 26 May 2014. | [SISMA] |
| Public rate signal | An OTA listing describes 10 air-conditioned units and showed a price from about USD 302 per night for June 2026. Search-snippet level only. | [EXP] |

What follows for any of the three dashboards (PROPOSAL):

- The portfolio is many small buildings, not one large site. The natural unit is the **building** ("property"), and inside it the **key** (a sellable room, suite or residence) or the **outlet** (restaurant, bar, spa).
- Geography is a data field, not decoration: the law measures walking distance from the reception (200 m, see 3.8 and 4.8).
- Every exterior change is a permit with a clock, because the hamlet lies within the area of the 1972 decree, whose text names its walled centre [PIT][C146]. The exact perimeter should still be checked parcel by parcel on the regional map.
- With a maximum of 33 guests by the website's own figures, the albergo diffuso is below the 40-bed line above which the regional regulation requires at least one accessible unit; growth will cross it [BS-RES][REG47 Annex J, item 1.15]. The capacity declared to the SUAP is not public here.

---

## 2. Situation A: under acquisition

### 2.1 Who looks, and when (PROPOSAL)

| Audience | Meeting | Rhythm | What they need from the screen |
|---|---|---|---|
| Owner and investment committee (proprietà, CFO or asset manager) | Pipeline review | Monthly, 45 to 60 min, plus an ad hoc go or no-go when a deal reaches a gate | Capital committed against budget, deals by stage, what expires, what is blocked |
| Acquisition lead with notaio, lawyer and surveyor (geometra or architect) | Deal call | Weekly, 30 min | Open due-diligence items, deadlines in the next 14 and 30 days, who owes what |
| Development director | Hand-over check | At preliminare and at rogito | Constraints, lawful state of the building, likely permit path, cost to cure |
| General manager and digital or commercial lead | Inventory outlook | Quarterly | What is coming, where it sits relative to the reception, how many keys, when it could be sold |

### 2.2 The decisions (PROPOSAL)

1. Pursue or drop each target at each gate (go or no-go).
2. Offer price and walk-away price, expressed as all-in cost per m² and per key after restoration.
3. Sign the proposta d'acquisto or the preliminare now, or wait for a due-diligence item; which suspensive conditions (condizioni sospensive) to write in.
4. How much caparra to put at risk, and when.
5. Which irregularities the seller must cure before the rogito (building amnesty or cadastral update) and which become a price reduction.
6. Whether a pre-emption right changes the calendar: State pre-emption on a listed building, agrarian pre-emption on farmland.
7. Buying vehicle and tax regime (registration tax against VAT).
8. Sequencing: which purchase unlocks a cluster of buildings within 200 m of a reception.

### 2.3 Questions the screen must answer (PROPOSAL)

| Time | Questions |
|---|---|
| 5 seconds | How many deals are live? How much capital is committed against the approved budget? Is anything blocked or expiring this week? |
| 1 minute | Which deals changed stage since last week? Which have a legal or contractual deadline in the next 30 days? Which carry a red due-diligence finding? Where is price against the local benchmark? |
| 5 minutes | For one deal: the full due-diligence checklist, the title chain, constraints, cost to cure, all-in cost per key, the calendar from preliminare to possession, and the decision log. |

### 2.4 Metric set

| Metric | Definition | Unit | Typical range or threshold | Status |
|---|---|---|---|---|
| Pipeline by stage | Count and value of targets per stage (asking price, offered price, agreed price) | n, € | Fictional data: 6 to 10 live targets | PROPOSAL |
| Capital committed | Caparre and deposits paid + prices of deeds signed + taxes and fees, divided by approved acquisition budget | €, % | Amber above 85%, red above 100% | PROPOSAL |
| Price per m² | Asking, offered or agreed price divided by gross surface from the cadastral plan | €/m² | Unrestored rural buildings about 330 to 930; Asciano average asking 1,550 to 1,850; restored or prime 2,650 to 3,800 (see 2.8) | Sourced, asking prices |
| All-in cost per m² and per key | (price + purchase taxes + fees + restoration + FF&E) divided by m², and by planned keys | €/m², €/key | Depends on the restoration assumption in 3.4 | PROPOSAL |
| Discount to asking | 1 − agreed price / asking price | % | UNVERIFIED for this micro-market | UNVERIFIED |
| Days in stage | Calendar days since the deal entered its current stage, against a target per stage | days | Amber at 1.5 times target, red at 2 times | PROPOSAL |
| Due-diligence completion | Items closed / items required for that property type | % | 100% before the preliminare unless covered by a suspensive condition | PROPOSAL |
| Open red flags | Due-diligence findings graded red (deal-breaking) or amber (curable at a cost) | n | Zero red at signature | PROPOSAL |
| Cost to cure | Estimated cost of regularising building and cadastral non-conformities | € | Case by case | PROPOSAL |
| Deadline clock | Days to the next binding date: offer validity, preliminare, registration of the preliminare, rogito, pre-emption expiry | days | Statutory values in 2.8 | Sourced |
| Fit: distance to reception | Shortest walking route from the unit to the reception building | m | At most 200 m for albergo diffuso units and for hotel annexes [LR61 art. 47][REG47 art. 21] | Sourced |
| Transaction cost | Purchase taxes + notary + agency + technical due diligence, as a share of price | % | 9% registration tax or VAT (see 2.8); notary and agency fees UNVERIFIED | Partly sourced |

### 2.5 Data model

- **Target**: id, name, address, use today, intended use, gross m², planned keys, walking distance to reception (m), inside the 1972 decree (yes or no), individually listed (yes, no, unknown), condition (ruin, to restore, habitable, restored), photo.
- **Cadastral unit**: comune, foglio, particella, subalterno, category (for example A/2, A/3, C/2, F/2 for collapsed buildings), rendita, plan on file (yes or no), plan matches reality (yes or no).
- **Seller**: type only (private person, heirs in common, company, public or church body), VAT subject (yes or no). No personal profile.
- **Deal**: stage, status, asking price, offered price, agreed price, offer date and validity, preliminare date, caparra amount, rogito target date, suspensive conditions, tax regime, owner of the deal.
- **Due-diligence item**: type (list in 2.8), required (yes or no), status (not started, requested, received, reviewed), finding, severity (green, amber, red), cost to cure, document link, reviewer, date.
- **Constraint**: type (cultural declaration, landscape decree, ex lege landscape area, civic uses, agrarian pre-emption, easement), reference, effect on calendar (days), effect on works.
- **Deadline**: type, due date, legal basis, consequence if missed.
- **Payment**: type (caparra, deposit, balance, registration tax, VAT, notary, agency, technical), amount, date, paid (yes or no).
- **Decision log**: date, decision, who decided, evidence.

### 2.6 Stages and statuses

| # | Stage (Italian term) | Leaves the stage when |
|---|---|---|
| 0 | Scouting (segnalazione) | Target logged with owner type and rough size |
| 1 | Screening (sopralluogo, first valuation) | Visit done, price band and fit assessed |
| 2 | Negotiation (trattativa) | Price and conditions agreed in principle |
| 3 | Offer (proposta d'acquisto) | Offer accepted in writing |
| 4 | Due diligence (verifiche tecniche e legali) | Checklist closed or covered by suspensive conditions |
| 5 | Preliminary contract (preliminare or compromesso) | Signed, caparra paid, registered; transcribed if notarial |
| 6 | Conditions (avveramento delle condizioni) | Cures done, pre-emption notices served, financing in place |
| 7 | Deed (rogito notarile) | Deed signed, price paid |
| 8 | Post-deed | Any State pre-emption window closed, possession taken, cadastral transfer recorded |
| 9 | Hand-over to development | Enters the construction dashboard at stage "design" |

Statuses, valid at every stage: on track; waiting on seller; waiting on an authority; waiting on us; blocked; dropped (with a reason code).

### 2.7 Alerts and thresholds

| Alert | Trigger | Basis |
|---|---|---|
| Preliminare not yet registered | Day 20 after signature (limit 30 days) | [ECN-PRE][NOT122] |
| Listed building: possession planned too early | Hand-over or works planned inside 60 days from the notice to the Soprintendenza | [C61] |
| Listed building: notice not filed | Day 20 after the deed (limit 30 days); a late or incomplete notice stretches the State's window to 180 days | [C59][C61] |
| Agrarian pre-emption not served | Rogito date less than 30 days after notification, or no notification at all (redemption possible for one year after transcription) | [AGR8] |
| Red due-diligence finding at signature | Any red item open 14 days before preliminare or rogito | PROPOSAL |
| Price above band | Agreed €/m² more than 15% above the benchmark band for its condition | PROPOSAL |
| Budget | Capital committed above 85% (amber) or 100% (red) of approved budget | PROPOSAL |
| Stalled deal | Days in stage above twice the target | PROPOSAL |
| Outside the 200 m radius | Walking distance from the intended reception above 200 m | [LR61 art. 47 c. 11] |
| Transcribed preliminare about to lapse | Final deed not transcribed within 1 year of the agreed date, and in any case 3 years from transcription | [CC2645bis] |

### 2.8 Italian specifics, terminology and durations

**Steps and documents**

| Term | What it is | Duration or rule | Source |
|---|---|---|---|
| Proposta d'acquisto | Written offer by the buyer, usually with a deposit and a validity period | Validity and deposit size are market custom: UNVERIFIED | UNVERIFIED |
| Visura catastale and planimetria | Cadastral record and plan. The deed must contain the cadastral data, a reference to the filed plans and a declaration that they match the real state, on pain of nullity (art. 29 c. 1-bis, L. 52/1985) | Checked before the preliminare | [ECN-CAT] (search-result level) |
| Visura ipotecaria | Search of the land registers for mortgages, seizures and prior transcriptions | Usual practice is a 20-year chain by the notary: UNVERIFIED | UNVERIFIED |
| Conformità urbanistica | The deed must state the building title for buildings begun after 17 March 1985, otherwise it is void; the Court of Cassation's joint sections (8230/2019) read this as a textual nullity | Checked against the comune's building files | [T46] |
| Stato legittimo | The lawful state of a building is the one fixed by the title that authorised its construction or its last whole-building works, with later partial titles | Basis for any new permit | [T9bis] |
| APE | Energy performance certificate. Sources report a fine of €3,000 to 18,000 for a sale without it and no nullity since 2014; collapsed buildings are excluded if declared in the deed. Sources disagree on listed buildings | Before marketing and at the deed | [APE-CERT][APE-ANCE], medium confidence |
| Vincolo culturale | A private building becomes a cultural asset through a declaration; the declaration is notified to the owner and transcribed in the property registers, binding later owners | Visible in the registers | [C13][C15] |
| Prelazione dello Stato | For a listed building the seller files a notice (denuncia) with the Soprintendente within 30 days of the deed; the Ministry, or the Region and local bodies, may buy at the deed price within 60 days of receiving it; 180 days if the notice is missing, late or incomplete. Until the term ends the deed is suspended and the seller may not hand over the property | 30 + 60 days after the deed | [C59][C60][C61] |
| Vincolo paesaggistico | Landscape protection by decree (here the 1972 decree) or by law for certain areas such as 150 m from watercourses, woods, civic-use land and archaeological zones | Drives the permit path in section 3 | [PIT][C142] |
| Usi civici | Collective rights on land. In Tuscany governed by L.R. 27/2014; disposal of collective land needs regional authorisation. Whether Asciano has any was not checked | Check on the regional map service | [USI-G] not opened: UNVERIFIED |
| Prelazione agraria | A tenant farmer has a right of first refusal on farmland sold; the owner notifies the preliminary contract by registered letter and the farmer has 30 days; without notice the farmer can redeem the land within one year of transcription. A neighbouring owner-farmer has a similar right under L. 817/1971 art. 7 when no tenant is settled on the land. The article text shows four years of cultivation; a later reduction to two years is widely cited but UNVERIFIED here | 30 days; 1 year for redemption | [AGR8] |
| Preliminare (compromesso) | Binding contract to sell. If made by public deed or authenticated private deed it can be transcribed, which protects the buyer's priority; the effect lapses if the final deed is not transcribed within one year of the agreed date and in any case within three years | Registration within 30 days: fixed €200, plus 0.5% on the caparra, plus 0.5% on advance payments not subject to VAT from 1 January 2025 | [CC2645bis][ECN-PRE][NOT122] |
| Caparra confirmatoria | Earnest money. If the buyer defaults the seller keeps it; if the seller defaults the buyer may demand double | Usual size 10 to 20% of price: UNVERIFIED | [CC1385] |
| Rogito notarile | Final deed before the notary | Usual gap from preliminare 1 to 3 months: UNVERIFIED | UNVERIFIED |

**Purchase taxes**

| Case | Tax | Source |
|---|---|---|
| Building bought from a private seller or a VAT-exempt company, no first-home relief | Registration tax 9% (minimum €1,000) + mortgage tax €50 + cadastral tax €50 | [ADE] |
| Building bought from a company charging VAT | VAT 10% (22% for cadastral categories A/1, A/8, A/9) + registration, mortgage and cadastral taxes at €200 each | [ADE] |
| "Prezzo-valore" (tax on cadastral value instead of price) | Only for natural persons buying housing outside a business activity, so not for a hotel company | [ADE] |
| Agricultural land bought by a non-farmer | Registration tax 15% (minimum €1,000) | [REGWIKI], encyclopaedia level, medium confidence |
| Commercial ("strumentale") buildings | Different VAT, mortgage and cadastral regime | UNVERIFIED |

**Price benchmarks around Asciano and the Crete Senesi (asking prices, not transactions)**

| Segment | €/m² | Basis | Source | Confidence |
|---|---|---|---|---|
| Rural buildings to restore, Asciano | about 330, 420 and 930 | Three listings: 700 m² at €230k; 1,067 m² at €450k; 420 m² at €390k | [CAASA-ASC][TROVIT] | Low (three listings) |
| Average asking price, Asciano, December 2026 | 1,550 apartments; 1,850 detached houses; 1,850 farmhouses (casali); 1,800 villas | Portal averages; the "Chiusure" page shows Asciano-wide data only | [MI-ASC] | Medium |
| Average asking price, Asciano, July 2026 | 1,757 overall; 2,090 houses; houses up 8.6% in four years | Portal estimate | [RA-ASC] | Medium |
| Restored farmhouse near Asciano | 3,178 | One listing | [IDEAL-CAGGIO] | Low |
| Restored farmhouses, Val d'Orcia | 2,645 (Castiglione d'Orcia average); 3,484 (San Quirico d'Orcia, July 2026); 3,823 (Pienza listing, 510 m² with pool at €1.95m) | Portal averages and one listing | [MI-CDO][WIKICASA-SQ][CAASA-PIENZA] | Low to medium |
| Prime panoramic properties | up to about 5,000 | One trade source, URL not retained | — | UNVERIFIED |

Reading (inference, not a sourced fact): the gap between unrestored and restored asking prices, roughly €1,700 to €3,500/m², is of the same order as high-end restoration costs in 3.8, which is what one would expect in a market where restoration, not land, creates the value. There are no Chiusure-specific quotations on the portals: in a hamlet of about 30 houses [NAZ-CHI] every purchase is a one-off negotiation, so the fictional data should show wide price dispersion and long negotiation stages.

---

## 3. Situation B: under construction

### 3.1 Who looks, and when (PROPOSAL)

| Audience | Meeting | Rhythm | What they need from the screen |
|---|---|---|---|
| Owner and steering group: proprietà, development director or owner's representative, general manager, finance | Steering meeting | Monthly, 60 to 90 min, timed after the monthly progress certificate (SAL) | Will we open what we promised? Are we inside the budget? What must we decide? |
| Owner-side development team | Development stand-up | Weekly, 30 min. This is the dashboard's home meeting | What slipped, which permit is stuck, which variation waits for a signature |
| Direttore dei lavori (DL), designers, contractor, safety coordinator (CSE) | Site meeting (riunione di cantiere) | Weekly per site | They supply the data; they see a filtered view of their own building |
| General manager, reservations and revenue, housekeeping, digital specialist | Commercial-readiness meeting | Fortnightly from 120 days before the first sellable date, weekly from 45 days | Which keys become sellable when; photography, content, loading, staffing |
| Finance | Payment run | Monthly | Certified against paid, cash needed in the next 90 days |

### 3.2 The decisions (PROPOSAL)

1. Which first sellable dates to commit to, and therefore when to open each key for sale.
2. Approve or reject each variation (variante) and release contingency.
3. Where to accelerate and where to accept delay: which building is on the critical path for the season opening.
4. Sequencing of closures: when an operating residence goes out of sale for its upgrade, and what happens to bookings already taken.
5. Permit strategy: does a change need a new landscape or Soprintendenza authorisation; can it be split so that part of it follows the simplified procedure.
6. Pay, part-pay or dispute the monthly certificate; how to answer a contractor's claim (riserva).
7. Release dates for long-lead purchases (kitchen equipment, bespoke furniture) and for pre-opening spend (photography, hiring, training).
8. Classification path: which standard each building must meet at opening and when to file with the SUAP.

### 3.3 Questions the screen must answer (PROPOSAL)

| Time | Questions |
|---|---|
| 5 seconds | How many keys will be sellable on opening day against what we committed? Is the portfolio inside its budget? How many decisions are waiting for me? |
| 1 minute | Which buildings slipped since last month and by how many days? Which permits are past their statutory clock? How much contingency is left against the work still to do? Which finished building is not yet on sale? What revenue is at risk? |
| 5 minutes | For one building: milestone dates (baseline, forecast, actual), the progress curve, the certificate history, open variations and claims, permits with their clocks, open snags, the commercial-readiness checklist and the latest site photos. |

### 3.4 Metric set

| Metric | Definition | Unit | Typical range or threshold | Status |
|---|---|---|---|---|
| Physical progress | EV / BAC, where EV is the value of work certified by the DL in the latest SAL and BAC is the budget at completion without contingency | % | — | [W-EVM] |
| Planned progress | PV / BAC, from the baseline programme (cronoprogramma) at the data date | % | — | [W-EVM] |
| SPI, schedule performance index | EV / PV | ratio | Green from 0.95, amber 0.90 to 0.95, red below 0.90 is one published convention; another uses green from 1.0, amber 0.95 to 0.99, red below 0.95. Thresholds are a choice, tighter on critical-path work | [W-EVM][FEMA][INFOR][DELTEK] |
| CPI, cost performance index | EV / AC, where AC is cost certified to date | ratio | Same conventions | [W-EVM] |
| Finish slip | Forecast end of works minus baseline end of works | days | Amber above 14, red above 30, or any slip that consumes the buffer before the first sellable date | PROPOSAL |
| EAC, estimate at completion | BAC / CPI (or AC plus a bottom-up estimate to complete) | € | Compared with budget including contingency | [W-EVM] |
| Contingency left | Original contingency (imprevisti) minus approved variations charged to it | €, % | Size of contingency for heritage works: one trade source uses 20%; norms UNVERIFIED | [IFA], UNVERIFIED |
| Contingency burn ratio | Share of contingency used / share of work done | ratio | Amber above 1.0, red above 1.3 | PROPOSAL |
| Variations | Approved and pending, in € and as a share of the contract price | €, n, % | Legal marker at one-sixth (16.7%) of the price: beyond it the contractor may withdraw, and the client's right to order changes ends | [CC1660][CC1661] |
| Contractor claims (riserve) | Amounts claimed by the contractor and not yet settled | €, n | The term comes from public-works practice; its use in private contracts is UNVERIFIED | UNVERIFIED |
| Permit clock | Days since filing / statutory days, split into days with the authority and days waiting for our own additions | ratio, days | Amber above 1.0, red above 1.5 | PROPOSAL on statutory values in 3.8 |
| Payment cycle | Days from certificate to payment; amount certified and unpaid | days, € | Retention (ritenuta di garanzia) percentages UNVERIFIED | UNVERIFIED |
| Cost per m² and per key | Budget and EAC divided by gross m² and by keys | €/m², €/key | See cost benchmarks in 3.8 | [HORWATH] |
| Open snags | Items on the punch list by severity, and weekly closure rate | n | Zero blocking items at hand-over | [W-PUNCH], threshold PROPOSAL |
| Safety | Open items from the CSE's inspection reports; incidents | n | Zero | PROPOSAL |
| First sellable date (FSD) | First night a key can be occupied by a paying guest: every gate in 6.4 is closed | date | — | PROPOSAL |
| FSD slip | Forecast FSD minus committed FSD | days | Any slip inside 120 days of the committed date is amber | PROPOSAL |
| Sellable keys | Cumulative keys whose FSD is on or before a date, committed against forecast | n | — | PROPOSAL |
| Revenue at risk | Keys × nights between committed and forecast FSD that fall inside the opening season × expected occupancy × expected ADR | € | Assumptions printed next to the number | PROPOSAL |
| Construction readiness | EV / BAC until end of works, then completion gates | % | — | PROPOSAL |
| Commercial readiness | Weighted checklist of ten items (6.4) | % | Alert when construction readiness is at 80% or more and commercial readiness trails by more than 25 points | PROPOSAL |
| Displaced inventory | Room nights already booked inside a planned closure window of an operating unit | room nights, € | Zero | PROPOSAL |

A caution to print on the screen: earned-value schedule measures take no account of the critical path, so a large non-critical item can hide a late critical one [W-EVM]. That is why slip in days on the first sellable date sits next to SPI.

### 3.5 Data model

- **Property (building)**: id, name, use, gross m², keys or covers, walking distance to reception (m), constraints (landscape decree, individual listing), seismic zone, cadastral reference, currently operating (yes or no).
- **Key or outlet**: id, type (suite, residence, villa, restaurant, bar, spa), name for sale, room type code in the property-management system, maximum guests, accessible (yes or no).
- **Project**: one per property: scope, designer, DL, CSE, contractor (roles and company names, no personal profiles), contract type, contract price, BAC, contingency, baseline start and finish, forecast finish, committed FSD, forecast FSD.
- **Stage gate**: gate code (3.6), baseline date, forecast date, actual date, status, evidence link.
- **Permit**: type (CILA, SCIA, SCIA alternativa, permesso di costruire, autorizzazione paesaggistica ordinaria or semplificata, authorisation under art. 21, seismic deposit or authorisation, SCIA at the SUAP), authority, filed date, statutory days, days with authority, days with us, conditions (prescrizioni), decision date, expiry date.
- **Budget line**: chapter of the bill of quantities (computo metrico estimativo): demolition and structure, roofs and envelope, building services, finishes, external works, FF&E, OS&E, professional fees, contingency; budget, committed, certified, forecast.
- **Progress certificate (SAL)**: number, date, cumulative amount certified, retention, payment due date, paid date.
- **Variation**: id, reason code (client change, unforeseen condition, authority requirement, design error), amount, days, status (requested, priced, approved, rejected), needs a new permit (yes or no), charged to contingency (yes or no).
- **Claim (riserva)**: id, date, amount, grounds, status.
- **Risk or issue**: description, probability, impact in days and €, owner, due date.
- **Snag**: location, trade, severity, raised, closed.
- **Inspection**: type (DL visit, CSE visit, Soprintendenza visit), date, findings, open actions.
- **Photo**: property, date, stage, caption.
- **Commercial-readiness item**: item code (6.4), owner, due date, status, evidence link.
- **Closure**: operating key, out-of-sale from and to, bookings affected, action taken.
- **Decision request**: question, options with cost and time, deadline, decider, default if nobody decides, status.

### 3.6 Stages and statuses

| # | Stage | Typical contents (Italian terms) |
|---|---|---|
| 0 | Feasibility | Brief, survey (rilievo), structural and material investigations, first budget |
| 1 | Design | Preliminary, permit-level and construction-level design (the names "preliminare, definitivo, esecutivo" are customary; UNVERIFIED here) |
| 2 | Permits | Landscape authorisation; Soprintendenza authorisation if listed; building title (CILA, SCIA or permesso di costruire); seismic filing |
| 3 | Appointment | Bill of quantities (computo metrico estimativo), tender, contract (contratto d'appalto), appointment of DL and safety coordinators, preliminary notification (notifica preliminare) |
| 4 | Structure and envelope | Demolition, consolidation, floors, roofs |
| 5 | Services first fix | Building services (impianti) |
| 6 | Finishes | Plaster, floors, joinery, second fix |
| 7 | Completion | End of works (fine lavori), static test certificate (collaudo statico) or the DL's declaration, installers' declarations, cadastral update, habitability attestation (agibilità) |
| 8 | Fit-out and snagging | FF&E, OS&E, punch list |
| 9 | Pre-opening | SCIA at the SUAP, CIN, photography, loading into the booking engine, staff training, test stays |
| 10 | Operating | First paying arrival |

Statuses: on track; at risk; late; blocked, with a "waiting on" code (authority, design team, owner decision, contractor, supplier); complete.

### 3.7 Alerts and thresholds

| Alert | Trigger | Basis |
|---|---|---|
| Schedule | SPI below 0.95 amber, below 0.90 red | Convention [FEMA][INFOR] |
| Cost | CPI below 0.95 amber, below 0.90 red; EAC above budget including contingency | Convention [FEMA][INFOR] |
| Opening at risk | Forecast end of works leaves fewer than 21 days before the committed FSD | PROPOSAL |
| Permit overdue | Elapsed days above the statutory term (amber) or above 1.5 times (red) | Statutory terms in 3.8 |
| Lever unused | Landscape file where 60 days have passed since the Soprintendente received it without an opinion: the administration may decide anyway | [C146] |
| Variation waiting | Priced variation without a decision for more than 14 days | PROPOSAL |
| Variations approaching one-sixth | Approved + pending above 10% of contract (amber) or 15% (red); the legal marker is 16.7% | [CC1660][CC1661] |
| Contingency | Burn ratio above 1.0 (amber) or 1.3 (red); contingency left smaller than pending variations plus claims | PROPOSAL |
| Unpaid certificate | Certified and unpaid for more than 30 days | PROPOSAL |
| Habitability not filed | Day 10 after completion of finishing works (limit 15 days; fine €77 to €464) | [T24] |
| SUAP filing late | Day 10 after a change in capacity, facilities, services or classification (limit 15 days) | [LR61 art. 48] |
| Permit about to expire | Works not started within 1 year of a permesso di costruire, or not finished within 3 years of start; landscape authorisation older than 4.5 years (valid 5) | [T15][C146] |
| Finished but not sellable | Construction readiness 100% and commercial readiness below 60% for more than 14 days | PROPOSAL |
| Booked nights in a closure | Any reservation on the books inside a planned closure window | PROPOSAL |
| Outside the radius | Unit or annex more than 200 m on foot from its reception | [LR61 art. 47][REG47 art. 21] |

### 3.8 Italian specifics, terminology and durations

**Permits: statutory clocks against planning values**

| Procedure | Statutory rule | Planning value | Source |
|---|---|---|---|
| Autorizzazione paesaggistica, ordinary | 40 days for the delegated administration to investigate and forward; 45 days for the Soprintendente's binding opinion; 20 days for the decision: about 105 days. If no opinion arrives within 60 days of receipt, the administration decides anyway. Valid 5 years. It is a separate act that must precede the building title and cannot be granted after the works | 4 to 8 months: UNVERIFIED | [C146] |
| Same, in Tuscany | The function is delegated; the landscape commission's opinion is mandatory in the ordinary procedure and not in the simplified one; the officer handling the landscape file cannot be the one handling the building file | — | [LR65 arts. 151-153] |
| Autorizzazione paesaggistica, simplified | 60 days in total, of which 20 for the Soprintendente. Applies to the 42 kinds of minor works in Annex B (for example small volume increases, changes to openings, façades and roofs) | 2 to 4 months: UNVERIFIED | [DPR31][DPR31-L] |
| Works exempt from landscape authorisation | The 31 kinds of works in Annex A, such as interior works that do not change the exterior appearance | None | [DPR31] |
| Authorisation for works on a listed building | Any works need the Soprintendente's authorisation. 120 days from receipt; a request for clarifications suspends the term; technical checks suspend it for up to 30 days; after expiry a formal notice gives the office 30 more days | 4 to 8 months: UNVERIFIED | [C21][C22] |
| CILA | Residual title for works not touching structure; a technician certifies; works start on filing; €1,000 fine if omitted | Days | [T6bis] |
| SCIA | Extraordinary maintenance and conservative restoration on structural parts, light renovation, variants. In Tuscany conservative restoration and a change of use without works go by SCIA | Days to weeks once constraint consents are in hand | [T22][LR65 art. 135] |
| SCIA in place of a permit | 30-day wait, counted from the consent of the authority protecting the constraint; valid 3 years | 1 to 2 months after consents | [T23] |
| Permesso di costruire | New building and heavy renovation, including change of use in historic centres and changes to the outline or elevations of protected buildings. 60 days for investigation and 30 for the decision, doubled for complex projects; tacit consent is excluded where constraints exist, and a conference of services is called. Works start within 1 year and finish within 3 years of start. In Tuscany swimming pools need a permesso di costruire | 4 to 8 months: UNVERIFIED | [T10][T20][T15][LR65 arts. 134, 142] |
| Seismic filing (Genio Civile, regional portal PORTOS) | In zone 3, upgrading works on existing buildings and local repairs are of "minor relevance": the project is deposited, no prior authorisation, with sample checks drawn monthly. Where authorisation is required the term is 30 days | Days for a deposit | [T94bis][T94][LR65 arts. 167-170 bis] |
| Notifica preliminare | Sent by the client before works start to the local health authority and the labour inspectorate; a copy is displayed on site | — | [S99] |

A reform bill approved by the Senate on 17 September 2025 (AS 1372, then C. 2606) would soften the Soprintendenza's opinion; whether it became law by December 2026 is UNVERIFIED [REFORM]. One trade guide for foreign buyers gives 3 to 9 months for permits on a Tuscan farmhouse [IFA].

**Roles**

| Role | What the role does | Source |
|---|---|---|
| Committente | The client. May appoint a responsabile dei lavori | [S90] |
| Direttore dei lavori (DL) | Professional chosen by the client to supervise that the works follow the approved design; keeps site records and draws up or checks the SAL. In private works the DL's check of the SAL may be limited to quantities | [WIKI-DL], encyclopaedia level |
| CSP and CSE | Safety coordinators for design and for execution. Required when more than one firm works on site: CSP appointed with the design appointment, CSE before the works are awarded; their names go on the site board. For private works without a permesso di costruire and under €100,000 the CSE also covers the CSP's duties | [S90] |
| Collaudatore | Independent engineer or architect, registered for at least 10 years, who issues the static test certificate within 60 days of completion of the structure. For local repairs the DL's declaration of regular execution replaces it | [T67] |

**Money and contract**

| Term | Meaning | Source |
|---|---|---|
| Computo metrico estimativo | The priced bill of quantities that defines the construction cost, set out in the order of the works | [WIKI-CME], encyclopaedia level |
| Contratto d'appalto | The works contract between client and contractor, priced on the bill of quantities. Lump-sum (a corpo) and measured (a misura) forms, and the weeks needed to tender and appoint, are general practice | UNVERIFIED |
| SAL (stato di avanzamento lavori) | Periodic statement of work done, the basis for interim payments | [WIKI-DL]; payment-certificate and retention practice UNVERIFIED |
| Varianti | Changes to the design. The contractor needs written authorisation for any change; the client may order changes up to one-sixth of the price; if necessary changes exceed one-sixth the contractor may withdraw | [CC1659][CC1660][CC1661] |
| Verifica and acceptance | The client has the right to check the work before taking delivery; unjustified inaction counts as acceptance | [CC1665] |
| Defects | Defects must be reported within 60 days of discovery, and the action lapses 2 years after delivery; for serious defects of buildings the contractor is liable for 10 years, with notice within one year of discovery | [CC1667][CC1669] |
| Agibilità | A certified notice (segnalazione certificata di agibilità) is filed within 15 days of completing the finishing works, with the DL's certification, the static test certificate, accessibility compliance, cadastral update references and installers' declarations; use is allowed from filing; partial filing is possible. Tuscany calls it "attestazione asseverata di agibilità" and requires it after conservative restoration or renovation on structural parts and after works with change of use | [T24][LR65 art. 149] |
| FF&E | Furniture, fixtures and equipment: movable items with no permanent connection to the building | [W-FFE] |
| OS&E | Operating supplies and equipment (linen, tableware, small equipment). Definition from general industry usage | UNVERIFIED |
| Snagging | The punch list of items not conforming to contract at practical completion; a rolling list during the works reduces the final one | [W-PUNCH] |

**Opening as accommodation (Tuscany)**

- Operating any accommodation requires a SCIA filed online with the SUAP; every change of capacity, facilities, services or classification needs a new SCIA within 15 days [LR61 art. 48].
- **Albergo diffuso**: unitary management, reception and common services in one main building, rooms and units in two or more separate nearby buildings; in historic centres and hamlets with at most 3,000 inhabitants; at least 12 beds; units in at least two independent buildings; reception at most 200 m from each unit by the shortest walking route; breakfast and restaurant may be entrusted to food-and-beverage operators within 500 m [LR61 art. 47].
- From 1 July 2026 the albergo diffuso activity is allowed only in units whose planning use class is "turistico-ricettiva"; until then residential use class was accepted (date set by the 2025 amending law [LR28]). Structures already authorised may continue under the transitional provisions, and the rules on change of use and reversibility to residential apply [LR61 arts. 47 c. 8, 145]. How this applies to each existing Borgo Santo unit is a question for the property's advisers.
- **Star classification** covers hotels and their annexes, residenze turistico-alberghiere, campsites and others; the albergo diffuso is not in the list. Classification is self-declared with the SCIA [LR61 art. 51]. Advertising a level higher than the one held is fined €600 to €3,600; operating without a SCIA €2,000 to €12,000 [LR61 art. 57].
- A **hotel** (albergo) may occupy one or more buildings, needs at least seven rooms, may include self-catering units up to 40% of capacity, and may attach annexes (dipendenze) no more than 200 m from the main house, which must carry the same classification [LR61 arts. 22, 24][REG47 arts. 17, 21, 24]. Minimum room size 8 m² single and 14 m² double [LR61 art. 21].
- **Five-star requirements** (regulation, Annex C; column reading from text extraction, check against the PDF): reception staffed 24 hours; three foreign languages at reception; daily cleaning with afternoon turndown; parking for all rooms with 24-hour garage service; electric-vehicle charging; guest lift and service lift where feasible in existing buildings; soundproofed rooms for newer structures; bathrobes; air conditioning unless above 500 m altitude. Existing hotels must adapt to the annex by 31 October 2027 [REG47 Annex C, art. 61].
- **Albergo diffuso minimums** (Annex J): private bathroom, heating and television in every unit; Wi-Fi in every unit unless the property declares itself "digital detox"; reception staffed 8 hours a day with a further 4 hours on call within 15 minutes; daily cleaning; bed linen every three days and bath linen on alternate days; signage from the reception to the units; at least one accessible unit above 40 beds [REG47 Annex J].
- **CIN**: the national identification code must be displayed outside the building and shown in every listing; fines €800 to €8,000 for having none and €500 to €5,000 for not displaying it [CIN].
- **Fire prevention** thresholds for hotels (D.P.R. 151/2011) were not retrieved: UNVERIFIED.

**Cost benchmarks**

| Benchmark | Value | Scope and caveats | Source |
|---|---|---|---|
| Average hotel renovation, Italy | about €1,300/m² | 50 completed projects 2015-2019, over €530m and over 5,000 rooms; 2019 euros; turn-key including FF&E; excludes VAT, administrative costs and acquisition; all segments, mostly upscale city hotels | [HORWATH] |
| Average new-build hotel, Italy | about €2,000/m² and €147,500 per key | Same study, 12 greenfield projects | [HORWATH] |
| Effect of destination and segment | Branded renovations in top destinations cost about twice those in secondary ones; a luxury renovation in a top destination may cost more than new build | Same study | [HORWATH] |
| FF&E per room | about €6,600 midscale, €14,000 upscale, €31,000 upper-upscale and luxury | Same study; chart mapping from text extraction, low confidence | [HORWATH] |
| Cost inflation since | Residential construction cost index 121.3 in July 2026 on a 2021 base of 100 | ISTAT index relayed by a chamber of commerce | [ISTAT-IDX] |
| High-end farmhouse restoration | "High quality" €1,300 to 1,800/m², "premium" above €1,800; fees 8 to 12%; Italian trade press: high-end above €1,800/m² | Residential, trade sources | [IFA][INFOBUILD], low to medium confidence |
| Five-star resort near Arezzo | about €30m for 66 rooms, about €455,000 per key | Demolition and new build, press report | [NAZ-LORO] |
| Working assumption for the made-up data | €3,000 to 5,000/m² all-in, €250,000 to 450,000 per key, excluding VAT and acquisition | My extrapolation from the rows above for small heritage buildings finished to five-star level at 2026 prices | UNVERIFIED assumption |

**Programme durations and causes of delay**

- Farmhouse restoration: permits 3 to 9 months, works 18 to 36 months, purchase to habitable 2 to 4 years, per one trade guide [IFA].
- An 80-key resort in a historic hamlet near Massa Marittima was announced in spring 2026 with opening planned by the end of 2030 [HN-CORINTHIA]. A restored sixteenth-century hamlet with 82 rooms in Cavriglia was announced for opening in June 2026, restoration time not stated [QT-CHAPTER]. The five-star project at Loro Ciuffenna had its simplified planning variant approved at the end of 2025 with works expected from 2026 [NAZ-LORO].
- Causes of delay with a source: Horwath concludes that bureaucracy and administrative uncertainty, more than capital, slow hotel renovation in Italy [HORWATH]; the Soprintendente's opinion is binding and tacit consent is excluded where constraints exist [C146][T20]; every change on a listed building needs prior authorisation [C21].
- Causes from general practice (PROPOSAL, unsourced): discoveries during works that force a variant and a new authorisation; logistics inside a walled hamlet (access, storage, lifting); guests in residence, which limits noisy hours; long-lead furniture and kitchen equipment; utility connections; availability of specialist restoration trades; winter weather on roofs and façades.

---

## 4. Situation C: already operating

### 4.1 Who looks, and when (PROPOSAL)

| Audience | Meeting | Rhythm | What they need from the screen |
|---|---|---|---|
| General manager with front office, housekeeping, maintenance, restaurants | Morning briefing | Daily, 10 to 15 min | Arrivals, departures, in-house guests, residences not ready, open guest issues, covers booked |
| General manager, reservations, digital specialist | Revenue and distribution meeting | Weekly, 30 to 45 min | On the books against last year, pickup, rates, channel mix, campaigns |
| Owner, general manager, finance | Monthly review | Monthly | RevPAR, TRevPAR, GOPPAR, reviews, small capital spending |
| Digital specialist | Own review | Weekly | Direct share, website conversion, campaign return, content gaps |

### 4.2 The decisions (PROPOSAL)

1. Rates and restrictions (minimum stay, closed dates) for the next 90 days, by residence type.
2. Where to push demand: direct campaigns, OTA visibility, offers; and where to pull back.
3. Which residence to take out of sale for maintenance, and in which window it costs least.
4. Rosters for the week: housekeeping and restaurant staff against arrivals and covers.
5. Service recovery: which guest issue or review needs a personal answer today.
6. Opening pattern of restaurants and bar against in-house demand and outside bookings.
7. Packaging and upsell: experiences, oil and wine, transfers.
8. Small capital and energy interventions.

### 4.3 Questions the screen must answer (PROPOSAL)

| Time | Questions |
|---|---|
| 5 seconds | How full are we tonight? Who arrives and leaves? Is any residence not ready? Is any guest issue open? Are we ahead or behind for the month? |
| 1 minute | Next 30, 60 and 90 days on the books against the same day last year; pickup in the last 7 days; ADR; direct share; review trend; tickets by priority. |
| 5 minutes | Per residence: occupancy, ADR, RevPAR, lead time, length of stay, reviews, maintenance history, energy. Per channel: revenue, commission, net ADR. Attach rates for restaurant, experiences and shop. |

### 4.4 Metric set

| Metric | Definition | Unit | Typical range or benchmark | Source |
|---|---|---|---|---|
| Occupancy | Keys sold / keys available for sale | % | Florence 2025: 70%. Italy, all hotels, bed occupancy 37.1%, luxury below that. A seasonal rural property: UNVERIFIED | [S24-EY][EURONEWS] |
| ADR | Rooms revenue / rooms sold | € | Florence 2025: €228. Italian five-star hotels: average revenue per room €656 in 2025, wording ambiguous between ADR and RevPAR. Luxury spend per overnight stay €702 against €209 for hotels overall | [S24-EY][S24-THRENDS][EURONEWS] |
| RevPAR | Rooms revenue / available rooms; equals occupancy × ADR | € | Italy 2025: €159; Florence €180 in one source and €158 in another | [W-REVPAR][HN-MB][S24-EY] |
| TRevPAR | Total net revenue (rooms, food and beverage, experiences, shop) / available rooms | € | No benchmark retrieved | [W-TREVPAR] |
| GOPPAR | Gross operating profit / available rooms | € | Luxury gross operating margin about 40% | [W-GOPPAR][S24-THRENDS] |
| Direct share | Revenue or room nights booked on the own website, by phone, email or walk-in / total | % | European hotels, 2023 data: direct about 51%; Booking Holdings 71% of the OTA share; 28% of hotels have an OTA share of 30 to 49% and one in five above 50%; dependence is higher under 20 rooms. A 2026 summary by an interested party gives direct above 56% and OTAs 27.8% for 2025 | [HN-HOTREC24][HN-HOTREC26] |
| Net ADR | ADR after commission and payment costs | € | Commission levels UNVERIFIED | UNVERIFIED |
| On the books (OTB) | Confirmed future room nights and revenue not yet stayed, by stay date | room nights, € | — | [LH-OTB] |
| Pickup | Change in OTB over a day or week | room nights | — | [LH-OTB] |
| Pace | OTB against the same point in time last year, or against budget | % | Amber at 10% behind, red at 20% behind for a stay month inside 60 days: PROPOSAL | [LH-OTB] |
| Lead time, length of stay, cancellation rate | Days from booking to arrival; nights per stay; cancelled / booked room nights | days, nights, % | UNVERIFIED for this segment | UNVERIFIED |
| Review score | Average rating per platform, last 90 days and lifetime; share of reviews answered | score, % | Platform scales are general knowledge, not fetched | UNVERIFIED |
| Maintenance tickets | Open by priority; median hours to close; older than target | n, h | Service-level conventions UNVERIFIED | UNVERIFIED |
| Out-of-order nights | Keys × nights removed from sale for defects or works | room nights | — | PROPOSAL |
| Housekeeping status | Per residence: occupied or vacant; dirty, clean or inspected; out of order | status | Industry convention, not sourced | UNVERIFIED |
| Energy and water | kWh and m³ per occupied room night | kWh, m³ | No benchmark retrieved | UNVERIFIED |
| Ancillary capture | Restaurant, experience and shop revenue per occupied room night; share of stays buying oil or wine | €, % | — | PROPOSAL |

### 4.5 Data model

- **Residence (key)**: id, name, m², maximum guests, type, status (sellable, out of order, under upgrade), walking distance to reception.
- **Reservation**: id, channel, booking date, arrival, nights, rate plan, room revenue, status (confirmed, in house, checked out, cancelled, no-show), market (country), party size. Demo data uses invented guests only.
- **Channel**: name, type (direct web, direct offline, OTA, tour operator), commission %.
- **Calendar day**: date, season, local events, weather flag.
- **Housekeeping task**: residence, date, type (stay-over, departure, deep clean), status, inspected by.
- **Maintenance ticket**: residence or outlet, category, priority, opened, closed, cost, takes the unit out of order (yes or no).
- **Guest issue**: stay, category, opened, resolved, recovery action.
- **Review**: platform, date, score, themes, answered (yes or no).
- **Outlet sale**: outlet (restaurant, bar, shop, experiences), date, covers or items, revenue, in-house or outside guest.
- **Utility reading**: meter, date, kWh or m³.
- **Budget and last year**: the same measures by day, for comparison.

### 4.6 Stages and statuses

Reservation: enquiry, option, confirmed, in house, checked out, cancelled, no-show. Residence for tonight: vacant or occupied; dirty, clean, inspected; out of order. Ticket: open, assigned, waiting for parts, done, verified. Guest issue: open, in recovery, closed. Review: new, drafted, answered.

### 4.7 Alerts and thresholds

| Alert | Trigger | Basis |
|---|---|---|
| Arrival without a ready residence | Residence with an arrival today not "inspected" by 14:00 | PROPOSAL |
| Urgent ticket ageing | Top-priority ticket open for more than 4 hours | PROPOSAL |
| Review unanswered | Low-score review without an answer after 48 hours | PROPOSAL |
| Pace | Stay month inside 60 days more than 10% behind the same day last year | PROPOSAL on [LH-OTB] |
| OTA dependence | OTA share above 50% in a month: the level one hotel in five reaches | [HN-HOTREC24] |
| Missing CIN | Any listing or channel page without the CIN | [CIN] |
| Capacity | Guests above the capacity declared in the SCIA (fine €600 to €3,600) | [LR61 art. 57] |
| Service minimum | Reception cover or linen change below the Annex J minimum | [REG47 Annex J] |
| Booked nights in a closure | Reservation inside a planned works closure | PROPOSAL |
| Energy | Consumption per occupied night more than 20% above the same month last year | PROPOSAL |

### 4.8 Italian specifics for operations

- Albergo diffuso service minimums and the 200 m and 500 m distances [LR61 art. 47][REG47 Annex J].
- "Annual" opening means at least nine months in the calendar year; "seasonal" between three and nine months [LR61 art. 49].
- CIN on the building and in every listing [CIN]; SCIA variation within 15 days of any change [LR61 art. 48]; no advertising of a classification the structure does not hold [LR61 art. 57].
- Website: a dedicated accessibility section built on the regional schema (Annex A), downloadable as text, with the link highlighted on the home page and printed on paper promotional material; the duty takes effect when the Region makes its online platform available [REG47 arts. 2, 61]. Whether the platform is live was not verified.
- Guest registration with the police, tourist tax and statistical reporting are standing obligations of Italian accommodation; their sources were not fetched in this session: UNVERIFIED.

---

## 5. Which of the three makes the strongest work sample

### 5.1 Side by side (PROPOSAL)

| Criterion | Under construction | Already operating | Under acquisition |
|---|---|---|---|
| Fit with the brief's own emphasis | Highest. The brief says works are under way on several properties to reach five-star level, with a second hotel, villas and restaurants to follow | Medium. It describes today's business, which the brief treats as the starting point | Low. Acquisition appears only as one of the three states |
| Decisions per week and money at stake | High: dates, variations, permits, opening commitments | Medium: rates, channels, service recovery | Low to medium: few deals, decided by few people |
| Chance to stand out | High: few candidates will connect site progress to sellable inventory | Low: every property-management and revenue tool ships this view, and reviewers have seen it many times | Medium, but it is mostly a legal checklist |
| Closeness to the role | Indirect but real: the role owns everything between "the builders leave" and "a guest books" | Direct: distribution, direct share, reviews, content | Distant |
| Richness of made-up data | High: dates, percentages, money, permits, photographs | High, but about ten keys make noisy ratios and thin charts | Low: few numbers, many documents |
| Main risk | Domain errors are visible to the owner's technical people | Looks generic; may repeat what the current technology vendor already reports (the site footer names Blastness [BS-HOME]; which of its tools are in use is unknown) | Legal inaccuracies; in real life the data is confidential |

Weighted judgment aid (scores 1 to 5; weights in brackets; all PROPOSAL):

| Criterion (weight) | Construction | Operating | Acquisition |
|---|---|---|---|
| Fit with the brief (3) | 5 | 3 | 2 |
| Decision value (3) | 5 | 4 | 3 |
| Differentiation (2) | 5 | 2 | 3 |
| Closeness to the role (2) | 4 | 5 | 1 |
| Data realism (1) | 3 | 5 | 2 |
| Low risk of visible error (2) | 2 | 4 | 2 |
| **Weighted total (max 65)** | **55** | **48** | **29** |

### 5.2 The argument

1. **It answers the question the owners are actually living with.** The third exercise describes a much larger project starting now. A candidate who builds the construction view shows that exercises 2 and 3 were read together.
2. **It is where an at-a-glance view is hardest to get and most valuable.** Operating numbers already come out of a property-management system. Construction status lives in certificates, letters from authorities, spreadsheets and people's heads.
3. **It lets the candidate show their own lane without pretending to be an engineer.** The differentiating layer is commercial readiness: name and story, photography, copy in two languages, room types and rates in the booking engine, channel mapping, CIN on every listing, the filing at the SUAP, accessibility information. Those are the role's tasks, and their dates depend on construction dates.
4. **It ties the three deliverables into one story.** The first sellable dates from the dashboard become the launch calendar of the 90-day plan and the "opening next" content of the home page.
5. **It is a natural place to show AI used soberly**: a generator script for coherent made-up data, an automatically written weekly brief that only narrates computed numbers, and, in real life, extraction of figures from certificates and permit letters.

### 5.3 How to contain the risk of the recommended choice (PROPOSAL)

- Title and first widget speak about sellable keys and decisions, not about concrete.
- Use the Italian terms from section 3.8 exactly, each with a one-line definition on hover and a small glossary.
- Print the assumptions on the screen: data date, certificate number, occupancy and rate used for revenue at risk.
- Keep the model small: ten buildings, about 25 fields each, plus permits, variations and readiness items.
- Borrow two widgets from the operating view (booked nights inside closures; pace of newly released keys) so the screen visibly connects to distribution.
- Be ready to say what would be asked of the DL each month: a one-page data sheet per building (percent complete, amount certified, forecast finish, open variations, permits with dates, three photographs).

**Recommendation: build the under-construction dashboard. Runner-up: already operating. Acquisition: third.**

---

## 6. Sketch of the recommended dashboard: "From building site to first sellable night"

Working title in Italian: "Dal cantiere alla prima notte vendibile". One-sentence purpose: show, for every building in works, whether it will be sellable on the date promised, what it will cost, and what the team must decide this week.

### 6.1 Information architecture

| Level | Screen | Answers | Time |
|---|---|---|---|
| 0 | Portfolio overview: one screen, no scrolling | Will we open what we promised, inside the budget, and what needs a decision? | 5 seconds to 1 minute |
| 1 | Property detail: one screen per building | Why is this building where it is, and what happens next? | 5 minutes |
| 2 | Evidence drawer: opens from any number | Where does this number come from? Certificate, letter, photo, date | On demand |

Filters on level 0: all buildings; due by the next opening date; by stage; by type (keys, outlets, back of house).

### 6.2 Wireframe of the overview

```
+------------------------------------------------------------------------------------------------+
| MONTELARCO  From building site to first sellable night     Data as of 14 Dec 2026, SAL of Nov  |
| Easter opening in 102 days | Sellable keys 26 Mar: 7 of 9 | Cost 13.9 of 14.4 M | 5 to decide  |
+--------------------------------------+---------------------------------------------------------+
| 1 NEEDS A DECISION THIS WEEK         | 2 ROAD TO FIRST SELLABLE NIGHT                          |
|   five sentences, each with deadline,|   one line per building: baseline and forecast finish,  |
|   decider and cost of waiting        |   first sellable date, vertical line at Easter opening  |
+--------------------------------------+---------------------------------------------------------+
| 3 BUILDINGS TABLE  stage | progress vs plan | SPI | CPI | slip in days | forecast cost vs      |
|   budget | contingency left | permit clock | readiness: construction / commercial | flag       |
+-----------------------------+-----------------------------+------------------------------------+
| 4 SELLABLE KEYS             | 5 MONEY                     | 6 PERMIT CLOCKS                    |
|   committed vs forecast,    |   budget, forecast cost,    |   days elapsed vs statutory,       |
|   step chart to 2029        |   contingency, variations   |   with the authority / with us     |
+-----------------------------+-----------------------------+------------------------------------+
| 7 READINESS MATRIX  gates by building, next 120 days      | 8 REVENUE AT RISK, booked nights   |
|                                                           |   inside planned closures          |
+-----------------------------------------------------------+------------------------------------+
```

### 6.3 The widgets

| # | Widget | Question it answers | Form | Notes |
|---|---|---|---|---|
| 0 | Header strip | The three headline answers | Four figures with their comparison: days to opening; sellable keys forecast of committed; forecast cost of budget; decisions waiting | Always shows the data date and the certificate it is based on |
| 1 | Needs a decision this week | What must I decide, by when, and what does waiting cost? | Up to five sentences, sorted by cost of delay | Top-left, the most prominent position. See 6.5 |
| 2 | Road to first sellable night | Which buildings are late against the opening? | One horizontal line per building: thin bar for baseline, thick bar for forecast, a marker for the first sellable date, a vertical line for the opening date; sorted by slip | A Gantt reduced to what an owner needs |
| 3 | Buildings table | Where does each building stand? | One row per building. Progress as a bullet graph (actual bar, planned marker); SPI and CPI as numbers with a small trend line of the last six certificates; slip in days; forecast cost against budget as a bullet graph; readiness as two short bars side by side | Rows sorted by severity, not alphabetically. Click opens level 1 |
| 4 | Sellable keys | How much inventory can we sell, when? | Step chart: cumulative keys committed and forecast, from today to 2029 | The link to revenue planning |
| 5 | Money | Are we inside the budget, and is the cushion real? | Stacked bullet graph per building: certified, forecast to complete, budget; below it, contingency split into used, pending variations, claims, free | Shows a "free" contingency below zero in red text |
| 6 | Permit clocks | Which procedure is stuck, and with whom? | One bar per open procedure: days elapsed against the statutory term, split into days with the authority and days with us | Statutory terms from 3.8 |
| 7 | Readiness matrix | What stands between a finished building and a paying guest? | Grid: buildings as rows, the seven construction gates and ten commercial items as columns; done, in progress, not started, blocked | Only buildings due in the next 120 days |
| 8 | Revenue at risk and closures | What does lateness cost, and which bookings collide with works? | Short table: building, nights lost, assumptions, euro; and a list of reservations inside closure windows | Assumptions printed |

Level 1, property detail, adds: the progress curve (planned, earned, certified); the certificate history; the variation and claim log; the list of permits with conditions; open snags by trade; the full readiness checklist with owners and dates; the six latest photographs; the decision history.

### 6.4 How construction readiness connects to commercial readiness

Two tracks, shown side by side for every building.

**Construction gates**

| Gate | Content | Rule or source |
|---|---|---|
| G1 | End of works declared (fine lavori) | — |
| G2 | Static test certificate, or the DL's declaration of regular execution for local repairs | Within 60 days of completing the structure [T67] |
| G3 | Installers' declarations and cadastral update | Attachments to the habitability filing [T24] |
| G4 | Habitability attestation filed | Within 15 days of completing the finishing works; use allowed from filing; partial filing possible [T24][LR65 art. 149] |
| G5 | FF&E and OS&E installed | [W-FFE] |
| G6 | Snag list closed: no blocking items | [W-PUNCH] |
| G7 | Hand-over to operations: keys, manuals, walk-through with housekeeping and maintenance | PROPOSAL |

**Commercial items** (ten items, ten points each: commercial readiness in percent)

| Item | Content | Can start | Rule or source |
|---|---|---|---|
| C1 | Name and story approved, Italian and English | At design stage | PROPOSAL |
| C2 | Room type created in the property-management system and the booking engine | When layout is frozen | PROPOSAL |
| C3 | Rate plan, restrictions and launch offer | 150 days before the first sellable date | PROPOSAL |
| C4 | Copy in Italian and English: description, amenities, accessibility facts | With C2 | Accessibility information follows the regional schema [REG47 art. 2] |
| C5 | Photography booked, for a date after G5 | 60 days before G5 | PROPOSAL |
| C6 | Photography delivered and selected | After G5 and G6 for the rooms shown | PROPOSAL |
| C7 | Channels mapped, with the CIN on every listing | With C2 | [CIN] |
| C8 | Filing at the SUAP for the new capacity prepared and submitted | Around G4 | Within 15 days of the change [LR61 art. 48]; hosting above the declared capacity is fined [LR61 art. 57], so filing before the first arrival is the safe reading (my inference) |
| C9 | Pre-arrival information, wayfinding from the reception, accessibility section updated | 30 days before the first sellable date | Signage from reception to units is an albergo diffuso minimum [REG47 Annex J] |
| C10 | On sale: inventory open for the first sellable date | See rule below | PROPOSAL |

**Rules to encode (PROPOSAL)**

- First sellable date = the later of (G7 plus a buffer of 21 days) and the date C8 is filed.
- "On sale" comes well before the first sellable date. Guests of this kind of property book ahead (lead-time data UNVERIFIED), so opening inventory only at completion wastes the season. Suggested trigger: forecast end of works no more than 120 days away, SPI at 0.95 or better over the last two certificates, no open permit. Until photography exists, use interim images labelled as such.
- A building at 80% construction readiness with commercial readiness more than 25 points behind is flagged, and a finished building below 60% commercial readiness for more than 14 days is a decision item.
- Any reservation inside a planned closure of an operating unit is a decision item on the day the closure is planned, not on the day the builders arrive.
- Compliance checks ride on the same chain: 200 m walking distance from the reception [LR61 art. 47], use class "turistico-ricettiva" [LR61 arts. 47, 145], Annex J minimums for albergo diffuso units and Annex C for a classified hotel [REG47], no star claim in any text before the classification exists [LR61 art. 57].

### 6.5 What "needs a decision this week" looks like

Anatomy of one item (PROPOSAL): **building**, the decision in one sentence, **by when**, **who decides**, **cost of waiting** per week, the two or three options with their cost and time effect, and the default if nobody decides. The list holds at most five items, sorted by cost of waiting. An item leaves only when a decision is logged; the log is visible on level 1. This block is the dashboard version of the section of a construction progress report that lists the instructions the client must give [DB-REPORT].

Examples from the fictional dataset in section 9:

1. **Casa delle Logge.** Finished on 30 October, handed over on 27 November, idle for 17 days and still not on sale; the holiday window is lost (about €22,000). Decide who owns the commercial checklist; photography on Tuesday 12 January; on sale by Saturday 30 January. Each high-season week not on sale costs about €8,900. Decider: general manager. By Friday 18 December.
2. **Palazzo del Podestà.** Variation V-07 (lift shaft moved, €190,000, 14 more days) has waited 21 days. With it, approved and pending variations reach €500,000, 15.2% of the works contract; the one-sixth line is €550,000. Contingency left is €390,000 against €430,000 of pending variations and contractor claims. Options: approve; redesign; settle variations and claims together. Decider: owner. By the steering meeting.
3. **La Canonica.** The reception will not be finished for the Easter opening (forecast 16 April). Options: ask for a partial hand-over and partial habitability filing for reception and bar by 19 March, leaving the two suspended suites for May; or run a temporary reception within 200 m. Decider: development director with the general manager. By 8 January.
4. **Podere Le Crete.** Landscape authorisation at day 210 against a statutory 105; 95 of those days were ours, answering a request for additions. The 2027 season is lost (about €220,000). Options: formally ask the administration to conclude; split the pool into a second application; move the villa to 2028 in the sales plan. Decider: owner. By Friday 18 December.
5. **Casa del Pievano.** Closes on 11 January for ten weeks; three reservations (11 room nights) fall inside the closure, and only 7 days separate the end of works from the Easter arrivals. Options: move the guests to Casa delle Logge once it is on sale; shift the works by a week. Decider: general manager with reservations. By 21 December.

### 6.6 Notes for the build (PROPOSAL)

- Every number carries a tooltip with its definition and its source record. Dates are shown as dates and as days of slip.
- Colour is reserved for exceptions; status is always written as a word as well.
- An automatically written "brief of the week" of four or five sentences sits under the header. It is generated from the computed figures only, and says so.
- The made-up data comes from a small generator that derives planned progress from dates and all indices from budget, progress and certified cost, so the screen is arithmetically coherent (see 9.6).

---

## 7. Sketch of the runner-up: the operating dashboard

Working title: "Today, the next ninety days, the month". Purpose: run the day, steer the next ninety days of sales, and report the month.

### 7.1 Information architecture

| Level | Screen | Meeting it serves |
|---|---|---|
| 0 | Overview: today strip on top, then the next 90 days, then month to date | Morning briefing and weekly revenue meeting |
| 1a | Residence detail | Maintenance and upgrade choices |
| 1b | Channel detail | Distribution and campaign choices |
| 1c | Reputation detail | Service recovery |

### 7.2 The widgets

| # | Widget | Question | Form |
|---|---|---|---|
| 1 | Today strip | How full tonight, who arrives and leaves, what is not ready? | Five figures and a short list of residences not yet inspected |
| 2 | Needs a decision this week | Which rate, restriction, review or closure needs a call? | Up to five sentences with deadline and owner |
| 3 | Pace | Are the next 13 weeks ahead of or behind last year? | Bars of room nights on the books by stay week, with a marker for the same day last year and a figure for pickup in the last 7 days [LH-OTB] |
| 4 | Results row | Occupancy, ADR, RevPAR, TRevPAR for month and year to date | Four figures, each with variance to last year and budget and a twelve-month trend line [W-REVPAR][W-TREVPAR] |
| 5 | Channel mix | How much is direct, and what does each channel net? | Sorted bars of revenue by channel after commission; direct share over twelve months against the European benchmark of about 51% [HN-HOTREC24] |
| 6 | Residence grid | Which residence earns, which sits empty, which is out of order? | Twelve small panels: 30-day occupancy strip, ADR, review score, status |
| 7 | Reputation | What are guests saying, and have we answered? | Score per platform with trend; count of unanswered reviews; three most frequent themes |
| 8 | Housekeeping and maintenance | Is the product ready and are faults closing? | Status board per residence; open tickets by priority and age; out-of-order nights this month |
| 9 | Beyond the room | Do guests eat, book experiences and buy oil and wine? | Revenue per occupied night by outlet; share of stays with a purchase |
| 10 | Energy | Is consumption per occupied night drifting? | Trend line against the same month last year |

### 7.3 "Needs a decision this week" in the operating view (PROPOSAL)

Examples: "Week of 3 May is 14 room nights behind the same day last year: release the two-night minimum on weekdays?"; "Two reviews below 8 out of 10 unanswered for three days: who replies?"; "Residence with a recurring boiler fault: take it out of sale for two nights in the quietest week or wait for the January closure?"; "OTA share reached 58% in March: shift budget to the direct campaign?".

### 7.4 Why it is the runner-up and how it links to construction

It is the candidate's home ground and the data is realistically available, but it shows less judgment about what the owners are facing. If built as a second tab, it should share two things with the construction view: the list of residences going out of sale for works, and the pace of keys newly released for sale.

---

## 8. Principles of at-a-glance dashboard design, with sources

1. **A dashboard serves an objective.** Few defines it as a visual display of the most important information needed for one or more objectives, arranged on a single screen so that it can be "monitored at a glance" [FEW-DC].
2. **One screen for the monitoring view.** Scrolling or splitting the data into tabs destroys the benefit of seeing everything at once: Few's first pitfall [FEW-CP].
3. **No number without context.** A figure alone leaves the reader asking what to compare it with: show plan, last period or target next to it (pitfall 2) [FEW-CP].
4. **Only the precision the decision needs.** Few's example is a seven-figure amount written to the cent where a rounded figure in millions would do (pitfall 3) [FEW-CP]. On this dashboard: €1.36m, 49 days, 0.86.
5. **Show the measure directly.** If the point is the variance, show the variance, not two numbers to subtract (pitfall 4) [FEW-CP].
6. **Plain forms.** The bullet graph was designed by Few to replace gauges and meters: a bar for the measure, a marker for the comparison, background bands for qualitative ranges in shades of one hue [W-BULLET]. Sparklines, introduced by Edward Tufte, show a trend in the space of a word [W-SPARK]. Avoid variety for its own sake (pitfall 6) [FEW-CP].
7. **Position is priority.** The top-left is the most prominent place and should hold the most important content, not a logo; items to be compared sit together (pitfall 9) [FEW-CP].
8. **Highlight exceptions only.** When everything is prominent, nothing stands out (pitfall 10) [FEW-CP].
9. **Colour with restraint, never alone.** Few notes that red, yellow and green exclude the roughly 10% of men and 1% of women who are colour blind (pitfall 12) [FEW-CP]. Pair colour with a word or a shape.
10. **No decoration.** Imitation dials and control panels tire quickly (pitfall 11) [FEW-CP].
11. **What, not why.** A dashboard says what is happening; diagnosis needs a path to the detail [FEW-DC]. Hence levels 1 and 2 in 6.1.
12. **Borrow the structure of owner's-side reporting.** A monthly project report carries an executive summary, schedule update, financial summary, issues and risks, change management and photographs [MASTT]. UK practice for construction progress reports adds causes of delay, quality, health and safety, earned value, design issues, a look-ahead and a list of the instructions the client needs to give [DB-REPORT]. The dashboard is the standing first page of that report.
13. **Use earned value for objectivity, and know its limits.** SPI = EV/PV, CPI = EV/AC, EAC = BAC/CPI [W-EVM]. Thresholds are a choice: one public dashboard uses green for 0.95 to 1.05, yellow for 0.90 to 0.95 and red below 0.90 [FEMA, search summary only]; a vendor default uses green from 1.0, yellow 0.95 to 0.99, red below 0.95 [INFOR]; guidance is to tighten thresholds for complex projects, for critical-path work and as the project advances [DELTEK]. SPI ignores the critical path, so show days of slip on the milestone that matters [W-EVM].
14. **Be honest about the data (PROPOSAL).** Print the data date and the source of each figure; grey out what is older than one reporting cycle.
15. **Keep the layout stable (PROPOSAL).** The same thing in the same place every week, so the eye learns where to look.

---

## 9. A believable fictional dataset (outline)

Everything in this section is invented. Rates, costs and dates are assumptions chosen to be plausible against the benchmarks in sections 2 to 4.

### 9.1 Frame

- **Place**: Montelarco, an invented walled hill town in southern Tuscany. "Borgo Montelarco" is an albergo diffuso open all year, with a five-star programme under way. The name was not checked against real places or businesses (search budget exhausted): check before publishing.
- **Names**: buildings carry generic Italian building-type names (oven house, loggia house, rectory, magistrate's palace, olive mill, granary, coach house, two farmsteads). They deliberately differ from the real residences, which carry women's first names [BS-RES]. People appear as roles only (DL, CSE, contractor A, B, C).
- **Data date**: Monday 14 December 2026. Latest progress certificates dated 30 November 2026.
- **Commercial milestone**: Easter opening of the new inventory, Friday 26 March 2027, 102 days away.
- **Money**: thousands of euro, VAT and acquisition excluded. Budget = budget at completion (BAC) + contingency. Assumed split of BAC: works contract about 70%, FF&E and OS&E 15%, professional fees 10%, other 5%.
- **Unit cost**: €3,400 to €5,500/m² by building, €4,600/m² on average: the flagged assumption of 3.8, above the Horwath all-segment average for the reasons given there.
- **Constraint codes**: L = inside a landscape-protection decree; C = individually listed building.

### 9.2 The ten buildings

| ID | Property | Use | Keys | m² | Constraints | Building title | Stage at 14 Dec 2026 | Budget incl. contingency | of which contingency | Works contract |
|---|---|---|---|---|---|---|---|---|---|---|
| ML-02 | Casa del Forno | Residence, 2 suites | 2 | 110 | L | SCIA | 8 Fit-out and snagging | 495 | 45 | 320 |
| ML-05 | Casa delle Logge | Residence, 3 suites | 3 | 165 | L | SCIA | 9 Pre-opening (idle) | 710 | 65 | 455 |
| ML-07 | La Canonica | Reception, bar, 2 suites | 2 | 240 | L+C | SCIA + art. 21 authorisation | 6 Finishes (two rooms suspended) | 1,180 | 150 | 720 |
| ML-08 | Palazzo del Podestà | Second hotel, 14 keys | 14 | 1,150 | L+C | Permesso di costruire + art. 21 authorisation | 4 Structure and envelope | 5,400 | 700 | 3,300 |
| ML-11 | Il Frantoio | Restaurant, 60 covers, cookery school | 0 | 280 | L | SCIA | 6 Finishes | 1,260 | 130 | 760 |
| ML-12 | Podere Le Crete | Villa, 4 bedrooms, pool | 1 | 320 | L | Landscape authorisation (ordinary) + permesso di costruire for the pool | 2 Permits | 1,520 | 160 | 980 (planned) |
| ML-13 | Podere San Biagio | Villa, 5 bedrooms | 1 | 380 | L | To be filed in February 2027 | 1 Design | 1,750 | 190 | not tendered |
| ML-14 | Casa del Pievano | Residence, 2 suites, operating today | 2 | 95 | L | CILA + seismic deposit | 3 Appointment | 330 | 30 | 205 |
| ML-15 | Il Granaio | Spa: hammam, 2 treatment rooms | 0 | 210 | L | SCIA + landscape authorisation (simplified) | 5 Services first fix | 1,150 | 130 | 700 |
| ML-16 | La Rimessa | Back of house: laundry, plant, staff rooms | 0 | 180 | L | SCIA | 6 Finishes | 610 | 60 | 400 |

Totals: 10 buildings, 3,130 m², 25 keys, one restaurant, one spa, one reception with bar, one back-of-house building. BAC 12,745; contingency 1,660 (13.0% of BAC); budget 14,405, about €4,600/m². Budget per key: residences 165 to 248; hotel 386; villas 1,520 and 1,750 each.

### 9.3 Progress and money at the data date

| ID | Planned % | Actual % | EV | AC | SPI | CPI | EAC | EAC minus budget | Variations approved / pending | Variations as % of works contract | Contractor claims | Contingency left | Burn ratio |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| ML-02 | 99 | 97 | 436 | 441 | 0.98 | 0.99 | 455 | −40 | 12 / 0 | 3.8 | 0 | 33 (73%) | 0.27 |
| ML-05 | 100 | 100 | 645 | 652 | 1.00 | 0.99 | 652 | −58 | 21 / 0 | 4.6 | 0 | 44 (68%) | 0.32 |
| ML-07 | 79 | 68 | 700 | 722 | 0.86 | 0.97 | 1,062 | −118 | 46 / 22 | 9.4 | 0 | 104 (69%) | 0.45 |
| ML-08 | 39 | 38 | 1,786 | 2,178 | 0.97 | 0.82 | 5,732 | +332 | 310 / 190 | 15.2 | 240 | 390 (56%) | 1.17 |
| ML-11 | 76 | 74 | 836 | 862 | 0.97 | 0.97 | 1,165 | −95 | 38 / 0 | 5.0 | 0 | 92 (71%) | 0.40 |
| ML-12 | 30 | 6 | 82 | 84 | 0.20 | 0.97 | 1,400 | −120 | 0 / 0 | 0.0 | 0 | 160 (100%) | 0.00 |
| ML-13 | 5 | 5 | 78 | 78 | 1.00 | 1.00 | 1,560 | −190 | 0 / 0 | 0.0 | 0 | 190 (100%) | 0.00 |
| ML-14 | 4 | 4 | 12 | 12 | 1.00 | 1.00 | 300 | −30 | 0 / 0 | 0.0 | 0 | 30 (100%) | 0.00 |
| ML-15 | 59 | 52 | 530 | 541 | 0.88 | 0.98 | 1,040 | −110 | 27 / 15 | 6.0 | 0 | 103 (79%) | 0.40 |
| ML-16 | 79 | 80 | 440 | 431 | 1.01 | 1.02 | 539 | −71 | 8 / 0 | 2.0 | 0 | 52 (87%) | 0.17 |

Portfolio: EV 5,546 (43.5% of BAC) against PV 6,130 (48.1%); AC 6,001; **SPI 0.91, CPI 0.92**; sum of forecasts at completion 13,904, which is 501 inside the total budget; variations approved 462, pending 227; claims 240; contingency left 1,198 (72%), burn ratio 0.64. The portfolio averages look tolerable. The buildings do not: that contrast is the point of the dataset.

### 9.4 Dates and readiness

| ID | Works start | Baseline finish | Forecast finish | Slip, days | Committed first sellable date | Forecast first sellable date | Slip, days | Days from finish to first sellable date | Construction readiness % | Commercial readiness % |
|---|---|---|---|---|---|---|---|---|---|---|
| ML-02 | 2 Mar 2026 | 18 Dec 2026 | 22 Dec 2026 | +4 | 26 Mar 2027 | 26 Mar 2027 | 0 | 94 | 97 | 70 |
| ML-05 | 12 Jan 2026 | 23 Oct 2026 | 30 Oct 2026 (actual) | +7 | 20 Dec 2026 | 30 Jan 2027 | +41 | 92 | 100 | 10 |
| ML-07 | 16 Mar 2026 | 26 Feb 2027 | 16 Apr 2027 | +49 | 26 Mar 2027 | 21 May 2027 | +56 | 35 | 68 | 15 |
| ML-08 | 4 May 2026 | 30 Nov 2027 | 14 Dec 2027 | +14 | 7 Apr 2028 | 7 Apr 2028 | 0 | 115 | 38 | 5 |
| ML-11 | 1 Apr 2026 | 5 Mar 2027 | 12 Mar 2027 | +7 | 26 Mar 2027 | 30 Apr 2027 | +35 | 49 | 74 | 30 |
| ML-12 | 1 Oct 2026 (planned) | 14 May 2027 | 26 Nov 2027 | +196 | 1 Jun 2027 | 31 Mar 2028 | +304 | 126 | 6 | 0 |
| ML-13 | 1 Sep 2027 | 29 Sep 2028 | 29 Sep 2028 | 0 | 30 Mar 2029 | 30 Mar 2029 | 0 | 182 | 5 | 0 |
| ML-14 | 11 Jan 2027 | 19 Mar 2027 | 19 Mar 2027 | 0 | 26 Mar 2027 | 26 Mar 2027 | 0 | 7 | 4 | 40 |
| ML-15 | 1 Jun 2026 | 30 Apr 2027 | 28 May 2027 | +28 | 1 May 2027 | 12 Jun 2027 | +42 | 15 | 52 | 5 |
| ML-16 | 4 May 2026 | 12 Feb 2027 | 12 Feb 2027 | 0 | 1 Mar 2027 | 1 Mar 2027 | 0 | 17 | 80 | 0 (not applicable) |

Sellable keys, committed against forecast: 20 December 2026, 3 against 0; **26 March 2027, 9 against 7**; 1 June 2027, 10 against 9; 7 April 2028, 24 against 24; 30 March 2029, 25 against 25.

### 9.5 Supporting records

**Permits**

| ID | Building | Procedure | Filed | Statutory term, days | Elapsed at 14 Dec | With authority / with us | Statutory end | Status |
|---|---|---|---|---|---|---|---|---|
| P-01 | ML-12 | Landscape authorisation, ordinary | 18 May 2026 | 105 | 210 | 115 / 95 | 31 Aug 2026 | Open. Request for additions received 25 June, answered 28 September |
| P-02 | ML-12 | Permesso di costruire for the pool | Cannot be filed before P-01 | 90 | — | — | — | Waiting |
| P-03 | ML-07 | Art. 21 authorisation for the variant (painted decoration) | 9 Nov 2026 | 120 | 35 | 35 / 0 | 9 Mar 2027 | Open, in time |
| P-04 | ML-15 | Landscape authorisation, simplified (new openings) | 2 Nov 2026 | 60 | 42 | 42 / 0 | 1 Jan 2027 | Open, in time |
| P-05 | ML-14 | CILA and seismic deposit | 30 Nov and 1 Dec 2026 | — | — | — | — | Filed |
| P-06 | ML-13 | Landscape authorisation, ordinary | Planned February 2027 | 105 | — | — | — | Planned; the programme allows 180 days, not 105 |
| P-07 | ML-05 | Habitability attestation | 9 Nov 2026, 10 days after end of works (limit 15) | — | — | — | — | Filed |
| P-08 | ML-05 | Filing at the SUAP for three more keys | Not prepared | 15 from the change | — | — | — | Not started |

**Variations and claims**

| ID | Building | Description | Reason | k€ | Days | Status |
|---|---|---|---|---|---|---|
| V-01 | ML-08 | Consolidation of first-floor vaults | Unforeseen condition | 140 | 0 | Approved |
| V-03 | ML-08 | Roof timbers replaced beyond the survey | Unforeseen condition | 95 | 0 | Approved |
| V-05 | ML-08 | Lime render on the courtyard front, prescribed by the Soprintendenza | Authority requirement | 75 | 0 | Approved |
| V-07 | ML-08 | Lift shaft moved to the rear stair | Client change | 190 | +14 | Priced 23 November, pending for 21 days |
| R-01 | ML-08 | Three-week stoppage during an archaeological check | Claim | 150 | — | Open |
| R-02 | ML-08 | Extended scaffold hire | Claim | 90 | — | Open |
| V-02 | ML-07 | Underfloor heating in the reception | Client change | 46 | 0 | Approved |
| V-04 | ML-07 | Conservation of painted decoration found under plaster in two rooms | Authority requirement | 22 | +49 | Pending, needs P-03 |
| V-06 | ML-15 | Floor reinforcement for hammam loads | Unforeseen condition | 27 | +14 | Approved |
| V-08 | ML-15 | Steam plant relocated | Design development | 15 | +14 | Pending |
| — | ML-02, ML-05, ML-11, ML-16 | Minor approved variations | Various | 12, 21, 38, 8 | 0 | Approved |

Checks: approved 462, pending 227, claims 240. For ML-08 one-sixth of the works contract is 550; approved plus pending is 500; headroom 50. Contingency left 390 minus pending 190 minus claims 240 = −40.

**Readiness matrix for buildings due by Easter** (D done, P in progress, B blocked, – not started; gates and items as in 6.4)

| Building | G1 | G2 | G3 | G4 | G5 | G6 | G7 | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 | C9 | C10 | Commercial % |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| ML-02 Casa del Forno | P | – | – | – | P | P | – | D | D | D | D | D | – | D | – | – | D | 70 |
| ML-05 Casa delle Logge | D | D | D | D | D | D | D | D | – | – | – | – | – | – | – | – | – | 10 |
| ML-07 La Canonica | B | – | – | – | – | – | – | D | P | – | – | – | – | – | – | – | – | 15 |
| ML-11 Il Frantoio | P | – | – | – | B | – | – | D | D | – | – | D | – | – | – | – | – | 30 |
| ML-14 Casa del Pievano | – | – | – | – | – | – | – | D | D | D | – | – | – | D | – | – | – | 40 |

**Revenue at risk** (assumptions for made-up data, set with an eye to reported Italian five-star averages of about €650 to €700 per night [S24-THRENDS][EURONEWS])

| Building | What is lost | Assumptions | k€ |
|---|---|---|---|
| ML-05 | 20 December to 6 January: 17 nights × 3 keys | 70% occupancy, €620 | 22.1, already lost |
| ML-07 | 26 March to 21 May: 56 nights × 2 suites | 60%, €780 | 52.4 |
| ML-11 | 5 weeks × 6 services × 38 covers | €85 per cover | 96.9 |
| ML-12 | 1 June to 1 November 2027: 153 nights × 1 villa | 60%, €2,400 per night | 220.3 |
| Total still at risk | | | 369.6 |

**Closure**: ML-14 out of sale from 11 January to 25 March 2027. Reservations inside the window: three, 11 room nights (22 to 25 January, 13 to 17 February, 12 to 16 March).

### 9.6 The planted problems and what makes each one obvious

| # | Problem | The numbers | Where the dashboard shows it | The lesson |
|---|---|---|---|---|
| 1 | **Finished but not sellable.** Casa delle Logge | Works ended 30 October; habitability filed 9 November; handed over 27 November; idle 17 days; commercial readiness 10%; holiday window lost | Readiness pair 100 against 10; matrix row full on the left and empty on the right; decision item 1 | The end of works is not the finish line. Nobody owned the hand-over from builders to sales |
| 2 | **Healthy schedule, sick budget.** Palazzo del Podestà | SPI 0.97 but CPI 0.82; forecast 332 over its budget; variations at 15.2% of the works contract, 50 short of the one-sixth line; contingency "56% left" yet negative once pending variations and claims are counted | Money widget, where contingency is split into used, pending, claimed and free; red text on the free amount | Averages hide. The portfolio contingency (72% left) conceals the one building that has none |
| 3 | **A permit at twice its clock.** Podere Le Crete | 210 days against 105; 95 of them were ours; the baseline assumed the statutory term plus a month; the 2027 season is lost (220) | Permit clocks, split by who holds the file; the timeline, where the first sellable date jumps past a whole season | Plan on realistic lead times, measure our own response time, and act on the statutory date |
| 4 | **A small building on the critical path.** La Canonica | 8% of the budget, but it houses the reception and bar that every new key depends on; SPI 0.86; 49 days late; misses Easter by three weeks because a find in a listed building needs an authorisation with a 120-day term | Timeline with the Easter line; decision item 3 | Weight by criticality, not by money. The portfolio SPI of 0.91 does not show it [W-EVM] |

Two smaller signals and one opportunity:

- **Long-lead equipment.** Il Frantoio's building finishes on 12 March, but the kitchen ordered on 23 November with an 18-week lead arrives on 29 March; the restaurant opens on 30 April.
- **Booked nights inside a closure.** Casa del Pievano: three reservations inside the works window and only 7 days between end of works and first arrival.
- **Opportunity.** Casa del Forno will be finished 94 days before its committed first sellable date: it could be sold from February and absorb the displaced reservations.

### 9.7 How the data was generated

A short Python script derived every figure above: planned progress is elapsed time over planned duration for buildings in works; EV = BAC × actual progress; PV = BAC × planned progress; AC = EV ÷ a target CPI, rounded; SPI, CPI, EAC, burn ratio and slips are computed from those. The script is in a session scratch folder that may be cleared: `/private/tmp/claude-501/s/517817672198/scratchpad/dash06/scripts/dataset.py`. The rules in this paragraph are enough to rebuild it.

---

## 10. What this strand means for the other two deliverables

**Home page**

- Tuscan regulation requires a dedicated accessibility section on the property's website, built on the regional schema, with the link clearly highlighted on the home page; it takes effect when the Region's platform is made available [REG47 arts. 2, 61]. The current footer has an accessibility link [BS-HOME]; whether it is the regional schema was not checked.
- The CIN must appear in every listing wherever published [CIN]. A new home page should have a footer slot for it.
- An albergo diffuso is not a star-classified category in Tuscany, and advertising a classification higher than the one held is fined [LR61 arts. 51, 57]. Until a classified hotel exists, "five-star" should describe a standard of service and not be printed as a rating.
- Small consistency points seen while reading the site: the copy says 10 residences and the menu lists 12; the Italian home text gives the distance from Siena in miles; the footer address shows number 16 while an OTA snippet showed number 12 [BS-HOME][BS-RES][EXP].
- The first sellable dates of the construction dashboard are the natural source for an "opening next" block.

**Next 90 days**

- A commercial-readiness checklist per new key (section 6.4) is a concrete first-month deliverable for a role that sits between the site and the booking engine.
- A one-page monthly data sheet from each DL is the minimum input for any real version of the dashboard.
- Baseline the distribution figures against the European benchmark of about 51 to 56% direct [HN-HOTREC24][HN-HOTREC26].
- Put the regulatory dates in the plan: use class from 1 July 2026 for albergo diffuso units; adaptation of existing hotels to the new annexes by 31 October 2027; 15 days for every SUAP filing [LR61][REG47].
- Photography has to be scheduled off construction gates, not off the marketing calendar.

---

## 11. Limits, blocked sources and what remains UNVERIFIED

**Search budget.** The web-search budget shared by all research agents in this run was used up before this strand finished; four queries were refused. From that point I used only direct fetches of specific, known URLs. A follow-up session could close the items below.

**Sources that blocked or failed**: STR glossary, CoStar, Hotel Tech Report and the PMI blog (HTTP 403 on direct fetch); idealista news pages, Borsino Immobiliare and JamesEdition (403); the Ministry of Tourism CIN FAQ (browser verification); a Senate dossier on the landscape reform (empty response); the HOTREC study PDF on a hotel-federation site (redirect loop); the FEMA dashboard FAQ (connection reset twice, search summary only); the regional list of municipalities with civic uses (PDF without extractable text); Few's bullet-graph specification (downloaded, could not be parsed, Wikipedia used instead). The OTA listing was seen only as a search snippet. Annex C of the Tuscan regulation was read from a text extraction of a table: the star-level columns should be checked against the PDF.

**UNVERIFIED items**

1. Real, as opposed to statutory, lead times for landscape and Soprintendenza authorisations and for building permits in the province of Siena.
2. Private-contract practice for SAL frequency, payment certificates, retention percentages and contractor claims (riserve).
3. Typical contingency for heritage conversions; typical split of budget between works, FF&E, OS&E and fees; pre-opening budget norms; the definition of OS&E.
4. The all-in cost range of €3,000 to €5,000/m² for five-star conversions used in the fictional data.
5. Fire-prevention thresholds for hotels (D.P.R. 151/2011) and the national star-classification decree of 2008.
6. Tax on commercial buildings; the 15% rate on farmland rests on an encyclopaedia table.
7. Customary size of the caparra, validity of the proposta d'acquisto, time from preliminare to rogito, notary and agency fees; the two-year cultivation period for agrarian pre-emption.
8. Whether Asciano has civic-use land; whether any Borgo Santo building is individually listed; how the use-class rule of 1 July 2026 applies to the existing units.
9. Whether the regional accessibility platform is live; the outcome of the landscape-authorisation reform bill.
10. Operating ranges for a small rural luxury property: occupancy by season, ADR, lead time, length of stay, cancellation, commission levels; review-platform scales; maintenance and housekeeping conventions; energy benchmarks.
11. Guest registration with the police, tourist tax and statistical reporting obligations.
12. The link between the investors reported by La Nazione and Borgo Santo; whether "Montelarco" collides with a real name.

---

## Sources

Access date for all: 14 December 2026 or the days before. "Fetch tool" means the page was read through the web-fetch tool; "snippet" means only a search-result summary was seen.

**The property and its setting**

- [BS-HOME] Borgo Santo, home page: https://www.borgosanto.com/
- [BS-RES] Borgo Santo, residences list: https://www.borgosanto.com/it/appartamenti-per-soggiorno-vicino-siena
- [NAZ-CHI] La Nazione, 6 August 2024, on Chiusure: https://www.lanazione.it/cronaca/miliardari-borgo-artisti-4af1b47a
- [EXP] Expedia listing (snippet only): https://www.expedia.com/Asciano-Hotels-Albergo-Diffuso-Borgo-Santo.h96934275.Hotel-Information
- [PIT] Regione Toscana, landscape plan, sheet for the Crete area with the decree of 23 May 1972: https://www.regione.toscana.it/documents/10180/404161/ambito_33a_crete_4/b12fe1df-931a-4081-bd8b-9c3fc960e8a1
- [SISMA] Seismic classification of Asciano: https://www.tuttitalia.it/toscana/68-asciano/rischio-sismico/

**Tuscan law (primary texts)**

- [LR61] L.R. Toscana 31 December 2024 n. 61, Testo unico del turismo, coordinated text (arts. 21, 22, 24, 47, 48, 49, 51, 57, 145): http://raccoltanormativa.consiglio.regione.toscana.it/articolo?urndoc=urn:nir:regione.toscana:legge:2024-12-31;61
- [REG47] D.P.G.R. 11 August 2025 n. 47/R, implementing regulation (arts. 2, 17, 21, 24, 61): http://raccoltanormativa.consiglio.regione.toscana.it/articolo?urndoc=urn:nir:regione.toscana:regolamento.giunta:2025-08-11;47/R
  - Annex C, hotel classification requirements: http://raccoltanormativa.consiglio.regione.toscana.it/class/download_doc.php?file_path=regolamento.giunta/2025/regolamento.giunta_2025_47R_a3/regolamento.giunta_2025_47R_a3_v1.pdf
  - Annex J, albergo diffuso minimums: http://raccoltanormativa.consiglio.regione.toscana.it/class/download_doc.php?file_path=regolamento.giunta/2025/regolamento.giunta_2025_47R_a10/regolamento.giunta_2025_47R_a10_v1.pdf
- [LR28] L.R. Toscana 6 June 2025 n. 28, amending the tourism law: https://www.regione.toscana.it/documents/d/guest/lr-28-2025-pdf
- [LR65] L.R. Toscana 10 November 2014 n. 65, territorial government (arts. 134, 135, 142, 149, 151-153, 167-170 bis): http://raccoltanormativa.consiglio.regione.toscana.it/articolo?urndoc=urn:nir:regione.toscana:legge:2014-11-10;65
- [USI-G] Regione Toscana, list of municipalities with civic uses (not readable): https://www.regione.toscana.it/documents/10180/11285208/Allegato_G_Elenco_comuni_usi_civici.pdf/410695d7-7661-4087-bc05-a57f1a03e770

**National law: cultural heritage and landscape code (D.Lgs. 42/2004)**

- [C13] https://www.brocardi.it/codice-dei-beni-culturali-e-del-paesaggio/parte-seconda/titolo-i/capo-i/art13.html
- [C15] https://www.brocardi.it/codice-dei-beni-culturali-e-del-paesaggio/parte-seconda/titolo-i/capo-i/art15.html
- [C21] https://www.brocardi.it/codice-dei-beni-culturali-e-del-paesaggio/parte-seconda/titolo-i/capo-iii/sezione-i/art21.html
- [C22] https://www.brocardi.it/codice-dei-beni-culturali-e-del-paesaggio/parte-seconda/titolo-i/capo-iii/sezione-i/art22.html
- [C59] https://www.brocardi.it/codice-dei-beni-culturali-e-del-paesaggio/parte-seconda/titolo-i/capo-iv/sezione-i/art59.html
- [C60] https://www.brocardi.it/codice-dei-beni-culturali-e-del-paesaggio/parte-seconda/titolo-i/capo-iv/sezione-ii/art60.html
- [C61] https://www.brocardi.it/codice-dei-beni-culturali-e-del-paesaggio/parte-seconda/titolo-i/capo-iv/sezione-ii/art61.html
- [C142] https://www.brocardi.it/codice-dei-beni-culturali-e-del-paesaggio/parte-terza/titolo-i/capo-ii/art142.html
- [C146] https://www.brocardi.it/codice-dei-beni-culturali-e-del-paesaggio/parte-terza/titolo-i/capo-iv/art146.html
- [DPR31] D.P.R. 31/2017, simplified landscape authorisation: https://www.bosettiegatti.eu/INFO/NORME/statali/2017_0031.htm
- [DPR31-L] Regione Lombardia, explanatory page on the simplified procedure: https://www.regione.lombardia.it/ambiente-e-territorio/paesaggio/autorizzazione-paesaggistica-semplificata-di-competenza-regionale
- [REFORM] Chamber of Deputies, hearing memorandum on bill C. 2606: https://documenti.camera.it/leg19/documentiAcquisiti/COM08/Audizioni/leg19.com08.Audizioni.Memoria.PUBBLICO.ideGes.81234.04-02-2026-14-37-05.911.pdf

**National law: building code (D.P.R. 380/2001)**

- [T6bis] https://www.brocardi.it/testo-unico-edilizia/parte-i/titolo-ii/capo-i/art6bis.html
- [T9bis] https://www.brocardi.it/testo-unico-edilizia/parte-i/titolo-ii/capo-i/art9bis.html
- [T10] https://www.brocardi.it/testo-unico-edilizia/parte-i/titolo-ii/capo-ii/sezione-i/art10.html
- [T15] https://www.brocardi.it/testo-unico-edilizia/parte-i/titolo-ii/art15.html
- [T20] https://www.brocardi.it/testo-unico-edilizia/parte-i/titolo-ii/capo-ii/sezione-iii/art20.html
- [T22] https://www.brocardi.it/testo-unico-edilizia/parte-i/titolo-ii/capo-iii/art22.html
- [T23] https://www.brocardi.it/testo-unico-edilizia/parte-i/titolo-ii/capo-iii/art23.html
- [T24] https://www.brocardi.it/testo-unico-edilizia/parte-i/titolo-iii/capo-i/art24.html
- [T46] https://www.brocardi.it/testo-unico-edilizia/parte-i/titolo-iv/capo-ii/art46.html
- [T67] https://www.brocardi.it/testo-unico-edilizia/parte-ii/capo-ii/sezione-i/art67.html
- [T94] https://www.brocardi.it/testo-unico-edilizia/parte-ii/capo-iv/sezione-ii/art94.html
- [T94bis] https://www.brocardi.it/testo-unico-edilizia/parte-ii/capo-iv/sezione-ii/art94bis.html

**National law: civil code, agrarian pre-emption, site safety, CIN, taxes**

- [CC1385] https://www.brocardi.it/codice-civile/libro-quarto/titolo-ii/capo-v/sezione-ii/art1385.html
- [CC1659] https://www.brocardi.it/codice-civile/libro-quarto/titolo-iii/capo-vii/art1659.html
- [CC1660] https://www.brocardi.it/codice-civile/libro-quarto/titolo-iii/capo-vii/art1660.html
- [CC1661] https://www.brocardi.it/codice-civile/libro-quarto/titolo-iii/capo-vii/art1661.html
- [CC1665] https://www.brocardi.it/codice-civile/libro-quarto/titolo-iii/capo-vii/art1665.html
- [CC1667] https://www.brocardi.it/codice-civile/libro-quarto/titolo-iii/capo-vii/art1667.html
- [CC1669] https://www.brocardi.it/codice-civile/libro-quarto/titolo-iii/capo-vii/art1669.html
- [CC2645bis] https://www.brocardi.it/codice-civile/libro-sesto/titolo-i/capo-i/art2645bis.html
- [AGR8] L. 590/1965 art. 8: https://brocardi.it/disposizioni-sviluppo-proprieta-coltivatrice/titolo-i/art8.html
- [S90] D.Lgs. 81/2008 art. 90: https://www.brocardi.it/testo-unico-sicurezza-sul-lavoro/titolo-iv/capo-i/art90.html
- [S99] D.Lgs. 81/2008 art. 99: https://www.brocardi.it/testo-unico-sicurezza-sul-lavoro/titolo-iv/capo-i/art99.html
- [CIN] D.L. 145/2023 art. 13-ter: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2023-10-18;145~art13ter
- [ADE] Agenzia delle Entrate, guide to buying a home (March 2024 edition): https://www1.agenziaentrate.gov.it/web_app_entrate/guida_acquisto_casa.html
- [REGWIKI] Wikipedia (it), Imposta di registro, table of rates: https://it.wikipedia.org/wiki/Imposta_di_registro
- [ECN-PRE] Euroconference News on taxation of the preliminary contract (snippet): https://www.ecnews.it/fiscale/fisco-e-patrimonio/imposte-indirette/tassazione-preliminare-con-registro-non-superiore-al-definitivo/
- [NOT122] Consiglio Nazionale del Notariato, study n. 122 of 24 March 2025 (snippet): https://www.dirittobancario.it/wp-content/uploads/2025/04/Studio.-Consiglio-Nazionale-Notariato-24-marzo-2025-n.-122.pdf
- [ECN-CAT] Euroconference News on cadastral conformity (snippet): https://www.ecnews.it/legale/diritto-civile/diritti-reali-e-condominio/la-conformita-catastale-degli-immobili-nei-trasferimenti-immobiliari/
- [APE-CERT] Certifico, APE sanctions and validity of sale contracts: https://certifico.com/costruzioni/documenti-costruzioni/documenti-riservati-costruzioni/ape-sanzioni-e-validita-contratti-compravendita-immobiliare
- [APE-ANCE] ANCE, when the APE is mandatory in sales: https://ance.it/2014/11/vendite-immobiliari-quando-obbligatorio-l-ape/

**Property prices (asking prices)**

- [MI-ASC] https://www.mercato-immobiliare.info/toscana/siena/asciano/chiusure.html
- [RA-ASC] https://realadvisor.it/it/mercato-immobiliare/comune-asciano-it
- [CAASA-ASC] https://www.caasa.it/toscana/siena/asciano/vendita-65f4b292-opinione.html
- [TROVIT] https://case.trovit.it/casa-ristrutturare-asciano (snippet; blocks scripted access)
- [IDEAL-CAGGIO] https://www.idealista.it/immobile/31330727/ (snippet; blocks scripted access)
- [MI-CDO] https://www.mercato-immobiliare.info/toscana/siena/castiglione-d-orcia/quotazione-casale.html
- [WIKICASA-SQ] https://www.wikicasa.it/quotazione-immobili/san-quirico-d-orcia/ (snippet; blocks scripted access)
- [CAASA-PIENZA] https://www.caasa.it/toscana/siena/pienza/vendita-65d0ef2d-opinione.html

**Construction cost, programmes, definitions**

- [HORWATH] Horwath HTL, Italy: Construction and Renovation Costs in Hospitality: https://horwathhtl.com/wp-content/uploads/2024/09/Industry-Report_ITALY_Construction-Renovation-Costs.pdf
- [ISTAT-IDX] Chamber of Commerce of Milan, Monza Brianza and Lodi, ISTAT construction cost index: https://www.milomb.camcom.it/en/indici-istat-costo-di-costruzione
- [IFA] Italia for Americans, Tuscan farmhouse renovation costs (trade guide): https://italiaforamericans.netlify.app/regions/tuscany/farmhouse-renovation-costs
- [INFOBUILD] Infobuild, restoring a farmhouse: https://www.infobuild.it/approfondimenti/ristrutturare-un-casale-tradizione-design/
- [NAZ-LORO] La Nazione, five-star resort at Loro Ciuffenna: https://www.lanazione.it/arezzo/cronaca/resort-lusso-ex-albergo-loro-ciuffenna-3fc18805
- [HN-CORINTHIA] Hospitality Net, Corinthia Borgo di Perolla (fetch tool): https://www.hospitalitynet.org/announcement/41014246/corinthia-hotels-expands-italian-portfolio-with-new-tuscan-resort-borgo-di-perolla
- [QT-CHAPTER] Quality Travel, Chapter Chianti, 24 April 2026: https://www.qualitytravel.it/nel-cuore-della-toscana-apre-il-nuovo-chapter-chianti/187501
- [WIKI-DL] Wikipedia (it), Direttore dei lavori: https://it.wikipedia.org/wiki/Direttore_dei_lavori
- [WIKI-CME] Wikipedia (it), Computo metrico estimativo: https://it.wikipedia.org/wiki/Computo_metrico_estimativo
- [W-FFE] Wikipedia, Furniture, fixtures and equipment: https://en.wikipedia.org/wiki/Furniture,_fixtures_and_equipment_(accounting)
- [W-PUNCH] Wikipedia, Punch list: https://en.wikipedia.org/wiki/Punch_list

**Hotel operations and market**

- [W-REVPAR] https://en.wikipedia.org/wiki/RevPAR
- [W-TREVPAR] https://en.wikipedia.org/wiki/TRevPAR
- [W-GOPPAR] https://en.wikipedia.org/wiki/GOPPAR
- [LH-OTB] Lighthouse, guide to on-the-books: https://www.mylighthouse.com/resources/blog/ultimate-guide-to-otb
- [HN-HOTREC24] Hospitality Net on the HOTREC distribution study 2024 (fetch tool): https://www.hospitalitynet.org/news/4122738.html
- [HN-HOTREC26] Hospitality Net, opinion by a Booking.com public-affairs author on the 2026 study (fetch tool; interested party): https://www.hospitalitynet.org/opinion/4134496/hotel-distribution-is-not-a-zero-sum-game
- [S24-THRENDS] Il Sole 24 Ore, 1 November 2025, on the Thrends luxury hospitality report: https://en.ilsole24ore.com/art/italy-second-super-destination-world-luxury-tourism-AHH21gTD
- [S24-EY] Il Sole 24 Ore, 25 February 2026, hotel investment and city performance: https://en.ilsole24ore.com/art/hotel-conversions-and-development-drive-luxury-market-AI3rSlJB
- [EURONEWS] Euronews, 9 November 2026, Demoskopika figures on luxury tourism (fetch tool): https://www.euronews.com/2026/11/09/italys-luxury-tourism-hits-104bn-but-25-provinces-lack-5-star-hotels
- [HN-MB] Hospitality Net, Market Beat Italy FY 2025 (fetch tool): https://www.hospitalitynet.org/opinion/4132409/market-beat-italy-fy-2025

**Dashboard design, reporting and earned value**

- [FEW-DC] Stephen Few, Dashboard Confusion: https://www.perceptualedge.com/articles/ie/dashboard_confusion.pdf
- [FEW-CP] Stephen Few, Common Pitfalls in Dashboard Design: https://www.perceptualedge.com/articles/Whitepapers/Common_Pitfalls.pdf
- [W-BULLET] Wikipedia, Bullet graph: https://en.wikipedia.org/wiki/Bullet_graph (Few's own specification, not parsed: https://www.perceptualedge.com/articles/misc/Bullet_Graph_Design_Spec.pdf)
- [W-SPARK] Wikipedia, Sparkline: https://en.wikipedia.org/wiki/Sparkline
- [W-EVM] Wikipedia, Earned value management: https://en.wikipedia.org/wiki/Earned_value_management
- [FEMA] FEMA, dashboard FAQ on SPI and CPI colour bands (snippet only): https://hazards.fema.gov/femaportal/usercare/faq/dash02.htm
- [INFOR] Infor documentation, overall project performance thresholds: https://docs.infor.com/pcl/10.5.1/en-us/pclolh/pages/PCL_PM_W_OverallProjectPerformance.html
- [DELTEK] Deltek, earned value reporting thresholds: https://www.deltek.com/en-gb/blog/earned-value-reporting-thresholds
- [MASTT] Mastt, monthly report: https://www.mastt.com/glossary/monthly-report
- [DB-REPORT] Designing Buildings, Construction progress report: https://www.designingbuildings.co.uk/wiki/Construction_progress_report
