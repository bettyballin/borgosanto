/**
 * The Italian view of "This morning at Borgo Montecalendro": buildView(data, "it") hands the English view to
 * italianView, which returns a copy with every word in Italian and every figure untouched.
 *
 * Pure functions only, like model.js: no DOM, no clock, no randomness. Nothing is counted here. Every value, unit,
 * id, date, state and order is the one model.js counted; this file only writes the texts again, from those values
 * and from the Italian counterparts the generator keeps beside the English free texts (`it` in portfolio.json).
 * Numbers and dates in Italian form: 16.770 €, 8,9 su 10, 47%, giovedì 17 dicembre 2026, gio 17 dic.
 * Codes stay as they are (unit, kind, key, against, setting, mapLabel, `from`), and so do the trade terms
 * (occupancy, ADR, pace, OTA), which are international and stand in brackets after the plain Italian word.
 */
import { DEFS, RULES, roundTo, addDays, daysBetween, weekday, monthOf, departureOf, bookedOn, validDate } from "./model.js";

// ---------------------------------------------------------------------------------------------
// Format: Italian numbers, money and dates
// ---------------------------------------------------------------------------------------------

const MESI = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"];
const GIORNI = ["domenica", "lunedì", "martedì", "mercoledì", "giovedì", "venerdì", "sabato"];
const MINUS = "\u2212";
const NA = "n.d.";
const isNum = (x) => typeof x === "number" && Number.isFinite(x);
const group = (n) => String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const mese = (d) => MESI[+d.slice(5, 7) - 1];

export const formatIt = Object.freeze({
  /** 1234 -> "1.234" */
  count: (n) => (isNum(n) ? `${n < 0 ? MINUS : ""}${group(roundTo(n))}` : NA),
  /** 16770 -> "16.770 €" (a no-break space keeps the sign with its figure) */
  money: (x) => (isNum(x) ? `${roundTo(x) < 0 ? MINUS : ""}${group(roundTo(x))}\u00a0€` : NA),
  /** 0.4712 -> "47%" */
  pct: (share) => (isNum(share) ? `${roundTo(share * 100)}%` : NA),
  /** 0.06 -> "+6%", -0.04 -> "−4%" */
  change: (share) => {
    if (!isNum(share)) return NA;
    const p = roundTo(share * 100);
    return p > 0 ? `+${p}%` : p < 0 ? `${MINUS}${-p}%` : "0%";
  },
  /** 17 -> "+17", -11 -> "−11" */
  diff: (n) => {
    if (!isNum(n)) return NA;
    const r = roundTo(n);
    return r > 0 ? `+${group(r)}` : r < 0 ? `${MINUS}${group(r)}` : "0";
  },
  /** 8.94 -> "8,9" */
  score: (x) => (isNum(x) ? roundTo(x, 1).toFixed(1).replace(".", ",") : NA),
  /** 0.9 -> "0,9" */
  decimal: (x) => (isNum(x) ? roundTo(x, 1).toFixed(1).replace(".", ",") : NA),
  /** "2026-12-19" -> "19 dic" */
  dayMonth: (d) => (validDate(d) ? `${+d.slice(8)} ${mese(d).slice(0, 3)}` : NA),
  /** "2026-12-19" -> "sab 19 dic" */
  day: (d) => (validDate(d) ? `${GIORNI[weekday(d)].slice(0, 3)} ${formatIt.dayMonth(d)}` : NA),
  /** "2026-12-17" -> "giovedì 17 dicembre 2026" */
  longDate: (d) => (validDate(d) ? `${GIORNI[weekday(d)]} ${+d.slice(8)} ${mese(d)} ${d.slice(0, 4)}` : NA),
  /** "2025-12-17" -> "17 dicembre 2025" */
  fullDate: (d) => (validDate(d) ? `${+d.slice(8)} ${mese(d)} ${d.slice(0, 4)}` : NA),
  /** "2026-12" -> "dicembre 2026" */
  month: (m) => `${MESI[+m.slice(5, 7) - 1]} ${m.slice(0, 4)}`,
  /** "2026-12" -> "dicembre" */
  monthName: (m) => MESI[+m.slice(5, 7) - 1],
  /** "2026-12" -> "dic" */
  monthShort: (m) => MESI[+m.slice(5, 7) - 1].slice(0, 3),
  /** "2026-12-19" -> "sab" */
  weekdayShort: (d) => GIORNI[weekday(d)].slice(0, 3),
  /** "sabato" */
  weekdayName: (d) => GIORNI[weekday(d)],
  /** a deadline in words: "oggi", "domani", "mar 22 dic", "in ritardo di 2 giorni" */
  deadline: (d, today) => {
    const n = daysBetween(today, d);
    if (n === 0) return "oggi";
    if (n === 1) return "domani";
    if (n < 0) return `in ritardo di ${formatIt.count(-n)} ${-n === 1 ? "giorno" : "giorni"}`;
    return formatIt.day(d);
  },
});
const F = formatIt;

// ---------------------------------------------------------------------------------------------
// Words: small numbers, gender, articles with prepositions
// ---------------------------------------------------------------------------------------------

const NUM = ["zero", "uno", "due", "tre", "quattro", "cinque", "sei", "sette", "otto", "nove", "dieci"];
const small = (n) => (Number.isInteger(n) && n >= 0 && n <= 10 ? NUM[n] : F.count(n));
/** before or for a feminine noun (notti, case, recensioni): una, due, ... */
const wf = (n) => (n === 1 ? "una" : small(n));
/** before a masculine noun (ospiti, arrivi): un, due, ... */
const wm = (n) => (n === 1 ? "un" : small(n));
const capital = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const list = (l) => (l.length > 1 ? `${l.slice(0, -1).join(", ")} e ${l[l.length - 1]}` : l[0] || "");
const notti = (n) => `${F.count(n)} ${n === 1 ? "notte" : "notti"}`;
const nottiW = (n) => `${wf(n)} ${n === 1 ? "notte" : "notti"}`;
const ospiti = (n) => `${F.count(n)} ${n === 1 ? "ospite" : "ospiti"}`;

