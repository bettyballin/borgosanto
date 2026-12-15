/**
 * Tests of the made-up dataset site/dashboard/data/portfolio.json.
 *
 * What this file proves:
 *  1. Shape: every collection exists and every record carries its required fields with the right types.
 *  2. Ids are unique, and every reference (building, reception, permit, variation, claim, gate, order,
 *     rate, decision ref) resolves to a record.
 *  3. Calendar: every date is a real date; the data date is a Monday, the opening Good Friday 2027,
 *     102 days apart; no works finish and nothing is filed on a Sunday or an Italian public holiday;
 *     dates follow each other in the right order (baseline, gates, certificates, clocks, closures);
 *     every forecast first sellable date respects the gate rule of A-09.
 *  4. Budget arithmetic: the totals of dossier 9.2, contingency 10 to 15% of the budget at completion,
 *     works contract about 70%, unit costs in the stated range, certificates cumulative and within budget.
 *  5. Nothing derivable is stored: no SPI, CPI, earned or planned value, estimate at completion, slip,
 *     readiness, total, count, sellable keys or revenue at risk.
 *  6. Wording: banned words absent, people as roles only, Italian terms glossed, a disclaimer and the
 *     assumptions present, statutory terms as dossier 3.8 gives them, planning allowances not shown as law.
 *  7. One money unit: every money field ends in K and holds a number of thousands of euro.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { daysBetween, weekdayOf, isSundayOrHoliday, easterSunday, italianHolidays, toDayNumber, addDays } from "../site/dashboard/js/model.js";

const data = JSON.parse(readFileSync(new URL("../site/dashboard/data/portfolio.json", import.meta.url), "utf8"));
const ISO = /^\d{4}-\d{2}-\d{2}$/;
const ids = (list) => list.map((r) => r.id);
const buildingIds = new Set(ids(data.buildings));
const gatesOf = (id) => data.gates.filter((g) => g.buildingId === id);
const gate = (id, code) => data.gates.find((g) => g.buildingId === id && g.code === code);
const item = (id, code) => data.commercialItems.find((i) => i.buildingId === id && i.code === code);

/** Walks every value of a JSON tree and calls visit(key, value, path). */
function walk(node, visit, path = "") {
  if (Array.isArray(node)) node.forEach((x, i) => walk(x, visit, `${path}[${i}]`));
  else if (node && typeof node === "object") {
    for (const [k, v] of Object.entries(node)) {
      visit(k, v, `${path}.${k}`);
      walk(v, visit, `${path}.${k}`);
    }
  }
}

function checkFields(record, spec, label) {
  for (const [field, type] of Object.entries(spec)) {
    const v = record[field];
    const ok =
      type === "string" ? typeof v === "string" && v.length > 0 :
      type === "string?" ? v === null || (typeof v === "string" && v.length > 0) :
      type === "number" ? typeof v === "number" && Number.isFinite(v) :
      type === "number?" ? v === null || (typeof v === "number" && Number.isFinite(v)) :
      type === "date" ? typeof v === "string" && toDayNumber(v) !== null :
      type === "date?" ? v === null || (typeof v === "string" && toDayNumber(v) !== null) :
      type === "boolean" ? typeof v === "boolean" :
      type === "array" ? Array.isArray(v) :
      type === "object" ? v !== null && typeof v === "object" && !Array.isArray(v) : false;
    assert.ok(ok, `${label}: field ${field} should be ${type}, got ${JSON.stringify(v)}`);
  }
}

