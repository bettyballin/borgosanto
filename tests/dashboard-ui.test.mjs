/**
 * The dashboard screen prints only what the model computes.
 *
 * 1. index.html carries no figure: its text holds no digit at all (everything is drawn by JavaScript).
 * 2. The screen's JavaScript carries no figure: no string or template literal of app.js, render.js,
 *    charts.js, icons.js or disclose.js holds a digit outside markup, or in an attribute that is
 *    shown or read out.
 * 3. Every number the screen prints traces to the model: the whole screen is rendered in node (page,
 *    footer, every building detail, every evidence, every chart at two widths) and each digit of the
 *    visible text, tooltips and accessible names must sit inside a value of the view or of a source
 *    record passed through `format`, or inside one of the few figures the screen derives itself.
 *    The same holds on a shifted copy of the data, so that a typed figure cannot hide behind a
 *    coincidence.
 * 4. Every status label is one the model can produce (alert levels, and the statuses of gates,
 *    commercial items, permits and orders as the view carries them).
 * 5. Every figure button opens a definition and source records that exist in portfolio.json, and the
 *    figures of the header, the decisions and the buildings table are all such buttons.
 * 6. Every figure of a building is printed for that building, under a readable name, in the format
 *    of its kind; every figure of a decision under the name of its building.
 * 7. Every table carries a caption and header cells, so that a screen reader can name and read it.
 * 8. Type that can be read at arm's length: no font size under 13 px in the style sheet, and 13 px
 *    only for labels in capitals; the screen's JavaScript sets no font size of its own.
 * 9. Every symbol the screen prints has an accessible name: the word it replaces, next to it as
 *    visually hidden text (a status symbol's word is a status the model produces), or the name of
 *    the button it sits in. The key to the symbols lists every symbol the screen uses.
 * 10. Every info button has a name and opens a box with text in the same part of the screen;
 *    every dropdown has a summary with words.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildView, format, classify, addDays } from "../site/dashboard/js/model.js";
import { createScreen, indexRecords, STATUS_WORDS, esc } from "../site/dashboard/js/render.js";
import { ICONS, STATUS_ICONS, iconName } from "../site/dashboard/js/icons.js";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const DASH = path.join(ROOT, "site", "dashboard");
const read = (p) => fs.readFileSync(path.join(DASH, p), "utf8");
const DATA = JSON.parse(read("data/portfolio.json"));
const SCREEN_JS = ["js/app.js", "js/render.js", "js/charts.js", "js/icons.js", "js/disclose.js"];
const DIGIT = /[0-9]/;

const decode = (s) => s.replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&");

/** Text a reader meets: text between tags, and the attributes that are shown or read out. */
function pieces(html) {
  const clean = html.replace(/<!--[\s\S]*?-->/g, "").replace(/<(script|style)\b[\s\S]*?<\/\1>/g, "");
  const out = [];
  for (const tag of clean.match(/<[^>]*>/g) || []) for (const a of tag.matchAll(/\s(?:aria-label|title|data-tip|alt|placeholder)="([^"]*)"/g)) out.push(decode(a[1]));
  for (const t of clean.split(/<[^>]*>/)) if (t.trim()) out.push(decode(t));
  return out;
}

/** String and template literals of a JavaScript source (expressions of a template become \u0000). */
function literals(src) {
  const out = [];
  let i = 0;
  const readString = (q) => {
    let s = "";
    i++;
    while (i < src.length && src[i] !== q) {
      if (src[i] === "\\") { s += src[i + 1]; i += 2; } else s += src[i++];
    }
    i++;
    out.push(s);
  };
  const readTemplate = () => {
    let s = "";
    i++;
    while (i < src.length && src[i] !== "`") {
      if (src[i] === "\\") { s += src[i + 1]; i += 2; continue; }
      if (src[i] === "$" && src[i + 1] === "{") { i += 2; readCode("}"); s += "\u0000"; continue; }
      s += src[i++];
    }
    i++;
    out.push(s);
  };
  function readCode(end) {
    let depth = 0;
    while (i < src.length) {
      const c = src[i];
      if (end && depth === 0 && c === end) { i++; return; }
      if (c === "/" && src[i + 1] === "/") { const n = src.indexOf("\n", i); i = n < 0 ? src.length : n; continue; }
      if (c === "/" && src[i + 1] === "*") { const n = src.indexOf("*/", i + 2); i = n < 0 ? src.length : n + 2; continue; }
      if (c === '"' || c === "'") { readString(c); continue; }
      if (c === "`") { readTemplate(); continue; }
      if (c === "{") depth++;
      if (c === "}") depth--;
      i++;
    }
  }
  readCode(null);
  return out;
}

