/**
 * The screen of "This morning at Borgo Montecalendro": pure functions from buildView's output to markup.
 * No DOM, no fetch, no clock: importable in node (the tests of the screen render from the real view).
 * Every figure, date and sentence comes from the view. What this file adds is drawing: positions, widths,
 * the plan of the village, and the plain words of the frame (block labels, the key, "Close"), one table per language
 * (WORDS below; the language is the view's: meta.lang "it" for the Italian view, English otherwise).
 * Computed here from model output only: bar widths of the two charts (the months chart is scaled to its largest
 * value; the bullet rows put the plan at 70 per cent of the track) and the places on the plan.
 */

const ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ESC[c]);

/** Text with the house names (and the property name) set in the serif. */
export function serif(text, names) {
  const list = [...new Set(names)].sort((a, b) => b.length - a.length);
  let out = esc(text);
  // placeholders first, so a name inside a longer one is never wrapped twice
  list.forEach((n, i) => { out = out.split(esc(n)).join(`\u0000${i}\u0000`); });
  return out.replace(/\u0000(\d+)\u0000/g, (_, k) => `<span class="it">${esc(list[+k])}</span>`);
}
/** The names set in the serif: the house names (the Italian view adds them without their article: al Granaio). */
const namesOf = (v) => v.serifNames || v.houses.map((h) => h.name);
const pct = (x) => `${(Math.round(x * 1000) / 10).toFixed(1)}%`;

// ---------------------------------------------------------------------------------------------
// The words of the frame, per language
// ---------------------------------------------------------------------------------------------

/** The language switch of the masthead, marked up as on the home page; `pages` are the English and Italian files. */
export function langSwitch(lang, pages = ["index.html", "it.html"]) {
  const it = lang === "it";
  return `<nav class="lang" aria-label="${it ? "Lingua" : "Language"}"><ul><li><a href="${pages[0]}" hreflang="en" lang="en" aria-label="English"${it ? "" : ' aria-current="true"'}><abbr title="English">EN</abbr></a></li><li><a href="${pages[1]}" hreflang="it" lang="it" aria-label="Italiano"${it ? ' aria-current="true"' : ""}><abbr title="Italiano">IT</abbr></a></li></ul></nav>`;
}

