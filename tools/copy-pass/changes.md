# Copy pass: final changes

Every “badlands” is gone: the pool now looks out over the clay hills (Italian “affacciata sulle Crete”), and “calanchi” is shown once in the first film caption and explained in The land. Repeats between the figures band, the houses text and the Chiusure heading are cut. Lines that sounded like signs, listings or help text are rewritten, and the Italian loses its calques. The pool’s alt text loses the cypress too. Facts, numbers and names are unchanged. Plain fact lines, controls and the lines the brief prescribes (Italian menu, “Note sul marchio”, “Open in a map”, the accessibility promise) stay. Every edit was checked by script: each old text occurs once, no overlaps, tag counts unchanged, and all 26 tests in tests/home.test.mjs pass on an edited copy. The brand notes reach exactly 550 of 550 words, so the Motion note stays as it is.

Exact edits for each change are in changes.json. Same wording also goes into the still page (site/home) wherever it has the text.

## Opening and film

| | English | Italian |
|---|---|---|
| **T001** Browser tab title | unchanged | Old: Borgo Santo \| Albergo diffuso a Chiusure, Crete Senesi (concept) |
| |  | New: Borgo Santo \| Albergo diffuso a Chiusure, nelle Crete Senesi (concept) |
| | Why: Italian wants the preposition before the area name, not a list-style apposition. | |
| **T002** Top strip, the concept note (Italian only) | unchanged | Old: Studio di concept per Borgo Santo, di Bettina Ballin. Non è il sito ufficiale: quello è borgosanto.com. |
| |  | New: Concept di Bettina Ballin per Borgo Santo. Non è il sito ufficiale: lo trovate su borgosanto.com. |
| | Why: “Studio di concept” is half translated and “quello è” is clumsy. The English is a plain disclaimer and stays. | |
| **A011** Opening film, alt text of the first picture | Old: Grey clay badlands fall away below green fields and woods in low sun. | Old: Calanchi di argilla grigia scendono sotto campi verdi e boschi, con il sole basso. |
| | New: Grey clay slopes fall away below green fields and woods in low sun. | New: Calanchi d’argilla grigia scendono dal bordo dei campi verdi e dei boschi, nella luce radente. |
| | Why: Screen-reader users heard “badlands” too; in Italian “scendono sotto i campi” sounded as if the slopes ran underground. | |
| **T024-1** Opening film, first caption (Crete Senesi) | Old: Crete Senesi. Clay eroded into badlands, the calanchi, below fields and woods in low sun. Photograph: Alessandro Coyle | Old: Crete Senesi. L’argilla erosa in calanchi sotto i campi e i boschi, con il sole basso. Fotografia: Alessandro Coyle |
| | New: Crete Senesi. The calanchi, grey clay falling away below fields and woods in low sun. Photograph: Alessandro Coyle | New: Crete Senesi. Calanchi d’argilla grigia al limite dei campi e dei boschi, nella luce radente. Fotografia: Alessandro Coyle |
| | Why: “Clay eroded into badlands” was a geology lesson and the first line a guest meets. Now one image: grey clay falling away below the fields, with the place’s own word in front. | |
| **T024-4** Opening film, fourth caption (its first word shows as the place in the film’s cue) | Old: Dough. Two pairs of hands knead it on a marble table. Photograph: Borgo Santo | Old: L’impasto. Due paia di mani lo lavorano su un tavolo di marmo. Fotografia: Borgo Santo |
| | New: The kitchen. Two pairs of hands knead dough on marble. Photograph: Borgo Santo | New: In cucina. Due paia di mani lavorano l’impasto sul marmo. Fotografia: Borgo Santo |
| | Why: The cue showed “Dough” between “The pool” and “Monte Oliveto Maggiore”. A room reads as a place; the photograph is from the cooking class, which is held in a kitchen. | |
| **T024-6** Opening film, last caption (the hotel’s film, Italian only) | unchanged | Old: Chiusure. Un minuto di film: il paese dall’alto, i vicoli, la piscina e le colline al crepuscolo. Film: Borgo Santo |
| |  | New: Chiusure. Un film di un minuto: il paese dall’alto, i vicoli, la piscina e le colline al crepuscolo. Film: Borgo Santo |
| | Why: “Un minuto di film” is a calque; Italian says “un film di un minuto”. | |
| **T026** Opening screen, the lede under the heading | Old: Borgo Santo is an albergo diffuso: a hotel of twelve houses in the lanes of Chiusure, a hamlet in the Crete Senesi, the clay hills south-east of Siena. | Old: Borgo Santo è un albergo diffuso: dodici case nei vicoli di Chiusure, un paese delle Crete Senesi, le colline d’argilla a sud-est di Siena. |
| | New: Borgo Santo is an albergo diffuso: a hotel of twelve houses in the lanes of Chiusure, a village in the Crete Senesi south-east of Siena. | New: Borgo Santo è un albergo diffuso: dodici case nei vicoli di Chiusure, un paese sulle colline d’argilla delle Crete Senesi, a sud-est di Siena. |
| | Why: Right under “A hamlet above the clay hills”, the English said “hamlet” and “clay hills” again. The Italian left an English-style apposition dangling. | |