test("1. every collection exists and every record has its required fields", () => {
  for (const key of ["meta", "glossary", "buildings", "certificates", "permits", "variations", "claims", "gates", "commercialItems", "closures", "orders", "revenueAssumptions", "decisionRequests"]) {
    assert.ok(key in data, `missing ${key}`);
  }
  checkFields(data.meta, { title: "string", town: "string", property: "string", disclaimer: "string", dataDate: "date", certificateDate: "date", opening: "object", money: "object", stages: "array", roles: "array", assumptions: "array" }, "meta");
  checkFields(data.meta.opening, { date: "date", label: "string", newReceptionBuildingId: "string" }, "meta.opening");
  for (const b of data.buildings) {
    checkFields(b, { id: "string", name: "string", use: "string", type: "string", keys: "number", covers: "number?", grossM2: "number", constraints: "array", buildingTitle: "string", stage: "number",
      operatingToday: "boolean", albergoDiffusoUnit: "boolean", receptionBuildingId: "string", walkToReceptionM: "number", budgetAtCompletionK: "number", contingencyK: "number", worksContract: "object", programme: "object", firstSellable: "object" }, b.id);
    checkFields(b.programme, { baselineStart: "date", baselineFinish: "date", start: "date", started: "boolean" }, `${b.id}.programme`);
    checkFields(b.firstSellable, { committed: "date", forecast: "date" }, `${b.id}.firstSellable`);
    checkFields(b.worksContract, { status: "string", amountK: "number?", timeRelatedCostPerWeekK: "number?" }, `${b.id}.worksContract`);
    assert.ok(["keys", "outlet", "back of house"].includes(b.type), `${b.id} type`);
    assert.ok(b.stage >= 0 && b.stage < data.meta.stages.length, `${b.id} stage`);
  }
  for (const c of data.certificates) checkFields(c, { id: "string", buildingId: "string", kind: "string", number: "number?", date: "date", progressPct: "number", plannedPct: "number", certifiedCostK: "number" }, c.id);
  for (const p of data.permits) checkFields(p, { id: "string", buildingId: "string", kind: "string", procedure: "string", authority: "string", status: "string", filedOn: "date?", decidedOn: "date?", statutoryDays: "number?", statutoryBasis: "string", clock: "array" }, p.id);
  for (const v of data.variations) checkFields(v, { id: "string", buildingId: "string", description: "string", reason: "string", amountK: "number", days: "number", status: "string", pricedOn: "date", decidedOn: "date?", chargedToContingency: "boolean", waitsFor: "string?" }, v.id);
  for (const c of data.claims) checkFields(c, { id: "string", buildingId: "string", description: "string", amountK: "number", raisedOn: "date", status: "string" }, c.id);
  for (const g of data.gates) checkFields(g, { buildingId: "string", code: "string", status: "string", ownerRole: "string?", date: "date?" }, `${g.buildingId}.${g.code}`);
  for (const i of data.commercialItems) checkFields(i, { buildingId: "string", code: "string", status: "string", ownerRole: "string?", date: "date?" }, `${i.buildingId}.${i.code}`);
  for (const cl of data.closures) {
    checkFields(cl, { id: "string", buildingId: "string", from: "date", to: "date", reason: "string", plannedOn: "date", reservations: "array" }, cl.id);
    for (const r of cl.reservations) checkFields(r, { id: "string", arrival: "date", departure: "date", keys: "number", valueK: "number", bookedOn: "date", channel: "string" }, r.id);
  }
  for (const o of data.orders) checkFields(o, { id: "string", buildingId: "string", item: "string", status: "string", orderedOn: "date?", leadWeeks: "number", neededForGate: "string" }, o.id);
  for (const w of data.revenueAssumptions.windows) checkFields(w, { id: "string", label: "string", from: "date", to: "date", occupancy: "number" }, w.id);
  for (const r of data.revenueAssumptions.rates) checkFields(r, { id: "string", buildingId: "string", ratePerKeyNightK: "number" }, r.id);
  for (const r of data.revenueAssumptions.outlets) checkFields(r, { id: "string", buildingId: "string", servicesPerWeek: "number", coversPerService: "number", spendPerCoverK: "number" }, r.id);
  for (const d of data.decisionRequests) {
    checkFields(d, { id: "string", buildingId: "string", status: "string", raisedOn: "date", deadline: "date", deciderRoles: "array", question: "string", options: "array", defaultIfNoDecision: "string", refs: "array" }, d.id);
    assert.ok(d.options.length >= 2, `${d.id} needs two options or more`);
    for (const o of d.options) checkFields(o, { label: "string", costK: "number", days: "number" }, `${d.id} option`);
  }
  const statuses = ["done", "in progress", "not started", "blocked", "not applicable"];
  for (const r of [...data.gates, ...data.commercialItems]) assert.ok(statuses.includes(r.status), `${r.buildingId}.${r.code} status ${r.status}`);
  for (const b of data.buildings) {
    assert.deepEqual(gatesOf(b.id).map((g) => g.code), ["G1", "G2", "G3", "G4", "G5", "G6", "G7"], `${b.id} gates`);
    const items = data.commercialItems.filter((i) => i.buildingId === b.id).map((i) => i.code);
    if (b.type === "back of house") assert.equal(items.length, 0, `${b.id} has no commercial items`);
    else assert.deepEqual(items, ["C1", "C2", "C3", "C4", "C5", "C6", "C7", "C8", "C9", "C10"], `${b.id} items`);
  }
});