export const WORDS = Object.freeze({
  en: {
    thisMorning: "This morning, ",
    urgent: "Most urgent:",
    tonight: "Tonight",
    houseHas: (n) => `of ${n} ${n === 1 ? "house has" : "houses have"} guests`,
    nobody: "nobody",
    arrive: "Arrive",
    leave: "Leave",
    decide: "To decide, soonest first",
    more: (n) => `And ${n} more.`,
    key: '<span><i class="kb"></i>booked</span><span><i class="kb ka"></i>arrives today</span><span><i class="kf"></i>free night</span><span><i class="kf kx"></i>minimum stay blocks it</span><span><i class="kc"></i>closed</span>',
    moveHere: "Move here?",
    freeNights: (n) => (n === 1 ? "free night" : "free nights"),
    noFree: "No free nights",
    close: "Close",
    today: "Today",
    nextTwoWeeks: "Next two weeks",
    guestsSay: "Guests say",
    sleeps: (n) => `Sleeps ${n}`,
    none: "none",
    openHouse: "Open a house",
    free: "Free",
    bookedNow: "booked now",
    yearAgo: "a year ago",
    yearAgoDate: "a year ago on this date",
    guestsRepairs: "Guests and repairs",
    insideWalls: "Inside the walls",
    belowWalls: "Below the walls",
    village: "The village tonight",
    aboutPage: "About this page",
    info: "How is this counted?",
    failed: "The figures could not be loaded.",
    noscript: "This page needs JavaScript to count the figures.",
    ways: '<p class="ways"><a href="about.html">How this was made</a> <a href="../../index.html">The work sample</a></p>',
    pages: ["index.html", "it.html"],
  },
  it: {
    thisMorning: "Stamattina, ",
    urgent: "Urgente:",
    tonight: "Stanotte",
    houseHas: (n) => `su ${n} ${n === 1 ? "casa ha" : "case hanno"} ospiti`,
    nobody: "nessuno",
    arrive: "Arrivi",
    leave: "Partenze",
    decide: "Da decidere, per scadenza",
    more: (n) => `E altre ${n}.`,
    key: '<span><i class="kb"></i>prenotata</span><span><i class="kb ka"></i>arrivo oggi</span><span><i class="kf"></i>notte libera</span><span><i class="kf kx"></i>bloccata dal minimo</span><span><i class="kc"></i>chiusa</span>',
    moveHere: "Spostarli qui?",
    freeNights: (n) => (n === 1 ? "notte libera" : "notti libere"),
    noFree: "Nessuna notte libera",
    close: "Chiudi",
    today: "Oggi",
    nextTwoWeeks: "Prossime due settimane",
    guestsSay: "Recensioni",
    sleeps: (n) => `${n} posti letto`,
    none: "nessuna",
    openHouse: "Apri una casa",
    free: "Libere",
    bookedNow: "prenotate oggi",
    yearAgo: "un anno fa",
    yearAgoDate: "un anno fa alla stessa data",
    guestsRepairs: "Ospiti e riparazioni",
    insideWalls: "Dentro le mura",
    belowWalls: "Sotto le mura",
    village: "Il borgo stanotte",
    aboutPage: "Informazioni sulla pagina",
    info: "come si calcola?",
    failed: "Non è stato possibile caricare le cifre.",
    noscript: "Questa pagina ha bisogno di JavaScript per calcolare le cifre.",
    ways: '<p class="ways"><a href="about-it.html">Come è stato fatto</a> <a href="../../index.html">La prova pratica</a></p>',
    pages: ["index.html", "it.html"],
  },
});
/** The words of the view's language. */
export const wordsOf = (v) => WORDS[v && v.meta && v.meta.lang === "it" ? "it" : "en"];

// ---------------------------------------------------------------------------------------------
// Small pieces
// ---------------------------------------------------------------------------------------------

const INFO_ICON = '<svg viewBox="0 0 22 22" aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="10"/><path d="M11 9.5v6"/><circle class="dot" cx="11" cy="6.4" r="1.1"/></svg>';

/** The quiet info button of a block; its text opens in place under the label row. Its name says which block it explains. */
export const INFO_NAME = WORDS.en.info;
export const infoButton = (id, block = "", name = INFO_NAME) =>
  `<button class="info" type="button" aria-expanded="false" aria-controls="i-${id}">${INFO_ICON}<span class="vh">${block ? `${esc(block)}: ` : ""}${name}</span></button>`;

/** The info text: paragraphs of parts {plain, term, text}. */
export function infoText(id, paragraphs) {
  const part = (p) => `${p.plain ? `<b>${esc(p.plain.trim())}</b>` : ""}${p.term ? ` (${esc(p.term)})` : ""}${esc(p.text || "")}`.trim();
  return `<div class="infotext" id="i-${id}" hidden>${paragraphs.map((ps) => `<p>${ps.map(part).join(" ")}</p>`).join("")}</div>`;
}

const top = (W, label, id, extra = "", headingId = "") =>
  `<div class="top"><h2 class="label"${headingId ? ` id="${headingId}"` : ""}>${esc(label)}</h2>${id ? infoButton(id, label, W.info) : ""}${extra}</div>`;
const topP = (W, label, id, extra = "") => `<div class="top"><p class="label">${esc(label)}</p>${id ? infoButton(id, label, W.info) : ""}${extra}</div>`;

/** A round decision marker: filled when due today or tomorrow, brick for the first. */
export const badge = (d, cls = "") =>
  `<span class="badge${d.urgent ? " on" : ""}${d.rank === 1 ? " prime" : ""}${cls ? ` ${cls}` : ""}" aria-hidden="true">${esc(d.rank)}</span>`;

// ---------------------------------------------------------------------------------------------
// Masthead, headline
// ---------------------------------------------------------------------------------------------