## Figures band

| | English | Italian |
|---|---|---|
| **T031** Figures band, the small label | Old: Borgo Santo in three figures | unchanged |
| | New: Borgo Santo in three numbers |  |
| | Why: “In three figures” can read as a three-figure sum, or as people. The Italian already says “numeri”. | |
| **T033** Figures band, text under “12 houses” | Old: Each has a name, from Beatrice to Patrizia, and a full kitchen; they measure from 30 to 120 m² and sleep two to five guests. | Old: Ognuna ha un nome, da Beatrice a Patrizia, e una cucina completa; misurano da 30 a 120 m² e ospitano da due a cinque persone. |
| | New: They measure 30 to 120 m² and sleep two to five guests. | New: Misurano da 30 a 120 m² e ospitano da due a cinque persone. |
| | Why: A data sheet held by a semicolon; it repeated “each has a name” from the houses heading, and “cucina completa” is a calque. The kitchen now stands in the houses text. | |
| **T035** Figures band, text under “2 restaurants and a bar” | Old: Osteria Il Pozzo is on the main square, La Bottega di Licia serves boards of local cured meats and cheeses, and the bar has an interior of wood, felt and marble. | Old: L’Osteria Il Pozzo è sulla piazza principale, La Bottega di Licia serve taglieri di salumi e formaggi del posto e il bar ha interni di legno, feltro e marmo. |
| | New: Osteria Il Pozzo, La Bottega di Licia with its boards of local cured meats and cheeses, and a bar of wood, felt and marble. | New: L’Osteria Il Pozzo, La Bottega di Licia con i suoi taglieri di salumi e formaggi del posto e un bar in legno, feltro e marmo. |
| | Why: “Is on the main square” repeated the head “On the square”, and “the bar has an interior of” read like a listing. | |
| **T037** Figures band, text under “about 100 neighbours” | Old: Chiusure, on record since the eighth century, has about a hundred residents, and a guest is one more neighbour for a while. | Old: Chiusure, documentata dall’VIII secolo, ha circa cento abitanti, e chi arriva è per un po’ un vicino in più. |
| | New: Chiusure has been here since at least the eighth century, and for a while a guest is one more neighbour. | New: Le prime notizie di Chiusure risalgono all’VIII secolo; chi arriva, per un po’, è un vicino in più. |
| | Why: “On record” sounded archival and “about a hundred” repeated the numeral just above. The neighbour line stays. | |

## The houses

