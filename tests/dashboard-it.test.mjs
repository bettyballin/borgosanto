// The Italian version of "This morning at Borgo Montecalendro" (spec section 12): buildView(data, "it"), it.html and
// about-it.html. The Italian view must carry exactly the English figures, and the Italian screen must print no
// English, Italian number and date forms, the wording rules, and the same drawing as the English screen.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { buildView } from "../site/dashboard/js/model.js";
import { formatIt, prep, feminine } from "../site/dashboard/js/model-it.js";
import { renderMain, renderMasthead, renderStrip, renderPlan, WORDS } from "../site/dashboard/js/render.js";

const file = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const raw = file("site/dashboard/data/portfolio.json");
const data = JSON.parse(raw);
const en = buildView(data);
const it = buildView(data, "it");
const main = renderMain(it);
const mast = renderMasthead(it);
const PAGES = { index: file("site/dashboard/index.html"), it: file("site/dashboard/it.html"), about: file("site/dashboard/about.html"), aboutIt: file("site/dashboard/about-it.html") };

const decode = (s) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");
const textOf = (html) => decode(html.replace(/<desc[^>]*>[\s\S]*?<\/desc>/g, (m) => ` ${m} `).replace(/<\/?(span|b|i|em|a|abbr)\b[^>]*>/g, "").replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
const labelsOf = (html) => [...html.matchAll(/aria-label="([^"]*)"/g)].map((m) => decode(m[1]));
/** What a reader of the Italian screen meets, with every house detail and info text opened (they are in the markup,
 * hidden): the text, the names of the buttons and regions, the plan's description. The language switch is left out:
 * its English link is marked lang="en" and leads to the English page. */
const noSwitch = (html) => html.replace(/<nav class="lang"[\s\S]*?<\/nav>/g, "");
const screen = `${textOf(noSwitch(mast))} ${textOf(main)} ${labelsOf(main).join(" ")}`;
const aboutText = textOf(noSwitch(PAGES.aboutIt).replace(/<head>[\s\S]*<\/head>/, ""));
/** The international trade terms the info texts set in brackets after the plain Italian word. */
const TERMS = Object.values(it.info).flat(2).map((p) => p.term).filter(Boolean);
const withoutTerms = (s) => TERMS.reduce((t, term) => t.split(`(${term})`).join(" "), s);

test("italian view: every value is the English one (walked through both views); only words change", () => {
  let values = 0, strings = 0;
  const walk = (a, b, path) => {
    if (typeof a === "string") { assert.equal(typeof b, "string", path); strings++; return; }
    if (a && typeof a === "object") {
      assert.ok(b && typeof b === "object", path);
      assert.equal(Array.isArray(a), Array.isArray(b), path);
      if (Array.isArray(a)) assert.equal(a.length, b.length, path);
      for (const k of Object.keys(a)) { assert.ok(k in b, `${path}.${k}`); walk(a[k], b[k], `${path}.${k}`); }
      return;
    }
    values++;
    assert.ok(Object.is(a, b), `${path}: ${a} vs ${b}`);
  };
  walk(en, it, "view");
  assert.ok(values > 3000 && strings > 1000, `${values} values, ${strings} strings`);
  // codes stay codes, so the screen draws from the same ids, states and order
  assert.deepEqual(it.twoWeeks.order, en.twoWeeks.order);
  assert.deepEqual(it.houses.map((h) => [h.id, h.setting, h.mapLabel, h.today.state]), en.houses.map((h) => [h.id, h.setting, h.mapLabel, h.today.state]));
  // and the English view has no trace of the Italian one
  assert.equal(en.meta.lang, undefined);
  assert.equal(it.meta.lang, "it");
  assert.equal(buildView(data, "en").headline.sentence, en.headline.sentence);
});

test("italian view: the figures are written again in Italian form, from the same values", () => {
  assert.equal(it.twoWeeks.freeValue.text, "16.770\u00a0€");
  assert.equal(it.month.revenue.text, "68.160\u00a0€");
  assert.equal(it.month.commission.text, "4.230\u00a0€");
  assert.equal(it.guestScore.text, "8,9");
  assert.equal(it.today.howFull.text, en.today.howFull.text);
  assert.equal(it.meta.dataDateText, "giovedì 17 dicembre 2026");
  assert.equal(it.decisions[2].deadlineDate, "mar 22 dic");
  assert.deepEqual(it.twoWeeks.nights.slice(0, 7).map((n) => n.weekday), ["gio", "ven", "sab", "dom", "lun", "mar", "mer"]);
  assert.equal(formatIt.money(-1234.5), "\u22121.235\u00a0€");
  assert.equal(formatIt.count(1234567), "1.234.567");
  assert.equal(formatIt.score(9.04), "9,0");
  assert.equal(formatIt.change(-0.04), "\u22124%");
  assert.equal(formatIt.longDate("2027-01-04"), "lunedì 4 gennaio 2027");
  assert.equal(formatIt.deadline("2026-12-15", "2026-12-17"), "in ritardo di 2 giorni");
  // every string of the Italian view: no thousands comma, no decimal point, no English month or weekday
  // (codes and the record names of `from` are not words; the trade terms are international)
  const CODES = new Set(["unit", "kind", "key", "against", "setting", "mapLabel", "channel", "urgency", "from", "term", "state"]);
  const strings = [];
  const walk = (x, key) => (typeof x === "string" ? (CODES.has(key) ? null : strings.push(x)) : x && typeof x === "object" ? Object.entries(x).forEach(([k, y]) => walk(y, Array.isArray(x) ? key : k)) : null);
  walk({ ...it, glossary: [] }, "");
  assert.doesNotMatch(strings.join("\n"), /\b(the|and|of|with|nights|guests|houses|booked|today|tonight)\b/i, "an English word in the Italian view");
  const all = strings.join("\n");
  assert.doesNotMatch(all, /\d,\d{3}/, "a comma between thousands");
  assert.doesNotMatch(all, /\d\.\d(?!\d\d)/, "a decimal point");
  assert.doesNotMatch(all, /\b(January|February|March|April|May|June|July|August|September|October|November|December|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|Mon|Tue|Wed|Thu|Fri|Sat|Sun|Jan|Feb|Dec)\b/);
  // the screen in Italian form: money with a full stop for thousands, scores with a comma, Italian dates
  assert.ok(screen.includes("16.770 €") && screen.includes("8,9 su 10") && screen.includes("giovedì 17 dicembre 2026"));
  assert.match(main, /<b><span class="wl">gio<\/span><span class="ws">g<\/span><\/b>17/);
  assert.doesNotMatch(screen, /\d,\d{3}|\d\.\d(?!\d\d)/);
});

test("italian screen: no English left, with every house and info text opened", () => {
  const ENGLISH = ["the", "and", "of", "with", "for", "from", "to", "is", "are", "has", "have", "on", "by", "at", "this", "that", "what", "who", "how",
    "night", "nights", "house", "houses", "guest", "guests", "free", "booked", "today", "tonight", "tomorrow", "month", "months", "plan", "planned",
    "revenue", "price", "website", "booking", "closed", "open", "more", "less", "than", "last", "year", "ago", "next", "week", "weeks", "sold",
    "average", "reviews", "review", "score", "decision", "decide", "arrive", "arrives", "leave", "leaves", "nobody", "none", "sleeps", "made",
    "morning", "counted", "move", "here", "close", "says", "village", "walls", "inside", "below", "repairs", "heating", "boiler", "broken",
    "January", "December", "Monday", "Thursday", "Saturday", "Mon", "Thu", "Sat", "Dec", "Jan", "made-up"];
  // proper names and the loan words Italian uses as they are
  const names = [...it.houses.map((h) => h.name), it.meta.property, it.meta.town, "Wi-Fi", "e-mail", "tour operator", "Reception", "EUR"];
  const scrub = (s) => names.reduce((t, n) => t.split(n).join(" "), withoutTerms(s));
  for (const [where, text] of [["screen", screen], ["about-it.html", aboutText], ["it.html", textOf(noSwitch(PAGES.it))]]) {
    const clean = scrub(text);
    for (const w of ENGLISH) assert.doesNotMatch(clean, new RegExp(`(^|[^\\p{L}-])${w}(?![\\p{L}-])`, "iu"), `${where}: "${w}"`);
  }
  // the info texts hold the trade terms only in brackets, after the plain Italian word
  assert.ok(TERMS.length >= 6);
  for (const t of ["occupancy", "pace", "ADR", "OTA"]) assert.ok(screen.includes(`(${t})`), t);
  // every fixed word of the frame comes from the Italian table
  for (const w of ["Stanotte", "Arrivi", "Partenze", "Apri una casa", "Libere", "Chiudi", "Oggi", "Recensioni", "Il borgo stanotte", "Dentro le mura", "Ospiti e riparazioni"]) assert.ok(screen.includes(w), w);
  assert.ok(main.includes(`${WORDS.it.info}</span>`));
  assert.equal((main.match(/<span class="ml">Spostarli qui\?<\/span>/g) || []).length, 1);
  assert.ok(screen.includes(it.meta.note) && mast.includes(">Dati inventati<"));
});

test("italian screen: the wording rules (banned words, dashes, apostrophes, exclamations)", () => {
  const all = `${screen} ${aboutText} ${textOf(PAGES.it)} ${it.glossary.map((g) => `${g.plain} ${g.definition}`).join(" ")}`;
  const banned = ["luxury", "unique", "authentic", "breathtaking", "unforgettable", "exclusive", "oasis", "nestled", "discover", "suite", "apartment",
    "leverage", "synergy", "unlock", "elevate", "seamless", "journey", "holistic", "empower", "robust", "world-class", "best-in-class", "cutting-edge",
    "game-changer", "lusso", "lussuos", "unic[oaie]\\b", "autentic", "mozzafiato", "indimenticabil", "esclusiv", "oasi\\b", "immers", "cuore della toscana",
    "scopri", "appartament", "sinergi", "olistic", "eccellenz"];
  for (const w of banned) assert.doesNotMatch(all, new RegExp(`\\b${w}`, "i"), w);
  assert.doesNotMatch(all, /'/, "straight apostrophe");
  assert.doesNotMatch(all, /!|\.\.\.|…|–|—| - |undefined|NaN|\bnull\b|\[object/); // ("nulla" is Italian)
  // Italian accents where they belong
  const word = (w) => new RegExp(`(?<![\\p{L}])(${w})(?![\\p{L}])`, "u");
  assert.match(all, word("è"));
  assert.match(all, word("più"));
  assert.match(all, word("già"));
  assert.doesNotMatch(all, word("perche|piu|gia|giovedi|e’"));
  // weekdays and months in small letters inside sentences
  const sentences = [];
  const walk = (x) => (typeof x === "string" ? sentences.push(x) : x && typeof x === "object" ? Object.values(x).forEach(walk) : null);
  walk(it);
  assert.doesNotMatch(`${sentences.join("\n")}\n${aboutText}`, /[\p{Ll},;] (Lunedì|Martedì|Mercoledì|Giovedì|Venerdì|Sabato|Domenica|Gennaio|Febbraio|Marzo|Dicembre)(?!\p{L})/u);
  assert.match(all, /, giovedì 17 dicembre 2026/);
});

test("italian words: articles meet prepositions, houses agree in gender", () => {
  assert.equal(prep("a", "Il Granaio"), "al Granaio");
  assert.equal(prep("a", "La Canonica"), "alla Canonica");
  assert.equal(prep("di", "Casa del Forno"), "di Casa del Forno");
  assert.equal(prep("di", "L’Orto"), "dell’Orto");
  assert.ok(feminine("Casa del Pievano") && feminine("La Rimessa") && !feminine("Il Frantoio") && !feminine("Casale Valcalendra") && !feminine("Podere Calendrino"));
  assert.match(it.decisions[3].short, /^Il Granaio è libero il 26 e 27 dic/);
  assert.match(it.decisions[0].short, /Li spostiamo a Casa del Pievano, che è libera\?$/);
  assert.match(it.decisions[1].short, /^Un ospite ha dato 5 su 10 al Frantoio a causa del riscaldamento\./);
  // "al Granaio" still sets the name in the serif
  assert.match(main, /al <span class="it">Frantoio<\/span>/);
});

test("italian screen: every night and every house drawn in the same state as the English screen", () => {
  const shape = (html) => html.replace(/>([^<]*[^\d<\s][^<]*)</g, "><");
  const w = it.twoWeeks;
  for (const id of w.order) {
    const i = w.order.indexOf(id);
    const a = renderStrip(en, en.houses.find((h) => h.id === id), w.order[i + 1], w.order[i - 1]);
    const b = renderStrip(it, it.houses.find((h) => h.id === id), w.order[i + 1], w.order[i - 1]);
    assert.equal(shape(b), shape(a), id);
  }
  for (const phone of [false, true]) {
    const marks = (v) => [...renderPlan(v, phone).matchAll(/<g class="h ([^"]*)" transform="translate\(([\d.-]+) ([\d.-]+)\)">[\s\S]*?<text class="nm"[^>]*>([^<]+)<\/text>/g)].map((m) => m.slice(1).join(" "));
    assert.deepEqual(marks(it), marks(en));
    assert.equal(marks(it).length, it.houses.length);
  }
  // the same markup, element for element: only words differ
  const tags = (html) => [...html.matchAll(/<(\w+)(?:\s+class="([^"]*)")?/g)].map((m) => `${m[1]}.${m[2] || ""}`).join(" ");
  assert.equal(tags(main), tags(renderMain(en)));
});

test("it.html and about-it.html: Italian, noindex, fonts from the home page, nothing from elsewhere; the switch on all four pages", () => {
  for (const [name, html] of Object.entries(PAGES)) {
    const own = { index: "index.html", it: "it.html", about: "about.html", aboutIt: "about-it.html" }[name];
    const pair = name.startsWith("about") ? ["about.html", "about-it.html"] : ["index.html", "it.html"];
    const italian = name === "it" || name === "aboutIt";
    assert.match(html, italian ? /<html lang="it">/ : /<html lang="en-GB">/, name);
    assert.match(html, /<meta name="robots" content="noindex">/, name);
    for (const m of html.matchAll(/\b(?:href|src)="([^"#]+)"/g)) assert.match(m[1], /^(css|js|data)\/|^\.\.\/home\/fonts\/[\w-]+\.woff2$|^\.\.\/\.\.\/index\.html$|^(index|about|it|about-it)\.html$|^data:,$/, `${name}: ${m[1]}`);
    assert.ok(html.includes(`<link rel="alternate" hreflang="en" href="${pair[0]}">`) && html.includes(`<link rel="alternate" hreflang="it" href="${pair[1]}">`), `${name}: alternates`);
    const nav = /<nav class="lang" aria-label="([^"]+)"><ul>([\s\S]*?)<\/ul><\/nav>/.exec(html);
    assert.ok(nav, `${name}: language switch`);
    assert.equal(nav[1], italian ? "Lingua" : "Language");
    assert.ok(nav[2].includes(`<a href="${pair[0]}" hreflang="en" lang="en" aria-label="English"`) && nav[2].includes(`<a href="${pair[1]}" hreflang="it" lang="it" aria-label="Italiano"`), name);
    const current = [...nav[2].matchAll(/<a href="([^"]+)"[^>]*aria-current="true"/g)].map((m) => m[1]);
    assert.deepEqual(current, [own], `${name}: aria-current`);
  }
  // the drawn masthead carries the same switch as the page around it
  assert.ok(PAGES.it.includes(/<nav class="lang"[\s\S]*?<\/nav>/.exec(mast)[0]));
  assert.ok(PAGES.index.includes(/<nav class="lang"[\s\S]*?<\/nav>/.exec(renderMasthead(en))[0]));
  // the Italian screen's ways on lead to the Italian about page and to the work sample
  assert.ok(main.includes('<a href="about-it.html">Come è stato fatto</a> <a href="../../index.html">La prova pratica</a>'));
  assert.ok(PAGES.it.includes(`<p class="fail">${WORDS.it.failed}</p>${WORDS.it.ways}`) && PAGES.it.includes(`<p class="fail">${WORDS.it.noscript}</p>${WORDS.it.ways}`));
  assert.match(PAGES.it, /<title>Stamattina a Borgo Montecalendro<\/title>/);
  assert.match(PAGES.aboutIt, /<p class="tag">Dati inventati<\/p>/);
  assert.ok(PAGES.aboutIt.includes('<a href="it.html">'), "about-it.html leads back to the Italian screen");
  // who did what, as the English page says it
  assert.match(aboutText, /Ho chiesto uno schermo che si legga a colpo d’occhio, in parole semplici e a caratteri grandi, e ho scartato due versioni difficili da leggere\. Claude ha proposto lo scenario e ha scritto il generatore, il modello, lo schermo e i test\./);
});

test("app.js and about.js take the language from <html lang>, and draw the Italian view", async () => {
  const run = async (script, { ok = true } = {}) => {
    const els = new Map();
    const el = (id) => { if (!els.has(id)) els.set(id, { id, innerHTML: "", textContent: "", hidden: true }); return els.get(id); };
    globalThis.document = { documentElement: { lang: "it" }, querySelector: (s) => (s.startsWith("#") ? el(s.slice(1)) : null), querySelectorAll: () => [], getElementById: el, addEventListener() {}, activeElement: null };
    globalThis.location = { search: "" };
    globalThis.fetch = async () => (ok ? { ok: true, status: 200, json: async () => JSON.parse(raw) } : { ok: false, status: 404 });
    await import(`../site/dashboard/js/${script}?lang=it&ok=${ok}`);
    for (let k = 0; k < 20; k++) await new Promise((r) => setTimeout(r, 5));
    return els;
  };
  const page = await run("app.js");
  assert.equal(page.get("main").innerHTML, main);
  assert.equal(page.get("mast").innerHTML, mast);
  assert.equal(page.get("asof").textContent, it.meta.asOfText);
  const down = await run("app.js", { ok: false });
  assert.equal(textOf(down.get("main").innerHTML), `${WORDS.it.failed} Come è stato fatto La prova pratica`);
  const about = await run("about.js");
  assert.equal(about.get("ab-example").textContent, `Per esempio, stamattina: ${it.month.sentence}`);
  for (const g of it.glossary) assert.ok(about.get("ab-words-list").innerHTML.includes(g.plain.replace(/&/g, "&amp;")), g.plain);
  delete globalThis.document;
});

test("italian idiom: the calques a native read found stay out, the questions are asked as a manager asks them", () => {
  const all = `${screen} ${aboutText} ${it.glossary.map((g) => `${g.plain} ${g.definition}`).join(" ")}`;
  for (const calque of ["Gli ospiti dicono", "Pieno a metà", "a questa data", "valgono", "non lascia vendere", "Prenotato con noi", "Il paese stanotte",
    "Dicembre, a stamattina", "in arrivo: ", "Il numero pieno scade", "camera in alto", "Radiatori di sopra", "con risposta.", "Su questa pagina", "la situazione"]) {
    assert.ok(!all.includes(calque), calque);
  }
  // the decisions ask in the first person plural ("Li spostiamo...?"), not in the infinitive ("Spostarli...?")
  for (const d of it.decisions) assert.match(d.short, /\b(Li spostiamo|Proponiamo|Rispondiamo|Lanciamo|Accettiamo)\b[^?]*\?$/, d.short);
  assert.equal(it.today.tomorrow.text, "Domani arrivano ospiti alla Canonica.");
  assert.ok(screen.includes("45 notti libere da vendere, per un valore di 16.770 €."));
  assert.ok(screen.includes("Occupazione al 50%, come previsto."));
});