export const renderMasthead = (v) =>
  `<p class="name it">${esc(v.meta.property)}</p><p class="date">${wordsOf(v).thisMorning}${esc(v.meta.dataDateText)}</p><p class="tag">${esc(v.meta.madeUp)}</p>${langSwitch(v.meta.lang, wordsOf(v).pages)}`;

export function renderHeadline(v) {
  const names = namesOf(v);
  const h = v.headline;
  const lead = wordsOf(v).urgent;
  const urgent = h.urgent.startsWith(lead)
    ? `<span class="urg">${lead}</span> ${serif(h.urgent.slice(lead.length).trim(), names)}`
    : serif(h.urgent, names);
  return `<h1>${serif(h.month, names)} ${urgent}</h1>`;
}

// ---------------------------------------------------------------------------------------------
// First screen: tonight, the month so far, the decisions
// ---------------------------------------------------------------------------------------------

export function renderTonight(v) {
  const t = v.today;
  const W = wordsOf(v);
  const names = (list) => (list.length ? list.map((x) => `<span class="it">${esc(x.house)}</span>`).join(", ") : W.nobody);
  return `${top(W, W.tonight, "t", "", "t-h")}${infoText("t", v.info.tonight)}
<p class="big"><span class="num">${esc(t.withGuests.text)}</span><span class="unit">${esc(W.houseHas(t.open))}</span></p>
<p class="lead">${esc(t.short)}</p>
<ul class="moves"><li><span class="label">${W.arrive}</span><span>${names(t.arrivals)}</span></li><li><span class="label">${W.leave}</span><span>${names(t.departures)}</span></li></ul>
<p class="tm">${serif(t.tomorrow.text, namesOf(v))}</p>`;
}

export function renderMonth(v) {
  const m = v.month;
  const money = m.revenue.text.replace(/\s€$/, "");
  return `${top(wordsOf(v), v.labels.monthSoFar, "m", "", "m-h")}${infoText("m", v.info.month)}
<p class="big"><span class="cur">EUR</span><span class="num">${esc(money)}</span></p>
<p class="lead">${esc(m.revenue.sayShort)}</p>
<ul class="pairs">${m.lines.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>`;
}

export function renderDecisions(v) {
  const names = namesOf(v);
  const W = wordsOf(v);
  const items = v.decisions.map((d) => {
    const [when, owner] = [d.when, d.ownerShort];
    return `<li class="${d.rank === 1 ? "dfirst" : ""}">${badge(d)}<div><p class="when"><b>${esc(when)}</b> · ${esc(owner)}</p><p class="say">${serif(d.short, names)}</p><p class="cost">${esc(d.costShort)}</p></div></li>`;
  }).join("");
  const more = v.moreDecisions > 0 ? `<p class="more">${esc(W.more(v.moreDecisions))}</p>` : "";
  const none = v.decisions.length ? "" : `<p class="say none">${esc(v.headline.urgent)}</p>`;
  return `${top(W, W.decide, "d", "", "d-h")}${infoText("d", v.info.decisions)}<ol>${items}</ol>${none}${more}`;
}

// ---------------------------------------------------------------------------------------------
// The book: ten houses by fourteen nights
// ---------------------------------------------------------------------------------------------

/** The key of the book: in the label row on wide screens, under the title sentence everywhere else, so it is always above the rows. */
const KEY = (W, where) => `<p class="key ${where}" aria-hidden="true">${W.key}</p>`;
const col = (from, n = 1) => `grid-column:${from + 1}${n > 1 ? ` / span ${n}` : ""}`;