/** Renders everything the screen can show for a dataset. */
function renderAll(data) {
  const view = buildView(data);
  const screen = createScreen(view, data);
  const top = screen.top();
  const parts = [top.title, top.place, top.asof, screen.page(), screen.footer()];
  for (const b of view.buildings) parts.push(screen.building(b.id));
  for (let i = 0; i < screen.figures.length; i++) parts.push(screen.evidence(i));
  for (let i = 0; i < screen.chartCount; i++) parts.push(screen.chart(i, 720), screen.chart(i, 320));
  const key = screen.key();
  parts.push(key);
  return { view, screen, html: parts.join("\n"), parts, key };
}

/**
 * Every text a figure may be printed as: each number of the view and of the dataset through every
 * function of `format`, each date through `format.date` (and its year, for the axes), each string
 * as it stands, plus the figures the screen derives itself (render.js, SCREEN_DERIVED).
 */
function allowedTokens(view, data) {
  const nums = [];
  const strs = [];
  const walk = (x) => {
    if (typeof x === "number") nums.push(x);
    else if (typeof x === "string") strs.push(x);
    else if (Array.isArray(x)) x.forEach(walk);
    else if (x && typeof x === "object") Object.values(x).forEach(walk);
  };
  walk(view);
  walk(data);
  for (const b of view.buildings) {
    nums.push(b.figures.eac.value - b.figures.actualCost.value); // forecast to complete
    nums.push(view.alerts.filter((a) => a.buildingId === b.id).length); // alerts per building
  }
  for (const r of view.revenueAtRisk.rows) for (const k of [r.assumptions?.ratePerKeyNightK, r.assumptions?.spendPerCoverK]) {
    if (typeof k === "number") strs.push(Math.round(k * 1000).toLocaleString("en-GB")); // rates in whole euros
  }
  const tokens = new Set();
  for (const n of nums) {
    for (const v of [n, Math.abs(n)]) for (const t of [format.money(v), format.ratio(v), format.pct(v), format.pct(v, 1), format.days(v), format.count(v), format.metres(v), String(v)]) tokens.add(t);
  }
  for (const s of strs) {
    tokens.add(s);
    if (format.date(s) !== "n/a") { tokens.add(format.date(s)); tokens.add(s.slice(0, 4)); }
  }
  const byRun = new Map();
  for (const t of tokens) for (const r of t.match(/[0-9]+(?:[.,][0-9]+)*/g) || []) {
    if (!byRun.has(r)) byRun.set(r, []);
    byRun.get(r).push(t);
  }
  return byRun;
}

/** Pieces of text with a digit that no allowed token covers. */
function untraced(texts, byRun) {
  const bad = [];
  for (const p of texts) {
    if (!DIGIT.test(p)) continue;
    const mask = new Uint8Array(p.length);
    for (const m of p.matchAll(/[0-9]+(?:[.,][0-9]+)*/g)) {
      for (const t of byRun.get(m[0]) || []) {
        for (let at = p.indexOf(t); at >= 0; at = p.indexOf(t, at + 1)) mask.fill(1, at, at + t.length);
      }
    }
    if ([...p.matchAll(/[0-9]/g)].some((m) => !mask[m.index])) bad.push(p);
  }
  return bad;
}

/** A copy of the data with the data date moved and every amount in thousands of euro changed. */
function shifted(data) {
  const c = structuredClone(data);
  c.meta.dataDate = addDays(c.meta.dataDate, 3);
  const walk = (x) => {
    if (Array.isArray(x)) x.forEach(walk);
    else if (x && typeof x === "object") for (const [k, v] of Object.entries(x)) {
      if (typeof v === "number" && k.endsWith("K")) x[k] = Math.round(v * 107) / 100;
      else walk(v);
    }
  };
  walk(c);
  return c;
}

