/**
 * @file The dashboard as HTML strings: the view of model.js in, markup out. No DOM and no clock,
 * so the browser (app.js) and the tests run the same code.
 *
 * Rule of this file: every figure, date and count it prints is a value of the view (or of a source
 * record shown as evidence) passed through `format` of model.js. The percentages of the
 * certificate records are printed as stored. The few figures the screen derives itself, among them
 * the rates of the revenue assumptions in whole euros, are listed in SCREEN_DERIVED. A figure that has a definition and
 * sources is printed as a button that opens its evidence. Status words come only from STATUS_WORDS
 * (alert levels and the model's bands) and from the statuses the view carries (gates, commercial
 * items, permits, orders).
 */
import { format as F, weekdayOf } from "./model.js";
import * as C from "./charts.js";
import { glyph, sign, keyHtml, iconName, ICONS } from "./icons.js";

/** Words printed for the alert levels the model produces: "red", "amber", or none (null). */
export const STATUS_WORDS = Object.freeze({ red: "Red", amber: "Amber", none: "No alert" });

/** What the screen derives from model output itself (everything else is printed as the view gives it). */
export const SCREEN_DERIVED = Object.freeze([
  "Forecast to complete per building = estimate at completion minus certified cost (Money chart and its table).",
  "Progress curve per certificate = budget at completion times the planned and certified progress of each certificate record (building detail).",
  "Number of alerts and the worst alert level per building, counted from view.alerts (status column, building detail).",
  "Status word of a road row = the worse of the model's two slip bands of the building, end of works and first sellable night (road).",
  "Distance of the programme estimate below the budget, printed as an amount without its sign, followed by the word below or over (header).",
  "Rates of the revenue assumptions, stored in thousands of euro, printed in whole euros (revenue at risk).",
  "A deadline is marked this week when it falls on or before the Sunday that ends the week of the data date (decisions).",
  "An option that costs nothing is printed as none instead of a zero amount (decisions).",
  "Axis years and months, read off the dates of the view; chart scales (geometry only).",
]);

const ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" };
export const esc = (s) => Array.from(String(s ?? ""), (ch) => ESC[ch] || ch).join("");
const isNum = (x) => typeof x === "number" && Number.isFinite(x);
const isFigure = (f) => Boolean(f && typeof f === "object" && typeof f.definition === "string" && Array.isArray(f.sources) && f.sources.length > 0);
const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : "");
const slug = (s) => String(s).toLowerCase().split(" ").join("-");
const getPath = (obj, path) => path.split(".").reduce((o, k) => (o === null || o === undefined ? undefined : o[k]), obj);

/** "Fri 18 Dec 2026": weekday from the model, date from `format`. */
const day = (iso) => (iso ? `${(weekdayOf(iso) || "").slice(0, 3)} ${F.date(iso)}` : "n/a");
/** A rate stored in thousands of euro, printed in whole euros (SCREEN_DERIVED). */
const euros = (k) => `EUR ${Math.round(k * 1000).toLocaleString("en-GB")}`;
/** A date that never breaks across lines. */
const nwDate = (iso) => `<span class="nw">${esc(F.date(iso))}</span>`;

/**
 * Alert level: its symbol (octagon, triangle, ring) and the word as visually hidden text inside the
 * status span, so a screen reader hears the word and the word is still the model's level.
 */
export function chip(level) {
  const k = level === "red" || level === "amber" ? level : "none";
  return `<span class="sg sg--${k}" data-sign="${k}">${glyph(k)}<span class="status status--${k}" data-status="${k}">${STATUS_WORDS[k]}</span></span>`;
}

/** A status carried by the view (gate, item, permit, order), printed as the model gives it. */
const stateWord = (s, cls = "") => (s ? `<span class="state state--${esc(slug(s))} ${cls}" data-state="${esc(s)}">${esc(s)}</span>` : "");

/**
 * The state of a gate or a commercial item as its symbol, the model's word visually hidden inside
 * the state span. A status without a symbol stays a visible word.
 */
export function stateSign(s, { show = false } = {}) {
  const n = iconName(s);
  if (!s || !ICONS[n] || ICONS[n].group !== "states") return stateWord(s);
  return `<span class="sg sg--${n}${show ? " sg--show" : ""}" data-sign="${n}">${glyph(n)}${stateWord(s)}</span>`;
}

/**
 * A dropdown: the native details element. `title` and `peek` are markup (escape before); the peek
 * stays visible in the closed state (for example who decides, or a row of alert symbols).
 */
export function dropdown(title, body, { peek = "", cls = "", open = false, id = "" } = {}) {
  return `<details class="dd${cls ? ` ${cls}` : ""}"${id ? ` id="${esc(id)}"` : ""}${open ? " open" : ""}><summary class="dd__sum"><span class="dd__t">${title}</span>${peek ? `<span class="dd__peek">${peek}</span>` : ""}${glyph("chevron", "dd__chev")}</summary><div class="dd__body">${body}</div></details>`;
}

/** The small control that opens the key to the symbols, for the head of a block that uses symbols. */
export const keyButton = () => `<button type="button" class="keybtn" popovertarget="key" aria-expanded="false">${glyph("key")}<span>Symbols</span></button>`;

export { sign, glyph };

const worst = (alerts) => (alerts.some((a) => a.level === "red") ? "red" : alerts.some((a) => a.level === "amber") ? "amber" : null);
/** The worse of two levels of the model ("red", "amber" or null). */
const worse = (a, b) => worst([{ level: a }, { level: b }]);
/** A visually hidden table caption: the accessible name of a table that a heading already names on screen. */
const caption = (text) => `<caption class="sr-only">${esc(text)}</caption>`;

/** Readable names of the figure keys, for the title of the evidence. */
const NAMES = {
  progress: "Progress certified",
  plannedProgress: "Progress planned",
  earnedValue: "Earned value",
  plannedValue: "Planned value",
  actualCost: "Certified cost",
  spi: "SPI",
  cpi: "CPI",
  budget: "Budget including contingency",
  budgetAtCompletion: "Budget at completion",
  contingency: "Contingency",
  eac: "Estimate at completion",
  eacVsBudget: "Estimate at completion against budget",
  contingencyUsed: "Contingency used",
  contingencyPending: "Pending variations charged to contingency",
  contingencyClaims: "Open contractor claims",
  contingencyLeft: "Contingency left",
  contingencyLeftShare: "Contingency left, as a share",
  contingencyFree: "Free contingency",
  burnRatio: "Contingency burn ratio",
  variationsApproved: "Approved variations",
  variationsPending: "Pending variations",
  variationsShare: "Variations against the works contract",
  oneSixthHeadroom: "Headroom below one-sixth",
  forecastFinish: "Forecast end of works",
  finishSlip: "Finish slip",
  firstSellableSlip: "Slip of the first sellable night",
  finishToFirstSellable: "End of works to first sellable night",
  bufferToCommitted: "End of works to the committed date",
  earliestFirstSellable: "Earliest first sellable night",
  daysEarlierPossible: "Days earlier possible",
  constructionReadiness: "Construction readiness",
  commercialReadiness: "Commercial readiness",
  daysSinceHandOver: "Days since hand-over",
  itemsWithoutOwner: "Commercial items without owner",
  costPerM2: "Budget per m²",
  eacPerM2: "Estimate per m²",
  costPerKey: "Budget per key",
  eacPerKey: "Estimate per key",
  budgetShare: "Share of the programme budget",
  keys: "Keys of the programme",
  grossM2: "Gross floor area",
  daysToOpening: "Days to the opening",
  forecastCost: "Forecast cost of the programme",
  decisionsWaiting: "Decisions waiting",
  waiting: "Decisions waiting",
  costOfWaiting: "Cost of waiting",
  daysToDeadline: "Days left to decide",
  red: "Red alerts",
  amber: "Amber alerts",
  withoutDecision: "Alerts without a decision request",
  forecast: "Keys forecast sellable at the opening",
  committed: "Keys committed for the opening",
  needLateReception: "Keys that need a late reception",
  receptionReady: "Reception ready",
};

/** Key fields of each kind of source record, as they are named in portfolio.json. */
const KEY_FIELDS = {
  buildings: ["name", "use", "type", "keys", "covers", "grossM2", "budgetAtCompletionK", "contingencyK", "worksContract.amountK", "worksContract.timeRelatedCostPerWeekK", "programme.baselineStart", "programme.baselineFinish", "programme.start", "programme.started", "firstSellable.committed", "firstSellable.forecast", "receptionBuildingId", "walkToReceptionM"],
  certificates: ["kind", "number", "date", "progressPct", "plannedPct", "certifiedCostK"],
  permits: ["procedure", "authority", "status", "filedOn", "decidedOn", "statutoryDays", "statutoryBasis", "clock", "opinion.receivedOn", "opinion.givenOn", "waitsFor"],
  variations: ["description", "reason", "amountK", "days", "status", "pricedOn", "decidedOn", "chargedToContingency"],
  claims: ["description", "amountK", "raisedOn", "status"],
  gates: ["code", "status", "ownerRole", "date"],
  items: ["code", "status", "ownerRole", "date"],
  closures: ["from", "to", "reason", "plannedOn"],
  reservations: ["arrival", "departure", "keys", "valueK", "bookedOn", "channel"],
  orders: ["item", "status", "orderedOn", "leadWeeks", "neededForGate", "note"],
  decisionRequests: ["status", "raisedOn", "deadline", "deciderRoles"],
  windows: ["label", "from", "to", "occupancy"],
  rates: ["ratePerKeyNightK"],
  outlets: ["servicesPerWeek", "coversPerService", "spendPerCoverK"],
  meta: ["dataDate", "date", "label", "newReceptionBuildingId"],
  alerts: ["level", "rule", "sentence", "sources"],
};

/** Index of every record a figure can name as a source: the records of the dataset and the alerts of the view. */
export function indexRecords(data, view) {
  const idx = new Map();
  const add = (kind, r) => r && r.id && idx.set(r.id, { kind, r });
  for (const k of ["buildings", "certificates", "permits", "variations", "claims", "closures", "orders", "decisionRequests"]) for (const r of data[k] || []) add(k, r);
  for (const cl of data.closures || []) for (const r of cl.reservations || []) add("reservations", r);
  const ra = data.revenueAssumptions || {};
  for (const r of ra.windows || []) add("windows", r);
  for (const r of ra.rates || []) add("rates", r);
  for (const r of ra.outlets || []) add("outlets", r);
  for (const g of data.gates || []) idx.set(`${g.buildingId}.${g.code}`, { kind: "gates", r: g });
  for (const i of data.commercialItems || []) idx.set(`${i.buildingId}.${i.code}`, { kind: "items", r: i });
  const meta = data.meta || {};
  idx.set("meta.dataDate", { kind: "meta", r: { dataDate: meta.dataDate } });
  if (meta.opening) idx.set("meta.opening", { kind: "meta", r: meta.opening });
  for (const a of (view && view.alerts) || []) idx.set(a.id, { kind: "alerts", r: a });
  return idx;
}