| | English | Italian |
|---|---|---|
| **T040** The houses, text beside the heading | Old: They stand in the lanes of Chiusure, measure from 30 to 120 m² and sleep from two to five guests. Every house has a full kitchen, Wi-Fi and air conditioning. | Old: Sono nei vicoli di Chiusure, misurano da 30 a 120 m² e ospitano da due a cinque persone. Ognuna ha una cucina completa, il Wi-Fi e l’aria condizionata. |
| | New: They are spread through the village, each with a full kitchen, Wi-Fi and air conditioning. | New: Sono sparse per il paese e ognuna ha una cucina attrezzata, il Wi-Fi e l’aria condizionata. |
| | Why: It repeated the figures band almost word for word and was the third “in the lanes of Chiusure” in a row. Sizes and guests stay in the figures band. | |
| **A018** The houses, alt text of the Patrizia photograph (Italian only) | unchanged | Old: Nella casa Patrizia le travi scure sovrastano un pavimento di piastrelle decorate, poltrone color petrolio e finestre ad arco; oltre, la cucina. |
| |  | New: Nella casa Patrizia, travi scure, un pavimento di piastrelle decorate, poltrone color petrolio e finestre ad arco; in fondo, la cucina. |
| | Why: “Le travi scure sovrastano…” made the beams loom over the windows; a plain list reads more clearly aloud. | |
| **A019** The houses, alt text of the Caterina photograph (Italian only) | unchanged | Old: Nella casa Caterina il fuoco arde nel camino, accanto a due poltrone chiare; oltre, una cucina bianca e il tavolo da pranzo. |
| |  | New: Nella casa Caterina il camino è acceso, accanto a due poltrone chiare; oltre, una cucina bianca e il tavolo da pranzo. |
| | Why: “Il fuoco arde nel camino” is literary for an alt text. | |
| **T042** The houses, Caterina caption | Old: Caterina. The fireplace of a house built against the old walls. Photograph: Borgo Santo | Old: Caterina. Il camino di una casa addossata alle vecchie mura. Fotografia: Borgo Santo |
| | New: Caterina. The fireplace of a house built against the old village walls. Photograph: Borgo Santo | New: Caterina. Il camino di una casa addossata alle antiche mura. Fotografia: Borgo Santo |
| | Why: “The old walls”: which walls? They are the village’s. In Italian “vecchie mura” sounds run-down; “antiche mura” is the idiom. | |

## The pool

| | English | Italian |
|---|---|---|
| **T058** The pool, the large statement | Old: An infinity pool among olive trees and lavender, facing the badlands, for guests only. | Old: Una piscina a sfioro tra gli ulivi e la lavanda, affacciata sui calanchi, riservata agli ospiti. |
| | New: An infinity pool for guests, among olive trees and lavender, looking out over the clay hills. | New: Una piscina a sfioro per gli ospiti, tra gli ulivi e la lavanda, affacciata sulle Crete. |
| | Why: “Facing the badlands” suggested the American West, and “for guests only” sounded like a sign on a gate. The pool looks over the Crete, which the dossiers confirm. | |
| **T059** The pool, the link (Italian only) | unchanged | Old: Di più sulla piscina |
| |  | New: La piscina da vicino |
| | Why: “Di più sulla piscina” is an elliptical calque of “More about”. A short noun phrase, like “Le dodici case, una per una”. | |
| **A020** The pool, alt text of the photograph | Old: At the edge of the pool the water lies still among olive trees, with a cypress and hills in haze beyond. | Old: Sul bordo della piscina l’acqua è ferma tra gli ulivi; oltre, un cipresso e le colline che sfumano nella foschia. |
| | New: At the edge of the pool the water lies still, with olive trees around it and hills in haze beyond. | New: Sul bordo della piscina l’acqua è ferma, tra gli ulivi; oltre, le colline che sfumano nella foschia. |
| | Why: You asked for the cypress to go from the pool’s words; and water cannot “lie among olive trees”. | |
| **T060** The pool, caption beside the photograph | Old: The pool. Its still edge, olive trees against the sky, the hills in haze beyond. Photograph: Borgo Santo | Old: La piscina. L’acqua ferma sul bordo, gli ulivi contro il cielo; oltre, le colline nella foschia. Fotografia: Borgo Santo |
| | New: The pool. Still water to the edge, olive branches against the sky, hills in haze beyond. Photograph: Borgo Santo | New: La piscina. L’acqua ferma fino al bordo, rami d’ulivo contro il cielo; oltre, le colline nella foschia. Fotografia: Borgo Santo |
| | Why: “Its still edge” made the reader work out what was still. Now the water itself, and the olive branches that are in the picture. | |