/** The invented names: Casa ..., La ... are feminine, the others (Il Granaio, Palazzo, Podere, Casale) masculine. */
export const feminine = (name) => /^(Casa|La)\b/.test(name);
/** libera / libero, chiusa / chiuso, by the house. */
const agree = (name, stem) => `${stem}${feminine(name) ? "a" : "o"}`;
const FUSED = {
  a: { il: "al", la: "alla", lo: "allo", "l’": "all’", i: "ai", gli: "agli", le: "alle" },
  di: { il: "del", la: "della", lo: "dello", "l’": "dell’", i: "dei", gli: "degli", le: "delle" },
  da: { il: "dal", la: "dalla", lo: "dallo", "l’": "dall’", i: "dai", gli: "dagli", le: "dalle" },
  in: { il: "nel", la: "nella", lo: "nello", "l’": "nell’", i: "nei", gli: "negli", le: "nelle" },
};
/** A preposition before a name that starts with an article: a + Il Granaio = al Granaio, di + La Canonica = della Canonica. */
export function prep(p, name) {
  const m = /^(Il|La|Lo|I|Gli|Le) (.+)$/.exec(name) || /^(L’)(.+)$/.exec(name);
  if (!m) return `${p} ${name}`;
  const fused = FUSED[p][m[1].toLowerCase()];
  return m[1] === "L’" ? `${fused}${m[2]}` : `${fused} ${m[2]}`;
}
/** The names as the serif sets them: whole, and without their article (al Granaio sets Granaio in the serif). */
const serifNames = (names) => [...new Set(names.flatMap((n) => [n, n.replace(/^(Il|La|Lo|I|Gli|Le) /, "").replace(/^L’/, "")]))];

// ---------------------------------------------------------------------------------------------
// Fixed words
// ---------------------------------------------------------------------------------------------

const DEFS_IT = Object.freeze({
  houses: ["Case", "Tutte le case dell’albergo diffuso, ognuna affittata per intero."],
  withGuests: ["Case con ospiti stanotte", "Case in cui un soggiorno copre stanotte, la notte del giorno dei dati."],
  freeTonight: ["Libere stanotte", "Case in vendita in cui nessuno ha prenotato per stanotte."],
  closedTonight: ["Chiuse stanotte", "Case senza prenotazioni che stanotte sono fuori vendita, per una chiusura prevista o una riparazione."],
  howFullTonight: ["Occupazione stanotte", "Case con ospiti stanotte sulle case aperte stanotte (tutte le case meno quelle chiuse)."],
  guestsTonight: ["Ospiti che dormono qui stanotte", "Le persone dei soggiorni che coprono stanotte."],
  arrivals: ["Arrivi di oggi", "Soggiorni che cominciano oggi."],
  departures: ["Partenze di oggi", "Soggiorni la cui ultima notte era la notte scorsa."],
  nightsSold: ["Notti vendute", "Notti del mese in soggiorni prenotati e non cancellati: le notti già trascorse e quelle ancora da venire."],
  revenue: ["Ricavo", "Quanto pagano gli ospiti per le notti vendute nel mese: la somma dei prezzi di ogni notte, IVA e tassa di soggiorno escluse."],
  averagePrice: ["Ricavo medio per notte", "Il ricavo diviso per le notti vendute."],
  howFullMonth: ["Occupazione", "Notti vendute sulle notti in cui le case sono aperte nel mese."],
  revenuePerNightOpen: ["Ricavo per notte aperta", "Il ricavo diviso per le notti in cui le case sono aperte: prezzo e occupazione in una cifra sola."],
  plan: ["Previsione", "La previsione fatta in autunno per ogni casa e ogni mese: notti e ricavo."],
  lastYearAtThisDate: ["L’anno scorso alla stessa data", "Lo stesso mese un anno prima, com’era alla stessa data dell’anno scorso: soggiorni prenotati entro quel giorno e non cancellati entro quel giorno."],
  lastYearFinal: ["L’anno scorso a fine mese", "Lo stesso mese un anno prima, com’è finito."],
  websiteShare: ["Dal nostro sito", "Quota del ricavo del mese che viene da soggiorni prenotati sul nostro sito."],
  directShare: ["Prenotazioni dirette", "Quota del ricavo del mese prenotata sul nostro sito, per telefono o per e-mail, senza commissioni da pagare."],
  commission: ["Commissioni pagate", "La quota del ricavo prenotato tramite portali e tour operator che va a loro come commissione."],
  freeNights: ["Notti libere", "Notti delle prossime due settimane in cui una casa è aperta e nessuno ha prenotato."],
  freeValue: ["Notti libere ai prezzi di oggi", "Quanto renderebbero le notti libere delle prossime due settimane ai prezzi pubblicati oggi."],
  gapNights: ["Notti bloccate dal soggiorno minimo", "Notti libere tra due prenotazioni, o tra una prenotazione e una chiusura, meno del soggiorno minimo della prima: con le regole di oggi nessun ospite le può prenotare."],
  bookedNights: ["Notti prenotate", "Notti delle prossime due settimane con un soggiorno prenotato."],
  closedNights: ["Notti chiuse", "Notti delle prossime due settimane in cui una casa è fuori vendita e nessuno ha prenotato."],
  score: ["Punteggio degli ospiti", "Media su 10 delle recensioni degli ospiti pubblicate negli ultimi 365 giorni."],
  reviews: ["Recensioni", "Recensioni degli ospiti pubblicate negli ultimi 365 giorni."],
  stayValue: ["Soggiorno prenotato a rischio", "Quanto pagano gli ospiti per il soggiorno: la somma dei prezzi di ogni notte."],
  paceGap: ["Indietro rispetto all’anno scorso", "Il ricavo del mese prenotato un anno fa alla stessa data, meno il ricavo prenotato oggi."],
  openFix: ["Riparazioni aperte", "Riparazioni segnalate e non ancora fatte."],
});
const FREE_LEFT_IT = "Notti da stanotte a fine mese in cui una casa è aperta e nessuno ha prenotato.";
/** English label -> key of DEFS (built on first use: model.js and this file import each other). */
let labelKey = null;
const keyOf = (label) => (labelKey ||= new Map(Object.entries(DEFS).map(([k, d]) => [d.label, k]))).get(label);

export const ROLES_IT = Object.freeze({
  gm: "Direzione",
  revenue: "Prenotazioni e prezzi",
  upkeep: "Pulizie e manutenzione",
  marketing: "Marketing",
});

/** The plain Italian word first, the international trade term after it (the about page prints both). */
export const GLOSSARY_IT = Object.freeze([
  { plain: "Occupazione", term: "Occupancy", definition: "Le notti vendute sulle notti in vendita." },
  { plain: "Ricavo medio per notte", term: "ADR (average daily rate)", definition: "Il ricavo diviso per le notti vendute." },
  { plain: "L’anno scorso alla stessa data", term: "Pace, same time last year", definition: "Le prenotazioni di un mese confrontate con quelle che lo stesso mese aveva un anno prima, alla stessa data." },
  { plain: "Notti vendute", term: "Room nights on the books", definition: "Le notti prenotate e non cancellate, passate e future." },
  { plain: "Portali di prenotazione", term: "OTA (online travel agency)", definition: "Siti che vendono molti alberghi e prendono una commissione su ogni soggiorno." },
  { plain: "Prenotazioni dirette", term: "Direct share", definition: "Le prenotazioni fatte sul nostro sito, per telefono o per e-mail, senza commissioni." },
  { plain: "Notti bloccate dal soggiorno minimo", term: "Orphan nights", definition: "Notti libere tra due prenotazioni, troppo poche per il soggiorno minimo." },
]);