/** A raw field value of a source record, as it stands in portfolio.json. */
function raw(v) {
  if (v === null || v === undefined) return "null";
  if (Array.isArray(v)) return v.map((x) => (x && typeof x === "object" ? [x.holder, x.from, "to", x.to ?? "open"].filter(Boolean).join(" ") : String(x))).join("; ");
  return String(v);
}

/**
 * The screen for one view.
 * @param {object} view result of buildView
 * @param {object} data the dataset (for the source records shown as evidence and the code labels)
 */
export function createScreen(view, data) {
  const figs = [];
  const charts = [];
  const records = indexRecords(data, view);
  const byId = new Map(view.buildings.map((b) => [b.id, b]));
  /** Days from the data date to the Sunday that ends its week (SCREEN_DERIVED). */
  const WEEK = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const daysToSunday = WEEK.length - 1 - WEEK.indexOf(weekdayOf(view.frame.dataDate));
  const dueThisWeek = (d) => isNum(d.daysToDeadline.value) && d.daysToDeadline.value >= 0 && d.daysToDeadline.value <= daysToSunday;
  const ruleLabel = new Map(view.rules.map((r) => [r.id, r.label]));
  const alertsOf = (id) => view.alerts.filter((a) => a.buildingId === id);
  const meta = data.meta || {};
  const gateDefs = meta.gateDefinitions || [];
  const itemDefs = meta.commercialItemDefinitions || [];
  const codeLabel = new Map([...gateDefs, ...itemDefs].map((d) => [d.code, d.label]));
  const T = view.thresholds;

  /** A figure with definition and sources becomes a button that opens its evidence. */
  function fig(f, text, label, cls = "") {
    if (!isFigure(f)) return `<span class="${cls}">${esc(text)}</span>`;
    figs.push({ f, text, label });
    return `<button type="button" class="fig ${cls}" data-evidence="${figs.length - 1}" aria-haspopup="dialog" title="${esc(label)}: where this number comes from">${esc(text)}</button>`;
  }

  /**
   * An info box: a small "i" button and a short box beside it (a popover, placed by disclose.js).
   * `topic` names the button ("About: topic"); `html` is phrasing markup (it may hold figure
   * buttons). The box is rendered next to its button, so it works inside the dialogs too.
   */
  let infoCount = 0;
  function info(topic, html, { label = "" } = {}) {
    infoCount += 1;
    const id = `ib-${infoCount}`;
    // With a label (a code such as G1) the button shows that label instead of the "i".
    return `<span class="ib${label ? " ib--label" : ""}"><button type="button" class="ib__btn" popovertarget="${id}" aria-controls="${id}" aria-expanded="false" aria-label="${label ? `${esc(topic)}, what it means` : `About: ${esc(topic)}`}">${label ? `<span aria-hidden="true">${esc(label)}</span>` : glyph("info")}</button><span class="ib__box" id="${id}" popover role="note">${html}</span></span>`;
  }

  /** A placeholder that app.js fills with an SVG drawn at the width it measures. */
  function slot(draw, cls = "", tip = "") {
    charts.push(draw);
    return `<span class="chart ${cls}" data-chart="${charts.length - 1}"${tip ? ` data-tip="${esc(tip)}"` : ""}></span>`;
  }

  const bname = (id, text) => {
    const b = byId.get(id);
    return b ? `<button type="button" class="bname" data-building="${esc(id)}" aria-haspopup="dialog">${esc(text ?? b.name)}</button>` : esc(text ?? id);
  };
  const named = (b, key) => `${NAMES[key] || key} · ${b.name}`;
  const keysText = (b) => (b.type === "keys" ? `${F.count(b.keys)} ${b.keys === 1 ? "key" : "keys"}` : b.type === "outlet" ? (isNum(b.covers) ? `${F.count(b.covers)} covers` : "outlet") : b.type);

  // -------------------------------------------------------------------------------------------
  // Top bar
  // -------------------------------------------------------------------------------------------

  function top() {
    const f = view.frame;
    return {
      title: f.title,
      place: `${f.property} · ${f.town}`,
      asof: `Data as of ${(f.dataWeekday || "").slice(0, 3)} ${F.date(f.dataDate)} · certificates of ${F.date(f.certificateDate)}`,
    };
  }

  // -------------------------------------------------------------------------------------------
  // Header strip
  // -------------------------------------------------------------------------------------------

  function strip() {
    const h = view.header;
    const at = h.sellableAtOpening;
    const o = view.frame.opening || {};
    const p = view.portfolio;
    const A = view.alertSummary;
    const rec = byId.get(o.newReceptionBuildingId);
    const recAlert = view.alerts.find((a) => a.rule === "reception-late");
    const overruns = view.alerts.filter((a) => a.rule === "cost-overrun");
    const under = p.eacVsBudget.value;
    const need = at.needLateReception && at.needLateReception.value > 0;
    const dependency = need
      ? `${recAlert ? chip(recAlert.level) + " " : ""}${fig(at.needLateReception, F.count(at.needLateReception.value), "Keys that need a late reception")} of them need the reception in ${rec ? bname(rec.id) : esc(o.newReceptionBuildingId)}, forecast ready ${fig(at.receptionReady, F.date(at.receptionReady.value), "Reception ready")}.`
      : `No key at the opening depends on a reception forecast late.`;
    const overText = overruns.map((a) => {
      const b = byId.get(a.buildingId);
      return `<p class="tile__dep">${chip(a.level)} ${bname(b.id)} ${fig(b.figures.eacVsBudget, F.money(b.figures.eacVsBudget.value), named(b, "eacVsBudget"))} over its budget</p>`;
    });
    return `<section class="strip" aria-label="Headline figures">
  <div class="tile">
    <p class="label">Days to the opening</p>
    <p class="tile__value">${fig(h.daysToOpening, F.count(h.daysToOpening.value), "Days to the opening")}<span class="tile__unit">days</span></p>
    <p class="tile__sub">${esc(cap(o.label || "opening"))}, <span class="nw">${esc(day(o.date))}</span></p>
  </div>
  <div class="tile">
    <p class="label">Sellable keys at the opening</p>
    <p class="tile__value">${fig(at.forecast, F.count(at.forecast.value), "Keys forecast sellable at the opening")}<span class="tile__of">of</span>${fig(at.committed, F.count(at.committed.value), "Keys committed for the opening")}<span class="tile__unit">keys</span></p>
    <p class="tile__sub">forecast of committed for ${esc(F.date(at.date))}</p>
    <p class="tile__dep">${dependency}</p>
  </div>
  <div class="tile">
    <p class="label">Forecast cost</p>
    <p class="tile__value">${fig(h.forecastCost, F.money(h.forecastCost.value), "Forecast cost of the programme")}</p>
    <p class="tile__sub">of ${fig(h.budget, F.money(h.budget.value), "Budget of the programme")} budget: ${fig(p.eacVsBudget, `${F.money(isNum(under) ? Math.abs(under) : null)} ${isNum(under) && under > 0 ? "over" : "below"}`, "Estimate at completion against budget, programme")}</p>
    ${overText.join("")}
  </div>
  <div class="tile">
    <p class="label">Decisions waiting</p>
    <p class="tile__value">${fig(h.decisionsWaiting, F.count(h.decisionsWaiting.value), "Decisions waiting")}</p>
    <p class="tile__sub tile__alerts">${chip("red")}&nbsp;${fig(A.red, F.count(A.red.value), "Red alerts")} <span class="sep">·</span> ${chip("amber")}&nbsp;${fig(A.amber, F.count(A.amber.value), "Amber alerts")} alerts</p>
    <p class="tile__dep">${fig(A.withoutDecision, F.count(A.withoutDecision.value), "Alerts without a decision request")} <a class="jump" href="#alerts-open">alerts on buildings with no decision request yet</a> ${info("Alerts without a decision request", "Alerts on buildings that have no decision request yet. They are listed under the decisions, in “Alerts without a decision request”.")}</p>
  </div>
</section>`;
  }

  // -------------------------------------------------------------------------------------------
  // Brief of the week: the sentences of the model, each fact a button
  // -------------------------------------------------------------------------------------------

  function brief() {
    const facts = view.brief.facts || [];
    let p = 0;
    const items = view.brief.sentences.map((s) => {
      let out = "";
      let cur = 0;
      while (p < facts.length) {
        const fact = facts[p];
        const at = s.indexOf(fact.text, cur);
        if (at < 0) break;
        const path = fact.path.endsWith(".value") ? fact.path.slice(0, fact.path.length - ".value".length) : null;
        const target = path ? getPath(view, path) : null;
        const key = path ? path.split(".").pop() : "";
        const m = path ? path.split(".") : [];
        const who = m[0] === "buildings" ? view.buildings[Number(m[1])] : m[0] === "decisions" ? view.decisions.items[Number(m[2])] : null;
        const label = `${NAMES[key] || key}${who ? ` · ${who.name || who.buildingName}` : m[0] === "portfolio" ? " · programme" : ""}`;
        out += esc(s.slice(cur, at)) + (isFigure(target) ? fig(target, fact.text, label) : esc(fact.text));
        cur = at + fact.text.length;
        p += 1;
      }
      return `<li>${out}${esc(s.slice(cur))}</li>`;
    });
    // The first three sentences open (the third is the exception the averages hide), the rest one tap away.
    const OPEN = 3;
    const more = items.slice(OPEN);
    return `<section class="brief" aria-labelledby="brief-h">
  <div class="block-head"><h2 class="h" id="brief-h">Brief of the week</h2>${info("Brief of the week", esc(view.brief.note))}</div>
  <ul class="brief__list">${items.slice(0, OPEN).join("")}</ul>
  ${more.length ? dropdown("The rest of the brief", `<ul class="brief__list">${more.join("")}</ul>`, { cls: "brief__more" }) : ""}
</section>`;
  }

  // -------------------------------------------------------------------------------------------
  // Needs a decision this week
  // -------------------------------------------------------------------------------------------

  /** An effect on time: an arrow for later or earlier before the days (the arrow carries the sign), nothing on no change. */
  const timeEffect = (days) => `${isNum(days) && days > 0 ? sign("later") + " " : isNum(days) && days < 0 ? sign("earlier") + " " : ""}${isNum(days) ? `${esc(F.count(Math.abs(days)))} d` : esc(F.days(days))}`;

  function options(d) {
    return `<table class="opts">${caption(`Options for ${d.buildingName}`)}
      <thead><tr><th scope="col">Options</th><th scope="col" class="num">${glyph("cost")} Cost</th><th scope="col" class="num">${glyph("time")} Time</th></tr></thead>
      <tbody>${d.options.map((o) => `<tr><td>${esc(o.label)}</td><td class="num">${o.costK === 0 ? `<span class="quiet">none</span>` : esc(F.money(o.costK))}</td><td class="num">${timeEffect(o.days)}</td></tr>`).join("")}</tbody>
    </table>`;
  }

  /**
   * One decision. Open: alert sign and building, the question, the deadline with the days left,
   * what waiting costs a week. Behind the dropdown: the options, who decides, and what happens if
   * nobody decides (who decides stays visible as the peek of the closed dropdown).
   */
  function decisionItem(d, inDetail = false) {
    const linked = d.alerts.map((id) => view.alerts.find((a) => a.id === id)).filter(Boolean);
    const b = byId.get(d.buildingId);
    const who = d.deciderRoles.join(" with ");
    const body = `${options(d)}
      <p class="dec__default"><span class="label">If nobody decides</span> ${esc(d.defaultIfNoDecision)}</p>`;
    return `<${inDetail ? "div" : "li"} class="dec">
    <p class="dec__name">${chip(worst(linked))} ${inDetail ? esc(b ? b.name : d.buildingName) : bname(d.buildingId, d.buildingName)}</p>
    <p class="dec__q">${esc(d.question)}</p>
    <p class="dec__line">
      <span class="dec__by">${sign("deadline")} <strong>${esc(day(d.deadline))}</strong> <span class="quiet">· ${fig(d.daysToDeadline, F.count(d.daysToDeadline.value), `Days left to decide · ${d.buildingName}`)} days left</span>${dueThisWeek(d) ? ` <span class="due">this week</span>` : ""}</span>
      <span class="dec__wait">${sign("waiting")} <span class="quiet">about</span> <strong>${fig(d.costOfWaiting, F.money(d.costOfWaiting.value), `Cost of waiting · ${d.buildingName}`)}</strong> <span class="quiet">a week</span></span>
    </p>
    ${dropdown("Options, and if nobody decides", body, { peek: `${sign("who")} ${esc(who)}`, cls: "dec__more" })}
  </${inDetail ? "div" : "li"}>`;
  }

  function alertLine(a, withName = true) {
    return `<li class="alert">${chip(a.level)} <span class="alert__rule">${esc(ruleLabel.get(a.rule) || a.rule)}</span>${withName ? ` <span class="sep">·</span> ${bname(a.buildingId, a.buildingName)}` : ""}<span class="alert__text">${esc(a.sentence)}</span></li>`;
  }

  function decisions() {
    const D = view.decisions;
    const rest = D.alertsWithoutDecision;
    const peek = rest.map((a) => chip(a.level)).join("");
    return `<section class="decisions" id="decisions" aria-labelledby="dec-h">
  <div class="block-head">
    <h2 class="h h--lead" id="dec-h">Needs a decision this week</h2>
    ${keyButton()}
    <p class="sub">${fig(D.waiting, F.count(D.waiting.value), "Decisions waiting")} open requests, the costliest to delay first.</p>
  </div>
  <ol class="dec-list">${D.items.map((d) => decisionItem(d)).join("")}</ol>
  ${D.notShown && D.notShown.length ? `<p class="sub">Not shown here: ${esc(D.notShown.join(", "))}.</p>` : ""}
  ${rest.length ? dropdown("Alerts without a decision request", `<ul class="alerts">${rest.map((a) => alertLine(a)).join("")}</ul>`, { peek: `<span class="dd__signs" aria-hidden="true">${peek}</span>`, cls: "dd--alerts", id: "alerts-open" }) : `<h3 class="h h--small">Alerts without a decision request</h3><p class="sub">Every alert sits on a building with a decision request.</p>`}
</section>`;
  }

  // -------------------------------------------------------------------------------------------
  // Road to first sellable night
  // -------------------------------------------------------------------------------------------

  function roadRange() {
    const dates = view.timeline.flatMap((t) => [t.baselineStart, t.start, t.baselineFinish, t.forecastFinish, t.committedFirstSellable, t.forecastFirstSellable]).filter(Boolean).sort();
    return { from: C.monthFloor(dates[0]), to: C.monthFloor(dates[dates.length - 1], 2) };
  }

  function road() {
    const range = roadRange();
    const o = view.frame.opening || {};
    const marks = [
      { iso: view.frame.dataDate, kind: "today", label: `Data date ${F.date(view.frame.dataDate)}`, short: "Data date" },
      ...(o.date ? [{ iso: o.date, kind: "opening", label: `Opening ${F.date(o.date)}` }] : []),
    ];
    // The word of a row: the worse of the model's two slip bands, end of works and first sellable
    // night. The first-sellable band alone stays silent on a slip whose committed date is more
    // than its window away (Podere Calendrino, +304 d), although the works there are banded red.
    const level = (b) => worse(b.bands.finishSlip, b.bands.firstSellableSlip);
    const rows = view.timeline.map((t) => {
      const b = byId.get(t.buildingId);
      const lv = level(b);
      const tip = `${t.name}. Baseline works ${F.date(t.baselineStart)} to ${F.date(t.baselineFinish)}; forecast ${t.started ? "works" : "start"} ${F.date(t.start)}, end of works ${F.date(t.forecastFinish)}. First sellable night committed ${F.date(t.committedFirstSellable)}, forecast ${F.date(t.forecastFirstSellable)}.`;
      return `<li class="road__row" data-row-building="${esc(t.buildingId)}">
      <span class="road__name">${bname(t.buildingId, t.name)}</span>
      ${slot((w) => C.roadTrack(t, range, marks, w), "road__track", tip)}
      <span class="road__slip">${fig(b.figures.firstSellableSlip, F.days(t.firstSellableSlip), named(b, "firstSellableSlip"))}${lv ? " " + chip(lv) : ""}</span>
    </li>`;
    });
    const band = (lv) => (lv ? ` ${chip(lv)}` : "");
    const table = view.timeline.map((t) => {
      const b = byId.get(t.buildingId);
      return `<tr><th scope="row">${esc(t.name)}</th><td>${esc(F.date(t.baselineFinish))}</td><td>${esc(F.date(t.forecastFinish))}</td><td class="num">${esc(F.days(t.finishSlip))}${band(b.bands.finishSlip)}</td><td>${esc(F.date(t.committedFirstSellable))}</td><td>${esc(F.date(t.forecastFirstSellable))}</td><td class="num">${esc(F.days(t.firstSellableSlip))}${band(b.bands.firstSellableSlip)}</td></tr>`;
    });
    return `<section class="road" id="road" aria-labelledby="road-h">
  <div class="block-head">
    <h2 class="h" id="road-h">Road to first sellable night</h2>${info("Road to first sellable night", "Sorted by the slip of the first sellable night; the sign rates the worse slip, works or first night. Press a name for the building.")}
    ${keyButton()}
  </div>
  <ul class="legend" aria-label="Legend">
    <li><span class="key key--plan"></span>Baseline works</li>
    <li><span class="key key--fc"></span>Forecast works</li>
    <li><span class="key key--later"></span>Works not started</li>
    <li>First sellable night ${glyph("committed")}committed ${glyph("forecast")}forecast</li>
    <li>${glyph("opening")}Opening</li>
  </ul>
  <div class="road__chart">
    <div class="road__axis" aria-hidden="true"><span></span>${slot((w, room) => C.roadAxis(range, marks, w, undefined, room), "road__track")}<span class="road__slip label">Slip</span></div>
    <ul class="road__rows">${rows.join("")}</ul>
  </div>
  ${dropdown("Dates as a table", `<div class="scroll"><table class="t">${caption("Road to first sellable night: dates and slips")}<thead><tr><th scope="col">Building</th><th scope="col">Baseline end</th><th scope="col">Forecast end</th><th scope="col" class="num">Finish slip</th><th scope="col">First night committed</th><th scope="col">First night forecast</th><th scope="col" class="num">Slip</th></tr></thead><tbody>${table.join("")}</tbody></table></div>`, { cls: "tableview" })}
</section>`;
  }

  // -------------------------------------------------------------------------------------------
  // Buildings table
  // -------------------------------------------------------------------------------------------

  function permitCell(b, compact = true) {
    const list = view.permits.filter((p) => p.buildingId === b.id);
    if (!list.length) return `<span class="quiet">none</span>`;
    return list
      .map((p) => {
        const e = p.figures.elapsed.value;
        const clocked = p.status === "open" && isNum(e) && isNum(p.statutoryDays);
        const head = `<span class="pid">${esc(p.id)}</span> `;
        if (clocked) return `<span class="pline">${head}${fig(p.figures.elapsed, `${F.count(e)} d`, `Days elapsed · ${p.id}`)} <span class="quiet">of ${sign("term")} ${esc(F.count(p.statutoryDays))} d</span>${p.level ? " " + chip(p.level) : ""}${compact ? "" : ` ${stateWord(p.status)}`}</span>`;
        return `<span class="pline">${head}${stateWord(p.status)}</span>`;
      })
      .join("");
  }

  /**
   * The buildings table: one line per building. What a row used to say below its figures (use and
   * keys, waiting on, the share of contingency left) is one tap away in the building's detail; what
   * a column means is in the info box of its head, in the model's own definition.
   */
  function buildingsTable() {
    const rows = view.buildingOrder.map((id) => {
      const b = byId.get(id);
      const f = b.figures;
      const al = alertsOf(id);
      const lv = worst(al);
      const pts = b.trend.points;
      // "Left" looks like a cushion; when pending variations and claims eat it, say so in the same cell.
      const short = al.find((a) => a.rule === "contingency-short");
      return `<tr data-row-building="${esc(id)}">
      <th scope="row">${bname(id)}</th>
      <td class="st">${chip(lv)}${al.length ? ` <span class="st__n">${esc(F.count(al.length))}</span>` : ""}</td>
      <td>${esc(b.stageLabel || "")}</td>
      <td class="line"><span class="tipwrap" data-tip="${esc(`${F.pct(f.progress.value)} certified, ${F.pct(f.plannedProgress.value)} planned at ${b.latestCertificate || "no certificate"}`)}">${C.bullet(f.progress.value, f.plannedProgress.value, 56)}</span> ${fig(f.progress, F.pct(f.progress.value), named(b, "progress"))} <span class="quiet">of</span> ${fig(f.plannedProgress, F.pct(f.plannedProgress.value), named(b, "plannedProgress"))}</td>
      <td class="line">${fig(f.spi, F.ratio(f.spi.value), named(b, "spi"))}${b.bands.spi ? " " + chip(b.bands.spi) : ""} <span class="tipwrap" data-tip="${esc(pts.map((x) => `${F.date(x.date)} ${F.ratio(x.spi)}`).join(" · "))}">${C.spark(pts.map((x) => x.spi), 40)}</span></td>
      <td class="line">${fig(f.cpi, F.ratio(f.cpi.value), named(b, "cpi"))}${b.bands.cpi ? " " + chip(b.bands.cpi) : ""} <span class="tipwrap" data-tip="${esc(pts.map((x) => `${F.date(x.date)} ${F.ratio(x.cpi)}`).join(" · "))}">${C.spark(pts.map((x) => x.cpi), 40)}</span></td>
      <td class="num line">${fig(f.finishSlip, F.days(f.finishSlip.value), named(b, "finishSlip"))}${b.bands.finishSlip ? " " + chip(b.bands.finishSlip) : ""}</td>
      <td class="line">${C.costBullet(f.actualCost.value, f.eac.value, f.budget.value, 48, 16, `Certified ${F.money(f.actualCost.value)}, estimate ${F.money(f.eac.value)}, budget ${F.money(f.budget.value)}`)} ${fig(f.eac, F.money(f.eac.value), named(b, "eac"))} <span class="quiet">of</span> ${fig(f.budget, F.money(f.budget.value), named(b, "budget"))}</td>
      <td class="num line">${fig(f.contingencyLeft, F.money(f.contingencyLeft.value), named(b, "contingencyLeft"))}${short ? `<span class="cellsub neg">free ${fig(f.contingencyFree, F.money(f.contingencyFree.value), named(b, "contingencyFree"))} ${chip(short.level)}</span>` : ""}</td>
      <td class="permits">${permitCell(b)}</td>
      <td class="ready line"><span class="ready__row">${sign("construction")}${C.meter(f.constructionReadiness.value, "bar-actual", 44)}${fig(f.constructionReadiness, F.pct(f.constructionReadiness.value), named(b, "constructionReadiness"))}</span><span class="ready__row">${sign("commercial")}${C.meter(f.commercialReadiness.value, "bar-fc", 44)}${fig(f.commercialReadiness, F.pct(f.commercialReadiness.value), named(b, "commercialReadiness"))}</span></td>
    </tr>`;
    });
    // The info box of a column head prints the model's definition of its figure (no text of the screen's own).
    const first = view.buildings[0];
    const def = (k) => (first && first.figures[k] ? esc(first.figures[k].definition) : "");
    const clockDef = (view.permits.find((p) => p.figures.elapsed && p.figures.elapsed.definition) || { figures: { elapsed: {} } }).figures.elapsed.definition;
    const head = (label, topic, html, cls = "", below = "") => `<th scope="col"${cls ? ` class="${cls}"` : ""}>${label}${html ? info(topic, html) : ""}${below}</th>`;
    return `<section class="block" id="buildings" aria-labelledby="bt-h">
  <div class="block-head">
    <h2 class="h" id="bt-h">Buildings</h2>${info("Buildings", "Most red alerts first. Press a name for the building’s detail; press any figure to see where it comes from.")}
    ${keyButton()}
  </div>
  <ul class="legend" aria-label="Legend">
    <li><span class="key key--actual"></span>Certified</li>
    <li><span class="key key--fc"></span>Forecast to complete</li>
    <li><span class="key key--mark"></span>Plan or budget</li>
  </ul>
  <div class="scroll" role="region" aria-labelledby="bt-h" tabindex="0">
  <table class="t btable">${caption("Buildings, most red alerts first")}
    <thead><tr>
      <th scope="col">Building</th>
      <th scope="col">Alerts</th>
      <th scope="col">Stage</th>
      ${head("Progress", "Progress", `${def("progress")} The mark is the plan.`)}
      ${head("SPI", "SPI", def("spi"))}
      ${head("CPI", "CPI", def("cpi"))}
      ${head("Finish slip", "Finish slip", def("finishSlip"), "num")}
      ${head("Cost", "Cost", def("eac"))}
      ${head("Contingency left", "Contingency left", def("contingencyLeft"), "num")}
      ${head("Permit clock", "Permit clock", esc(clockDef || ""))}
      ${head("Readiness", "Readiness", `Construction readiness: ${def("constructionReadiness")} Commercial readiness: ${def("commercialReadiness")}`, "", `<span class="th__rd"><span class="nw">${glyph("construction")} Works</span> <span class="nw">${glyph("commercial")} Sales</span></span>`)}
    </tr></thead>
    <tbody>${rows.join("")}</tbody>
  </table>
  </div>
</section>`;
  }

  // -------------------------------------------------------------------------------------------
  // Sellable keys
  // -------------------------------------------------------------------------------------------

  function sellableKeys() {
    const sk = view.sellableKeys;
    const at = sk.atOpening;
    const steps = sk.steps;
    const last = steps[steps.length - 1];
    const o = view.frame.opening || {};
    const from = view.frame.dataDate;
    const to = last ? C.monthFloor(last.date, 4) : from;
    const top = Math.max(...steps.map((s) => Math.max(s.committed, s.forecast)));
    const tips = steps.map((s) => `From ${F.date(s.date)}: ${F.count(s.committed)} keys committed, ${F.count(s.forecast)} forecast`);
    const draw = (w) =>
      C.stepChart(
        {
          steps,
          from,
          to,
          opening: { iso: o.date || at.date, label: `Opening ${F.date(o.date || at.date)}` },
          atOpening: { committed: at.committed.value, forecast: at.forecast.value },
          labels: { committed: `${F.count(at.committed.value)} committed`, forecast: `${F.count(at.forecast.value)} forecast`, end: last ? `${F.count(last.committed)} keys` : "", top: F.count(top), zero: F.count(0) },
          tips,
        },
        w,
      );
    const about = `New keys of the programme sellable on each date, ${fig(sk, "committed against forecast", "Sellable keys")}. Each key counts from its own first sellable night. The series leaves out that the houses need the reception in ${esc(byId.get(o.newReceptionBuildingId)?.name || "the reception building")}; the header states that dependency in words. ${esc(o.receptionNote || "")}`;
    const table = `<div class="scroll"><table class="t">${caption("Sellable keys from each date, committed and forecast")}<thead><tr><th scope="col">From</th><th scope="col" class="num">Committed</th><th scope="col" class="num">Forecast</th></tr></thead>
    <tbody>${steps.map((s) => `<tr><td>${esc(F.date(s.date))}</td><td class="num">${esc(F.count(s.committed))}</td><td class="num">${esc(F.count(s.forecast))}</td></tr>`).join("")}</tbody></table></div>`;
    return `<section class="block keys" aria-labelledby="keys-h">
  <div class="block-head"><h2 class="h" id="keys-h">Sellable keys</h2>${info("Sellable keys", about)}${keyButton()}</div>
  <ul class="legend" aria-label="Legend"><li><span class="key key--line-plan"></span>Committed</li><li><span class="key key--line-fc"></span>Forecast</li><li>${glyph("opening")}Opening</li></ul>
  ${slot(draw, "chart--keys")}
  ${dropdown("Keys as a table", table, { cls: "tableview" })}
</section>`;
  }

  // -------------------------------------------------------------------------------------------
  // Money
  // -------------------------------------------------------------------------------------------

  function money() {
    const shortAlert = new Map(view.alerts.filter((a) => a.rule === "contingency-short").map((a) => [a.buildingId, a]));
    const rows = view.buildingOrder.map((id) => {
      const b = byId.get(id);
      const f = b.figures;
      const toComplete = isNum(f.eac.value) && isNum(f.actualCost.value) ? f.eac.value - f.actualCost.value : null;
      const free = f.contingencyFree.value;
      // Red text only together with the word: the model raises "contingency-short" on a free amount below zero.
      const neg = isNum(free) && free < 0 && shortAlert.has(id);
      const parts = [
        { value: f.contingencyUsed.value, cls: "bar-actual" },
        { value: f.contingencyPending.value, cls: "bar-fc" },
        { value: f.contingencyClaims.value, cls: "bar-claim" },
      ];
      const tips = [`Used ${F.money(f.contingencyUsed.value)}`, `Pending variations ${F.money(f.contingencyPending.value)}`, `Claims ${F.money(f.contingencyClaims.value)}`];
      const costTip = `Certified ${F.money(f.actualCost.value)}, to complete ${F.money(toComplete)}, estimate ${F.money(f.eac.value)}, budget ${F.money(f.budget.value)}`;
      return `<li class="money__row" data-row-building="${esc(id)}">
      <span class="money__name">${bname(id)}</span>
      ${slot((w) => C.costBullet(f.actualCost.value, f.eac.value, f.budget.value, w, 16), "money__cost", costTip)}
      <span class="money__fig">${fig(f.eac, F.money(f.eac.value), named(b, "eac"))} <span class="quiet">of</span> ${fig(f.budget, F.money(f.budget.value), named(b, "budget"))}</span>
      ${slot((w) => C.contingencyBar(parts, f.contingency.value, w, 8, tips), "money__cont", `Contingency ${F.money(f.contingency.value)}: ${tips.join(", ")}, free ${F.money(free)}`)}
      <span class="money__fig${neg ? " neg" : ""}">free ${fig(f.contingencyFree, F.money(free), named(b, "contingencyFree"))}${neg ? " " + chip(shortAlert.get(id).level) : ""}</span>
    </li>`;
    });
    const table = view.buildingOrder.map((id) => {
      const f = byId.get(id).figures;
      const toComplete = isNum(f.eac.value) && isNum(f.actualCost.value) ? f.eac.value - f.actualCost.value : null;
      return `<tr><th scope="row">${esc(byId.get(id).name)}</th>${[f.actualCost.value, toComplete, f.eac.value, f.budget.value, f.contingency.value, f.contingencyUsed.value, f.contingencyPending.value, f.contingencyClaims.value, f.contingencyFree.value].map((v) => `<td class="num">${esc(F.money(v))}</td>`).join("")}</tr>`;
    });
    return `<section class="block money" aria-labelledby="money-h">
  <div class="block-head"><h2 class="h" id="money-h">Money</h2>${info("Money", "Each building against its own budget and contingency, which sit on the line.")}${keyButton()}</div>
  <p class="money__total">${fig(view.portfolio.eac, F.money(view.portfolio.eac.value), "Estimate at completion, programme")} <span class="quiet">forecast of</span> ${fig(view.portfolio.budget, F.money(view.portfolio.budget.value), "Budget, programme")} <span class="sep">·</span> ${fig(view.portfolio.contingencyFree, F.money(view.portfolio.contingencyFree.value), "Free contingency, programme")} <span class="quiet">of contingency free</span></p>
  <ul class="legend" aria-label="Legend">
    <li><span class="key key--actual"></span>Certified</li><li><span class="key key--fc"></span>Forecast to complete</li><li><span class="key key--mark"></span>Budget</li>
    <li class="legend__gap"><span class="key key--actual"></span>Contingency used</li><li><span class="key key--fc"></span>Pending variations</li><li><span class="key key--claim"></span>Claims</li><li><span class="key key--track"></span>Free</li>
  </ul>
  <ul class="money__rows">${rows.join("")}</ul>
  ${dropdown("Money as a table", `<div class="scroll"><table class="t">${caption("Money per building")}<thead><tr><th scope="col">Building</th><th scope="col" class="num">Certified</th><th scope="col" class="num">To complete</th><th scope="col" class="num">Estimate</th><th scope="col" class="num">Budget</th><th scope="col" class="num">Contingency</th><th scope="col" class="num">Used</th><th scope="col" class="num">Pending</th><th scope="col" class="num">Claims</th><th scope="col" class="num">Free</th></tr></thead><tbody>${table.join("")}</tbody></table></div>`, { cls: "tableview" })}
</section>`;
  }

  // -------------------------------------------------------------------------------------------
  // Permit clocks
  // -------------------------------------------------------------------------------------------

  function permits() {
    const clocked = view.permits.filter((p) => isNum(p.figures.elapsed.value) && isNum(p.statutoryDays));
    const others = view.permits.filter((p) => !clocked.includes(p));
    const maxDays = Math.max(1, ...clocked.flatMap((p) => [p.figures.elapsed.value, p.statutoryDays]));
    const rows = clocked.map((p) => {
      const g = p.figures;
      const tips = { authority: `With the authority ${F.count(g.withAuthority.value)} days`, us: `With us ${F.count(g.withUs.value)} days` };
      return `<li class="permit">
      <p class="permit__head"><span class="pid">${esc(p.id)}</span>${info(`${p.id}, the procedure`, esc(p.procedure))} ${bname(p.buildingId, p.buildingName)} ${p.level ? chip(p.level) : ""}</p>
      ${slot((w) => C.permitBar(g.withAuthority.value, g.withUs.value, p.statutoryDays, maxDays, w, 14, tips), "permit__bar", `${tips.authority}; ${tips.us}; statutory term ${F.count(p.statutoryDays)} days`)}
      <p class="permit__fig"><span class="nw">${fig(g.elapsed, `${F.count(g.elapsed.value)} days`, `Days elapsed · ${p.id}`)} <span class="quiet">of</span> ${sign("term")} ${esc(F.count(p.statutoryDays))} days</span> <span class="sep">·</span> <span class="nw">${sign("authority")} ${fig(g.withAuthority, `${F.count(g.withAuthority.value)} d`, `Days with the authority · ${p.id}`)}</span> <span class="sep">·</span> <span class="nw">${sign("us")} ${fig(g.withUs, `${F.count(g.withUs.value)} d`, `Days with us · ${p.id}`)}</span>${isNum(g.opinionWait.value) ? ` <span class="sep">·</span> <span class="nw"><span class="quiet">opinion awaited</span> ${fig(g.opinionWait, `${F.count(g.opinionWait.value)} days`, `Opinion wait · ${p.id}`)}</span>` : ""}</p>
    </li>`;
    });
    const rest = others.map((p) => {
      const g = p.figures;
      const extra = p.waitsFor
        ? `${p.status === "waiting" ? "for" : "waits for"} ${esc(p.waitsFor)}`
        : p.plannedFilingOn
          ? `${p.status === "planned" ? "for filing on" : "filing planned for"} ${esc(F.date(p.plannedFilingOn))}${isNum(p.programmeAllowsDays) ? `; the programme allows ${esc(F.count(p.programmeAllowsDays))} days` : ""}`
          : isNum(g.elapsed.value) ? `${fig(g.elapsed, `${F.count(g.elapsed.value)} days`, `Days elapsed · ${p.id}`)} ago` : "";
      return `<li><span class="pid">${esc(p.id)}</span> ${bname(p.buildingId, p.buildingName)} <span class="quiet">${esc(p.procedure)}</span> ${stateWord(p.status)}${extra ? ` <span class="quiet">${extra}</span>` : ""}</li>`;
    });
    return `<section class="block permits-block" aria-labelledby="permits-h">
  <div class="block-head"><h2 class="h" id="permits-h">Permit clocks</h2>${info("Permit clocks", "Days elapsed against the statutory term, with the authority and with us.")}${keyButton()}</div>
  <ul class="legend" aria-label="Legend"><li><span class="key key--actual"></span>${glyph("authority")}With the authority</li><li><span class="key key--fc"></span>${glyph("us")}With us</li><li><span class="key key--term"></span>${glyph("term")}Statutory term</li></ul>
  <ul class="permit-list">${rows.join("")}</ul>
  ${rest.length ? dropdown("Other procedures", `<ul class="permit-rest">${rest.join("")}</ul>`, { peek: `<span class="pid">${others.map((p) => esc(p.id)).join(" ")}</span>`, cls: "permit__more" }) : ""}
</section>`;
  }

  // -------------------------------------------------------------------------------------------
  // Readiness matrix
  // -------------------------------------------------------------------------------------------

  function cell(x, b, kind) {
    if (!x) return `<td class="cell"></td>`;
    const tip = `${b.name}, ${x.code} ${codeLabel.get(x.code) || ""}: ${x.status}; ${x.ownerRole || "no owner"}; ${x.date ? F.date(x.date) : "no date"}`;
    return `<td class="cell cell--${esc(slug(x.status))}" data-tip="${esc(tip)}">${stateSign(x.status)}</td>`;
  }

  function matrix() {
    const rows = view.readinessMatrix;
    const gates = gateDefs.map((d) => d.code);
    const items = itemDefs.map((d) => d.code);
    // A code head is a button showing the code; its box says what the code means.
    const head = (codes, kind) => codes.map((c) => `<th scope="col" class="code" abbr="${esc(c)}">${info(c, `<strong>${esc(c)}</strong> ${esc(codeLabel.get(c) || c)}`, { label: c })}</th>`).join("");
    const body = rows.map((r) => {
      const b = byId.get(r.buildingId);
      const g = new Map(r.gates.map((x) => [x.code, x]));
      const it = new Map(r.commercialItems.map((x) => [x.code, x]));
      return `<tr data-row-building="${esc(r.buildingId)}"><th scope="row">${bname(r.buildingId, r.name)}</th>${gates.map((c) => cell(g.get(c), b, "gate")).join("")}<td class="gapcol"></td>${items.map((c) => cell(it.get(c), b, "item")).join("")}<td class="num">${fig(r.constructionReadiness, F.pct(r.constructionReadiness.value), named(b, "constructionReadiness"))}</td><td class="num">${fig(r.commercialReadiness, F.pct(r.commercialReadiness.value), named(b, "commercialReadiness"))}</td></tr>`;
    });
    const states = ["done", "in progress", "blocked", "not started", "not applicable"].filter((s) => rows.some((r) => [...r.gates, ...r.commercialItems].some((x) => x.status === s)));
    return `<section class="block matrix" aria-labelledby="matrix-h">
  <div class="block-head"><h2 class="h" id="matrix-h">Readiness matrix</h2>${info("Readiness matrix", `Buildings with a first sellable night in the next ${esc(F.count(T.READINESS_HORIZON_DAYS))} days: construction gates, then commercial items. Press a code for what it means, a row for owners and dates.`)}${keyButton()}</div>
  <ul class="legend" aria-label="Legend">${states.map((s) => `<li>${stateSign(s, { show: true })}</li>`).join("")}</ul>
  <div class="scroll" role="region" aria-labelledby="matrix-h" tabindex="0">
  <table class="t mtable">${caption("Readiness matrix: construction gates and commercial items")}
    <thead>
      <tr><th scope="col" rowspan="2">Building</th><th scope="colgroup" colspan="${gates.length}" class="grp">Construction gates</th><th class="gapcol"></th><th scope="colgroup" colspan="${items.length}" class="grp">Commercial items</th><th scope="colgroup" colspan="2" class="grp num">Readiness</th></tr>
      <tr>${head(gates, "gate")}<th class="gapcol"></th>${head(items, "item")}<th scope="col" class="num code">${sign("construction")}</th><th scope="col" class="num code">${sign("commercial")}</th></tr>
    </thead>
    <tbody>${body.join("")}</tbody>
  </table>
  </div>
  ${dropdown("What the codes mean", `<dl class="codes">${[...gateDefs, ...itemDefs].map((d) => `<div><dt>${esc(d.code)}</dt><dd>${esc(d.label)}</dd></div>`).join("")}</dl>`, { cls: "codes-dd" })}
</section>`;
  }

  // -------------------------------------------------------------------------------------------
  // Revenue at risk, closures, long-lead orders, opportunity
  // -------------------------------------------------------------------------------------------

  function assumptionText(r) {
    const a = r.assumptions;
    if (!a) return esc(r.note || "No revenue assumption.");
    const w = (a.windows || []).map((x) => `${F.pct(x.occupancy)} occupancy in ${x.label}`).join("; ");
    if (isNum(a.keys)) return esc(`${F.count(a.keys)} ${a.keys === 1 ? "key" : "keys"} at ${euros(a.ratePerKeyNightK)} a night, ${w}`);
    return esc(`${a.servicesPerWeek} services a week, ${a.coversPerService} covers, ${euros(a.spendPerCoverK)} a cover, ${w}`);
  }

  function risk() {
    const R = view.revenueAtRisk;
    // One line per building; how the revenue was estimated sits in the info box beside the figure.
    const rows = R.rows.map((r) => {
      const about = info(`assumptions, ${r.buildingName}`, assumptionText(r));
      return `<tr><th scope="row">${bname(r.buildingId, r.buildingName)}</th><td><span class="nw">${esc(F.date(r.from))} to</span> ${nwDate(r.to)}</td><td class="num">${fig(r.nights, `${F.count(r.nights.value)} ${r.nights.unit}`, `Nights at risk · ${r.buildingName}`)}</td><td class="num">${r.modelled ? fig(r.value, F.money(r.value.value), `Revenue at risk · ${r.buildingName}`) : `<span class="quiet">not modelled</span>`}${about}</td></tr>`;
    });
    const closures = view.closures.map((cl) => {
      const b = byId.get(cl.buildingId);
      const booked = view.alerts.find((a) => a.rule === "booked-in-closure" && a.buildingId === cl.buildingId);
      const table = `<div class="scroll"><table class="t">${caption(`Reservations inside the closure of ${b ? b.name : cl.buildingId}`)}<thead><tr><th scope="col">Reservation</th><th scope="col">Stay</th><th scope="col" class="num">Nights inside</th><th scope="col">Channel</th><th scope="col" class="num">Value</th></tr></thead>
      <tbody>${cl.reservations.map((r) => `<tr><td>${esc(r.id)}</td><td>${nwDate(r.arrival)} to ${nwDate(r.departure)}</td><td class="num">${esc(F.count(r.nightsInside))}</td><td>${esc(r.channel || "")}</td><td class="num">${esc(F.money(r.valueK))}</td></tr>`).join("")}
      <tr class="total"><th scope="row" colspan="2">Room nights inside the closure</th><td class="num">${fig(cl.nightsInside, F.count(cl.nightsInside.value), `Room nights inside ${cl.id}`)}</td><td colspan="2"></td></tr></tbody></table></div>`;
      return `<div class="closure">
      <p>${booked ? chip(booked.level) + " " : ""}${bname(cl.buildingId)} <span class="quiet">closed</span> <span class="nw">${esc(F.date(cl.from))}</span> <span class="quiet">to</span> <span class="nw">${esc(F.date(cl.to))}</span> <span class="sep">·</span> <span class="nw">${fig(cl.nightsInside, F.count(cl.nightsInside.value), `Room nights inside ${cl.id}`)} <span class="quiet">booked room nights inside</span></span>${info(`the closure of ${b ? b.name : cl.buildingId}`, `${esc(cap(cl.reason || ""))}; planned on ${esc(F.date(cl.plannedOn))}.`)}</p>
      ${dropdown("Reservations inside the closure", table, { cls: "tableview" })}
    </div>`;
    });
    const orders = view.orders.map((o) => {
      const al = view.alerts.find((a) => a.rule === "long-lead" && a.numbers && a.numbers.order === o.id);
      const more = [o.orderedOn ? `${cap(o.status)} on ${esc(F.date(o.orderedOn))}` : "", o.neededForGate ? `needed for ${esc(o.neededForGate)}` : ""].filter(Boolean).join("; ");
      const about = more || o.note ? info(`order, ${o.item}`, `${cap(more)}${more ? "." : ""}${o.note ? ` ${esc(o.note)}` : ""}`) : "";
      return `<tr><th scope="row">${esc(o.item)}<span class="cellsub">${bname(o.buildingId)}</span></th><td>${stateWord(o.status)}</td><td class="num nw">${esc(F.count(o.leadWeeks))} weeks</td><td class="nw">${fig(o.delivery, F.date(o.delivery.value), `Delivery · ${o.item}`)}</td><td class="nw">${fig(o.latestOrderDate, F.date(o.latestOrderDate.value), `Latest order date · ${o.item}`)}</td><td class="nw">${al ? chip(al.level) : chip(null)}${about}</td></tr>`;
    });
    return `<section class="block risk" aria-labelledby="risk-h">
  <div class="block-head"><h2 class="h" id="risk-h">Revenue at risk, closures and long-lead orders</h2>${keyButton()}</div>
  <div class="risk__grid"><div class="risk__rev">
  <h3 class="h h--small">Revenue at risk ${info("Revenue at risk", `Between the committed and the forecast first sellable night. ${esc(R.note || "")}`)}</h3>
  <div class="scroll"><table class="t rtable">${caption("Revenue at risk")}<thead><tr><th scope="col">Building</th><th scope="col">Committed to forecast</th><th scope="col" class="num">At risk</th><th scope="col" class="num">Revenue</th></tr></thead>
  <tbody>${rows.join("")}<tr class="total"><th scope="row" colspan="3">Total of the buildings with an assumption</th><td class="num">${fig(R.total, F.money(R.total.value), "Revenue at risk, total")}</td></tr></tbody></table></div>
  </div><div class="risk__side">
  <h3 class="h h--small">Bookings inside closures</h3>
  ${closures.join("") || `<p class="sub">No closure is planned.</p>`}
  <h3 class="h h--small">Long-lead orders</h3>
  <div class="scroll"><table class="t otable">${caption("Long-lead orders")}<thead><tr><th scope="col">Order</th><th scope="col">Status</th><th scope="col" class="num">Lead</th><th scope="col">Delivery</th><th scope="col">Order by</th><th scope="col">Alert</th></tr></thead><tbody>${orders.join("")}</tbody></table></div>
  </div></div>
</section>`;
  }

  function opportunity() {
    if (!view.opportunities.length) return "";
    return `<section class="block opp" aria-labelledby="opp-h">
  <h2 class="h" id="opp-h">Opportunity</h2>
  ${view.opportunities
    .map((o) => {
      const b = byId.get(o.buildingId);
      const n = o.numbers || {};
      const rule = `${bname(o.buildingId)}: earliest first sellable night under the gate rule ${b ? fig(b.figures.earliestFirstSellable, F.date(b.figures.earliestFirstSellable.value), named(b, "earliestFirstSellable")) : ""}, ${b ? fig(b.figures.daysEarlierPossible, `${F.count(b.figures.daysEarlierPossible.value)} days`, named(b, "daysEarlierPossible")) : esc(F.count(n.daysEarlier))} before the committed date, if hand-over comes on ${esc(F.date(n.handOverDue))}.`;
      return `<div class="opp__item"><p class="opp__text">${esc(o.sentence)} ${info(`the gate rule, ${b ? b.name : o.buildingId}`, rule)}</p></div>`;
    })
    .join("")}
</section>`;
  }

  // -------------------------------------------------------------------------------------------
  // Footer
  // -------------------------------------------------------------------------------------------

  const THRESHOLD_FORMAT = (name, v) => {
    if (name.includes("SLIP") || name.endsWith("_DAYS") || name.endsWith("_DAY")) return `${F.count(v)} days`;
    if (name.startsWith("SPI") || name.startsWith("CPI") || name.includes("_SPI_") || name.endsWith("_RATIO") || name.startsWith("BURN")) return F.ratio(v);
    if (name === "ONE_SIXTH") return F.pct(v, 1);
    if (name.includes("SHARE") || name.includes("COMMERCIAL") || name.startsWith("GAP")) return F.pct(v);
    if (name.endsWith("_M")) return F.metres(v);
    return F.count(v);
  };
  // Readable names, after the comments of THRESHOLDS in model.js; a threshold missing here keeps its constant's name.
  const THRESHOLD_NAMES = {
    OPENING_BUFFER_DAYS: "Opening at risk: margin from end of works to first night",
    PERMIT_AMBER_RATIO: "Permit amber: elapsed / statutory term above",
    PERMIT_RED_RATIO: "Permit red: elapsed / statutory term above",
    OPINION_DAYS: "Soprintendenza silent: administration may decide after",
    VARIATION_WAIT_DAYS: "Priced variation without a decision over",
    VARIATIONS_AMBER_SHARE: "Variations amber: share of the works contract above",
    VARIATIONS_RED_SHARE: "Variations red: share of the works contract above",
    ONE_SIXTH: "Legal marker for variations: one sixth of the price",
    BURN_AMBER_ABOVE: "Contingency burn ratio amber above",
    BURN_RED_ABOVE: "Contingency burn ratio red above",
    HABITABILITY_WARN_DAY: "Habitability filing: alert after end of works",
    HABITABILITY_LIMIT_DAYS: "Habitability filing: legal limit",
    SUAP_WARN_DAY: "SUAP filing: alert after a change of capacity",
    SUAP_LIMIT_DAYS: "SUAP filing: legal limit",
    NOT_SELLABLE_COMMERCIAL_BELOW: "Finished but not sellable: commercial readiness below",
    NOT_SELLABLE_DAYS: "Finished but not sellable: for more than",
    GAP_CONSTRUCTION_FROM: "Readiness gap: construction readiness from",
    GAP_POINTS: "Readiness gap: commercial behind by more than",
    RADIUS_M: "Albergo diffuso: unit to reception on foot, at most",
    HANDOVER_BUFFER_DAYS: "Gate rule: hand-over to first night, at least",
    FINISH_SLIP_AMBER_ABOVE: "End-of-works slip amber above",
    FINISH_SLIP_RED_ABOVE: "End-of-works slip red above",
    SELLABLE_SLIP_WINDOW_DAYS: "First-night slip amber up to",
    READINESS_HORIZON_DAYS: "Readiness matrix: buildings due within",
    ON_SALE_SPI_FROM: "On-sale trigger: SPI from",
    ON_SALE_CERTIFICATES: "On-sale trigger: certificates in a row",
    OPPORTUNITY_MIN_DAYS: "Early-sale opportunity: earlier by at least",
    MAX_DECISIONS: "Decisions shown, at most",
  };
  const thresholdName = (name) => THRESHOLD_NAMES[name] || cap(name.split("_").map((w) => (["SPI", "CPI", "SUAP"].includes(w) ? w : w.toLowerCase())).join(" "));

  /**
   * The foot: what the data is stays open; the reference material sits in closed dropdowns with
   * plain names, readable once opened.
   */
  function footer() {
    const f = view.frame;
    const ref = [
      dropdown("Not evaluated", `<ul class="plain">${view.notEvaluated.map((n) => `<li><span class="pid">${esc(n.id)}</span> ${esc(n.reason)}</li>`).join("")}</ul>`),
      dropdown("Glossary", `<dl class="gloss">${view.glossary.map((g) => `<div><dt>${esc(g.term)}</dt><dd>${esc(g.gloss)}${g.basis ? ` <span class="quiet">${esc(g.basis)}</span>` : ""}</dd></div>`).join("")}</dl>`),
      dropdown("Rules and their basis", `<p class="foot__note">PROPOSAL marks a rule this dashboard chose itself: neither a published convention nor a legal marker.</p>
    <table class="t">${caption("Rules and their basis")}<thead><tr><th scope="col">Rule</th><th scope="col">Basis</th></tr></thead><tbody>${view.rules.map((r) => `<tr><th scope="row">${esc(r.label)}</th><td class="quiet">${esc(r.basis)}</td></tr>`).join("")}</tbody></table>`),
      dropdown("Thresholds", `<table class="t">${caption("Thresholds")}<thead><tr><th scope="col">Threshold</th><th scope="col" class="num">Value</th></tr></thead><tbody>${Object.entries(T).map(([k, v]) => `<tr><th scope="row">${esc(thresholdName(k))}</th><td class="num">${esc(THRESHOLD_FORMAT(k, v))}</td></tr>`).join("")}</tbody></table>`),
      dropdown("Assumptions", `<dl class="assume-list">${view.assumptions.map((a) => `<div><dt><span class="pid">${esc(a.id)}</span> ${esc(a.topic)} <span class="quiet">${esc(a.basis)}</span></dt><dd>${esc(a.text)}</dd></div>`).join("")}</dl>`),
    ];
    return `<div class="foot__grid">
  <section class="foot__col" aria-labelledby="foot-about">
    <h2 class="h h--small" id="foot-about">About this data</h2>
    <p><span class="madeup">Made-up data</span></p>
    <p>${esc(f.disclaimer)}</p>
    <p>${esc(f.money && f.money.note)}</p>
    <p><a href="about.html">How this was made</a></p>
  </section>
  <section class="foot__col foot__ref" aria-labelledby="foot-ref">
    <h2 class="h h--small" id="foot-ref">Reference</h2>
    ${ref.join("\n    ")}
  </section>
</div>`;
  }

  // -------------------------------------------------------------------------------------------
  // The page
  // -------------------------------------------------------------------------------------------

  function page() {
    return `${strip()}
<div class="grid-a">${brief()}${decisions()}${road()}</div>
${buildingsTable()}
<div class="grid-b">${sellableKeys()}${money()}${permits()}</div>
<div class="grid-c">${matrix()}${opportunity()}${risk()}</div>`;
  }

  // -------------------------------------------------------------------------------------------
  // Building detail
  // -------------------------------------------------------------------------------------------

  function building(id) {
    const b = byId.get(id);
    if (!b) return `<p>Unknown building.</p>`;
    const f = b.figures;
    const al = alertsOf(id);
    const certs = (data.certificates || []).filter((c) => c.buildingId === id).sort((x, y) => (x.date < y.date ? -1 : 1));
    const bac = f.budgetAtCompletion.value;
    const curve = [
      { cls: "line--plan", points: certs.map((c) => ({ iso: c.date, v: isNum(bac) ? (bac * c.plannedPct) / 100 : null })) },
      { cls: "line--fc", points: certs.map((c) => ({ iso: c.date, v: isNum(bac) ? (bac * c.progressPct) / 100 : null })) },
      { cls: "line--actual", points: certs.map((c) => ({ iso: c.date, v: c.certifiedCostK })) },
    ];
    const yMax = Math.max(bac || 0, ...certs.map((c) => c.certifiedCostK || 0)) * 1.08;
    const curveTips = certs.map((c) => `${c.id}, ${F.date(c.date)}: planned ${c.plannedPct}%, certified progress ${c.progressPct}%, certified cost ${F.money(c.certifiedCostK)}`);
    const pts = b.trend.points;
    const vals = pts.flatMap((p) => [p.spi, p.cpi]).filter(isNum);
    const tLo = Math.min(0.8, ...vals) - 0.03;
    const tHi = Math.max(1.05, ...vals) + 0.03;
    const trendTips = pts.map((p) => `${p.certificate}, ${F.date(p.date)}: SPI ${F.ratio(p.spi)}, CPI ${F.ratio(p.cpi)}`);
    const perms = view.permits.filter((p) => p.buildingId === id);
    const vars = (data.variations || []).filter((v) => v.buildingId === id);
    const claims = (data.claims || []).filter((c) => c.buildingId === id);
    const cls = view.closures.filter((c) => c.buildingId === id);
    const ords = view.orders.filter((o) => o.buildingId === id);
    const dec = view.decisions.items.filter((d) => d.buildingId === id);
    const opp = view.opportunities.filter((o) => o.buildingId === id);
    const rec = b.receptionBuildingId && b.receptionBuildingId !== id ? byId.get(b.receptionBuildingId) : null;
    const constraints = (b.constraints || []).map((c) => `<span class="nw">${esc(c)}${info(`constraint ${c}`, esc((meta.constraintCodes || {})[c] || c))}</span>`);
    const row = (label, value) => `<div><dt>${esc(label)}</dt><dd>${value}</dd></div>`;
    const list = (items) => items.map((x) => `<tr><th scope="row">${esc(x.code)}</th><td>${esc(codeLabel.get(x.code) || "")}</td><td>${stateSign(x.status)}</td><td>${x.ownerRole ? esc(x.ownerRole) : `<span class="neg">no owner</span>`}</td><td class="num">${x.date ? esc(F.date(x.date)) : `<span class="quiet">no date</span>`}</td></tr>`).join("");
    const moneyRows = [
      ["budget", F.money], ["budgetAtCompletion", F.money], ["contingency", F.money], ["actualCost", F.money], ["earnedValue", F.money], ["plannedValue", F.money], ["eac", F.money], ["eacVsBudget", F.money],
      ["contingencyUsed", F.money], ["contingencyPending", F.money], ["contingencyClaims", F.money], ["contingencyLeft", F.money], ["contingencyLeftShare", F.pct], ["contingencyFree", F.money], ["burnRatio", F.ratio],
      ["variationsApproved", F.money], ["variationsPending", F.money], ["variationsShare", (v) => F.pct(v, 1)], ["oneSixthHeadroom", F.money], ["costPerM2", F.money], ["costPerKey", F.money], ["eacPerKey", F.money], ["budgetShare", F.pct],
    ].filter(([k]) => f[k] && f[k].value !== null);
    // Open in the detail: the money a manager asks for first; the rest one tap away.
    const SHORT_MONEY = ["budget", "eac", "eacVsBudget", "contingencyLeft", "contingencyLeftShare", "contingencyFree"];
    const moneyRow = ([k, fmt]) => row(NAMES[k] || k, fig(f[k], fmt(f[k].value), named(b, k)));
    return `<header class="dlg__head">
  <div>
    <p class="label">${esc(b.id)} · ${esc(b.use)} · ${esc(keysText(b))}</p>
    <h2 class="dlg__title" id="detail-title">${esc(b.name)} <span class="quiet">${esc(b.nameEn || "")}</span></h2>
  </div>
  ${keyButton()}
  <p class="dlg__status">${chip(worst(al))}${al.length ? ` <span class="quiet">${esc(F.count(al.length))} ${al.length === 1 ? "alert" : "alerts"}</span>` : ""}</p>
  <button type="button" class="dlg__close" data-close>Close</button>
</header>
<div class="detail">
  <section class="d-sec">
    <h3 class="h h--small">Facts</h3>
    <dl class="kv">
      ${row("Stage", `${esc(b.stageLabel || "")}${b.stageNote ? `<span class="cellsub">${esc(b.stageNote)}</span>` : ""}`)}
      ${b.waitingOn ? row("Waiting on", esc(b.waitingOn)) : ""}
      ${row("Building title", esc(b.buildingTitle || ""))}
      ${constraints.length ? row("Constraints", constraints.join(" ")) : ""}
      ${row("Gross floor area", `${esc(F.count(b.grossM2))} m²`)}
      ${rec ? row("Reception", `${esc(rec.name)}, ${esc(F.metres(b.walkToReceptionM))} on foot`) : ""}
      ${row("Operating today", b.operatingToday ? "yes" : "no")}
    </dl>
    <h3 class="h h--small">Dates</h3>
    <dl class="kv">
      ${row("Baseline works", `${esc(F.date(b.dates.baselineStart))} to ${esc(F.date(b.dates.baselineFinish))}`)}
      ${row(b.dates.started ? "Works started" : "Works forecast to start", esc(F.date(b.dates.start)))}
      ${row("End of works", `${fig(f.forecastFinish, F.date(f.forecastFinish.value), named(b, "forecastFinish"))} <span class="quiet">slip</span> ${fig(f.finishSlip, F.days(f.finishSlip.value), named(b, "finishSlip"))}${b.bands.finishSlip ? " " + chip(b.bands.finishSlip) : ""}`)}
      ${b.dates.handOver ? row("Hand-over", `${esc(F.date(b.dates.handOver))} · ${fig(f.daysSinceHandOver, `${F.count(f.daysSinceHandOver.value)} days ago`, named(b, "daysSinceHandOver"))}`) : ""}
      ${row("First sellable night", `<span class="nw">${sign("committed")} ${esc(F.date(b.dates.committedFirstSellable))}</span> <span class="nw">${sign("forecast")} ${esc(F.date(b.dates.forecastFirstSellable))}</span> <span class="quiet">slip</span> ${fig(f.firstSellableSlip, F.days(f.firstSellableSlip.value), named(b, "firstSellableSlip"))}${b.bands.firstSellableSlip ? " " + chip(b.bands.firstSellableSlip) : ""}`)}
      ${isNum(f.finishToFirstSellable.value) ? row("End of works to first night", fig(f.finishToFirstSellable, `${F.count(f.finishToFirstSellable.value)} days`, named(b, "finishToFirstSellable"))) : ""}
      ${f.earliestFirstSellable.value ? row("Earliest under the gate rule", `${fig(f.earliestFirstSellable, F.date(f.earliestFirstSellable.value), named(b, "earliestFirstSellable"))}`) : ""}
    </dl>
  </section>
  <section class="d-sec">
    <h3 class="h h--small">Progress from the certificates</h3>
    <ul class="legend" aria-label="Legend"><li><span class="key key--line-plan"></span>Planned value ${fig(f.plannedValue, F.money(f.plannedValue.value), named(b, "plannedValue"))}</li><li><span class="key key--line-fc"></span>Earned value ${fig(f.earnedValue, F.money(f.earnedValue.value), named(b, "earnedValue"))}</li><li><span class="key key--line-actual"></span>Certified cost ${fig(f.actualCost, F.money(f.actualCost.value), named(b, "actualCost"))}</li></ul>
    ${certs.length ? slot((w) => C.lineChart({ series: curve, yMin: 0, yMax: yMax || 1, refs: isNum(bac) ? [{ v: bac, label: `Budget at completion ${F.money(bac)}`, cls: "ref--term", at: "start" }] : [], tips: curveTips, xLabels: { first: F.date(certs[0].date), last: F.date(certs[certs.length - 1].date) } }, w), "chart--detail") : `<p class="sub">No certificate yet.</p>`}
    <h3 class="h h--small">SPI and CPI at each certificate</h3>
    <ul class="legend" aria-label="Legend"><li><span class="key key--line-fc"></span>SPI ${fig(f.spi, F.ratio(f.spi.value), named(b, "spi"))}${b.bands.spi ? " " + chip(b.bands.spi) : ""}</li><li><span class="key key--line-actual"></span>CPI ${fig(f.cpi, F.ratio(f.cpi.value), named(b, "cpi"))}${b.bands.cpi ? " " + chip(b.bands.cpi) : ""}</li><li><span class="key key--term"></span>${T.SPI_AMBER_BELOW === T.CPI_AMBER_BELOW && T.SPI_RED_BELOW === T.CPI_RED_BELOW ? "Thresholds, the same for SPI and CPI" : "Thresholds of the SPI"}</li></ul>
    ${pts.length ? slot((w) => C.lineChart({ series: [{ cls: "line--fc", points: pts.map((p) => ({ iso: p.date, v: p.spi })) }, { cls: "line--actual", points: pts.map((p) => ({ iso: p.date, v: p.cpi })) }], yMin: tLo, yMax: tHi, gutter: 136, refs: [{ v: T.SPI_AMBER_BELOW, label: `Amber below ${F.ratio(T.SPI_AMBER_BELOW)}`, cls: "ref--term" }, { v: T.SPI_RED_BELOW, label: `Red below ${F.ratio(T.SPI_RED_BELOW)}`, cls: "ref--term" }], tips: trendTips, xLabels: { first: F.date(pts[0].date), last: F.date(pts[pts.length - 1].date) } }, w, 150), "chart--detail") : ""}
    ${dropdown("Certificates as a table", `<div class="scroll"><table class="t">${caption(`Certificates of ${b.name}`)}<thead><tr><th scope="col">Certificate</th><th scope="col">Date</th><th scope="col" class="num">Planned</th><th scope="col" class="num">Certified</th><th scope="col" class="num">Cost</th><th scope="col" class="num">SPI</th><th scope="col" class="num">CPI</th></tr></thead>
      <tbody>${certs.map((c) => { const p = pts.find((x) => x.certificate === c.id) || {}; return `<tr><td>${esc(c.id)}</td><td>${esc(F.date(c.date))}</td><td class="num">${esc(c.plannedPct)}%</td><td class="num">${esc(c.progressPct)}%</td><td class="num">${esc(F.money(c.certifiedCostK))}</td><td class="num">${esc(F.ratio(p.spi))}</td><td class="num">${esc(F.ratio(p.cpi))}</td></tr>`; }).join("")}</tbody></table></div>`, { cls: "tableview" })}
  </section>
  <section class="d-sec">
    <h3 class="h h--small">Money</h3>
    <dl class="kv kv--money">${moneyRows.filter(([k]) => SHORT_MONEY.includes(k)).map(moneyRow).join("")}</dl>
    ${dropdown("All money figures", `<dl class="kv kv--money">${moneyRows.filter(([k]) => !SHORT_MONEY.includes(k)).map(moneyRow).join("")}</dl>`)}
    ${vars.length || claims.length ? dropdown("Variations and claims", `<div class="scroll"><table class="t">${caption(`Variations and claims of ${b.name}`)}<thead><tr><th scope="col">Record</th><th scope="col">What</th><th scope="col" class="num">Amount</th><th scope="col" class="num">Time</th><th scope="col">Status</th></tr></thead><tbody>
      ${vars.map((v) => `<tr><td>${esc(v.id)}</td><td>${esc(v.description)}<span class="cellsub">${esc(v.reason || "")}${v.chargedToContingency ? ", charged to contingency" : ""}</span></td><td class="num">${esc(F.money(v.amountK))}</td><td class="num">${esc(F.days(v.days))}</td><td>${esc(v.status)}${v.pricedOn ? `<span class="cellsub">priced ${esc(F.date(v.pricedOn))}</span>` : ""}</td></tr>`).join("")}
      ${claims.map((c) => `<tr><td>${esc(c.id)}</td><td>${esc(c.description)}<span class="cellsub">contractor claim</span></td><td class="num">${esc(F.money(c.amountK))}</td><td></td><td>${esc(c.status)}<span class="cellsub">raised ${esc(F.date(c.raisedOn))}</span></td></tr>`).join("")}
    </tbody></table></div>`) : `<h3 class="h h--small">Variations and claims</h3><p class="sub">None recorded.</p>`}
    <h3 class="h h--small">Permits</h3>
    ${perms.length ? `<ul class="plain">${perms.map((p) => {
      const e = p.figures.elapsed.value;
      const clock = [
        isNum(e) || isNum(p.statutoryDays) ? `<span class="nw">${isNum(e) ? `${esc(F.count(e))} days elapsed` : ""}${isNum(e) && isNum(p.statutoryDays) ? ` <span class="quiet">of</span> ` : ""}${isNum(p.statutoryDays) ? `${sign("term")} ${esc(F.count(p.statutoryDays))} days` : ""}</span>` : "",
        isNum(p.figures.withUs.value) ? `<span class="nw">${sign("us")} ${esc(F.count(p.figures.withUs.value))} d</span>` : "",
      ].filter(Boolean).join(` <span class="sep">·</span> `);
      return `<li><span class="pid">${esc(p.id)}</span> ${esc(p.procedure)} ${stateWord(p.status)}${p.level ? " " + chip(p.level) : ""}<span class="cellsub">${esc(p.authority)}${clock ? ` <span class="sep">·</span> ${clock}` : ""}${p.statutoryBasis ? info(`statutory basis, ${p.id}`, esc(p.statutoryBasis)) : ""}</span></li>`;
    }).join("")}</ul>` : `<p class="sub">No permit recorded.</p>`}
  </section>
  <section class="d-sec">
    <h3 class="h h--small">Alerts</h3>
    ${al.length ? `<ul class="alerts">${al.map((a) => alertLine(a, false)).join("")}</ul>` : `<p class="sub">${chip(null)} The rules raise no alert on this building.</p>`}
    <h3 class="h h--small">Decision</h3>
    ${dec.length ? dec.map((d) => decisionItem(d, true)).join("") : `<p class="sub">No open decision request.</p>`}
    ${opp.length ? `<h3 class="h h--small">Opportunity</h3>${opp.map((o) => `<p>${esc(o.sentence)}</p>`).join("")}` : ""}
  </section>
  <section class="d-sec d-sec--wide">
    <h3 class="h h--small">Construction gates</h3>
    <p class="sub">Construction readiness ${fig(f.constructionReadiness, F.pct(f.constructionReadiness.value), named(b, "constructionReadiness"))}</p>
    <div class="scroll"><table class="t">${caption(`Construction gates of ${b.name}`)}<thead><tr><th scope="col">Gate</th><th scope="col">What</th><th scope="col">Status</th><th scope="col">Owner</th><th scope="col" class="num">Date</th></tr></thead><tbody>${list(b.gates)}</tbody></table></div>
    <h3 class="h h--small">Commercial items</h3>
    <p class="sub">Commercial readiness ${fig(f.commercialReadiness, F.pct(f.commercialReadiness.value), named(b, "commercialReadiness"))}${isNum(f.itemsWithoutOwner.value) && f.itemsWithoutOwner.value > 0 ? ` · ${fig(f.itemsWithoutOwner, F.count(f.itemsWithoutOwner.value), named(b, "itemsWithoutOwner"))} open items without owner` : ""}</p>
    ${b.commercialItems.length ? `<div class="scroll"><table class="t">${caption(`Commercial items of ${b.name}`)}<thead><tr><th scope="col">Item</th><th scope="col">What</th><th scope="col">Status</th><th scope="col">Owner</th><th scope="col" class="num">Date</th></tr></thead><tbody>${list(b.commercialItems)}</tbody></table></div>` : `<p class="sub">No commercial items: the building sells nothing.</p>`}
  </section>
  <section class="d-sec">
    <h3 class="h h--small">Closures and orders</h3>
    ${cls.length ? cls.map((cl) => `<p>Closed ${esc(F.date(cl.from))} to ${esc(F.date(cl.to))}, ${esc(cl.reason || "")}: ${fig(cl.nightsInside, F.count(cl.nightsInside.value), `Room nights inside ${cl.id}`)} booked room nights inside (${esc(cl.reservations.map((r) => r.id).join(", "))}).</p>`).join("") : `<p class="sub">No closure planned.</p>`}
    ${ords.length ? `<ul class="plain">${ords.map((o) => `<li>${esc(o.item)} ${stateWord(o.status)}<span class="cellsub">${esc(F.count(o.leadWeeks))} weeks lead; delivery ${fig(o.delivery, F.date(o.delivery.value), `Delivery · ${o.item}`)}; order by ${fig(o.latestOrderDate, F.date(o.latestOrderDate.value), `Latest order date · ${o.item}`)}${o.note ? `. ${esc(o.note)}` : ""}</span></li>`).join("")}</ul>` : `<p class="sub">No long-lead order.</p>`}
  </section>
</div>`;
  }

  // -------------------------------------------------------------------------------------------
  // Evidence: where a number comes from
  // -------------------------------------------------------------------------------------------

  function sourceRecord(id) {
    const hit = records.get(id);
    if (!hit) return `<li><p class="ev__id">${esc(id)}</p><p class="sub">Record not found in the dataset.</p></li>`;
    if (hit.kind === "alerts") return `<li><p class="ev__id">${chip(hit.r.level)} ${esc(ruleLabel.get(hit.r.rule) || hit.r.rule)} <span class="quiet">${esc(id)}, an alert the model raises</span></p><p>${esc(hit.r.sentence)}</p><p class="sub">From ${esc((hit.r.sources || []).join(", "))}</p></li>`;
    const fields = (KEY_FIELDS[hit.kind] || Object.keys(hit.r)).map((k) => [k, getPath(hit.r, k)]).filter(([, v]) => v !== undefined);
    const extra = hit.kind === "gates" || hit.kind === "items" ? ` <span class="quiet">${esc(codeLabel.get(hit.r.code) || "")}</span>` : hit.r.name ? ` <span class="quiet">${esc(hit.r.name)}</span>` : "";
    return `<li><p class="ev__id">${esc(id)}${extra}</p><dl class="kv kv--raw">${fields.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(raw(v))}</dd></div>`).join("")}</dl></li>`;
  }

  function evidence(i) {
    const e = figs[i];
    if (!e) return `<p>Unknown figure.</p>`;
    const parts = Array.isArray(e.f.parts) ? e.f.parts : [];
    return `<header class="dlg__head">
  <div><p class="label">Where this number comes from</p><h2 class="dlg__title" id="evidence-title">${esc(e.label)}</h2></div>
  <button type="button" class="dlg__close" data-close>Close</button>
</header>
<div class="ev">
  <p class="ev__value">${esc(e.text)}</p>
  <p class="ev__def">${esc(e.f.definition)}</p>
  ${parts.length ? `<h3 class="h h--small">How it adds up</h3><ul class="plain">${parts.map((p) => `<li>${esc(p.what)}: ${esc(F.money(p.value))} <span class="quiet">${esc((p.sources || []).join(", "))}</span></li>`).join("")}</ul>` : ""}
  <h3 class="h h--small">Source records in portfolio.json</h3>
  <ul class="ev__sources">${e.f.sources.map(sourceRecord).join("")}</ul>
</div>`;
  }

  return {
    top,
    /** The key to the symbols: one popover, put at the end of the body by app.js. */
    key: () => keyHtml(),
    page,
    footer,
    building,
    evidence,
    /** @param {number} i @param {number} w width of the slot @param {number} [room] pixels free to the left of the slot */
    chart: (i, w, room) => (charts[i] ? charts[i](w, room) : ""),
    get chartCount() {
      return charts.length;
    },
    get figures() {
      return figs;
    },
  };
}