test("index.html carries no figure: its text holds no digit", () => {
  const html = read("index.html");
  const texts = pieces(html);
  assert.ok(texts.some((t) => t.includes("From building site to first sellable night")));
  assert.ok(texts.some((t) => t.includes("Made-up data")));
  assert.deepEqual(texts.filter((t) => DIGIT.test(t)), []);
  // A page whose script cannot load (opened as a file) says so instead of "Loading" for ever.
  assert.match(html, /<script type="module" src="js\/app\.js" onerror="[^"]*no-app[^"]*"/);
  assert.ok(texts.some((t) => t.includes("could not start")));
});

test("the screen's JavaScript carries no figure in its strings", () => {
  for (const file of SCREEN_JS) {
    const lits = literals(read(file));
    assert.ok(lits.length > 10, `${file}: the scan found its literals`);
    const bad = [];
    for (const lit of lits) {
      if (/^[a-z][A-Za-z0-9]*(\.[a-z][A-Za-z0-9]*)*$/.test(lit)) continue; // a field name of portfolio.json, such as grossM2
      const shown = [];
      const text = lit.replace(/<[^>]*>/g, (tag) => {
        for (const a of tag.matchAll(/(?:aria-label|title|data-tip|alt|placeholder)="([^"]*)"/g)) shown.push(a[1]);
        return " ";
      });
      for (const t of [text, ...shown]) if (DIGIT.test(t)) bad.push(lit);
    }
    assert.deepEqual(bad, [], `${file}: literals with a typed digit`);
  }
});

test("every number the screen prints traces to the model, the source records or a declared derivation", () => {
  for (const data of [DATA, shifted(DATA)]) {
    const { view, html } = renderAll(data);
    const texts = pieces(html);
    assert.ok(texts.length > 1000, "the whole screen was rendered");
    assert.deepEqual(untraced(texts, allowedTokens(view, data)), []);
  }
});

test("a typed figure would be caught", () => {
  const { view } = renderAll(DATA);
  const byRun = allowedTokens(view, DATA);
  assert.deepEqual(untraced(["Forecast cost EUR 13.95 M", "Opening on 17 Jan 2031"], byRun), ["Forecast cost EUR 13.95 M", "Opening on 17 Jan 2031"]);
  assert.deepEqual(untraced([`Opening in ${format.count(view.header.daysToOpening.value)} days`], byRun), []);
});