## The table

| | English | Italian |
|---|---|---|
| **A021** The table, alt text of the Osteria photograph (Italian only) | unchanged | Old: A mezzogiorno il dehors dell’Osteria Il Pozzo è sotto un ombrellone, in piazza, davanti a una casa di mattoni con le persiane verdi. |
| |  | New: A mezzogiorno il dehors dell’Osteria Il Pozzo, sotto un ombrellone in piazza, sta di fronte a una casa di mattoni con le persiane verdi. |
| | Why: “Davanti a una casa” put the terrace in front of the house rather than opposite it, and the word order was stiff. | |
| **T065** The table, caption of the bar photograph (Italian only) | unchanged | Old: Il bar. Una parete di bottiglie illuminata, dietro due tavoli di marmo verde. Fotografia: Borgo Santo |
| |  | New: Il bar. Due tavoli di marmo verde e, dietro, una parete illuminata di bottiglie. Fotografia: Borgo Santo |
| | Why: The adjective sat in the wrong place and “dietro” was ambiguous: behind the tables, or tables behind? | |
| **T067** The table, Osteria Il Pozzo | Old: Osteria Il Pozzo is on the main square. Its own page is also where you reserve a table. | Old: L’Osteria Il Pozzo è sulla piazza principale. Dalla sua pagina si prenota anche un tavolo. |
| | New: Osteria Il Pozzo is on the main square, and you can book a table online. | New: L’Osteria Il Pozzo è sulla piazza principale; potete prenotare un tavolo online. |
| | Why: “Its own page is also where you reserve a table” read like website help text; “si prenota” broke the “voi” used everywhere else. | |
| **T070** The table, La Bottega di Licia (English only) | Old: La Bottega di Licia is the village’s historic bar and grocery. It serves boards of local cured meats and cheeses. | unchanged |
| | New: La Bottega di Licia has long been the village’s café and grocery. It serves boards of local cured meats and cheeses. |  |
| | Why: “Historic” is brochure language, and “bar” here, next to “The bar” below, made English readers count two pubs. | |
| **T071** The table, the Bottega link (Italian only) | unchanged | Old: Di più sulla Bottega |
| |  | New: La Bottega da vicino |
| | Why: The same “Di più su” calque. | |
| **T073** The table, the bar | Old: The bar is on the square. It has an interior of wood, felt and marble. | Old: Il bar è sulla piazza. Ha interni di legno, feltro e marmo. |
| | New: The bar is on the square. Inside, wood, felt and marble. | New: Il bar è in piazza. Dentro, legno, feltro e marmo. |
| | Why: “It has an interior of” read like an inventory. | |
| **T074** The table, the bar link (Italian only) | unchanged | Old: Di più sul bar |
| |  | New: Il bar da vicino |
| | Why: The same “Di più su” calque. | |
| **T076** The table, Amant | Old: The house label is Amant: organic extra-virgin olive oil, and wines that Amant selects and bottles (a Brunello di Montalcino, a Rosso di Montalcino and a white). | Old: Amant è l’etichetta della casa: olio extravergine d’oliva biologico e vini che Amant seleziona e imbottiglia (un Brunello di Montalcino, un Rosso di Montalcino e un bianco). |
| | New: Amant is Borgo Santo’s own label: organic extra-virgin olive oil, and wines it selects and bottles, a Brunello di Montalcino, a Rosso di Montalcino and a white. | New: Amant è l’etichetta della casa: un olio extravergine d’oliva biologico e i vini che seleziona e imbottiglia, un Brunello di Montalcino, un Rosso di Montalcino e un bianco. |
| | Why: The name came twice under a heading that already gives it; the brackets read like a catalogue; “the house label” could mean one of the twelve houses. | |