test("2. ids are unique and every reference resolves", () => {
  const all = [
    ...data.buildings, ...data.certificates, ...data.permits, ...data.variations, ...data.claims, ...data.closures,
    ...data.closures.flatMap((c) => c.reservations), ...data.orders, ...data.decisionRequests, ...data.meta.assumptions,
    ...data.revenueAssumptions.windows, ...data.revenueAssumptions.rates, ...data.revenueAssumptions.outlets,
  ];
  const seen = new Set();
  for (const r of all) {
    assert.ok(!seen.has(r.id), `duplicate id ${r.id}`);
    seen.add(r.id);
  }
  const keys = new Set();
  for (const r of [...data.gates, ...data.commercialItems]) {
    const k = `${r.buildingId}.${r.code}`;
    assert.ok(!keys.has(k), `duplicate ${k}`);
    keys.add(k);
  }
  const withBuilding = [...data.certificates, ...data.permits, ...data.variations, ...data.claims, ...data.gates, ...data.commercialItems, ...data.closures,
    ...data.orders, ...data.decisionRequests, ...data.revenueAssumptions.rates, ...data.revenueAssumptions.outlets];
  for (const r of withBuilding) assert.ok(buildingIds.has(r.buildingId), `${r.id || r.code} refers to unknown building ${r.buildingId}`);
  for (const b of data.buildings) assert.ok(buildingIds.has(b.receptionBuildingId), `${b.id} reception`);
  assert.ok(buildingIds.has(data.meta.opening.newReceptionBuildingId));
  const anyId = new Set([...seen, ...keys]);
  for (const p of data.permits) if (p.waitsFor) assert.ok(anyId.has(p.waitsFor), `${p.id} waitsFor`);
  for (const v of data.variations) if (v.waitsFor) assert.ok(anyId.has(v.waitsFor), `${v.id} waitsFor`);
  for (const r of [...data.gates, ...data.commercialItems]) if (r.ref) assert.ok(anyId.has(r.ref), `${r.buildingId}.${r.code} ref ${r.ref}`);
  for (const d of data.decisionRequests) {
    for (const ref of d.refs) assert.ok(anyId.has(ref), `${d.id} ref ${ref}`);
    for (const o of d.options) if (o.ref) assert.ok(anyId.has(o.ref), `${d.id} option ref ${o.ref}`);
  }
  for (const o of data.orders) assert.ok(gate(o.buildingId, o.neededForGate), `${o.id} gate`);
  for (const r of data.revenueAssumptions.rates) assert.ok(data.buildings.find((b) => b.id === r.buildingId).keys > 0, `${r.id} on a building with keys`);
});