test("every status label the screen prints is one the model can produce", () => {
  const { view, html, screen } = renderAll(DATA);
  // The model's classifiers produce exactly these levels: red, amber, or none (null).
  assert.equal(classify.spi(0.5), "red");
  assert.equal(classify.spi(0.93), "amber");
  assert.equal(classify.spi(1), null);
  const chips = [...html.matchAll(/<span class="status status--([a-z]+)" data-status="([a-z]+)">([^<]*)<\/span>/g)];
  assert.ok(chips.length > 50);
  assert.equal(chips.length, (html.match(/class="status /g) || []).length, "every status chip has the known form");
  for (const [, cls, level, word] of chips) {
    assert.ok(["red", "amber", "none"].includes(level), level);
    assert.equal(cls, level);
    assert.equal(word, STATUS_WORDS[level]);
  }
  // Every level shown on a building matches the levels of its alerts in the view.
  const levelsInView = new Set(view.alerts.map((a) => a.level));
  for (const [, , level] of chips) if (level !== "none") assert.ok(levelsInView.has(level));
  // Statuses of gates, commercial items, permits and orders are printed as the view carries them.
  const statuses = new Set();
  const walk = (x) => {
    if (Array.isArray(x)) x.forEach(walk);
    else if (x && typeof x === "object") for (const [k, v] of Object.entries(x)) (k === "status" && typeof v === "string" ? statuses.add(v) : walk(v));
  };
  walk(view);
  const states = [...html.matchAll(/data-state="([^"]*)">([^<]*)</g)];
  assert.ok(states.length > 50);
  for (const [, state, word] of states) {
    assert.ok(statuses.has(state), `status "${state}" is not in the view`);
    assert.equal(word, state);
  }
  // No status vocabulary of the screen's own.
  const text = pieces(html).join(" ");
  for (const w of ["On track", "Green", "Delayed", "Behind schedule", "Critical", "Warning"]) assert.ok(!text.includes(w), w);
  // A row of the road carries the word of the worse of its two slip bands, and no word without a band.
  const road = [...html.matchAll(/<li class="road__row" data-row-building="([^"]*)">([\s\S]*?)<\/li>/g)];
  assert.equal(road.length, view.timeline.length);
  for (const [, id, row] of road) {
    const bands = view.buildings.find((b) => b.id === id).bands;
    const levels = [bands.finishSlip, bands.firstSellableSlip];
    const expected = levels.includes("red") ? "red" : levels.includes("amber") ? "amber" : null;
    const shown = (row.match(/data-status="([a-z]+)"/) || [])[1] || null;
    assert.equal(shown, expected, `road row ${id}`);
  }
  // Free contingency below zero is printed in red only with its word: in the buildings table and in the money chart.
  const page = screen.page();
  const btable = page.slice(page.indexOf("Buildings, most red alerts first"));
  const short = view.alerts.filter((a) => a.rule === "contingency-short");
  assert.ok(short.length > 0);
  for (const a of short) {
    const free = view.buildings.find((b) => b.id === a.buildingId).figures.contingencyFree.value;
    const row = btable.match(new RegExp(`<tr data-row-building="${a.buildingId}">[\\s\\S]*?</tr>`))[0];
    const text = decode(row.replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ");
    assert.ok(text.includes(`free ${format.money(free)} ${STATUS_WORDS[a.level]}`), `buildings table ${a.buildingId}`);
  }
  assert.equal((page.match(/class="cellsub neg"/g) || []).length, short.length);
  assert.equal((page.match(/class="money__fig neg"/g) || []).length, short.length);
});

test("every figure button opens a definition and source records that exist", () => {
  const { view, screen, html } = renderAll(DATA);
  const records = indexRecords(DATA, view);
  const used = new Set([...html.matchAll(/data-evidence="([0-9]+)"/g)].map((m) => Number(m[1])));
  assert.ok(used.size > 300);
  for (const i of used) {
    const { f } = screen.figures[i];
    assert.ok(f.definition.length > 10);
    assert.ok(f.sources.length > 0);
    for (const s of f.sources) assert.ok(records.has(s), `source ${s} is not a record of portfolio.json`);
  }
  // The figures of the header, the decisions and the buildings table are all buttons.
  const shown = new Set(screen.figures.map((x) => x.f));
  const must = [
    view.header.daysToOpening, view.header.sellableAtOpening.forecast, view.header.sellableAtOpening.committed, view.header.forecastCost, view.header.budget, view.header.decisionsWaiting,
    view.alertSummary.red, view.alertSummary.amber, view.alertSummary.withoutDecision,
    ...view.decisions.items.flatMap((d) => [d.costOfWaiting, d.daysToDeadline]),
    ...view.buildings.flatMap((b) => ["progress", "plannedProgress", "spi", "cpi", "finishSlip", "eac", "budget", "contingencyLeft", "constructionReadiness", "commercialReadiness", "firstSellableSlip", "contingencyFree"].map((k) => b.figures[k])),
  ].filter((f) => f.sources.length > 0); // a figure without sources (commercial readiness of back of house) prints as "n/a"
  for (const f of must) assert.ok(shown.has(f), JSON.stringify(f).slice(0, 120));
  // The brief prints the five sentences of the model, word for word.
  const text = pieces(html).join("");
  for (const s of view.brief.sentences) assert.ok(text.includes(s), s.slice(0, 60));
});

test("every figure of a building is printed for that building, under a readable name, in its format", () => {
  const { view, screen } = renderAll(DATA);
  const owner = new Map();
  for (const b of view.buildings) for (const [key, f] of Object.entries(b.figures)) owner.set(f, { b, key });
  const kinds = {
    ratio: ["spi", "cpi", "burnRatio"],
    pct: ["progress", "plannedProgress", "contingencyLeftShare", "constructionReadiness", "commercialReadiness", "budgetShare"],
    days: ["finishSlip", "firstSellableSlip"],
    date: ["forecastFinish", "earliestFirstSellable"],
    count: ["finishToFirstSellable", "daysEarlierPossible", "daysSinceHandOver", "itemsWithoutOwner"],
  };
  const expected = (key, v) =>
    key === "variationsShare" ? format.pct(v, 1)
      : kinds.ratio.includes(key) ? format.ratio(v)
        : kinds.pct.includes(key) ? format.pct(v)
          : kinds.days.includes(key) ? format.days(v)
            : kinds.date.includes(key) ? format.date(v)
              : kinds.count.includes(key) ? format.count(v)
                : format.money(v);
  let checked = 0;
  for (const { f, text, label } of screen.figures) {
    assert.match(label, /^[A-Z]/, `"${label}" is not a readable name`);
    const own = owner.get(f);
    if (!own) continue;
    assert.ok(label.endsWith(` · ${own.b.name}`), `${own.key} of ${own.b.name} is printed as "${label}"`);
    assert.ok(text.startsWith(expected(own.key, f.value)), `${label}: "${text}"`);
    checked += 1;
  }
  assert.ok(checked > 400, `only ${checked} building figures checked`);
  for (const d of view.decisions.items) {
    for (const f of [d.costOfWaiting, d.daysToDeadline]) {
      const shown = screen.figures.filter((x) => x.f === f);
      assert.ok(shown.length > 0);
      for (const x of shown) assert.ok(x.label.endsWith(` · ${d.buildingName}`), x.label);
    }
  }
});

test("every table carries a caption and header cells", () => {
  const { html } = renderAll(DATA);
  const tables = [...html.matchAll(/<table\b[^>]*>([\s\S]*?)<\/table>/g)].map((m) => m[1]);
  assert.ok(tables.length > 20);
  for (const t of tables) {
    assert.match(t, /^\s*<caption\b[^>]*>[^<]*[A-Za-z][^<]*<\/caption>/, `table without a caption: ${t.slice(0, 80)}`);
    assert.match(t, /<th\b/, `table without header cells: ${t.slice(0, 80)}`);
  }
});

/** Every status string the view carries (gates, commercial items, permits, orders). */
function viewStatuses(view) {
  const statuses = new Set();
  const walk = (x) => {
    if (Array.isArray(x)) x.forEach(walk);
    else if (x && typeof x === "object") for (const [k, v] of Object.entries(x)) (k === "status" && typeof v === "string" ? statuses.add(v) : walk(v));
  };
  walk(view);
  return statuses;
}

test("no text is set under 13 px, and 13 px only for labels in capitals", () => {
  const css = read("css/style.css").replace(/\/\*[\s\S]*?\*\//g, "");
  const vars = {};
  for (const m of css.matchAll(/(--fs-[a-z-]+)\s*:\s*([0-9.]+)px/g)) vars[m[1]] = Math.min(vars[m[1]] ?? Infinity, Number(m[2]));
  assert.ok(Object.keys(vars).length >= 8, "the type scale is set as custom properties");
  const size = (v) => {
    const m = v.match(/var\((--fs-[a-z-]+)\)/);
    if (m) return vars[m[1]];
    const p = v.match(/([0-9.]+)px/);
    if (p) return Number(p[1]);
    // A relative size would escape this check: the type scale is set in px only.
    assert.ok(!/\d(?:em|rem|%|vw|vh)\b|\d(?:em|rem|%)|\b(?:smaller|larger|x-small|small|medium)\b/.test(v), `a font size outside the px type scale: ${v}`);
    return null;
  };
  let checked = 0;
  for (const [, sel, body] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    for (const d of body.matchAll(/(?:^|;)\s*font(?:-size)?\s*:\s*([^;]+)/g)) {
      const px = size(d[1]);
      if (px === null || px === undefined) continue;
      checked += 1;
      assert.ok(px >= 13, `${sel.trim()}: ${px} px`);
      if (px < 14) assert.match(body, /text-transform:\s*uppercase/, `${sel.trim()}: ${px} px is allowed only for labels in capitals`);
    }
  }
  assert.ok(checked > 60, `only ${checked} font sizes found`);
  for (const file of SCREEN_JS) assert.ok(!/font-size|style="font/.test(read(file)), `${file} sets a font size`);
  assert.ok(!/font-size/.test(read("index.html")), "index.html sets a font size");
});

test("every symbol has an accessible name, and a status symbol's name is a status word of the model", () => {
  const { view, html } = renderAll(DATA);
  const statuses = viewStatuses(view);
  const svgs = html.match(/<svg class="ic [^"]*"[^>]*>/g) || [];
  assert.ok(svgs.length > 60, `only ${svgs.length} symbols`);
  for (const t of svgs) {
    assert.match(t, /aria-hidden="true"/, t);
    assert.match(t, /focusable="false"/, t);
    assert.ok(ICONS[t.match(/ic--([a-z-]+)/)[1]], t);
  }
  const SVG = '<svg class="ic ic--([a-z-]+)[^"]*"[^>]*>[\\s\\S]*?<\\/svg>';
  let signs = 0;
  // A sign: the drawing and the word it replaces, visually hidden, inside one span.
  let rest = html.replace(new RegExp(`<span class="sg sg--([a-z-]+)[^"]*" data-sign="([a-z-]+)">${SVG}<span class="([^"]*)"[^>]*>([^<]*)</span></span>`, "g"), (m, cls, data, drawn, wordCls, word) => {
    signs += 1;
    assert.equal(cls, data, m);
    assert.equal(drawn, data, m);
    assert.ok(word.trim().length > 0, `a symbol without its word: ${m.slice(0, 120)}`);
    if (ICONS[data].group === "alerts") {
      assert.match(wordCls, /^status status--/, m.slice(0, 120));
      assert.equal(word, STATUS_WORDS[data]);
    } else if (ICONS[data].group === "states") {
      assert.ok(statuses.has(word), `"${word}" is not a status of the view`);
      assert.equal(iconName(word), data);
    }
    return "";
  });
  assert.ok(signs > 50, `only ${signs} signs`);
  // A drawing inside a button that has a name of its own.
  rest = rest.replace(/<button\b[^>]*aria-label="[^"]*[A-Za-z][^"]*"[^>]*>\s*<svg class="ic [\s\S]*?<\/svg>\s*<\/button>/g, "");
  // A drawing beside a visible word (legends, the key, the key buttons): a span that hides its
  // word (sr-only, the hidden word of a sign, aria-hidden) does not count as visible.
  rest = rest.replace(new RegExp(`${SVG}(?=\\s*(?:<span(?![^>]*(?:sr-only|sg__w|aria-hidden))[^>]*>)?\\s*[A-Za-z])`, "g"), "");
  // The chevron of a dropdown: its summary names it (checked below).
  rest = rest.replace(/<svg class="ic ic--chevron dd__chev"[^>]*>[\s\S]*?<\/svg>(?=<\/summary>)/g, "");
  const left = rest.match(/<svg class="ic [^>]*>/g) || [];
  assert.deepEqual(left, [], "symbols without an accessible name");
  // Only the status symbols stand for a status word.
  for (const n of STATUS_ICONS) assert.ok(["alerts", "states"].includes(ICONS[n].group));
  for (const [k, w] of Object.entries(STATUS_WORDS)) assert.equal(ICONS[k].word, w, `the key names ${k} as the screen does`);
});

test("the key lists every symbol the screen uses, and the top bar opens it", () => {
  const { parts, key } = renderAll(DATA);
  const listed = new Set([...key.matchAll(/data-key="([a-z-]+)"/g)].map((m) => m[1]));
  const used = new Set(parts.filter((p) => p !== key).flatMap((p) => [...p.matchAll(/class="ic ic--([a-z-]+)/g)].map((m) => m[1])));
  assert.ok(used.size >= 3);
  for (const n of used) assert.ok(listed.has(n), `the key does not explain the symbol ${n}`);
  for (const [n, ic] of Object.entries(ICONS)) {
    assert.ok(ic.word && ic.explain && ic.group, n);
    assert.ok(listed.has(n), `the key does not list ${n}`);
  }
  assert.match(key, /id="key" popover/);
  assert.match(read("index.html"), /<button[^>]*popovertarget="key"[^>]*>[\s\S]*?Key to the symbols/);
});

test("every info button has a name and opens a box with text in the same part of the screen; every dropdown has words", () => {
  const { parts, key, html } = renderAll(DATA);
  // The ids of the boxes are unique across everything the screen draws (dialog titles repeat, one dialog at a time).
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]).filter((id) => id.startsWith("ib-") || id.startsWith("key"));
  assert.equal(new Set(ids).size, ids.length, "box ids are unique across the screen");
  let infos = 0;
  for (const part of parts) {
    const labels = [];
    for (const [tag, target] of part.matchAll(/<button\b[^>]*popovertarget="([^"]+)"[^>]*>/g)) {
      if (target === "key") {
        assert.match(key, /id="key"/);
        continue;
      }
      infos += 1;
      assert.match(tag, /class="ib__btn"/, tag);
      // A plain info button is "About: <topic>"; a code head (G1) is "<code>, what it means".
      const name = (tag.match(/aria-label="([^"]*)"/) || [])[1] || "";
      assert.match(name, /^About: [A-Za-z]|^[A-Z][A-Za-z0-9]*, what it means$/, tag);
      assert.ok(!/^About: (this|info|more|here)$/i.test(name), `an info button without a topic: ${name}`);
      labels.push(name);
      const box = part.match(new RegExp(`<span class="ib__box" id="${target}" popover role="note">([\\s\\S]*?)</span></span>`));
      assert.ok(box, `the box ${target} is not in the same part`);
      assert.ok(/[A-Za-z]/.test(decode(box[1].replace(/<[^>]*>/g, " "))), `the box ${target} is empty`);
    }
    assert.equal(new Set(labels).size, labels.length, `two info buttons share a name: ${labels.filter((l, i) => labels.indexOf(l) !== i).join(", ")}`);
    for (const [, inner] of part.matchAll(/<summary\b[^>]*>([\s\S]*?)<\/summary>/g)) assert.ok(/[A-Za-z]/.test(inner.replace(/<[^>]*>/g, " ")), `a dropdown without words: ${inner.slice(0, 80)}`);
  }
  assert.ok(infos > 0, "the screen has info boxes");
});

test("the reference material sits behind plain names, and the readiness matrix speaks in state symbols", () => {
  const { view, screen } = renderAll(DATA);
  const foot = screen.footer();
  // The foot: what the data is stays open; the reference material is five closed dropdowns.
  assert.ok(foot.includes("Made-up data") && foot.includes(view.frame.disclaimer));
  const titles = [...foot.matchAll(/<details class="dd"( open)?><summary class="dd__sum"><span class="dd__t">([^<]*)<\/span>/g)];
  assert.deepEqual(titles.map((m) => m[2]), ["Not evaluated", "Glossary", "Rules and their basis", "Thresholds", "Assumptions"]);
  assert.ok(titles.every((m) => !m[1]), "the reference dropdowns start closed");
  // Nothing of the reference is lost behind them.
  for (const r of view.rules) assert.ok(foot.includes(esc(r.basis)), r.id);
  for (const a of view.assumptions) assert.ok(foot.includes(esc(a.text)), a.id);
  // Every cell of the matrix carries the state symbol with the model's word; the code heads open their meaning.
  const page = screen.page();
  const m = page.slice(page.indexOf('class="block matrix"'), page.indexOf('class="block opp"') > 0 ? page.indexOf('class="block opp"') : undefined);
  const cells = view.readinessMatrix.reduce((n, r) => n + r.gates.length + r.commercialItems.length, 0);
  assert.equal((m.match(/<td class="cell cell--[a-z-]+" data-tip="[^"]*"><span class="sg sg--/g) || []).length, cells);
  assert.ok(!/class="sym"/.test(page), "the old CSS squares are gone");
  for (const d of [...(DATA.meta.gateDefinitions || []), ...(DATA.meta.commercialItemDefinitions || [])]) assert.ok(m.includes(`aria-label="${d.code}, what it means"`), d.code);
});

test("a building's detail keeps the statutory term of each of its permits, with its unit, also before the clock runs", () => {
  const { view, screen } = renderAll(DATA);
  const withTerm = view.permits.filter((p) => typeof p.statutoryDays === "number");
  assert.ok(withTerm.length > 0);
  for (const p of withTerm) {
    const d = screen.building(p.buildingId);
    const li = d.split("<li>").find((x) => x.includes(`<span class="pid">${esc(p.id)}</span>`));
    assert.ok(li, `${p.id} is not in the detail of ${p.buildingId}`);
    const text = decode(li.replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ");
    assert.match(text, new RegExp(`statutory term ${format.count(p.statutoryDays)} days`), `${p.id}: ${text}`);
  }
});