## Chiusure

| | English | Italian |
|---|---|---|
| **T082** Chiusure, the village text | Old: Chiusure is a hamlet of Asciano, at 401 m on a ridge of the Crete Senesi. It has been on record since the eighth century, and about a hundred people live here. | Old: Chiusure è una frazione di Asciano, a 401 metri su un crinale delle Crete Senesi. È documentata dall’VIII secolo e oggi vi abitano circa cento persone. |
| | New: Chiusure is a hamlet of Asciano, at 401 m on a ridge of the Crete Senesi. It was first recorded in the eighth century. | New: Chiusure è una frazione di Asciano, a 401 metri su un crinale delle Crete Senesi. È documentata dall’VIII secolo. |
| | Why: “On record” read like a register, and “about a hundred people” repeated the heading just above. The first sentence is a plain fact line and stays. | |
| **T083** Chiusure, the village link (Italian only) | unchanged | Old: Di più su Chiusure |
| |  | New: Chiusure da vicino |
| | Why: The same “Di più su” calque. | |
| **T086** Chiusure, the abbey text | Old: The Abbey of Monte Oliveto Maggiore is 2.7 km away by road. Begun in 1313, it is still a working monastery. In its Great Cloister, more than thirty frescoes by Luca Signorelli and Sodoma tell the life of St Benedict. The abbey is open to visitors every day, and the monks sing Vespers at 18:30. Please check the time on the abbey’s own website before you go. | Old: L’abbazia di Monte Oliveto Maggiore è a 2,7 km di strada. Costruita a partire dal 1313, è ancora oggi un monastero attivo. Nel Chiostro Grande, più di trenta affreschi di Luca Signorelli e del Sodoma raccontano la vita di San Benedetto. È aperta ai visitatori tutti i giorni, e alle 18:30 i monaci cantano i Vespri: prima di andare, verificate l’orario sul sito dell’abbazia. |
| | New: The Abbey of Monte Oliveto Maggiore is 2.7 km away by road. Begun in 1313, it is still a working monastery. In its Great Cloister, more than thirty frescoes by Luca Signorelli and Sodoma tell the life of St Benedict. The abbey is open every day, and the monks sing Vespers at 18:30. Before you go, check the time on the abbey’s website. | New: L’abbazia di Monte Oliveto Maggiore è a 2,7 km di strada. Nata nel 1313, è ancora oggi abitata dai monaci. Nel Chiostro Grande, più di trenta affreschi di Luca Signorelli e del Sodoma raccontano la vita di San Benedetto. È aperta ai visitatori tutti i giorni, e alle 18:30 i monaci cantano i Vespri: prima di andare, verificate l’orario sul sito dell’abbazia. |
| | Why: “Please check the time on the abbey’s own website” sounded like a notice board. In Italian “costruita a partire dal” and “monastero attivo” are calques. | |

## The land