test("3a. calendar frame: Monday data date, Good Friday opening 102 days later, holidays of 2027", () => {
  const { dataDate, certificateDate, opening } = data.meta;
  assert.equal(dataDate, "2026-12-14");
  assert.equal(weekdayOf(dataDate), "Monday");
  assert.equal(certificateDate, "2026-11-30");
  assert.equal(opening.date, "2027-03-26");
  assert.equal(weekdayOf(opening.date), "Friday");
  assert.equal(addDays(easterSunday(2027), -2), opening.date, "the opening is Good Friday");
  assert.equal(daysBetween(dataDate, opening.date), 102);
  assert.ok(italianHolidays(2027).includes("2027-03-29"), "Easter Monday 2027");
  assert.equal(isSundayOrHoliday("2027-03-26"), false, "Good Friday is not a public holiday");
});

test("3b. every date in the file is a real calendar date", () => {
  walk(data, (k, v, path) => {
    if (typeof v === "string" && ISO.test(v)) assert.notEqual(toDayNumber(v), null, `${path} = ${v}`);
  });
});

test("3c. no works finish and nothing is filed on a Sunday or an Italian public holiday", () => {
  const events = [];
  for (const b of data.buildings) events.push([`${b.id} baseline finish`, b.programme.baselineFinish], [`${b.id} start`, b.programme.start], [`${b.id} baseline start`, b.programme.baselineStart]);
  for (const g of data.gates) if (g.date) events.push([`${g.buildingId}.${g.code}`, g.date]); // G1 is the end of works, G4 the habitability filing
  for (const i of data.commercialItems) if (i.date) events.push([`${i.buildingId}.${i.code}`, i.date]); // C8 is the filing at the SUAP
  for (const p of data.permits) {
    if (p.filedOn) events.push([`${p.id} filed`, p.filedOn]);
    if (p.plannedFilingOn) events.push([`${p.id} planned filing`, p.plannedFilingOn]);
    for (const c of p.clock) events.push([`${p.id} clock`, c.from], ...(c.to ? [[`${p.id} clock`, c.to]] : []));
    if (p.opinion && p.opinion.receivedOn) events.push([`${p.id} opinion received`, p.opinion.receivedOn]);
  }
  for (const v of data.variations) events.push([`${v.id} priced`, v.pricedOn], ...(v.decidedOn ? [[`${v.id} decided`, v.decidedOn]] : []));
  for (const c of data.claims) events.push([`${c.id} raised`, c.raisedOn]);
  for (const d of data.decisionRequests) events.push([`${d.id} raised`, d.raisedOn], [`${d.id} deadline`, d.deadline]);
  for (const o of data.orders) if (o.orderedOn) events.push([`${o.id} ordered`, o.orderedOn], [`${o.id} delivery`, addDays(o.orderedOn, 7 * o.leadWeeks)]);
  for (const cl of data.closures) events.push([`${cl.id} planned`, cl.plannedOn]);
  for (const [label, date] of events) assert.equal(isSundayOrHoliday(date), false, `${label} falls on ${date}, ${weekdayOf(date)}`);
  assert.ok(events.length > 150, "the check covers the dated events");
});