/** The strip of one house: its segments, then the markers the decisions pin on it. */
export function renderStrip(v, h, next, prev) {
  const out = [];
  const W = wordsOf(v);
  const pins = v.decisions.flatMap((d) => d.pin.filter((p) => p.houseId === h.id && Number.isInteger(p.index)).map((p) => ({ d, p })));
  // a move whose broken stay is the row just above: the brick line from that stay's marker leads into it
  const moveLinked = v.decisions.some((d) => d.pin.some((p) => p.move && p.houseId === h.id) && prev && d.pin.some((p) => !p.move && p.houseId === prev));
  for (const s of h.twoWeeks.segments) {
    if (s.kind === "free") out.push(`<span class="free${s.blocked ? " blocked" : ""}" style="${col(s.from)}"><i></i></span>`);
    else if (s.kind === "closed") out.push(`<span class="closed" style="${col(s.from, s.nights)}"></span>`);
    else if (s.problem) {
      const pin = pins.find(({ p }) => !p.move && p.index === s.from);
      const drop = pin && pin.d.pin.some((p) => p.move && p.houseId === next) ? " drop" : "";
      out.push(`<span class="stay broken${s.arrivesToday ? " in" : ""}${drop}" style="${col(s.from, s.nights)}">${pin ? badge(pin.d) : ""}<span class="bt">${esc(s.problemShort)}</span></span>`);
    } else out.push(`<span class="stay${s.arrivesToday ? " in" : ""}${s.startsBefore ? " cont" : ""}" style="${col(s.from, s.nights)}"></span>`);
  }
  for (const { d, p } of pins) {
    if (p.move) out.push(`<span class="move${moveLinked ? " linked" : ""}" style="${col(p.index, p.nights)}">${badge(d)}<span class="ml">${W.moveHere}</span></span>`);
    else if (!h.twoWeeks.segments.some((s) => s.problem && s.from === p.index)) out.push(`<span class="pin" style="${col(p.index, p.nights)}">${badge(d)}</span>`);
  }
  return `<span class="strip" aria-hidden="true">${out.join("")}</span>`;
}

/** The words on the proposed move, so the dashed box reads with the flag above it as one sentence. */
export const MOVE_HERE = WORDS.en.moveHere;

/** On a phone the flags of a row stand beside the house name: the strip is too narrow to carry words. */
function nameFlag(v, h) {
  const broken = h.twoWeeks.segments.find((s) => s.problem && s.problemShort);
  if (broken) return `<span class="nf">${esc(broken.problemShort)}</span>`;
  if (v.decisions.some((d) => d.pin.some((p) => p.move && p.houseId === h.id))) return `<span class="nf">${wordsOf(v).moveHere}</span>`;
  return "";
}

export function renderDetail(v, h) {
  const W = wordsOf(v);
  const box = (label, text) => `<div><p class="label">${esc(label)}</p><p>${serif(text, namesOf(v))}</p></div>`;
  const free = h.twoWeeks.free;
  const figs = [
    h.score && h.score.text ? `<p class="fig"><span class="num">${esc(h.score.text)}</span><span>${esc(v.guestScore.scaleText)}</span></p>` : "",
    free ? `<p class="fig"><span class="num">${esc(free)}</span><span>${W.freeNights(free)}</span></p>` : `<p class="fig none">${W.noFree}</p>`,
  ].join("");
  return `<div class="detail" id="d-${esc(h.id)}" role="region" aria-label="${esc(h.name)}" hidden><div class="dh"><p class="dn it">${esc(h.name)}</p>${figs}<button class="close" type="button">${W.close}</button></div>${box(W.today, h.detail.today)}${box(W.nextTwoWeeks, h.detail.twoWeeks)}${box(v.labels.detailMonth, h.detail.month)}${box(W.guestsSay, h.detail.guests)}</div>`;
}