| | English | Italian |
|---|---|---|
| **T089** The land, text under the large statement | Old: Chiusure stands on the clay, just north of the Val d’Orcia. Below the village the clay is eroded into badlands, the calanchi: grey slopes that fall away beneath fields and woods. The landscape around the village and the abbey next door is protected. | Old: Chiusure sorge sull’argilla, appena a nord della Val d’Orcia. Sotto il paese l’argilla, erosa, forma i calanchi: pendii grigi che scendono sotto i campi e i boschi. Il paesaggio intorno a Chiusure e alla vicina abbazia è tutelato. |
| | New: Chiusure is built on clay, just north of the Val d’Orcia. Below the village the clay has worn away into the calanchi, bare grey slopes that begin where the fields and woods end. The landscape around the village and the abbey next door is protected. | New: Chiusure sorge sull’argilla, appena a nord della Val d’Orcia. Sotto il paese l’erosione ha scavato nell’argilla i calanchi, pendii grigi e nudi che cominciano dove finiscono i campi e i boschi. Il paesaggio intorno a Chiusure e alla vicina abbazia è tutelato. |
| | Why: “Eroded into badlands” was textbook language, “stands on the clay” sounded odd, and “slopes that fall away beneath fields” left unclear what lay under what. This is where “calanchi” is explained. | |
| **T092** The land, the artichoke | Old: The village has an artichoke of its own: the carciofo di Chiusure, a local variety, which it celebrates with a four-day festival at the end of April. | Old: Il paese ha un carciofo tutto suo, il carciofo di Chiusure: una varietà locale a cui, a fine aprile, dedica una festa di quattro giorni. |
| | New: The village has an artichoke of its own, the carciofo di Chiusure, and celebrates it with a four-day festival at the end of April. | New: Il paese ha un carciofo tutto suo, il carciofo di Chiusure, e a fine aprile gli dedica una festa di quattro giorni. |
| | Why: “Of its own” and “a local variety” said the same thing twice, so the sentence sagged in the middle. | |
| **T097** The land, list item 01 (English only) | Old: Truffle hunting with local hunters and their dogs | unchanged |
| | New: Out with local truffle hunters and their dogs |  |
| | Why: “Truffle hunting with local hunters” stumbled aloud, and a bare “hunters” brought guns to mind. | |
| **T098** The land, list item 02 | Old: A cooking class on fresh pasta and ragù with the house cook | Old: Un corso di cucina su pasta fresca e ragù, con il cuoco di casa |
| | New: Making fresh pasta and ragù with Borgo Santo’s cook | New: Una lezione di cucina con il cuoco di Borgo Santo: pasta fresca e ragù |
| | Why: “A cooking class on fresh pasta” sounded like a course catalogue, and “the house cook” could mean one of the twelve houses. In Italian “corso” means several sessions. | |
| **T100** The land, list item 04 (Italian only) | unchanged | Old: Uscite in e-bike, con una guida su richiesta |
| |  | New: Escursioni in e-bike, con guida su richiesta |
| | Why: “Uscite in e-bike” sounded like a club timetable. | |
| **T101** The land, list item 05 | Old: Wine tastings, in the house or on visits to estates in Montalcino and Chianti Classico | Old: Degustazioni di vino, in casa o in visita a tenute di Montalcino e del Chianti Classico |
| | New: Wine tastings, at Borgo Santo or at estates in Montalcino and Chianti Classico | New: Degustazioni di vino a Borgo Santo o nelle cantine di Montalcino e del Chianti Classico |
| | Why: “In the house” could mean the guest’s own house; “in visita a tenute” is translated syntax. | |
| **T104** The land, link to the activities (Italian only) | unchanged | Old: Chiedeteci per e-mail Di più su ciascuna attività |
| |  | New: Chiedeteci per e-mail Le attività, una per una |
| | Why: “Di più su ciascuna attività” is a wordy calque; it now echoes “Le dodici case, una per una”. | |

## Getting here and footer

| | English | Italian |
|---|---|---|
| **T109** Getting here, link to the current site (Italian only) | unchanged | Old: Aprite la mappa Di più su dove siamo |
| |  | New: Aprite la mappa Dove siamo |
| | Why: “Di più su dove siamo” is awkward when the page it opens is simply “Dove siamo”. | |
| **A029** Footer, label of the credits block, read aloud by screen readers (Italian only) | unchanged | Old: Titoli di coda |
| |  | New: Crediti |
| | Why: “Titoli di coda” is a film pun that falls flat when announced; Italian sites say “Crediti”. | |
| **T147** Footer, the photographs note (Italian only) | unchanged | Old: Fotografie: Borgo Santo, dal sito attuale, mostrate qui per uno studio di concept privato. |
| |  | New: Fotografie: Borgo Santo, tratte dal sito attuale e usate qui per un concept privato. |
| | Why: “Mostrate qui per uno studio di concept privato” is a stiff calque. | |