const VERDICT = { "on plan": "in linea con il previsto", "ahead of plan": "sopra il previsto", "behind plan": "sotto il previsto", "without a plan": "senza previsione" };
const STATE = (name, state) => (state === "booked" ? "Con ospiti stanotte" : `${agree(name, state === "closed" ? "Chius" : "Liber")} stanotte`);
/** Nights a hotel calls by name, with their article. */
const NIGHT_NAMES = { "12-24": "la Vigilia di Natale", "12-25": "Natale", "12-31": "San Silvestro" };
/** The offer is named after the season of its month (un’offerta invernale). */
const SEASON_OFFER = ["invernale", "invernale", "primaverile", "primaverile", "primaverile", "estiva", "estiva", "estiva", "autunnale", "autunnale", "autunnale", "invernale"];

/** How full a month is, in words, against its plan: "Occupazione al 50%, come previsto." Within two points counts as planned. */
export function fullLineIt(now, plan) {
  const head = `Occupazione al ${F.pct(now)}`;
  if (!Number.isFinite(plan) || plan <= 0) return `${head}.`;
  return `${head}, ${Math.abs(now - plan) <= 0.02 ? "come previsto" : `previsto ${F.pct(plan)}`}.`;
}

// ---------------------------------------------------------------------------------------------
// The figures: each text written again from its value, by its unit; label and definition in Italian
// ---------------------------------------------------------------------------------------------

const byUnit = (unit) => (unit === "EUR" || unit === "EUR per night" ? F.money : unit === "share" ? F.pct : unit === "score" ? F.score : F.count);
function figures(view) {
  const seen = new WeakSet();
  const walk = (x) => {
    if (!x || typeof x !== "object" || seen.has(x)) return;
    seen.add(x);
    if (Array.isArray(x)) { x.forEach(walk); return; }
    if ("value" in x && "unit" in x && typeof x.text === "string") {
      const fmt = byUnit(x.unit);
      x.text = fmt(x.value);
      for (const k of ["plan", "lastYear", "lastYearFinal", "target"]) if (x[k] && "value" in x[k]) x[k].text = fmt(x[k].value);
      for (const k of ["vsPlan", "vsLastYear"]) if (x[k] && "value" in x[k]) x[k].text = F.change(x[k].value);
      const key = keyOf(x.label);
      if (key) [x.label, x.definition] = DEFS_IT[key];
      if (x.unit === "score" && "count" in x) x.countText = `${F.count(x.count)} ${x.count === 1 ? "recensione" : "recensioni"}`;
    }
    Object.values(x).forEach(walk);
  };
  walk(view);
}

// ---------------------------------------------------------------------------------------------
// italianView
// ---------------------------------------------------------------------------------------------

/**
 * The English view with its words in Italian: the same object shape, the same values; only strings change, plus
 * three new fields: meta.lang ("it"), serifNames (the house names as the serif sets them) and nothing else.
 * @param {object} en the view buildView(data) returned
 * @param {object} data the records it was counted from
 */