export function renderBook(v) {
  const w = v.twoWeeks;
  const W = wordsOf(v);
  const byId = new Map(v.houses.map((h) => [h.id, h]));
  // the houses stand in groups by how many they sleep: a quiet capital line opens each group
  const groupOf = new Map(w.groups.map((g) => [g.houseIds[0], g.sleeps]));
  const days = w.nights.map((n) => `<span class="${n.tonight ? "tn" : ""}${n.named ? " xm" : ""}"><b><span class="wl">${esc(n.weekday)}</span><span class="ws">${esc(String(n.weekday).charAt(0))}</span></b>${esc(n.day)}</span>`).join("");
  const rows = w.order.map((id, i) => {
    const h = byId.get(id);
    // a decision about the house but no night (a review) sits beside its name
    const nameMarks = v.decisions.filter((d) => d.pin.some((p) => p.houseId === id && !Number.isInteger(p.index))).map((d) => badge(d)).join("");
    const free = h.twoWeeks.free;
    const group = groupOf.has(id) ? `<li class="gl" aria-hidden="true"><span class="label">${esc(W.sleeps(groupOf.get(id)))}</span></li>
` : "";
    return `${group}<li class="row" data-house="${esc(id)}">
<button class="hn" type="button" aria-expanded="false" aria-controls="d-${esc(id)}" aria-label="${esc(h.buttonLabel)}"><span class="it">${esc(h.name)}</span>${nameMarks}${nameFlag(v, h)}</button>
${renderStrip(v, h, w.order[i + 1], w.order[i - 1])}
<span class="fn${free ? "" : " none"}" aria-hidden="true">${free ? esc(free) : W.none}</span>
${renderDetail(v, h)}</li>`;
  }).join("\n");
  const title = w.title.startsWith(w.titleStrong) ? `<b>${esc(w.titleStrong)}</b>${esc(w.title.slice(w.titleStrong.length))}` : esc(w.title);
  return `${topP(W, w.heading, "b", KEY(W, "up"))}${infoText("b", v.info.book)}
<h2 id="b-h">${title}</h2>${KEY(W, "mid")}
<div class="cols" aria-hidden="true"><span class="label">${W.openHouse}</span><span class="days">${days}</span><span class="label fh">${W.free}</span></div>
<ol class="rows">${rows}</ol>`;
}

// ---------------------------------------------------------------------------------------------
// Below the first screen
// ---------------------------------------------------------------------------------------------

/** The next months: booked now against a year ago on this date, on one scale. The plans are far off this early
 * in the season and are said in the info box, so the chart answers one question, as its title does. */
export function renderMonthsAhead(v) {
  const a = v.monthsAhead;
  const W = wordsOf(v);
  const rows = a.next;
  const max = Math.max(1, ...rows.flatMap((r) => [r.now, r.ago]));
  const w = (x) => pct(Math.max(x / max, 0.006) * 0.84);
  const rank = new Map(v.decisions.map((d) => [d.rank, d]));
  const list = rows.map((r) => `<li><p class="mn"><span>${esc(r.name)}${r.decision ? ` ${badge(rank.get(r.decision))}` : ""}</span></p>
<div class="bars"><span class="pr"><span class="now" style="width:${w(r.now)}"></span><span class="v"><span class="vh">${W.bookedNow} </span>${esc(r.nowText)}</span></span>
<span class="pr"><span class="ly" style="width:${w(r.ago)}"></span><span class="v q"><span class="vh">${W.yearAgo} </span>${esc(r.agoText)}</span></span></div></li>`).join("");
  return `${topP(W, v.labels.monthsAhead, "a")}${infoText("a", v.info.monthsAhead)}<h2 id="a-h">${esc(a.title)}</h2><ul class="mlist">${list}</ul>
<p class="mkey" aria-hidden="true"><span><i class="kn"></i>${W.bookedNow}</span><span><i class="kl"></i>${W.yearAgoDate}</span></p>`;
}

export function renderGuests(v) {
  const g = v.guestScore;
  const fixes = v.repairs.list.map((r) => `<li><span class="it">${esc(r.house)}</span>${esc(r.short)}</li>`).join("");
  return `${top(wordsOf(v), wordsOf(v).guestsRepairs, "g", "", "g-h")}${infoText("g", v.info.guests)}
<p class="big"><span class="num">${esc(g.text)}</span><span class="unit">${esc(g.scaleText)}</span></p>
<p class="say">${serif(g.say, namesOf(v))}</p><ul class="fixes">${fixes}</ul>`;
}

// ---------------------------------------------------------------------------------------------
// The village tonight: a plan of the walls with the houses lit
// ---------------------------------------------------------------------------------------------