## Brand notes (English only)

| | English | Italian |
|---|---|---|
| **brand-colours** Brand notes, Colours paragraph | Old: The village at dusk and the last screen turn to ink, with lighter Cielo and Stoppia. | unchanged |
| | New: The village at dusk and the last screen turn to ink, with Cielo and Stoppia lightened. |  |
| | Why: “With lighter Cielo and Stoppia” did not say lighter than what. Same word count. | |
| **brand-swatch** Brand notes, role of the Creta swatch | Old: Mats and rules | unchanged |
| | New: Frames and lines |  |
| | Why: “Mats and rules” is framer’s and typesetter’s jargon for a hotel team. | |
| **brand-table** Brand notes, before and after table, the After cell on text over photographs | Old: Text on paper; on the opening, the menu and one sentence. | unchanged |
| | New: Text on paper; the opening carries only the menu and one sentence. |  |
| | Why: “On the opening, the menu and one sentence” read as a list of three things. One word more: <main> reaches exactly 550. | |

## Questioned, and staying as they are

- T127 Accessibility, “we will tell you exactly”: your own line, quoted word for word in the brief; it reads as a confident promise, and the Italian already completes it.
- T004, T005, T007 Italian menu “Le Case · La Tavola · La Terra”: prescribed by the brief; sentence case (“Le case”) would be more Italian, your call.
- T003 “Note sul marchio”: prescribed by the brief; “Note sul brand” would be the studio word, your call.
- T109 English “Open in a map”: prescribed by the brief and plain enough for a link.
- T002 English concept note: a plain disclaimer that must say outright it is not the official site.
- T082 first sentence, “a hamlet of Asciano, at 401 m”: a plain fact line; “in the municipality of” and “belongs to Asciano” both read worse.
- T086 “Begun in 1313”: confirmed in the fact-check (Tolomei withdrew there in 1313, charter 1319); only the Italian verb changes.
- T088 “The Crete Senesi are the bed of an ancient sea”: a clear image the scene is built around; readers praised it.
- T036 “In the village, about 100 neighbours”: the comma is needed where the label sits over the numeral.
- T041 “decorative ceramics”: the hotel’s own description of Patrizia; “painted tiles” would be a guess.
- T094 “laid by hand”: the photograph shows a hand laying the artichokes in the basket.
- T095 “Out on the land” / “Fuori porta”: a quiet heading for the list; the Italian is natural.
- T024-2 “purple flowers”: describes what the aerial photograph shows; lavender cannot be told from the air.
- A013 the striped hat: the photograph could not be checked without an outside request; look at the lane frame before changing it.
- T117 “36 to 38 km by road”: the research gives a range, not two routes, so no reason can be added.
- T070 Italian “lo storico bar e alimentari del paese”: natural Italian, unlike the English “historic”.
- T076 Italian “l’etichetta della casa”: the normal idiom, as in vino della casa.
- Brand notes, Motion note “Nothing outpaces a camera … reduced motion stills the page”: <main> now stands at 550 of 550 words, and every clearer wording needs two to ten more; trim elsewhere first if you want it plainer.
- Brand notes, Stoppia “Large figures only”: in a design note “figures” means numerals.
- “hamlet” in the heading, the meta description, an alt text and the progress rail: the lede and village text now say “village”, so the mix avoids repetition.
- Progress rail “08 · Prenotare”: a short chapter name; it need not match the label “Per prenotare”.
- Hidden film subtitle T020, “twelve houses in the lanes of Chiusure”: film only, and the lede says the same thing in a fuller form.
- Proposed “Altro su…” and “Tutto su…” for the Italian links: “Altro” reads as a clipped menu button and “Tutto” overpromises; “… da vicino” was used instead.