test("3d. dates follow each other in the right order", () => {
  const { dataDate, certificateDate } = data.meta;
  for (const b of data.buildings) {
    const p = b.programme;
    const g1 = gate(b.id, "G1");
    assert.ok(p.baselineStart < p.baselineFinish, `${b.id} baseline`);
    assert.ok(p.start < g1.date, `${b.id} start before end of works`);
    assert.equal(p.started, p.start <= dataDate, `${b.id} started flag agrees with the start date`);
    const dated = gatesOf(b.id).filter((g) => g.status !== "not applicable");
    for (let i = 1; i < dated.length; i++) assert.ok(dated[i - 1].date <= dated[i].date, `${b.id} ${dated[i - 1].code} before ${dated[i].code}`);
    assert.ok(b.firstSellable.committed > p.baselineFinish, `${b.id} committed after baseline finish`);
    assert.ok(b.firstSellable.forecast > g1.date, `${b.id} forecast after end of works`);
    assert.ok(b.firstSellable.forecast >= gate(b.id, "G7").date, `${b.id} hand-over before first guest`);
    for (const r of [...gatesOf(b.id), ...data.commercialItems.filter((i) => i.buildingId === b.id)]) {
      if (r.status === "done") assert.ok(r.date && r.date <= dataDate, `${b.id}.${r.code} done in the past`);
      if (r.status === "not applicable") assert.equal(r.date, null, `${b.id}.${r.code} not applicable has no date`);
    }
    const certs = data.certificates.filter((c) => c.buildingId === b.id);
    for (let i = 1; i < certs.length; i++) assert.ok(certs[i - 1].date < certs[i].date, `${b.id} certificates in date order`);
    assert.equal(certs.at(-1).date, certificateDate, `${b.id} latest certificate`);
  }
  for (const v of data.variations) {
    assert.ok(v.pricedOn <= dataDate, `${v.id} priced in the past`);
    if (v.decidedOn) assert.ok(v.pricedOn <= v.decidedOn && v.decidedOn <= dataDate, `${v.id} decided after pricing`);
    assert.equal(v.status === "approved" || v.status === "rejected", Boolean(v.decidedOn), `${v.id} decision date agrees with status`);
  }
  for (const p of data.permits) {
    if (!p.clock.length) continue;
    assert.equal(p.clock[0].from, p.filedOn, `${p.id} clock starts on filing`);
    for (let i = 1; i < p.clock.length; i++) assert.equal(p.clock[i].from, p.clock[i - 1].to, `${p.id} clock periods are contiguous`);
    assert.equal(p.clock.at(-1).to === null, p.status === "open", `${p.id} only an open file has an open period`);
  }
  for (const cl of data.closures) {
    const b = data.buildings.find((x) => x.id === cl.buildingId);
    assert.ok(b.operatingToday, `${cl.id} closes a building that operates`);
    assert.equal(cl.from, b.programme.start, `${cl.id} starts with the works`);
    assert.equal(addDays(cl.to, 1), b.firstSellable.forecast, `${cl.id} ends the night before the reopening`);
    assert.ok(cl.plannedOn <= dataDate);
    for (const r of cl.reservations) assert.ok(r.arrival < r.departure && r.bookedOn <= dataDate, `${r.id} dates`);
  }
  for (const d of data.decisionRequests) assert.ok(d.raisedOn <= dataDate && d.raisedOn < d.deadline, `${d.id} dates`);
  for (const w of data.revenueAssumptions.windows) assert.ok(w.from < w.to, `${w.id}`);
  for (const p of data.permits.filter((x) => x.filedOn)) assert.ok(p.filedOn <= dataDate, `${p.id} filed in the past`);
});

test("3e. every forecast first sellable date respects the gate rule (A-09)", () => {
  // Hand-over (G7) plus 21 days, no buffer for back of house, and not before a dated filing at the SUAP (C8).
  for (const b of data.buildings) {
    let earliest = addDays(gate(b.id, "G7").date, b.type === "back of house" ? 0 : 21);
    const c8 = item(b.id, "C8");
    if (c8 && c8.date && c8.date > earliest) earliest = c8.date;
    assert.ok(b.firstSellable.forecast >= earliest, `${b.id}: forecast ${b.firstSellable.forecast} is earlier than the rule allows (${earliest})`);
  }
});