/** An irregular closed outline (walls, contour lines): a wobbled ellipse, the same every time. */
export function blob(cx, cy, rx, ry, wob, seed, n = 48) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const w = 1 + wob * (Math.sin(a * 3 + seed) * 0.6 + Math.sin(a * 5 + seed * 2) * 0.4);
    pts.push([cx + Math.cos(a) * rx * w, cy + Math.sin(a) * ry * w]);
  }
  return `M${pts.map((p) => p.map((x) => x.toFixed(1)).join(" ")).join("L")}Z`;
}
const GLYPH = '<path d="M-11 10V-3L0-12L11-3V10Z"/>';
const at = (m) => [Math.round(450 + (m.x - 50) * 9.5), Math.round(70 + (m.y - 30) * 7.6)];
const outlines = (cy, s) => [1.28, 1.6, 1.98, 2.45].map((k, i) => `<path class="contour" d="${blob(445, cy, 228 * k, 160 * s * k, 0.05 + i * 0.012, 1.3 + i)}"/>`).join("");
const CONTOURS = outlines(205, 1);
const WALL = blob(445, 205, 228, 160, 0.035, 0.4);

function houseMark(h, X, Y, side, sub, tuck = false, low = false) {
  const cls = h.today.state === "booked" ? "lit" : h.today.state === "closed" ? "shut" : "";
  const dx = side === "end" ? -20 : 20;
  // tucked: the line under the name lines up with the house's own edge, so it stays inside the walls on the narrow plan
  const sx = tuck ? (side === "start" ? -11 : 11) : dx;
  return `<g class="h ${cls}" transform="translate(${X} ${Y})">${cls === "lit" ? '<circle class="glow" r="24"/>' : ""}${GLYPH}<text class="nm" x="${dx}" y="6" text-anchor="${side}">${esc(h.name)}</text>${sub ? `<text class="st" x="${sx}" y="${low ? 31 : 25}" text-anchor="${side}">${esc(sub)}</text>` : ""}</g>`;
}
/** On the phone's plan, cropped to the walls, a free house left of reception with no line under its name has its name
 * on the right, away from the edge of the screen. */
const phoneSide = (h, X, recX) => (h.mapLabel === "end" && X < recX && !h.mapGuests ? "start" : h.mapLabel);

/** On the phone the type is larger against the drawing, so the plan is drawn taller there: the houses keep their
 * places from side to side and their order from top to bottom, and stand further apart. */
const TALL = 1.35;