export function italianView(en, data) {
  const v = structuredClone(en);
  const today = data.meta.dataDate;
  const it = data.meta.it || {};
  const houseById = new Map(data.houses.map((h) => [h.id, h]));
  const nameOf = (id) => houseById.get(id).name;
  const ticketById = new Map(data.tickets.map((t) => [t.id, t]));
  const closureById = new Map(data.closures.map((c) => [c.id, c]));
  const repairs = data.tickets.filter((t) => t.outOfOrder);
  /** Why a house is out of sale that night, in Italian (the same rule as model.js: a planned closure first). */
  const closedBy = (hid, night) => {
    const c = data.closures.find((x) => x.house === hid && night >= x.from && night <= x.to);
    if (c) return { reason: c.it.reason, ticket: null };
    const t = repairs.find((x) => x.house === hid && night >= x.outOfOrder.from && night < x.outOfOrder.backInSale);
    return t ? { reason: t.it.what, ticket: t } : null;
  };
  const reasonOf = (closed) => (closed.kind === "closure" ? closureById.get(closed.id).it.reason : ticketById.get(closed.id).it.what);
  const lower = (s) => s.charAt(0).toLowerCase() + s.slice(1);

  figures(v);
  v.serifNames = serifNames(en.houses.map((h) => h.name));

  // --- meta and headline ---
  const mName = F.monthName(en.month.month);
  const verdict = VERDICT[en.month.revenue.verdict] || en.month.revenue.verdict;
  Object.assign(v.meta, {
    lang: "it",
    title: "Stamattina a Borgo Montecalendro",
    madeUp: it.madeUp,
    disclaimer: it.disclaimer,
    about: it.about,
    money: it.money,
    dataDateText: F.longDate(today),
    asOfText: `Dati inventati, aggiornati alla mattina di ${F.longDate(today)}.`,
    note: `${data.meta.property} e il suo paese non esistono. Tutte le cifre di questa pagina sono inventate per una prova pratica.`,
  });
  v.meta.reception.name = it.reception;
  const lyShare = en.month.revenue.vsLastYear.value;
  const n = roundTo(Math.abs((lyShare || 0) * 100));
  const vsLy = lyShare === null ? "" : n < 1 ? " ed è pari all’anno scorso" : lyShare > 0 ? ` e supera del ${n}% l’anno scorso` : ` e resta del ${n}% sotto l’anno scorso`;
  v.headline.month = `${capital(mName)} è ${verdict}${vsLy}.`;

  // --- today ---
  const t = v.today;
  t.dateText = F.longDate(today);
  for (const a of t.arrivals) a.text = `${ospiti(a.guests)} ${a.guests === 1 ? "arriva" : "arrivano"} oggi`;
  for (const a of t.departures) a.text = `${ospiti(a.guests)} ${a.guests === 1 ? "parte" : "partono"} oggi`;
  const g = en.today.guests.value, free = en.today.free.value, closed = en.today.closed.value;
  const guestPart = g === 0 ? "Nessun ospite stanotte." : `${capital(wm(g))} ${g === 1 ? "ospite" : "ospiti"}.`;
  const freePart = free === 0 ? "Nessuna casa è libera" : free === 1 ? "Una casa è libera" : `${capital(wf(free))} case sono libere`;
  const closedPart = closed === 0 ? "" : `, ${wf(closed)} ${closed === 1 ? "è chiusa" : "sono chiuse"}`;
  t.short = `${guestPart} ${freePart}${closedPart}.`;
  const arr = en.today.arrivals.length, dep = en.today.departures.length;
  const withG = en.today.withGuests.value;
  const closedText = Object.values(en.today.byHouse).filter((p) => p.state === "closed")
    .map((p) => `${nameOf(p.houseId)} è ${agree(nameOf(p.houseId), "chius")} (${lower(reasonOf(p.closed))})`);
  t.sentence = `${capital(wf(withG))} delle ${wf(en.today.open)} case aperte ${withG === 1 ? "ha" : "hanno"} ospiti stanotte; oggi ` +
    `${arr === 0 ? "nessun arrivo" : arr === 1 ? "un arrivo" : `${small(arr)} arrivi`} e ${dep === 0 ? "nessuna partenza" : dep === 1 ? "una partenza" : `${small(dep)} partenze`}.` +
    (closedText.length ? ` ${closedText.join("; ")}.` : "");
  for (const p of Object.values(t.byHouse)) {
    if (!p.closed) continue;
    p.closed.reason = reasonOf(en.today.byHouse[p.houseId].closed);
    // the copy of the repair record speaks Italian too (its own `it` stays beside it)
    if (p.closed.ticket) for (const k of ["what", "short", "effect", "note"]) if (typeof p.closed.ticket[k] === "string") p.closed.ticket[k] = p.closed.ticket.it[k];
  }
  const tm = en.today.tomorrow;
  const parts = [tm.leave.length ? `partono ospiti ${list(tm.leave.map((x) => prep("da", x.house)))}` : "", tm.arrive.length ? `arrivano ospiti ${list(tm.arrive.map((x) => prep("a", x.house)))}` : ""].filter(Boolean);
  t.tomorrow.text = parts.length ? `Domani ${parts.join(" e ")}.` : "Domani nessun arrivo e nessuna partenza.";

  // --- the month ---
  const em = en.month, m = v.month;
  m.label = F.month(em.month);
  m.revenue.verdict = verdict;
  const lyMoney = em.revenue.value - em.revenue.lastYear.value;
  const moreLess = (x) => `${F.money(Math.abs(x))} in ${x >= 0 ? "più" : "meno"}`;
  m.revenue.sayShort = `${capital(verdict)} e ${moreLess(lyMoney)} di un anno fa.`;
  const nightsVsPlan = em.nightsSold.value - em.nightsSold.plan.value;
  const nightsVsLy = em.nightsSold.value - em.nightsSold.lastYear.value;
  const nightsPart = Math.abs(nightsVsPlan) <= 1 ? "le notti sono in linea" : nightsVsPlan < 0
    ? `mancano ${nottiW(-nightsVsPlan)}` : `le notti sono ${wf(nightsVsPlan)} in più`;
  m.title = `Il ricavo è ${verdict}; ${nightsPart}.`;
  const avgDiff = roundTo(em.averagePrice.value) - roundTo(em.averagePrice.plan.value);
  const aim = em.website.target.value;
  const sold = (k) => `${F.count(k)} ${k === 1 ? "notte venduta" : "notti vendute"}`;
  m.lines = [
    `${sold(em.nightsSold.value)}, ${Math.abs(nightsVsPlan) <= 1 ? "come previsto" : `${wf(Math.abs(nightsVsPlan))} in ${nightsVsPlan < 0 ? "meno" : "più"} del previsto`}.`,
    `${F.money(em.averagePrice.value)} a notte in media, ${avgDiff === 0 ? "come previsto" : `${F.money(Math.abs(avgDiff))} ${avgDiff > 0 ? "sopra" : "sotto"} il previsto`}.`,
    `${F.pct(em.website.value)} del ricavo dal nostro sito, obiettivo ${F.pct(aim)}.`,
    fullLineIt(em.howFull.value, em.howFull.plan.value),
  ];
  const sopraSotto = (x) => `${F.money(Math.abs(x))} ${x >= 0 ? "sopra" : "sotto"}`;
  const piuMeno = (x) => `${F.count(Math.abs(x))} in ${x >= 0 ? "più" : "meno"}`;
  const COMPARE = {
    revenue: ["Ricavo", F.money(em.revenue.value), `${capital(verdict)}. ${moreLess(lyMoney)} dell’anno scorso.`],
    nightsSold: ["Notti vendute", F.count(em.nightsSold.value), `${nightsVsPlan === 0 ? "Come previsto" : `${piuMeno(nightsVsPlan)} del previsto`}, ${piuMeno(nightsVsLy)} dell’anno scorso.`],
    averagePrice: ["Ricavo medio per notte", F.money(em.averagePrice.value),
      `${sopraSotto(roundTo(em.averagePrice.value) - roundTo(em.averagePrice.plan.value))} il previsto, ${sopraSotto(roundTo(em.averagePrice.value) - roundTo(em.averagePrice.lastYear.value))} l’anno scorso.`],
    website: ["Dal nostro sito", F.pct(em.website.value), `Obiettivo ${F.pct(aim)}, l’anno scorso ${F.pct(em.website.lastYear.value)}.`],
  };
  for (const r of m.compare) [r.label, r.valueText, r.say] = COMPARE[r.key];
  const channelIt = new Map(data.channels.map((c) => [c.id, c.it.label]));
  for (const c of m.channels) c.label = channelIt.get(c.id);
  for (const h of m.byHouse) {
    h.plan.nightsText = F.count(h.plan.nights);
    h.plan.revenueText = F.money(h.plan.revenue);
    h.vsPlanNights.text = F.diff(h.vsPlanNights.value);
    h.howFull.text = F.pct(h.howFull.value);
  }
  for (const c of m.channels) c.share.text = F.pct(c.share.value);
  m.nightsToPlan.text = F.count(em.nightsToPlan.value);
  m.freeNightsLeft.definition = FREE_LEFT_IT;
  const lyPart = nightsVsLy === 0 ? "quante l’anno scorso alla stessa data" : `${wf(Math.abs(nightsVsLy))} in ${nightsVsLy > 0 ? "più" : "meno"} dell’anno scorso alla stessa data`;
  const planPart = nightsVsPlan === 0 ? "come previsto per il mese" : nightsVsPlan > 0
    ? `${wf(nightsVsPlan)} in più del previsto per tutto il mese` : `${wf(-nightsVsPlan)} in meno del previsto`;
  m.sentence = `${capital(mName)} ha ${sold(em.nightsSold.value)}: ${lyPart}, ${planPart}. ` +
    `Il ${F.pct(em.website.value)} del ricavo è arrivato dal nostro sito, con un obiettivo del ${F.pct(aim)}.`;

  // --- the months ---
  for (const x of v.months) {
    x.label = F.monthShort(x.month);
    x.name = F.month(x.month);
    x.text = { nights: F.count(x.nights), revenue: F.money(x.revenue), howFull: F.pct(x.howFull) };
  }

  // --- the next two weeks ---
  const w = v.twoWeeks, ew = en.twoWeeks;
  w.label = `dal ${F.dayMonth(ew.from)} al ${F.dayMonth(ew.to)}`;
  w.heading = monthOf(ew.from) === monthOf(ew.to)
    ? `Due settimane, dal ${+ew.from.slice(8)} al ${+ew.to.slice(8)} ${F.monthName(monthOf(ew.to))}`
    : `Due settimane, dal ${+ew.from.slice(8)} ${F.monthName(monthOf(ew.from))} al ${+ew.to.slice(8)} ${F.monthName(monthOf(ew.to))}`;
  for (const x of w.nights) { x.weekday = F.weekdayShort(x.date); x.text = F.day(x.date); }
  for (const h of w.houses) {
    h.freeValue.text = F.money(h.freeValue.value);
    for (const c of h.cells) {
      const why = closedBy(h.houseId, c.date);
      if (c.closedReason !== null) c.closedReason = why.reason;
      if (c.problem !== null) c.problem = why.reason;
    }
    for (const s of h.segments) {
      if (s.kind === "closed") s.reason = closedBy(h.houseId, ew.nights[s.from].date).reason;
      if (s.kind === "stay" && s.problem) {
        const stay = data.stays.find((x) => x.id === s.stayId);
        const tk = Array.from({ length: stay.nights }, (_, k) => closedBy(h.houseId, addDays(stay.arrival, k))).find((x) => x && x.ticket);
        s.problemShort = tk && tk.ticket.it.flag ? capital(tk.ticket.it.flag) : "Fuori servizio";
      }
    }
  }
  for (const gp of w.gaps) gp.house = nameOf(gp.houseId);
  const freeN = ew.free.value, value = ew.freeValue.value, blocked = ew.blocked.value;
  const full = ew.perNight.filter((p) => p.free === 0).map((p) => NIGHT_NAMES[p.date.slice(5)] || F.day(p.date));
  const fullPart = full.length === 0 ? "" : full.length === 1 ? ` ${capital(full[0])} è al completo.` : ` ${capital(list(full))} sono al completo.`;
  w.titleStrong = `${F.count(freeN)} ${freeN === 1 ? "notte libera" : "notti libere"}`;
  w.title = `${w.titleStrong} da vendere, per un valore di ${F.money(value)}.${fullPart}`;
  const most = [...ew.houses].sort((a, b) => b.free - a.free || (a.houseId < b.houseId ? -1 : 1))[0];
  w.sentence = `${capital(wf(freeN))} ${freeN === 1 ? "notte libera" : "notti libere"} nelle prossime due settimane, ${F.money(value)} ai prezzi di oggi. ` +
    `La casa con più notti libere è ${most.house}: ${wf(most.free)}.` +
    (blocked ? ` ${capital(wf(blocked))} non ${blocked === 1 ? "si può" : "si possono"} vendere per il soggiorno minimo.` : "");

  // --- decisions ---
  const nightList = (l) => {
    if (l.every((d) => monthOf(d) === monthOf(l[0]))) return `${list(l.map((d) => String(+d.slice(8))))} ${F.monthShort(monthOf(l[0]))}`;
    return list(l.map(F.dayMonth));
  };
  /** "sabato" within the coming week, else "il 26 dicembre" */
  const onDay = (d) => (daysBetween(today, d) <= 6 ? F.weekdayName(d) : `il ${+d.slice(8)} ${mese(d)}`);
  for (const d of v.decisions) {
    const ed = en.decisions.find((x) => x.id === d.id);
    if (ed.kind === "guests-in-closed-house") {
      const s = data.stays.find((x) => x.id === ed.details.stayId);
      const tk = ticketById.get(ed.details.ticketId);
      const h = nameOf(s.house);
      const alt = ed.details.alternative ? nameOf(ed.details.alternative) : null;
      const k = ed.details.nights.length;
      const all = k === 1 ? "per quella notte" : k <= 10 ? `per tutte e ${small(k)} le notti` : `per tutte le ${F.count(k)} notti`;
      d.sentence = alt
        ? `${h} è fuori servizio (${lower(tk.it.what)}) quando arrivano gli ospiti, ${F.day(s.arrival)}: li spostiamo ${prep("a", alt)}, ${agree(alt, "liber")} ${all}?`
        : `${h} è fuori servizio (${lower(tk.it.what)}) quando arrivano gli ospiti, ${F.day(s.arrival)}, e nessun’altra casa è libera per il loro soggiorno: proponiamo un’altra data?`;
      const problem = tk.it.effect ? `è ${tk.it.effect}` : "è fuori servizio";
      const arrive = s.arrival > today ? `${onDay(s.arrival)} arrivano ospiti` : "ci sono ospiti in casa";
      d.headline = `${h} ${problem} e ${arrive}.`;
      d.short = `${h} ${problem} e ${arrive} per ${nottiW(s.nights)}. ` +
        (alt ? `Li spostiamo ${prep("a", alt)}, che è ${agree(alt, "liber")}?` : "Nessuna casa è libera per loro. Proponiamo un’altra data?");
      d.costText = `${F.money(ed.cost.value)} di soggiorno prenotato a rischio se gli ospiti cancellano${alt ? `, e intanto ${alt} potrebbe essere ${agree(alt, "vendut")}` : ""}.`;
      d.costShort = `${F.money(ed.cost.value)} persi se cancellano.`;
      d.owner = ROLES_IT.gm;
      d.ownerShort = ROLES_IT.gm;
    } else if (ed.kind === "unanswered-review") {
      const r = data.reviews.find((x) => x.id === ed.details.reviewIds[0]);
      const h = nameOf(data.stays.find((x) => x.id === r.stay).house);
      const others = ed.details.reviewIds.length - 1;
      const more = others > 0 ? ` (e ${others === 1 ? "un’altra" : `altre ${small(others)}`})` : "";
      const topic = r.it && r.it.topic ? ` a causa ${prep("di", capital(r.it.topic))}` : "";
      const scored = `Un ospite ha dato ${r.score} su ${data.meta.reviewScale} ${prep("a", h)}${topic}`;
      d.sentence = `${scored} il ${F.dayMonth(r.date)} e nessuno ha risposto${more}: chi risponde?`;
      d.headline = `${scored} e nessuno ha risposto.`;
      d.short = `${scored}. Nessuno ha risposto${more}. Rispondiamo oggi?`;
      d.costText = "Per ora nessun costo, ma finché resta senza risposta sta in cima alle recensioni che leggono i prossimi ospiti.";
      d.costShort = "Senza risposta, resta in cima alle recensioni.";
      d.owner = ROLES_IT.gm;
      d.ownerShort = ROLES_IT.gm;
      d.details.note = r.it && r.it.note ? r.it.note : null;
    } else if (ed.kind === "month-behind") {
      const x = ed.details;
      const fewer = x.lastYearNights - x.nights;
      const name = capital(F.monthName(x.month));
      const offer = SEASON_OFFER[+x.month.slice(5, 7) - 1];
      const booked = `${notti(x.nights)} ${x.nights === 1 ? "prenotata" : "prenotate"}`;
      d.sentence = `${name} ha ${booked}, ${wf(fewer)} in meno dell’anno scorso alla stessa data: lanciamo un’offerta ${offer} sul nostro sito?`;
      d.headline = `${name} ha ${wf(fewer)} ${fewer === 1 ? "notte prenotata" : "notti prenotate"} in meno di un anno fa.`;
      d.short = `${name} ha ${booked}, ${wf(fewer)} in meno di un anno fa. Lanciamo un’offerta ${offer} sul nostro sito?`;
      d.costText = `${F.money(ed.cost.value)} sotto l’anno scorso alla stessa data, con ${notti(x.plan)} previste nel mese; ogni settimana senza offerta lascia meno tempo per vendere.`;
      d.costShort = `${F.money(ed.cost.value)} sotto l’anno scorso.`;
      d.owner = `${ROLES_IT.revenue} con il ${ROLES_IT.marketing.toLowerCase()}`;
      d.ownerShort = `${ROLES_IT.revenue.split(" ")[0]}, ${ROLES_IT.marketing.toLowerCase()}`;
    } else if (ed.kind === "blocked-nights") {
      const gaps = ed.details.gaps;
      const all = gaps.flatMap((x) => x.nights);
      const houses = new Set(gaps.map((x) => x.houseId)).size;
      const one = gaps.length === 1 ? gaps[0] : null;
      if (one) {
        const h = nameOf(one.houseId), k = one.nights.length;
        d.sentence = `${h} ha ${wf(k)} ${k === 1 ? "notte libera" : "notti libere"}, il ${nightList(one.nights)}, che il soggiorno minimo di ${wf(one.minStay)} notti impedisce di vendere: accettiamo soggiorni di ${nottiW(k)}?`;
        d.headline = `${h} ha ${wf(k)} ${k === 1 ? "notte libera bloccata" : "notti libere bloccate"} dal soggiorno minimo.`;
        d.short = `${h} è ${agree(h, "liber")} il ${nightList(one.nights)}, ma il soggiorno minimo è di ${wf(one.minStay)} notti. Accettiamo soggiorni di ${nottiW(k)}?`;
        d.details.nightsText = nightList(one.nights);
      } else {
        d.sentence = `${capital(wf(all.length))} notti libere in ${wf(houses)} case sono più corte del soggiorno minimo: accettiamo soggiorni più brevi?`;
        d.headline = `${capital(wf(all.length))} notti libere sono bloccate dal soggiorno minimo.`;
        d.short = `${capital(wf(all.length))} notti libere in ${wf(houses)} case sono bloccate dal soggiorno minimo. Accettiamo soggiorni più brevi?`;
      }
      for (const gp of d.details.gaps) gp.house = nameOf(gp.houseId);
      d.costText = `${F.money(ed.cost.value)} ai prezzi di oggi, persi notte dopo notte se non cambia nulla.`;
      d.costShort = `${F.money(ed.cost.value)} persi se non cambia nulla.`;
      d.owner = ROLES_IT.revenue;
      d.ownerShort = ROLES_IT.revenue.split(" ")[0];
    }
    d.deadlineText = F.deadline(ed.deadline, today);
    d.deadlineDate = F.day(ed.deadline);
    d.when = ed.daysLeft < 0 ? capital(d.deadlineText) : `Entro ${d.deadlineText}`;
  }
  v.headline.urgent = en.decisions[0] ? `Urgente: ${v.decisions[0].headline}` : "Oggi non c’è nulla da decidere.";
  v.headline.sentence = `${v.headline.month} ${v.headline.urgent}`;
  v.headline.purpose = "La vista del mattino sulle case: stanotte, il mese rispetto al previsto, le notti libere da vendere e cosa va deciso.";

  // --- repairs ---
  for (const r of v.repairs.list) {
    const tk = ticketById.get(r.id);
    const part = tk.fixDue ? `pezzo nuovo in arrivo ${F.day(tk.fixDue)}` : "";
    const back = tk.outOfOrder ? `di nuovo in vendita da ${F.day(tk.outOfOrder.backInSale)}` : "";
    const after = part && back ? ` ${capital(part)}; ${back}.` : part ? ` ${capital(part)}.` : back ? ` ${capital(back)}.` : "";
    r.what = tk.it.what;
    r.note = tk.it.note;
    r.sentence = `${tk.it.what}, dal ${F.day(tk.opened)}.${after}`;
    r.short = `${tk.it.short}.${part ? ` ${capital(part)}.` : ""}`;
    r.reported = `${tk.it.short}, dal ${F.day(tk.opened)}.`;
  }

  // --- houses ---
  const scores = en.houses.map((h) => h.score.value).filter(isNum);
  const top = Math.max(...scores), bottom = Math.min(...scores);
  const live = data.stays.filter((s) => bookedOn(s, today));
  for (const h of v.houses) {
    const eh = en.houses.find((x) => x.id === h.id);
    const name = h.name;
    const p = en.today.byHouse[h.id];
    const wk = eh.twoWeeks;
    const mine = en.decisions.filter((d) => d.houseIds.includes(h.id));
    h.walkText = `${F.decimal(eh.walk / 1000)} km`;
    h.today.label = STATE(name, p.state);
    if (h.today.closedReason !== null) h.today.closedReason = reasonOf(p.closed);
    let todayText = STATE(name, p.state);
    if (p.state === "closed") todayText = `${agree(name, "Chius")} stanotte (${lower(reasonOf(p.closed))})`;
    else if (p.arrival && p.departure) todayText = `${ospiti(p.departure.guests)} ${p.departure.guests === 1 ? "parte" : "partono"} e ${F.count(p.arrival.guests)} ${p.arrival.guests === 1 ? "arriva" : "arrivano"} oggi`;
    else if (p.arrival) todayText = `${ospiti(p.arrival.guests)} ${p.arrival.guests === 1 ? "arriva" : "arrivano"} oggi`;
    else if (p.departure && p.state === "free") todayText = `Gli ospiti partono oggi, ${agree(name, "liber")} stanotte`;
    h.today.text = todayText;
    const mn = eh.month;
    const monthText = `${sold(mn.nights.value)} a ${mName}, previste ${F.count(mn.plan.nights)}`;
    const freeWords = wk.free === 0 ? "nessuna notte libera" : `${wf(wk.free)} ${wk.free === 1 ? "notte libera" : "notti libere"}`;
    h.line = `${name}: ${lower(todayText)}; ${freeWords} nelle prossime due settimane; ${monthText}; punteggio ${F.score(eh.score.value)}.`;

    // the detail that opens under the row
    const next = live.filter((s) => s.house === h.id && s.arrival > today).sort((a, b) => (a.arrival < b.arrival ? -1 : 1))[0] || null;
    let dToday;
    if (p.state === "closed") {
      const tk = p.closed.kind === "repair" ? ticketById.get(p.closed.id) : null;
      const fix = tk && tk.fixDue ? ` Il pezzo nuovo arriva ${F.day(tk.fixDue)};` : "";
      dToday = `${agree(name, "Chius")}. ${reasonOf(p.closed)}.${fix}${fix ? " riapre" : " Riapre"} ${F.day(p.closed.backInSale)}.`;
    } else if (p.arrival && p.departure) {
      dToday = `${ospiti(p.departure.guests)} ${p.departure.guests === 1 ? "è partito" : "sono partiti"} stamattina; ${F.count(p.arrival.guests)} ${p.arrival.guests === 1 ? "arriva" : "arrivano"} oggi per ${nottiW(p.arrival.nights)}.`;
    } else if (p.arrival) {
      dToday = `${ospiti(p.arrival.guests)} ${p.arrival.guests === 1 ? "arriva" : "arrivano"} oggi per ${nottiW(p.arrival.nights)}.`;
    } else if (p.state === "booked") {
      dToday = `${ospiti(p.stay.guests)} ${p.stay.guests === 1 ? "resta" : "restano"} fino a ${F.day(departureOf(p.stay))}.`;
    } else {
      const left = p.departure ? `${ospiti(p.departure.guests)} ${p.departure.guests === 1 ? "è partito" : "sono partiti"} stamattina. ` : "";
      const coming = !next ? " Ancora nessun ospite prenotato."
        : next.arrival === addDays(today, 1) ? ` Domani ${next.guests === 1 ? "arriva" : "arrivano"} ${ospiti(next.guests)} per ${nottiW(next.nights)}.`
          : ` I prossimi ospiti arrivano ${F.day(next.arrival)}.`;
      const c0 = wk.cells[0];
      const tonight = c0 && c0.state === "free" && isNum(c0.price) ? `, a ${F.money(c0.price)}` : "";
      dToday = `${left}${agree(name, "Liber")} stanotte${tonight}.${coming}`;
    }
    const fixes = v.repairs.list.filter((r) => r.houseId === h.id && !r.outOfOrder).map((r) => r.reported);
    if (fixes.length) dToday += ` ${fixes.join(" ")}`;

    const freeNights = wk.cells.filter((c) => c.state === "free").map((c) => c.date);
    let dWeeks = wk.free === 0 ? "Nessuna notte libera."
      : wk.free === 1 ? `1 notte libera, ${freeNights[0] === today ? "stanotte" : F.day(freeNights[0])}, per un valore di ${F.money(wk.freeValue.value)}.`
        : `${F.count(wk.free)} notti libere, per un valore di ${F.money(wk.freeValue.value)}.`;
    for (const d of mine) {
      if (d.kind === "guests-in-closed-house" && d.pin[0].houseId === h.id) {
        const s = data.stays.find((x) => x.id === d.details.stayId);
        dWeeks += ` Gli ospiti arrivano ${F.day(s.arrival)} per ${nottiW(s.nights)} mentre la casa è chiusa: vedi la decisione ${d.rank}.`;
      } else if (d.kind === "guests-in-closed-house") {
        const from = nameOf(d.pin[0].houseId);
        dWeeks += ` ${agree(name, "Liber")} il ${nightList(d.details.nights)}, le notti che servono agli ospiti ${prep("di", from)}: vedi la decisione ${d.rank}.`;
      } else if (d.kind === "blocked-nights") {
        const gp = d.details.gaps.find((x) => x.houseId === h.id);
        dWeeks += ` ${capital(wf(gp.nights.length))} di queste, il ${nightList(gp.nights)}, ${gp.nights.length === 1 ? "resta bloccata" : "restano bloccate"} dal soggiorno minimo di ${wf(gp.minStay)} notti: vedi la decisione ${d.rank}.`;
      }
    }
    const dMonth = `${sold(mn.nights.value)}, ${mn.nights.value === mn.plan.nights ? "come previsto" : `previste ${F.count(mn.plan.nights)}`}. Ricavo ${F.money(mn.revenue.value)}, previsto ${F.money(mn.plan.revenue)}.`;
    const sc = eh.score;
    let dGuests = sc.count ? `${F.score(sc.value)} su ${data.meta.reviewScale} da ${F.count(sc.count)} ${sc.count === 1 ? "recensione" : "recensioni"}` : "Nessuna recensione nell’ultimo anno";
    if (isNum(sc.value) && sc.value === top) dGuests += ", il punteggio più alto";
    else if (isNum(sc.value) && sc.value === bottom) dGuests += ", il punteggio più basso";
    dGuests += ".";
    for (const d of mine.filter((x) => x.kind === "unanswered-review")) dGuests += ` Un ospite ha dato ${d.details.score} il ${F.dayMonth(d.details.date)}: vedi la decisione ${d.rank}.`;
    h.detail = { today: dToday, twoWeeks: dWeeks, month: dMonth, guests: dGuests };
    const stateWord = p.state === "booked" ? "con ospiti" : agree(name, p.state === "closed" ? "chius" : "liber");
    h.buttonLabel = `${name}: ${stateWord} stanotte, ${wk.free === 0 ? "nessuna notte libera" : `${F.count(wk.free)} ${wk.free === 1 ? "notte libera" : "notti libere"}`} nelle prossime due settimane`;
    h.mapGuests = p.state === "booked" ? ospiti(p.stay.guests) : p.state === "closed" ? agree(name, "chius") : null;
  }

  // --- months ahead ---
  const ahead = v.monthsAhead;
  for (const r of [...ahead.rows, ...ahead.next]) {
    r.name = F.monthName(r.month);
    r.nowText = F.count(r.now);
    r.agoText = F.count(r.ago);
    r.planText = r.plan === null ? null : F.count(r.plan);
  }
  const behind = ahead.next.filter((r) => r.now < r.ago).map((r) => r.name);
  ahead.title = behind.length === 0 ? "Tutti i mesi a venire sono pari o avanti rispetto all’anno scorso alla stessa data."
    : behind.length === 1 ? `Solo ${behind[0]} è indietro rispetto all’anno scorso alla stessa data.` : `${capital(list(behind))} sono indietro rispetto all’anno scorso alla stessa data.`;
  const planned = ahead.next.filter((r) => r.plan !== null);
  ahead.plans = planned.length ? `Previsioni: ${planned.map((r, i) => `${r.name} ${F.count(r.plan)}${i === 0 ? " notti" : ""}`).join(", ")}.` : "";

  // --- guests and the village ---
  const gs = v.guestScore;
  gs.scaleText = `su ${data.meta.reviewScale}`;
  for (const k of ["best", "worst"]) if (gs[k]) gs[k].text = F.score(en.houses.find((h) => h.id === gs[k].houseId).score.value);
  v.reviewsAnswered.text = F.pct(en.reviewsAnswered.value);
  gs.say = `Su ${gs.countText}, il ${v.reviewsAnswered.text} ha avuto risposta.` +
    (gs.best && gs.worst && gs.best.houseId !== gs.worst.houseId ? ` ${gs.best.house} ha ${gs.best.text}, ${gs.worst.house} ${gs.worst.text}.` : "");
  const lit = en.houses.filter((h) => h.today.state === "booked");
  const farms = en.houses.filter((h) => h.setting !== "inside the walls");
  const farmState = (h) => (h.today.state === "booked" ? "ha ospiti" : `è ${agree(h.name, h.today.state === "closed" ? "chius" : "liber")}`);
  let farmPart = "";
  if (farms.length === 2 && farms.every((h) => h.today.state === farms[0].today.state)) {
    farmPart = farms[0].today.state === "booked" ? " Entrambi i casali hanno ospiti." : ` I due casali sono ${farms[0].today.state === "closed" ? "chiusi" : "liberi"}.`;
  } else if (farms.length) farmPart = ` ${farms.map((h) => `${h.name} ${farmState(h)}`).join("; ")}.`;
  v.village.title = `${lit.length === 0 ? "Nessuna casa è illuminata" : lit.length === 1 ? "Una casa è illuminata" : `${capital(wf(lit.length))} case sono illuminate`} stanotte.${farmPart}`;
  const byState = (st) => en.houses.filter((h) => h.today.state === st).map((h) => h.name);
  v.village.desc = `Pianta di ${data.meta.town}.` + (lit.length ? ` Con ospiti stanotte: ${list(byState("booked"))}.` : "") +
    (byState("closed").length ? ` ${byState("closed").length === 1 ? agree(byState("closed")[0], "Chius") : "Chiuse"}: ${list(byState("closed"))}.` : "") +
    (byState("free").length ? ` Libere: ${list(byState("free"))}.` : "");

  // --- the info texts ---
  const lyMonth = `${+em.month.slice(0, 4) - 1}${em.month.slice(4)}`;
  const ch = v.month.channels.map((c) => `${c.label.charAt(0).toLowerCase()}${c.label.slice(1)} ${c.share.text}`).join(", ");
  v.info = {
    tonight: [[{ plain: "Occupazione", term: "occupancy", text: `: case con ospiti sulle case aperte stanotte, ${en.today.howFull.count} su ${en.today.howFull.of} (${v.today.howFull.text}). Ogni casa si affitta intera, quindi una prenotazione la riempie. Una casa in riparazione non conta tra le aperte.` }]],
    month: [
      [{ plain: "Ricavo", text: `: quanto pagano gli ospiti per le notti di ${mName} prenotate finora, già trascorse e ancora da venire, IVA e tassa di soggiorno escluse.` },
        { plain: " Un anno fa", term: "pace", text: `: le prenotazioni di ${F.month(lyMonth)} com’erano il ${F.fullDate(em.lastYearDate)}.` }],
      [{ plain: "Notti vendute", term: "room nights on the books", text: `: ${F.count(em.nightsSold.value)} in tutto, ${F.count(em.stayedNights)} già trascorse e ${F.count(em.toComeNights)} ancora da venire.` },
        { plain: " Ricavo medio per notte", term: "ADR", text: ": il ricavo diviso per le notti vendute." }],
      [{ plain: "Previsione", text: ` per tutto ${mName}: ${F.count(em.nightsSold.plan.value)} notti, ${v.month.averagePrice.plan.text} a notte, ${v.month.revenue.plan.text}.` },
        { plain: " Dal nostro sito", term: "direct share", text: `: il ricavo prenotato sul nostro sito; l’obiettivo è il ${F.pct(data.meta.targets.websiteShare)}, l’anno scorso era il ${v.month.website.lastYear.text}.` }],
      [{ plain: "Occupazione", term: "occupancy", text: `: notti vendute sulle notti in cui le case sono aperte a ${mName}, ${v.month.howFull.text}; previsto ${v.month.howFull.plan.text}.` }],
      [{ plain: "Da dove viene il ricavo", text: `: ${ch}.` },
        { plain: " Prenotazioni dirette", text: ` (sito, telefono ed e-mail): ${v.month.direct.text}, senza commissioni.` },
        { plain: " Portali di prenotazione", term: "OTA", text: ` e tour operator trattengono una commissione: finora ${v.month.commission.text}.` }],
    ],
    decisions: [[{ text: `Al massimo ${small(RULES.maxDecisions)}, prima la scadenza più vicina, poi la cifra più alta. Un numero pieno vuol dire scadenza oggi o domani. La riga grigia dice quanto costa aspettare. I numeri compaiono anche sul grafico delle prossime due settimane.` }]],
    book: [
      [{ text: "Ogni riga è una casa, ogni colonna una notte, a partire da stanotte. Le case con gli stessi posti letto stanno insieme, così quella che può accogliere gli ospiti di un’altra è lì vicino." }],
      [{ plain: "Notti libere", term: "availability", text: ": valutate ai prezzi di oggi." },
        { plain: " Notti bloccate", term: "orphan nights", text: ": quadrati barrati, notti libere che il soggiorno minimo impedisce di vendere." },
        { text: " Un bordo scuro segna gli ospiti che arrivano oggi." }],
    ],
    compare: [[{ text: `Ogni barra è ${mName} come risulta stamattina. La linea verticale è la previsione, il cerchio l’anno scorso alla stessa data.` },
      { plain: " Dal nostro sito", term: "direct share", text: `: il ricavo prenotato sul nostro sito; la sua linea è l’obiettivo del ${F.pct(data.meta.targets.websiteShare)}.` }]],
    monthsAhead: [[{ plain: "Notti prenotate oggi", text: " per ogni mese, confrontate con le notti che lo stesso mese aveva un anno fa alla stessa data" }, { term: "pace", text: `. ${ahead.plans}` }]],
    village: [[{ plain: "Illuminata", text: ": una casa con ospiti stanotte, con il numero di persone che ci dormono. Una casa solo contornata è libera; una tratteggiata è chiusa." },
      { text: " Le stradine partono dalla reception in piazza. I due casali sono disegnati sotto le mura, non in scala, con la distanza a piedi dalla reception." }]],
    guests: [[{ plain: "Punteggio degli ospiti", text: `: la media delle recensioni degli ultimi ${F.count(RULES.scoreDays)} giorni, su ${data.meta.reviewScale}.` },
      { plain: " Con risposta", text: ": recensioni a cui abbiamo risposto." }]],
  };
  const nextN = ahead.next.length;
  v.labels = { monthSoFar: `${capital(mName)}, prenotato a stamattina`, monthPlan: `${capital(mName)} rispetto al previsto`, detailMonth: capital(mName),
    monthsAhead: nextN === 1 ? "Il prossimo mese" : `I prossimi ${small(nextN)} mesi` };
  v.roles = ROLES_IT;
  v.glossary = GLOSSARY_IT;
  return v;
}