test("4. budget arithmetic", () => {
  const sum = (f) => data.buildings.reduce((s, b) => s + f(b), 0);
  const bac = sum((b) => b.budgetAtCompletionK);
  const contingency = sum((b) => b.contingencyK);
  const m2 = sum((b) => b.grossM2);
  assert.equal(bac, 12745, "BAC of dossier 9.2");
  assert.equal(contingency, 1660, "contingency of dossier 9.2");
  assert.equal(bac + contingency, 14405, "budget of dossier 9.2");
  assert.equal(sum((b) => b.keys), 25);
  assert.equal(m2, 3130);
  assert.equal(Math.round(((bac + contingency) / m2) * 10) / 10, 4.6, "about EUR 4,600 per m2 on average (A-02)");
  for (const b of data.buildings) {
    const budget = b.budgetAtCompletionK + b.contingencyK;
    const share = b.contingencyK / b.budgetAtCompletionK;
    assert.ok(share >= 0.1 && share <= 0.15, `${b.id} contingency ${share} outside 10 to 15% (A-04)`);
    const perM2 = Math.round((budget / b.grossM2) * 10) / 10;
    assert.ok(perM2 >= 3.4 && perM2 <= 5.5, `${b.id} ${perM2} k per m2 outside the stated range (A-02)`);
    if (b.worksContract.amountK !== null) {
      const w = b.worksContract.amountK / b.budgetAtCompletionK;
      assert.ok(w >= 0.65 && w <= 0.75, `${b.id} works contract ${w} of BAC (A-03)`);
    }
    const certs = data.certificates.filter((c) => c.buildingId === b.id);
    assert.equal(certs.length, b.programme.started ? 6 : 1, `${b.id}: six monthly certificates on site, one statement otherwise`);
    for (const c of certs) {
      assert.ok(c.progressPct >= 0 && c.progressPct <= 100 && c.plannedPct >= 0 && c.plannedPct <= 100, `${c.id} percentages`);
      assert.ok(c.certifiedCostK <= budget, `${c.id} within budget`);
      assert.equal(c.kind, b.programme.started ? "SAL" : "pre-construction statement", `${c.id} kind`);
    }
    for (let i = 1; i < certs.length; i++) {
      assert.ok(certs[i].progressPct >= certs[i - 1].progressPct, `${certs[i].id} cumulative progress`);
      assert.ok(certs[i].certifiedCostK >= certs[i - 1].certifiedCostK, `${certs[i].id} cumulative cost`);
      assert.ok(certs[i].plannedPct >= certs[i - 1].plannedPct, `${certs[i].id} cumulative plan`);
    }
    const approved = data.variations.filter((v) => v.buildingId === b.id && v.status === "approved").reduce((s, v) => s + v.amountK, 0);
    assert.ok(approved <= b.contingencyK, `${b.id} approved variations fit the contingency`);
  }
  const approvedAll = data.variations.filter((v) => v.status === "approved").reduce((s, v) => s + v.amountK, 0);
  const pendingAll = data.variations.filter((v) => v.status === "priced").reduce((s, v) => s + v.amountK, 0);
  assert.equal(approvedAll, 462, "approved variations of dossier 9.5");
  assert.equal(pendingAll, 227, "pending variations of dossier 9.5");
  assert.equal(data.claims.reduce((s, c) => s + c.amountK, 0), 240, "claims of dossier 9.5");
  for (const w of data.revenueAssumptions.windows) assert.ok(w.occupancy > 0 && w.occupancy < 1, `${w.id} occupancy`);
});

test("5. nothing derivable is stored", () => {
  const banned = [/spi/i, /cpi/i, /earned/i, /plannedvalue/i, /^ev$/i, /^pv$/i, /^ac$/i, /^eac/i, /estimate/i, /slip/i, /readiness/i, /total/i, /^sum/i, /count/i,
    /sellablekeys/i, /atrisk/i, /burn/i, /variance/i, /costofwaiting/i, /daysto/i, /elapsed/i, /ratio/i, /share$/i, /left$/i, /^free/i, /delivery/i, /nights/i];
  walk(data, (k, v, path) => {
    for (const re of banned) assert.ok(!re.test(k), `derived-looking field ${path}`);
  });
  for (const b of data.buildings) assert.ok(!("forecastFinish" in b.programme), `${b.id}: the forecast end of works lives on gate G1 only`);
});

