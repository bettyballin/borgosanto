// The screen of "This morning at Borgo Montecalendro", tested in plain node (spec section 8).
// render.js is pure, so the whole <main> is rendered from the real view and read as markup; app.js and about.js
// run against a small stand-in for the page, so their module graph loads and their wiring is checked without a browser.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { buildView } from "../site/dashboard/js/model.js";
import { renderMain, renderMasthead, renderStrip, renderPlan, renderTonight, FAILED, NOSCRIPT, WAYS_ON, INFO_NAME } from "../site/dashboard/js/render.js";

const file = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const raw = file("site/dashboard/data/portfolio.json");
const view = buildView(JSON.parse(raw));
const main = renderMain(view);
const mast = renderMasthead(view);
const index = file("site/dashboard/index.html");
const about = file("site/dashboard/about.html");
const css = file("site/dashboard/css/style.css");
const SCRIPTS = ["render.js", "app.js", "about.js"];

const decode = (s) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");
/** The words a reader meets: text between tags, plus the names given in aria-label. */
const textOf = (html) => decode(html.replace(/<desc[^>]*>[\s\S]*?<\/desc>/g, (m) => ` ${m} `).replace(/<\/?(span|b|i|em|a)\b[^>]*>/g, "").replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
const labelsOf = (html) => [...html.matchAll(/aria-label="([^"]*)"/g)].map((m) => decode(m[1]));
const screenText = `${textOf(mast)} ${textOf(main)} ${labelsOf(main).join(" ")}`;
/** Every element with its tag, attributes and the markup up to its end tag (for elements that do not nest themselves). */
const elements = (html, tag) => [...html.matchAll(new RegExp(`<${tag}\\b([^>]*)>([\\s\\S]*?)</${tag}>`, "g"))].map((m) => ({ attrs: m[1], inner: m[2] }));
const attr = (attrs, name) => (new RegExp(`\\b${name}="([^"]*)"`).exec(attrs) || [])[1];
const byId = (html, id) => {
  const m = new RegExp(`<(\\w+)[^>]*\\bid="${id}"[^>]*>([\\s\\S]*?)</\\1>`).exec(html);
  return m ? textOf(m[2]) : null;
};
const rowOf = (id) => {
  const m = new RegExp(`<li class="row[^"]*" data-house="${id}">([\\s\\S]*?)<div class="detail`).exec(main);
  assert.ok(m, `row ${id}`);
  return m[1];
};

/** The text inside the string literals of a script, ${…} left out, with markup tags, entities and escapes removed. */
function literalText(src) {
  const out = [];
  let i = 0, prev = "";
  const regexCanStart = () => /[(,=:[!&|?{};+\-*%<>~^]|^$|return$/.test(prev);
  function template() { // after the opening backtick; returns the text with each ${…} as a space
    let s = "";
    while (i < src.length) {
      const c = src[i];
      if (c === "\\") { s += src.slice(i, i + 2); i += 2; continue; }
      if (c === "`") { i++; return s; }
      if (c === "$" && src[i + 1] === "{") { i += 2; code(1); s += " "; continue; }
      s += c; i++;
    }
    return s;
  }
  function code(depth) { // until the brace that closes depth (or the end of the file)
    while (i < src.length) {
      const c = src[i], n = src[i + 1];
      if (c === "/" && n === "/") { i = src.indexOf("\n", i); if (i < 0) i = src.length; continue; }
      if (c === "/" && n === "*") { i = src.indexOf("*/", i) + 2; continue; }
      if (c === '"' || c === "'") {
        let j = i + 1, s = "";
        while (j < src.length && src[j] !== c) { if (src[j] === "\\") { s += src.slice(j, j + 2); j += 2; } else s += src[j++]; }
        out.push(s); i = j + 1; prev = "x"; continue;
      }
      if (c === "`") { i++; out.push(template()); prev = "x"; continue; }
      if (c === "/" && regexCanStart()) { // a regular expression literal: skipped
        let j = i + 1, cls = false;
        while (j < src.length && (cls || src[j] !== "/")) { if (src[j] === "\\") j++; else if (src[j] === "[") cls = true; else if (src[j] === "]") cls = false; j++; }
        i = j + 1; prev = "x"; continue;
      }
      if (c === "{") depth++;
      if (c === "}") { depth--; if (depth === 0) { i++; return; } }
      if (!/\s/.test(c)) prev = /[\w$]/.test(c) ? (/[\w$]/.test(prev.slice(-1)) ? prev + c : c) : c;
      i++;
    }
  }
  code(Infinity);
  return out.map((s) => s.replace(/<[^>]*>/g, " ").replace(/&#?\w+;/g, " ").replace(/\\u[0-9a-fA-F]{4}|\\u\{[0-9a-fA-F]+\}|\\x[0-9a-fA-F]{2}/g, " "));
}

/** A small stand-in for the page: elements by id or by "#id", and nothing else. */
function fakePage({ ok = true } = {}) {
  const els = new Map();
  const el = (id) => { if (!els.has(id)) els.set(id, { id, innerHTML: "", textContent: "", hidden: true }); return els.get(id); };
  const warnings = [];
  globalThis.document = {
    querySelector: (s) => (s.startsWith("#") ? el(s.slice(1)) : null),
    querySelectorAll: () => [],
    getElementById: el,
    addEventListener() {},
    activeElement: null,
  };
  globalThis.location = { search: "" };
  globalThis.fetch = async () => (ok ? { ok: true, status: 200, json: async () => JSON.parse(raw) } : { ok: false, status: 404 });
  const warn = console.warn;
  console.warn = (...a) => warnings.push(a.join(" "));
  const done = async () => { for (let k = 0; k < 20; k++) await new Promise((r) => setTimeout(r, 5)); console.warn = warn; };
  return { els, warnings, done };
}

test("the module graph of app.js loads in node and draws the whole screen from the view", async () => {
  const page = fakePage();
  await import("../site/dashboard/js/app.js?run=ok");
  await page.done();
  assert.equal(page.els.get("main").innerHTML, main);
  assert.equal(page.els.get("mast").innerHTML, mast);
  assert.equal(page.els.get("asof").textContent, view.meta.asOfText);
  assert.deepEqual(page.warnings, []);
});

test("without data the screen says so in one plain sentence, and no frame is left empty", async () => {
  const page = fakePage({ ok: false });
  await import("../site/dashboard/js/app.js?run=fail");
  await page.done();
  assert.equal(textOf(page.els.get("main").innerHTML), `${FAILED} How this was made The work sample`);
  assert.deepEqual(page.warnings, [], "and says nothing in the console");
  // never a dead end: the two ways on are always there
  for (const html of [page.els.get("main").innerHTML, index]) assert.ok(html.includes('href="about.html"') && html.includes('href="../../index.html"'));
  assert.ok(index.includes(`<noscript><div class="head"><p class="fail">${NOSCRIPT}</p>${WAYS_ON}</div></noscript>`), "without JavaScript it says why");
  assert.ok(index.includes(`<div class="head" id="fallback" hidden><p class="fail">${FAILED}</p>${WAYS_ON}</div>`), "and when a script does not load");
  assert.doesNotMatch(index + FAILED, /Reload/, "no advice that cannot help");
  assert.match(index, /<script type="module" src="js\/app\.js" onerror="document\.getElementById\('fallback'\)\.hidden = false"><\/script>/);
});

test("about.js adds the model's example sentence and its plain words", async () => {
  const page = fakePage();
  await import("../site/dashboard/js/about.js?run=ok");
  await page.done();
  assert.ok(page.els.get("ab-example").textContent.endsWith(view.month.sentence));
  assert.equal(page.els.get("ab-example").hidden, false);
  for (const g of view.glossary) assert.ok(page.els.get("ab-words-list").innerHTML.includes(g.term.replace(/&/g, "&amp;")), g.term);
});

test("the headline figures of the morning are on the screen, as the model wrote them", () => {
  const must = [
    view.headline.month, view.today.short, view.today.withGuests.text, view.month.revenue.sayShort,
    view.month.revenue.text.replace(/\s€$/, ""),
    view.twoWeeks.title.slice(view.twoWeeks.titleStrong.length).trim(), view.twoWeeks.titleStrong,
    view.monthsAhead.title, view.guestScore.text, view.village.title, view.meta.note,
    ...view.decisions.flatMap((d) => [d.short, d.costShort, d.when, d.ownerShort]),
    view.today.tomorrow.text, ...view.month.lines, view.labels.monthSoFar, view.labels.monthsAhead,
    ...view.monthsAhead.next.map((r) => r.name),
    ...view.repairs.list.map((r) => r.short),
    ...view.houses.flatMap((h) => [h.name, h.detail.today, h.detail.twoWeeks, h.detail.month, h.detail.guests]),
  ];
  // the screen text is read with every run of white space as one plain space, the no-break space before the euro sign too
  for (const s of must) assert.ok(screenText.includes(s.replace(/\s+/g, " ")), s);
  assert.ok(screenText.includes(`${view.today.withGuests.text}of ${view.today.open} houses have guests`), "tonight");
  assert.ok(screenText.includes(`${view.month.nightsSold.text} nights sold, five short of plan.`), "nights against plan");
  assert.ok(screenText.includes(view.headline.urgent.replace(/^Most urgent:\s*/, "")), "the most urgent decision");
  for (const h of view.houses) assert.ok(rowOf(h.id).includes(`>${h.twoWeeks.free || "none"}</span>`), `${h.name}: free count`);
});

test("every number in the rendered text is one the model produced", () => {
  const produced = new Set();
  const walk = (x) => {
    if (typeof x === "string") for (const m of x.matchAll(/\d[\d,.]*\d|\d/g)) produced.add(m[0]);
    else if (typeof x === "number") produced.add(String(x));
    else if (x && typeof x === "object") Object.values(x).forEach(walk);
  };
  walk(view);
  const shown = [...screenText.matchAll(/\d[\d,.]*\d|\d/g)].map((m) => m[0]);
  assert.ok(shown.length > 100, `${shown.length} numbers on the screen`);
  for (const n of shown) assert.ok(produced.has(n), `${n} on the screen but not in the view`);
});

test("no figure is typed into the page or its scripts", () => {
  // index.html: no digit in its text; digits only in attributes that need one (viewport, charset, font file names)
  assert.doesNotMatch(textOf(index.replace(/<head>[\s\S]*<\/head>/, "")), /\d/);
  const need = /^(utf-8|width=device-width, initial-scale=1|font\/woff2|\.\.\/home\/fonts\/[\w-]+\.woff2)$/;
  for (const m of index.matchAll(/\b[\w-]+="([^"]*\d[^"]*)"/g)) assert.match(m[1], need, m[1]);
  // the scripts: no digit in any string they print (markup attributes, entities and escapes aside)
  for (const name of SCRIPTS) {
    const text = literalText(file(`site/dashboard/js/${name}`)).join(" | ");
    assert.ok(text.length > 20, `${name} read`);
    assert.doesNotMatch(text, /\d/, `${name}: ${(/[^|]*\d[^|]*/.exec(text) || [""])[0]}`);
  }
});

test("the reader's words: made-up data said, no codes, typographic apostrophes, no banned words or trade terms", () => {
  assert.ok(mast.includes(">Made-up data<") && index.includes(">Made-up data<") && about.includes(">Made-up data<"));
  assert.ok(screenText.includes(view.meta.note));
  // shown text, info texts aside (they hold the trade terms beside the plain word)
  const shown = textOf(main.replace(/<div class="infotext"[\s\S]*?<\/div>/g, ""));
  assert.doesNotMatch(screenText, /\b(H\d\d|S\d{3,}|D\d|T\d{3})\b/, "codes");
  assert.doesNotMatch(`${screenText} ${textOf(about)}`, /'/, "straight apostrophe");
  for (const t of ["occupancy", "ADR", "RevPAR", "pace", "OTA", "orphan", "availability", "direct share"]) assert.doesNotMatch(shown, new RegExp(`\\b${t}\\b`, "i"), t);
  const banned = ["luxury", "unique", "authentic", "breathtaking", "unforgettable", "exclusive", "oasis", "nestled", "discover", "suite",
    "apartment", "leverage", "synergy", "unlock", "elevate", "seamless", "journey", "holistic", "empower", "robust", "world-class",
    "best-in-class", "cutting-edge", "game-changer"];
  for (const w of banned) assert.doesNotMatch(`${screenText} ${textOf(about)}`, new RegExp(`\\b${w}`, "i"), w);
  assert.doesNotMatch(`${screenText} ${textOf(about)}`, /!|\.\.\.|…| – | — |undefined|NaN|null|\[object/);
});

test("buttons: only the info buttons, the house names and Close, each with a name; no figure is a button", () => {
  const buttons = elements(main, "button");
  const info = buttons.filter((b) => /class="info"/.test(b.attrs));
  const houses = buttons.filter((b) => /class="hn"/.test(b.attrs));
  const close = buttons.filter((b) => /class="close"/.test(b.attrs));
  assert.equal(info.length + houses.length + close.length, buttons.length);
  assert.equal(houses.length, view.houses.length);
  assert.equal(close.length, view.houses.length);
  assert.equal(info.length, (main.match(/class="infotext"/g) || []).length);
  for (const b of buttons) {
    const name = attr(b.attrs, "aria-label") || textOf(b.inner);
    assert.ok(name && name.length > 3, `a button without a name: ${b.attrs}`);
    assert.equal(attr(b.attrs, "type"), "button");
  }
  // each info button says which block it explains, so a list of buttons tells them apart
  const infoNames = info.map((b) => textOf(b.inner));
  for (const n of infoNames) assert.match(n, new RegExp(`^.{4,}: ${INFO_NAME.replace("?", "\\?")}$`), n);
  assert.equal(new Set(infoNames).size, infoNames.length, "every info button has its own name");
  for (const b of [...info, ...houses]) {
    assert.equal(attr(b.attrs, "aria-expanded"), "false");
    assert.ok(main.includes(`id="${attr(b.attrs, "aria-controls")}"`), "controls an element");
  }
  // the house buttons are named by the model
  const names = houses.map((b) => attr(b.attrs, "aria-label"));
  assert.deepEqual(names, view.twoWeeks.order.map((id) => decode(view.houses.find((h) => h.id === id).buttonLabel.replace(/&/g, "&amp;"))));
  assert.doesNotMatch(main + index, /<a\b[^>]*>[^<]*\d/, "no link is a figure");
  // underlines only on the two links and Close, never on a figure
  for (const [, sel] of css.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/([^{}]+)\{[^{}]*text-decoration:\s*underline/g)) assert.match(sel.trim(), /^(\.close|a)$/, sel);
});

test("charts and the picture carry a title and a text alternative; tables have captions and header cells", () => {
  // every block is a section named by its heading
  for (const s of elements(main, "section")) {
    const id = attr(s.attrs, "aria-labelledby");
    const name = attr(s.attrs, "aria-label") || (id && byId(main, id));
    assert.ok(name && name.length > 4, `a section without a name: ${s.attrs}`);
  }
  // the drawn marks are hidden from screen readers; their words are said in text beside them
  for (const cls of ["strip", "key up", "key mid", "cols", "mkey"]) {
    const marks = [...main.matchAll(new RegExp(`class="${cls}"([^>]*)>`, "g"))];
    assert.ok(marks.length > 0, cls);
    for (const m of marks) assert.match(m[1], /aria-hidden="true"/, cls);
  }
  for (const r of view.monthsAhead.next) assert.ok(screenText.includes(`booked now ${r.nowText}`) && screenText.includes(`a year ago ${r.agoText}`), r.name);
  // the plan of the village: an image with a title and a description
  const svgs = [...main.matchAll(/<svg\b([^>]*)>([\s\S]*?)<\/svg>/g)];
  assert.ok(svgs.length >= 2);
  for (const [, a, inner] of svgs) {
    if (/aria-hidden="true"/.test(a)) continue;
    assert.equal(attr(a, "role"), "img");
    assert.equal(byId(main, attr(a, "aria-labelledby")), view.village.title);
    const d = attr(a, "aria-describedby");
    assert.ok(inner.includes(`<desc id="${d}">`) && byId(inner, d).length > 40, "description");
  }
  for (const t of elements(main + about, "table")) {
    assert.match(t.inner, /<caption>[^<]+/);
    assert.match(t.inner, /<th\b/);
  }
});

test("headings in order: one h1, the blocks in h2", () => {
  for (const html of [index.replace(/<main[\s\S]*<\/main>/, `<main>${main}</main>`), about]) {
    const levels = [...html.matchAll(/<h([1-6])\b/g)].map((m) => +m[1]);
    assert.equal(levels.filter((l) => l === 1).length, 1);
    assert.equal(levels[0], 1);
    for (let k = 1; k < levels.length; k++) assert.ok(levels[k] <= levels[k - 1] + 1, `h${levels[k - 1]} then h${levels[k]}`);
  }
});

test("the book draws the decisions: the cold stay, the move, the blocked nights, the unanswered review", () => {
  const [d1, d2, , d4] = view.decisions;
  const forno = rowOf(d1.pin[0].houseId);
  assert.match(forno, /class="stay broken[^"]*"[^>]*><span class="badge on prime"[^>]*>1<\/span>/);
  const move = d1.pin.find((p) => p.move);
  assert.match(rowOf(move.houseId), new RegExp(`class="move linked" style="grid-column:${move.index + 1} / span ${move.nights}"><span class="badge[^"]*"[^>]*>1<`));
  // the move's own marker is hidden when the brick line from the broken stay above leads into it (it would cover a free night)
  assert.match(css, /\.move\.linked \.badge \{ display: none; \}/);
  assert.match(forno, /class="stay broken[^"]* drop"/);
  const granaio = rowOf(d4.pin[0].houseId);
  assert.equal((granaio.match(/class="free blocked"/g) || []).length, d4.pin[0].nights);
  assert.match(granaio, /class="pin"[^>]*><span class="badge[^"]*"[^>]*>4</);
  const frantoio = rowOf(d2.pin[0].houseId);
  assert.match(frantoio, /<button class="hn"[^>]*><span class="it">[^<]+<\/span><span class="badge on"[^>]*>2<\/span><\/button>/);
  // arrivals today have their dark edge
  for (const a of view.today.arrivals) assert.match(rowOf(view.houses.find((h) => h.name === a.house).id), /class="stay in/, a.house);
});

test("type: nothing under 14 px except capital labels of 12 px or more", () => {
  const rules = [...css.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/([^{}]+)\{([^{}]*)\}/g)];
  let checked = 0;
  for (const [, sel, body] of rules) {
    const sizes = [...body.matchAll(/font-size:\s*([\d.]+)px/g), ...body.matchAll(/font:[^;]*?\b([\d.]+)px/g)].map((m) => +m[1]);
    for (const px of sizes) {
      checked++;
      if (px >= 14) continue;
      assert.ok(px >= 12, `${sel.trim()}: ${px}px`);
      assert.ok(/text-transform:\s*uppercase/.test(body) || /\.label\b/.test(sel), `${sel.trim()}: ${px}px and not in capitals`);
    }
  }
  assert.ok(checked > 40, `${checked} sizes read`);
  assert.match(css, /body \{[^}]*font: 300 17px/);
});

test("pages: noindex, fonts from the home page's folder, nothing loaded from elsewhere", () => {
  for (const html of [index, about]) {
    assert.match(html, /<meta name="robots" content="noindex">/);
    for (const m of html.matchAll(/\b(?:href|src)="([^"#]+)"/g)) {
      const u = m[1];
      assert.ok(/^(css|js|data)\/|^\.\.\/home\/fonts\/|^\.\.\/\.\.\/index\.html$|^(index|about|it|about-it)\.html$|^data:,$/.test(u), u);
    }
  }
  for (const m of css.matchAll(/src: url\("?([^")]+)"?\)/g)) assert.match(m[1], /^\.\.\/\.\.\/home\/fonts\/[\w-]+\.woff2$/);
  assert.match(main, /href="\.\.\/\.\.\/index\.html"/);
  for (const name of SCRIPTS) assert.doesNotMatch(file(`site/dashboard/js/${name}`), /https?:\/\//, name);
});

test("about.html: the count of tests it gives is the count in the test files", () => {
  const files = ["tests/dashboard-data.test.mjs", "tests/dashboard-model.test.mjs", "tests/dashboard-ui.test.mjs", "tests/dashboard-it.test.mjs"];
  const count = files.reduce((n, f) => n + (file(f).match(/^test\(/gm) || []).length, 0);
  // the English page and the Italian one (about-it.html) give the same, true count
  for (const [page, word, back] of [[about, "tests", "index.html"], [file("site/dashboard/about-it.html"), "test", "it.html"]]) {
    const said = new RegExp(`<span id="ab-tests">(\\d+)</span> ${word}\\b`).exec(page);
    assert.ok(said, "the count is said");
    assert.equal(+said[1], count);
    // no other figure is typed into the page
    assert.doesNotMatch(textOf(page.replace(/<head>[\s\S]*<\/head>/, "").replace(/<span id="ab-tests">\d+<\/span>/, "")), /\d/);
    assert.ok(page.includes(`href="${back}"`), "links back to the screen");
  }
});

// ---------------------------------------------------------------------------------------------
// The drawing, checked against the view (review, finding 13): what a mark looks like, not only what text is printed
// ---------------------------------------------------------------------------------------------

/** The night-by-night state that a house's strip draws: one entry per night, from its segments' classes and columns. */
function drawnNights(html, n) {
  const out = Array(n).fill(null);
  for (const m of html.matchAll(/<span class="(stay[^"]*|free[^"]*|closed)" style="grid-column:(\d+)(?: \/ span (\d+))?"/g)) {
    const [, cls, from, span = "1"] = m;
    const kind = cls.startsWith("stay") ? (/\bbroken\b/.test(cls) ? "problem" : "booked") : cls.startsWith("free") ? (/\bblocked\b/.test(cls) ? "blocked" : "free") : "closed";
    for (let k = +from - 1; k < +from - 1 + +span; k++) { assert.equal(out[k], null, `night ${k} drawn twice`); out[k] = kind; }
  }
  return out;
}

test("the book: every night of every house is drawn in the state the records give it", () => {
  const w = view.twoWeeks;
  for (const h of view.houses) {
    const cells = w.houses.find((x) => x.houseId === h.id).cells;
    const i = w.order.indexOf(h.id);
    const drawn = drawnNights(renderStrip(view, h, w.order[i + 1], w.order[i - 1]), cells.length);
    const want = cells.map((c) => (c.state === "booked" ? (c.problem ? "problem" : "booked") : c.state === "free" ? (c.blocked ? "blocked" : "free") : c.state));
    assert.deepEqual(drawn, want, h.name);
    // the row's free count is the count of free nights drawn
    assert.equal(drawn.filter((x) => x === "free" || x === "blocked").length, h.twoWeeks.free, `${h.name}: free count`);
    // a dark edge exactly on the stays that arrive today
    const arrives = view.today.arrivals.some((a) => a.houseId === h.id);
    assert.equal(/class="stay[^"]*\bin\b/.test(rowOf(h.id)), arrives, `${h.name}: arrives today`);
  }
});

test("the plan of the village lights exactly the houses with guests tonight and hatches exactly the closed ones", () => {
  for (const phone of [false, true]) {
    const svg = renderPlan(view, phone);
    const marks = [...svg.matchAll(/<g class="h ([^"]*)" transform="translate\(([\d.-]+) ([\d.-]+)\)">[\s\S]*?<text class="nm"[^>]*>([^<]+)<\/text>/g)]
      .map((m) => ({ cls: m[1].trim(), x: +m[2], y: +m[3], name: decode(m[4]) }));
    assert.equal(marks.length, view.houses.length);
    const names = (st) => view.houses.filter((h) => h.today.state === st).map((h) => h.name).sort();
    assert.deepEqual(marks.filter((m) => m.cls === "lit").map((m) => m.name).sort(), names("booked"), "lit");
    assert.deepEqual(marks.filter((m) => m.cls === "shut").map((m) => m.name).sort(), names("closed"), "closed");
    assert.deepEqual(marks.filter((m) => m.cls === "").map((m) => m.name).sort(), names("free"), "free");
    // inside the walls each house stands where its record puts it: x from map.x, y from map.y (order kept on both axes)
    const inside = view.houses.filter((h) => h.setting === "inside the walls");
    const at = (h) => marks.find((m) => m.name === h.name);
    for (const a of inside) for (const b of inside) {
      if (a.map.x < b.map.x) assert.ok(at(a).x < at(b).x, `${a.name} left of ${b.name}`);
      if (a.map.y < b.map.y) assert.ok(at(a).y < at(b).y, `${a.name} above ${b.name}`);
    }
    // the guests under a lit house are its guests tonight
    for (const h of view.houses.filter((x) => x.today.state === "booked")) assert.ok(svg.includes(`>${h.mapGuests}`), h.name);
  }
});

test("tonight: the houses under Arrive and Leave are today's arrivals and departures", () => {
  const html = renderTonight(view);
  const under = (label) => {
    const m = new RegExp(`<span class="label">${label}</span><span>([\\s\\S]*?)</span></li>`).exec(html);
    assert.ok(m, label);
    return [...m[1].matchAll(/<span class="it">([^<]+)<\/span>/g)].map((x) => decode(x[1]));
  };
  assert.deepEqual(under("Arrive"), view.today.arrivals.map((a) => a.house));
  assert.deepEqual(under("Leave"), view.today.departures.map((a) => a.house));
});

test("one December: the month's figures are printed once, and the months chart starts after this month (finding 1)", () => {
  const shown = textOf(main.replace(/<div class="infotext"[\s\S]*?<\/div>/g, "")).replace(/<span class="vh">/g, "");
  const count = (s) => shown.split(s).length - 1;
  assert.equal(count(`${view.month.nightsSold.text} nights`), 1, "nights sold once");
  assert.equal(count(view.month.revenue.text.replace(/\s€$/, "")), 1, "revenue once");
  assert.ok(!view.monthsAhead.next.some((r) => r.month === view.month.month));
  assert.doesNotMatch(main, /class="bullets"/, "no second December block");
  assert.doesNotMatch(main, /class="sl"/, "no sleeps column");
  // the months chart answers one question (now against a year ago), on one scale; the plans are in its info box
  assert.doesNotMatch(main, /class="pl"/, "no plan line in the months chart");
  const bars = [...main.matchAll(/<span class="now" style="width:([\d.]+)%"[\s\S]*?<span class="ly" style="width:([\d.]+)%"/g)].map((m) => [+m[1], +m[2]]);
  assert.equal(bars.length, view.monthsAhead.next.length);
  const k = Math.max(...bars.flat()) / Math.max(...view.monthsAhead.next.flatMap((r) => [r.now, r.ago]));
  view.monthsAhead.next.forEach((r, i) => {
    assert.ok(Math.abs(bars[i][0] - Math.max(r.now * k, 0.5)) < 0.2, `${r.name} now`);
    assert.ok(Math.abs(bars[i][1] - Math.max(r.ago * k, 0.5)) < 0.2, `${r.name} a year ago`);
  });
  assert.ok(byId(main, "i-a").includes(view.monthsAhead.plans), "the plans in the info box");
});

test("contrast: straw only on figures of 24 px or more; small text in colours of 4.5:1 or more on paper", () => {
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  const lum = (h) => { const [r, g, b] = hex(h); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const ratio = (a, b) => (Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05);
  const tokens = Object.fromEntries([...css.matchAll(/--(\w+):\s*(#[0-9a-f]{6})/g)].map((m) => [m[1], m[2]]));
  for (const t of ["ink", "quiet", "cielo", "warn"]) assert.ok(ratio(tokens[t], tokens.paper) >= 4.5, `${t} on paper`);
  assert.ok(ratio(tokens.straw, tokens.paper) < 4.5, "straw is weak, so it is held to large figures");
  const body = css.replace(/\/\*[\s\S]*?\*\//g, "");
  // the rules that set straw text: each sets a size of 24 px or more, or sits inside one that does (the book's title)
  const inherits = { ".book h2 b": 24 };
  let seen = 0;
  for (const [, sel, rule] of body.matchAll(/([^{}]+)\{([^{}]*\bcolor:\s*var\(--straw\)[^{}]*)\}/g)) {
    if (/\bfill:|background|border/.test(rule) && !/(^|[^-])color:\s*var\(--straw\)/.test(rule)) continue;
    seen++;
    const px = +((/font-size:\s*([\d.]+)px/.exec(rule) || [])[1] || inherits[sel.trim()] || 0);
    assert.ok(px >= 24, `${sel.trim()}: straw at ${px || "?"} px`);
  }
  assert.ok(seen >= 4, `${seen} straw rules read`);
  assert.match(body, /\.book h2 \{[^}]*font-size: 24px/);
});

test("last polish: the book's key above the rows, its groups named, its flags in words", () => {
  const w = view.twoWeeks;
  // the key stands in the label row (wide screens) and between the title and the rows (all others): always above the first house
  const book = main.slice(main.indexOf('<section class="book"'));
  assert.ok(book.indexOf('class="key mid"') > book.indexOf('id="b-h"') && book.indexOf('class="key mid"') < book.indexOf('class="cols"'));
  assert.match(css, /max-width: 1379px\) \{ \.key\.up \{ display: none; \} \.key\.mid \{ display: flex; \} \}/);
  // no rule hides the flag's words on wide or laptop screens
  assert.doesNotMatch(css.replace(/@media screen and \(max-width: 760px\)[\s\S]*$/, ""), /\.bt \{ display: none/);
  // a quiet line opens each group of houses: Sleeps 2, Sleeps 4, ...
  const labels = [...main.matchAll(/<li class="gl" aria-hidden="true"><span class="label">Sleeps (\d+)<\/span><\/li>\s*<li class="row" data-house="(\w+)"/g)];
  assert.deepEqual(labels.map((m) => [+m[1], m[2]]), w.groups.map((g) => [g.sleeps, g.houseIds[0]]));
  // the cold stay says what is wrong; the proposed move says what it is, on the box and (on phones) beside the name
  const d1 = view.decisions[0];
  const forno = rowOf(d1.pin[0].houseId), move = d1.pin.find((p) => p.move);
  assert.match(forno, /<span class="bt">No heating<\/span>/);
  assert.match(forno, /<span class="nf">No heating<\/span><\/button>/);
  assert.match(rowOf(move.houseId), /class="move linked"[^>]*>.*<span class="ml">Move here\?<\/span><\/span>/);
  assert.match(rowOf(move.houseId), /<span class="nf">Move here\?<\/span><\/button>/);
  // phones: weekdays in one letter above the dates
  assert.doesNotMatch(css, /\.days b \{ display: none; \}/);
});

test("last polish: the made-up note runs under both columns; the about page lists only terms the screen uses", () => {
  const lower = main.slice(main.indexOf('<div class="lower grid">'));
  const rcolEnd = lower.indexOf("</div>\n<section class=\"about\"");
  assert.ok(rcolEnd > 0, "the note follows the right column, outside it");
  assert.match(css, /\.lower > \.about \{ grid-column: 1 \/ -1; \}/);
  for (const t of ["RevPAR", "Lead time"]) assert.ok(!view.glossary.some((g) => g.term.includes(t)), t);
  assert.match(css, /\.words \.term \{ color: var\(--ink\); \}/);
});