export function renderPlan(v, phone = false) {
  const id = phone ? "p" : "w";
  const s = phone ? TALL : 1;
  const cy = 45 + 160 * s; // the walls keep their top edge
  const drop = Math.round(320 * (s - 1)); // how much lower the foot of the walls is
  const pos = (m) => { const [x, y] = at(m); return [x, Math.round(cy + (y - 205) * s)]; };
  const rec = pos(v.meta.reception.map);
  const inside = v.houses.filter((h) => h.setting === "inside the walls");
  const outside = v.houses.filter((h) => h.setting !== "inside the walls");
  const lanes = inside.map((h) => {
    const [X, Y] = pos(h.map);
    return `<path class="lane" d="M${rec[0]} ${rec[1]}Q${Math.round((rec[0] + X) / 2 + (Y - rec[1]) * 0.25)} ${Math.round((rec[1] + Y) / 2 - (X - rec[0]) * 0.25)} ${X} ${Y}"/>`;
  }).join("");
  const houses = inside.map((h) => { const [X, Y] = pos(h.map); return houseMark(h, X, Y, phone ? phoneSide(h, X, rec[0]) : h.mapLabel, h.mapGuests, phone, phone); }).join("");
  // the farmhouses: on their side below the walls, not to scale; the distance on foot under the name
  const farmAt = (h) => {
    const left = h.map.x < v.meta.reception.map.x;
    return phone ? (left ? [236, 418 + drop] : [664, 452 + drop]) : (left ? [150, 430] : [760, 440]);
  };
  const roads = outside.map((h) => {
    const [X, Y] = farmAt(h);
    const left = X < 445;
    return `<path class="road" d="M445 ${368 + drop}C${left ? 420 : 480} ${(phone ? 400 : 402) + drop} ${left ? X + 110 : X - 110} ${Y - 10} ${X + (left ? 12 : -12)} ${Y}"/>`;
  }).join("");
  const farms = outside.map((h) => { const [X, Y] = farmAt(h); return houseMark(h, X, Y, h.mapLabel, h.mapGuests ? `${h.mapGuests} · ${h.walkText}` : h.walkText, false, phone); }).join("");
  const recSide = v.meta.reception.mapLabel === "end" ? -12 : 12;
  const box = phone ? [186, 14, 528, 480 + drop] : [0, 0, 900, 480];
  const contours = phone ? outlines(cy, s) : CONTOURS;
  const wall = phone ? blob(445, cy, 228, 160 * s, 0.035, 0.4) : WALL;
  return `<svg class="plan ${phone ? "phone" : "wide"}" viewBox="${box.join(" ")}" role="img" aria-labelledby="map-h" aria-describedby="map-d${id}">
<desc id="map-d${id}">${esc(v.village.desc)}</desc>
<defs><pattern id="hatch${id}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="5" fill="#f3f1eb"/><line x1="0" y1="0" x2="0" y2="5" stroke="#8a4a3c" stroke-width="1.6"/></pattern>
<radialGradient id="fadeg${id}" cx=".5" cy=".5" r=".5"><stop offset=".55" stop-color="#fff"/><stop offset=".98" stop-color="#000"/></radialGradient>
<mask id="fade${id}" maskUnits="userSpaceOnUse" x="${box[0]}" y="${box[1]}" width="${box[2]}" height="${box[3]}"><rect x="${box[0]}" y="${box[1]}" width="${box[2]}" height="${box[3]}" fill="url(#fadeg${id})"/></mask></defs>
<g mask="url(#fade${id})">${contours}</g>
<path class="wall" d="${wall}"/>${roads}
<text class="walls" x="445" y="30" text-anchor="middle">${wordsOf(v).insideWalls}</text>${phone ? "" : `<text class="walls" x="445" y="470" text-anchor="middle">${wordsOf(v).belowWalls}</text>`}
${lanes}${houses}${farms}
<g transform="translate(${rec[0]} ${rec[1]})" class="rec"><circle r="4.5"/><text x="${recSide}" y="20" text-anchor="${recSide < 0 ? "end" : "start"}">${esc(v.meta.reception.name)}</text></g>
</svg>`;
}

export const renderVillage = (v) =>
  `${topP(wordsOf(v), wordsOf(v).village, "v")}${infoText("v", v.info.village)}<h2 id="map-h">${esc(v.village.title)}</h2>${renderPlan(v, false)}${renderPlan(v, true)}`;

export const renderAbout = (v) => `<p>${esc(v.meta.note)}</p>${wordsOf(v).ways}`;

// ---------------------------------------------------------------------------------------------
// The whole of <main>
// ---------------------------------------------------------------------------------------------

export function renderMain(v) {
  return `<div class="head">${renderHeadline(v)}</div>
<div class="first grid${v.decisions.length ? "" : " calm"}">
<section class="tonight" aria-labelledby="t-h">${renderTonight(v)}</section>
<section class="month" aria-labelledby="m-h">${renderMonth(v)}</section>
<section class="decide" aria-labelledby="d-h">${renderDecisions(v)}</section>
<section class="book" aria-labelledby="b-h">${renderBook(v)}</section>
</div>
<div class="lower grid">
<div class="lcol">
<section class="village" aria-labelledby="map-h">${renderVillage(v)}</section>
</div>
<div class="rcol">
<section class="ahead" aria-labelledby="a-h">${renderMonthsAhead(v)}</section>
<section class="guests" aria-labelledby="g-h">${renderGuests(v)}</section>
</div>
<section class="about" aria-label="${wordsOf(v).aboutPage}">${renderAbout(v)}</section>
</div>`;
}

/** Said in place of the headline when the figures cannot be loaded, with the two ways on. */
export const FAILED = WORDS.en.failed;
export const NOSCRIPT = WORDS.en.noscript;
export const WAYS_ON = WORDS.en.ways;
export const failed = (text = FAILED, ways = WAYS_ON) => `<div class="head"><p class="fail">${esc(text)}</p>${ways}</div>`;