test("6a. wording: banned words absent, people as roles only, labels in English", () => {
  const banned = [/\bsuites?\b/i, /\bstars?\b/i, /five-star/i, /luxur/i];
  walk(data, (k, v, path) => {
    if (typeof v !== "string") return;
    for (const re of banned) assert.ok(!re.test(v), `banned word in ${path}: ${v}`);
  });
  const roles = new Set(data.meta.roles);
  for (const r of [...data.gates, ...data.commercialItems]) if (r.ownerRole !== null) assert.ok(roles.has(r.ownerRole), `${r.buildingId}.${r.code} owner ${r.ownerRole}`);
  for (const d of data.decisionRequests) for (const r of d.deciderRoles) assert.ok(roles.has(r), `${d.id} decider ${r}`);
  for (const b of data.buildings) assert.ok(b.contractor === null || /^Contractor [A-Z]$/.test(b.contractor), `${b.id} contractor as a role`);
  assert.equal(data.meta.town, "Montecalendro");
});

test("6b. Italian terms glossed; disclaimer and assumptions present", () => {
  const terms = data.glossary.map((g) => g.term).join(" | ");
  for (const t of ["SCIA", "CILA", "Permesso di costruire", "Autorizzazione paesaggistica", "Soprintendenza", "SUAP", "(DL)", "(CSE)", "SAL"]) {
    assert.ok(terms.includes(t), `glossary lacks ${t}`);
  }
  for (const g of data.glossary) assert.ok(g.gloss.length > 20, `${g.term} has an English gloss`);
  assert.match(data.meta.disclaimer, /invented/);
  assert.ok(data.meta.assumptions.length >= 10);
  for (const a of data.meta.assumptions) {
    assert.ok(a.id && a.topic && a.text && a.basis, `${a.id} complete`);
    assert.ok(["invented", "unverified assumption", "choice", "method", "convention", "legal marker"].includes(a.basis), `${a.id} basis ${a.basis}`);
  }
});

test("6c. statutory terms and legal markers only as dossier 3.8 gives them", () => {
  const terms = [
    [/^Autorizzazione paesaggistica, ordinary/, 105],
    [/^Autorizzazione paesaggistica, simplified/, 60],
    [/^Art\. 21 authorisation/, 120],
    [/^Permesso di costruire/, 90],
  ];
  for (const p of data.permits.filter((x) => x.statutoryDays !== null)) {
    const match = terms.find(([re]) => re.test(p.procedure));
    assert.ok(match, `${p.id}: no statutory term known for ${p.procedure}`);
    assert.equal(p.statutoryDays, match[1], `${p.id} statutory days`);
  }
  for (const p of data.permits) {
    if ("programmeAllowsDays" in p) assert.match(p.programmeAllowanceNote, /not a statutory term/, `${p.id}: a planning allowance is not law`);
  }
  const laws = ["D.Lgs. 42/2004", "D.P.R. 380/2001", "D.P.R. 31/2017", "L.R. Toscana 61/2024", "L.R. Toscana 65/2014", "D.Lgs. 81/2008", "D.L. 145/2023", "Codice civile"];
  const citations = [
    ...data.glossary.map((g) => g.basis).filter(Boolean),
    ...data.permits.map((p) => p.statutoryBasis),
    ...data.permits.filter((p) => p.opinion).map((p) => p.opinion.basis),
  ];
  for (const c of citations) {
    for (const part of c.split(";")) assert.ok(laws.some((l) => part.trim().startsWith(l)), `citation outside the dossier's sources: ${part}`);
  }
});

test("7. one money unit: thousands of euro in fields ending in K", () => {
  assert.equal(data.meta.money.unit, "kEUR");
  const moneyWords = /(cost|amount|budget|contingency|value|rate|spend|price)/i;
  walk(data, (k, v, path) => {
    if (k.endsWith("K")) assert.ok(v === null || (typeof v === "number" && Number.isFinite(v)), `${path} should be a number of kEUR`);
    if (typeof v === "number" && moneyWords.test(k)) assert.ok(k.endsWith("K"), `${path}: money field without the K suffix`);
    assert.ok(!/(Eur|EUR|Euro|Mio)$/.test(k), `${path}: another money unit in a field name`);
  });
});
