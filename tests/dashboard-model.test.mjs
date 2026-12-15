/**
 * Tests of the calculation model site/dashboard/js/model.js, run on the dataset.
 *
 * What this file proves:
 *  1. Hand-calculated figures for three buildings (oven house MC-02, palace MC-08, rectory MC-07),
 *     with the arithmetic in comments.
 *  2. Portfolio roll-ups from unrounded values (SPI 0.90, where dossier 9.3 printed 0.91), sellable
 *     keys (with the keys that need the late reception), revenue at risk and permit clocks.
 *  3. Every threshold just below, at and just above its boundary.
 *  4. Each planted problem, the two signals and the opportunity appear with the right numbers and
 *     disappear when the data is changed.
 *  5. Determinism: buildView twice deep-equal, the input untouched; no clock, no randomness, no DOM,
 *     no import and no building id or name in the source.
 *  6. Decisions: sorted by cost of waiting (hand-calculated), five at most, with the alerts of their
 *     building; alerts without a decision request listed apart.
 *  7. The brief of the week holds no number the model did not compute.
 *  8. Guards and format: missing records and zero divisors give null, never NaN; every figure has a
 *     definition and sources; format rounds as specified and nothing else does.
 *  9. Gaps found by mutation testing: only variations charged to contingency use it, a decided permit
 *     stops its clock, the SUAP filing can bind the first sellable date, the on-sale trigger reads two
 *     certificates, revenue across two windows and part weeks, site time only for a variation that
 *     moves the date, the late-reception dependency, an unknown estimate, alert sources, holidays.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as M from "../site/dashboard/js/model.js";

const { buildView, classify, format, THRESHOLDS: T } = M;
const source = readFileSync(new URL("../site/dashboard/js/model.js", import.meta.url), "utf8");
const data = JSON.parse(readFileSync(new URL("../site/dashboard/data/portfolio.json", import.meta.url), "utf8"));
const fresh = () => structuredClone(data);
const view = buildView(data);

const B = (v, id) => v.buildings.find((b) => b.id === id);
const alerts = (v, rule, id) => v.alerts.filter((a) => a.rule === rule && (!id || a.buildingId === id));
const gate = (d, id, code) => d.gates.find((g) => g.buildingId === id && g.code === code);
const building = (d, id) => d.buildings.find((b) => b.id === id);
const latestCert = (d, id) => d.certificates.filter((c) => c.buildingId === id).at(-1);
const get = (obj, path) => path.split(".").reduce((o, k) => (o == null ? undefined : o[k]), obj);
const close = (actual, expected, eps = 1e-6) => assert.ok(Math.abs(actual - expected) < eps, `expected ${expected}, got ${actual}`);

// ------------------------------------------------------------------------------------------------
test("1a. oven house MC-02 by hand", () => {
  const f = B(view, "MC-02").figures;
  // Latest certificate SAL-MC-02-09 (30 Nov 2026): progress 92%, planned 94%, certified 418. BAC 450, contingency 45.
  close(f.earnedValue.value, 414); // 450 x 0.92
  close(f.plannedValue.value, 423); // 450 x 0.94
  close(f.spi.value, 414 / 423); // 0.979
  close(f.cpi.value, 414 / 418); // 0.990
  close(f.eac.value, (450 * 418) / 414); // 450 / CPI = 454.3
  close(f.eacVsBudget.value, (450 * 418) / 414 - 495); // -40.7: inside its budget of 495
  close(f.contingencyLeft.value, 33); // 45 - 12 (V-09)
  close(f.contingencyLeftShare.value, 33 / 45); // 73%
  close(f.burnRatio.value, 12 / 45 / 0.92); // 0.29
  close(f.variationsShare.value, 12 / 320); // 3.75% of the works contract
  close(f.oneSixthHeadroom.value, 320 / 6 - 12); // 41.3
  assert.equal(f.finishSlip.value, 4); // G1 22 Dec 2026 - baseline 18 Dec 2026
  assert.equal(f.firstSellableSlip.value, 0);
  assert.equal(f.finishToFirstSellable.value, 94); // 22 Dec 2026 to 26 Mar 2027: 9 + 31 + 28 + 26
  assert.equal(f.earliestFirstSellable.value, "2027-02-05"); // later of G7 15 Jan + 21 days and C8 1 Feb
  assert.equal(f.daysEarlierPossible.value, 49); // 5 Feb to 26 Mar 2027
  close(f.constructionReadiness.value, 0.92); // gates still open: certified progress
  close(f.commercialReadiness.value, 0.7); // 7 of 10 items done
  close(f.costPerM2.value, 4.5); // 495 / 110
  close(f.costPerKey.value, 247.5); // 495 / 2
  assert.equal(B(view, "MC-02").trend.points.length, 6);
  close(B(view, "MC-02").trend.points[4].spi, 83 / 84); // October certificate
});

test("1b. palace MC-08 by hand", () => {
  const f = B(view, "MC-08").figures;
  // Latest certificate: progress 38%, planned 39%, certified 2,178. BAC 4,700, contingency 700, contract 3,300.
  close(f.earnedValue.value, 1786); // 4,700 x 0.38
  close(f.plannedValue.value, 1833); // 4,700 x 0.39
  close(f.spi.value, 1786 / 1833); // 0.974: the schedule looks healthy
  close(f.cpi.value, 1786 / 2178); // 0.820
  close(f.eac.value, (4700 * 2178) / 1786); // 5,731.6
  close(f.eacVsBudget.value, (4700 * 2178) / 1786 - 5400); // +331.6 over the budget of 5,400
  assert.equal(f.contingencyUsed.value, 310); // V-01 140 + V-03 95 + V-05 75
  assert.equal(f.contingencyLeft.value, 390); // 700 - 310
  close(f.contingencyLeftShare.value, 390 / 700); // 56% "left"
  assert.equal(f.contingencyPending.value, 190); // V-07
  assert.equal(f.contingencyClaims.value, 240); // R-01 150 + R-02 90
  assert.equal(f.contingencyFree.value, -40); // 390 - 190 - 240
  close(f.burnRatio.value, 310 / 700 / 0.38); // 1.165
  close(f.variationsShare.value, 500 / 3300); // 15.2%
  close(f.oneSixthHeadroom.value, 50); // 3,300 / 6 - 500
  assert.equal(f.finishSlip.value, 14); // 14 Dec 2027 - 30 Nov 2027
  assert.equal(f.firstSellableSlip.value, 0);
});

test("1c. rectory MC-07 by hand", () => {
  const f = B(view, "MC-07").figures;
  // Latest certificate: progress 65%, planned 76%, certified 690. BAC 1,030, contingency 150, contract 720.
  close(f.earnedValue.value, 669.5); // 1,030 x 0.65
  close(f.plannedValue.value, 782.8); // 1,030 x 0.76
  close(f.spi.value, 669.5 / 782.8); // 0.855
  close(f.cpi.value, 669.5 / 690); // 0.970
  assert.equal(f.finishSlip.value, 49); // 16 Apr 2027 - 26 Feb 2027
  assert.equal(f.firstSellableSlip.value, 56); // 21 May 2027 - 26 Mar 2027
  assert.equal(f.bufferToCommitted.value, -21); // works end 21 days after the committed date
  close(f.budgetShare.value, 1180 / 14405); // 8.2% of the programme budget
  close(f.variationsShare.value, 68 / 720); // 9.4%: just below the 10% band
  assert.equal(f.contingencyFree.value, 82); // 150 - 46 - 22
});

// ------------------------------------------------------------------------------------------------
test("2a. portfolio roll-ups come from unrounded values", () => {
  const p = view.portfolio;
  // EV = 414 + 645 + 669.5 + 1,786 + 802.3 + 81.6 + 78 + 12 + 499.8 + 418 = 5,406.2
  close(p.earnedValue.value, 5406.2);
  // PV = 423 + 645 + 782.8 + 1,833 + 824.9 + 408 + 78 + 12 + 571.2 + 412.5 = 5,990.4
  close(p.plannedValue.value, 5990.4);
  assert.equal(p.actualCost.value, 5859);
  close(p.spi.value, 5406.2 / 5990.4); // 0.9025: amber, not red
  close(p.cpi.value, 5406.2 / 5859); // 0.9227
  assert.equal(format.ratio(p.spi.value), "0.90");
  assert.equal(classify.spi(p.spi.value), "amber");
  assert.equal(p.budget.value, 14405);
  close(p.eac.value, 13904.544, 0.001); // sum of the ten estimates at completion
  close(p.eacVsBudget.value, 13904.544 - 14405, 0.001); // about 500 inside the budget
  assert.equal(p.contingencyLeft.value, 1198); // 1,660 - 462
  close(p.contingencyLeftShare.value, 1198 / 1660); // 72%
  assert.equal(p.contingencyFree.value, 731); // 1,198 - 227 pending - 240 claims
  close(p.burnRatio.value, 462 / 1660 / (5406.2 / 12745)); // 0.66
  // The rounded EV column of dossier 9.3 gives 0.90 too, not the 0.91 printed there.
  const ev93 = [436, 645, 700, 1786, 836, 82, 78, 12, 530, 440].reduce((a, b) => a + b, 0);
  assert.equal(format.ratio(ev93 / 6130), "0.90");
  // The roll-up is not an average of building SPIs.
  const average = view.buildings.reduce((s, b) => s + b.figures.spi.value, 0) / view.buildings.length;
  assert.notEqual(format.ratio(average), format.ratio(p.spi.value));
});

test("2b. header, sellable keys, revenue at risk and permit clocks", () => {
  assert.equal(view.header.daysToOpening.value, 102);
  assert.equal(view.header.sellableAtOpening.committed.value, 9); // 2 + 3 + 2 + 2
  // The rectory's 2 keys slip to 21 May; the priest's house's 2 to 14 Apr (hand-over 24 Mar + 21 days).
  assert.equal(view.header.sellableAtOpening.forecast.value, 5);
  // All 5 are in houses whose reception moves into the rectory at the opening: oven house 2 + loggia house 3.
  assert.equal(view.header.sellableAtOpening.needLateReception.value, 5);
  assert.equal(view.header.sellableAtOpening.receptionReady.value, "2027-05-21");
  assert.deepEqual(view.sellableKeys.steps.map((s) => [s.date, s.committed, s.forecast]), [
    ["2026-12-20", 3, 0], ["2027-01-30", 3, 3], ["2027-03-26", 9, 5], ["2027-04-14", 9, 7], ["2027-05-21", 9, 9],
    ["2027-06-01", 10, 9], ["2028-03-31", 10, 10], ["2028-04-07", 24, 24], ["2029-03-30", 25, 25],
  ]);
  const r = Object.fromEntries(view.revenueAtRisk.rows.map((x) => [x.buildingId, x]));
  close(r["MC-05"].value.value, 17 * 3 * 0.7 * 0.62); // 22.1: 17 Christmas nights
  close(r["MC-07"].value.value, 56 * 2 * 0.6 * 0.78); // 52.4
  close(r["MC-11"].value.value, 5 * 6 * 38 * 0.085); // 96.9: five weeks of service
  close(r["MC-12"].value.value, 153 * 1 * 0.6 * 2.4); // 220.3: 1 Jun to 31 Oct 2027
  close(r["MC-14"].value.value, 19 * 2 * 0.6 * 0.62); // 14.1: 26 Mar to 13 Apr 2027
  assert.equal(r["MC-15"].value.value, null); // spa revenue is not modelled
  close(view.revenueAtRisk.total.value, 22.134 + 52.416 + 96.9 + 220.32 + 14.136); // 405.9
  const p = Object.fromEntries(view.permits.map((x) => [x.id, x]));
  assert.equal(p["P-03"].figures.elapsed.value, 35);
  assert.equal(p["P-03"].figures.statutoryEnd.value, "2027-03-09");
  assert.equal(p["P-03"].level, null);
  assert.equal(p["P-04"].figures.statutoryEnd.value, "2027-01-01");
  assert.equal(p["P-02"].figures.elapsed.value, null); // not filed: no clock
});

// ------------------------------------------------------------------------------------------------
test("3. every threshold just below, at and just above its boundary", () => {
  const cases = [
    // [classifier, inputs below, at, above, expected below, at, above]
    [classify.spi, [0.9499], [0.95], [0.9501], "amber", null, null],
    [classify.spi, [0.8999], [0.9], [0.9001], "red", "amber", "amber"],
    [classify.cpi, [0.9499], [0.95], [0.9501], "amber", null, null],
    [classify.cpi, [0.8999], [0.9], [0.9001], "red", "amber", "amber"],
    [classify.openingBuffer, [20], [21], [22], "amber", null, null],
    [classify.openingBuffer, [-1], [0], [1], "red", "red", "amber"],
    [classify.permitRatio, [0.99], [1], [1.01], null, null, "amber"],
    [classify.permitRatio, [1.49], [1.5], [1.51], "amber", "amber", "red"],
    [classify.opinionWait, [59], [60], [61], null, null, "amber"],
    [classify.variationWait, [13], [14], [15], null, null, "amber"],
    [classify.variationShare, [0.0999], [0.1], [0.1001], null, null, "amber"],
    [classify.variationShare, [0.1499], [0.15], [0.1501], "amber", "amber", "red"],
    [classify.burnRatio, [0.99], [1], [1.01], null, null, "amber"],
    [classify.burnRatio, [1.29], [1.3], [1.31], "amber", "amber", "red"],
    [classify.freeContingency, [-0.01], [0], [0.01], "red", null, null],
    [classify.habitability, [9], [10], [11], null, "amber", "amber"],
    [classify.habitability, [14], [15], [16], "amber", "amber", "red"],
    [classify.suapFiling, [9], [10], [11], null, "amber", "amber"],
    [classify.suapFiling, [14], [15], [16], "amber", "amber", "red"],
    [classify.finishedNotSellable, [1, 0.59, 15], [1, 0.6, 15], [1, 0.61, 15], "red", null, null],
    [classify.finishedNotSellable, [1, 0.1, 13], [1, 0.1, 14], [1, 0.1, 15], null, null, "red"],
    [classify.readinessGap, [0.79, 0.5], [0.8, 0.5], [0.81, 0.5], null, "amber", "amber"],
    [classify.readinessGap, [0.9, 0.66], [0.9, 0.65], [0.9, 0.64], null, null, "amber"],
    [classify.radius, [199], [200], [201], null, null, "red"],
    [classify.finishSlip, [13], [14], [15], null, null, "amber"],
    [classify.finishSlip, [29], [30], [31], "amber", "amber", "red"],
    [classify.sellableSlip, [1, 119], [1, 120], [1, 121], "amber", "amber", null],
    [classify.delivery, ["2027-03-11", "2027-03-12", "2027-03-26"], ["2027-03-12", "2027-03-12", "2027-03-26"], ["2027-03-13", "2027-03-12", "2027-03-26"], null, null, "amber"],
    [classify.delivery, ["2027-03-25", "2027-03-12", "2027-03-26"], ["2027-03-26", "2027-03-12", "2027-03-26"], ["2027-03-27", "2027-03-12", "2027-03-26"], "amber", "amber", "red"],
  ];
  for (const [fn, below, at, above, eb, ea, eu] of cases) {
    assert.equal(fn(...below), eb, `${JSON.stringify(below)}`);
    assert.equal(fn(...at), ea, `${JSON.stringify(at)}`);
    assert.equal(fn(...above), eu, `${JSON.stringify(above)}`);
  }
  assert.equal(classify.spi(null), null);
  assert.equal(classify.readinessGap(1, 0.1), null, "a handed-over building is left to the finished-not-sellable rule");
});

test("3b. thresholds that act through the data: opportunity, on-sale SPI, horizon, buffer", () => {
  const withHandOver = (date) => { const d = fresh(); gate(d, "MC-02", "G7").date = date; return buildView(d).opportunities.length; };
  assert.equal(withHandOver("2027-02-06"), 0); // earliest 27 Feb: 27 days before 26 Mar
  assert.equal(withHandOver("2027-02-05"), 1); // 28 days: at the threshold
  assert.equal(withHandOver("2027-02-04"), 1); // 29 days
  const withProgress = (pct) => { const d = fresh(); Object.assign(latestCert(d, "MC-02"), { plannedPct: 100, progressPct: pct }); return buildView(d).opportunities.length; };
  assert.equal(withProgress(94), 0); // SPI 0.94 at the last certificate
  assert.equal(withProgress(95), 1); // 0.95: at the on-sale threshold
  assert.equal(withProgress(96), 1);
  const inMatrix = (days) => { const d = fresh(); const fs = building(d, "MC-13").firstSellable; fs.committed = fs.forecast = M.addDays(d.meta.dataDate, days); return buildView(d).readinessMatrix.some((r) => r.buildingId === "MC-13"); };
  assert.equal(inMatrix(119), true);
  assert.equal(inMatrix(T.READINESS_HORIZON_DAYS), true);
  assert.equal(inMatrix(121), false);
  assert.equal(B(view, "MC-07").figures.earliestFirstSellable.value, M.addDays(gate(data, "MC-07", "G7").date, T.HANDOVER_BUFFER_DAYS));
});

// ------------------------------------------------------------------------------------------------
test("4.1 planted: finished but not sellable (loggia house MC-05)", () => {
  const [a] = alerts(view, "finished-not-sellable", "MC-05");
  assert.equal(a.level, "red");
  assert.equal(a.numbers.handOver, "2026-11-27");
  assert.equal(a.numbers.daysSinceHandOver, 17);
  close(a.numbers.commercialReadiness, 0.1);
  assert.equal(a.numbers.itemsWithoutOwner, 9);
  assert.equal(B(view, "MC-05").figures.constructionReadiness.value, 1);
  assert.equal(B(view, "MC-05").figures.firstSellableSlip.value, 41);
  assert.equal(alerts(view, "finished-not-sellable").length, 1, "comes from the rule, not from the id");
  const d = fresh();
  for (const i of d.commercialItems.filter((x) => x.buildingId === "MC-05")) Object.assign(i, { status: "done", date: "2026-12-11", ownerRole: "Digital specialist" });
  assert.equal(alerts(buildView(d), "finished-not-sellable").length, 0);
  const d2 = fresh();
  gate(d2, "MC-05", "G7").date = "2026-12-01"; // handed over 13 days ago
  assert.equal(alerts(buildView(d2), "finished-not-sellable").length, 0);
});

test("4.2 planted: healthy schedule, sick budget (palace MC-08)", () => {
  assert.equal(alerts(view, "schedule-index", "MC-08").length, 0, "SPI 0.97 raises nothing");
  const cost = alerts(view, "cost-index", "MC-08")[0];
  assert.equal(cost.level, "red");
  close(cost.numbers.cpi, 1786 / 2178);
  close(alerts(view, "cost-overrun", "MC-08")[0].numbers.over, (4700 * 2178) / 1786 - 5400);
  const short = alerts(view, "contingency-short", "MC-08")[0];
  assert.equal(short.level, "red");
  assert.deepEqual([short.numbers.left, short.numbers.pending, short.numbers.claims, short.numbers.free], [390, 190, 240, -40]);
  assert.equal(format.pct(short.numbers.leftShare), "56%");
  const share = alerts(view, "variations-share", "MC-08")[0];
  assert.equal(share.level, "red");
  close(share.numbers.share, 500 / 3300);
  close(share.numbers.oneSixthHeadroom, 50);
  assert.equal(alerts(view, "contingency-burn", "MC-08")[0].level, "amber");
  assert.equal(alerts(view, "variation-waiting", "MC-08")[0].numbers.waited, 21);
  assert.equal(format.pct(view.portfolio.contingencyLeftShare.value), "72%", "the portfolio average hides it");
  // Reject V-07 and settle both claims: the cushion is real again and the variations fall below 10%.
  const d = fresh();
  Object.assign(d.variations.find((v) => v.id === "V-07"), { status: "rejected", decidedOn: "2026-12-11" });
  for (const c of d.claims) c.status = "settled";
  const v = buildView(d);
  for (const rule of ["contingency-short", "variations-share", "variation-waiting"]) assert.equal(alerts(v, rule, "MC-08").length, 0, rule);
  // Certified cost in line with progress: the cost alerts go.
  const d2 = fresh();
  latestCert(d2, "MC-08").certifiedCostK = 1800;
  const v2 = buildView(d2);
  assert.equal(alerts(v2, "cost-index", "MC-08").length + alerts(v2, "cost-overrun", "MC-08").length, 0);
});

test("4.3 planted: a permit at twice its clock (villa MC-12, P-01)", () => {
  const a = alerts(view, "permit-overdue", "MC-12")[0];
  assert.equal(a.level, "red");
  assert.deepEqual([a.numbers.elapsed, a.numbers.statutoryDays, a.numbers.withAuthority, a.numbers.withUs, a.numbers.ratio], [210, 105, 115, 95, 2]);
  assert.equal(alerts(view, "opinion-overdue", "MC-12")[0].numbers.days, 63); // received 12 Oct 2026
  assert.equal(alerts(view, "opening-at-risk", "MC-12")[0].numbers.bufferDays, -171);
  assert.equal(B(view, "MC-12").figures.firstSellableSlip.value, 304); // 1 Jun 2027 to 31 Mar 2028
  const r = view.revenueAtRisk.rows.find((x) => x.buildingId === "MC-12");
  assert.equal(r.nights.value, 153);
  close(r.value.value, 220.32);
  const refile = (date) => {
    const d = fresh();
    const p = d.permits.find((x) => x.id === "P-01");
    Object.assign(p, { filedOn: date, clock: [{ holder: "authority", from: date, to: null }] });
    return alerts(buildView(d), "permit-overdue", "MC-12").length;
  };
  assert.equal(refile("2026-09-01"), 0); // 104 days of 105
  assert.equal(refile("2026-08-31"), 0); // 105 of 105
  assert.equal(refile("2026-08-28"), 1); // 108 of 105
});

test("4.4 planted: a small building on the critical path (rectory MC-07)", () => {
  assert.equal(alerts(view, "schedule-index", "MC-07")[0].level, "red");
  assert.equal(alerts(view, "opening-at-risk", "MC-07")[0].numbers.bufferDays, -21);
  const r = alerts(view, "reception-late", "MC-07")[0];
  assert.equal(r.level, "red");
  assert.equal(r.numbers.keysServed, 9); // its own 2 + 2 + 3 + 2 in the three houses
  assert.equal(r.numbers.daysLate, 56);
  assert.equal(format.pct(B(view, "MC-07").figures.budgetShare.value), "8%");
  assert.equal(view.decisions.items[0].buildingId, "MC-07", "criticality, not money, puts it first");
  const d = fresh();
  gate(d, "MC-07", "G1").date = "2027-02-26";
  building(d, "MC-07").firstSellable.forecast = "2027-03-26";
  const v = buildView(d);
  assert.equal(alerts(v, "reception-late").length + alerts(v, "opening-at-risk", "MC-07").length, 0);
});

test("4.5 signals: long-lead kitchen, booked nights in a closure; opportunity: early sale", () => {
  const k = alerts(view, "long-lead", "MC-11")[0];
  assert.equal(k.level, "red");
  assert.deepEqual([k.numbers.delivery, k.numbers.endOfWorks, k.numbers.committedFirstSellable], ["2027-03-30", "2027-03-12", "2027-03-26"]);
  const lead = (weeks) => { const d = fresh(); d.orders.find((o) => o.id === "O-01").leadWeeks = weeks; return alerts(buildView(d), "long-lead", "MC-11").map((a) => a.level); };
  assert.deepEqual(lead(16), ["amber"]); // 16 Mar: after the end of works, before the committed date
  assert.deepEqual(lead(14), []); // 2 Mar: before the end of works

  const c = alerts(view, "booked-in-closure", "MC-14")[0];
  assert.deepEqual([c.level, c.numbers.count, c.numbers.roomNights], ["red", 3, 11]);
  assert.equal(alerts(view, "opening-at-risk", "MC-14")[0].numbers.bufferDays, 7);
  // 7 days are not enough under the 21-day rule: the forecast first sellable date is 14 Apr, 19 days late.
  assert.equal(B(view, "MC-14").figures.earliestFirstSellable.value, "2027-04-14");
  assert.equal(B(view, "MC-14").figures.firstSellableSlip.value, 19);
  const d = fresh();
  d.closures[0].reservations = [];
  assert.equal(alerts(buildView(d), "booked-in-closure").length, 0);

  assert.equal(view.opportunities.length, 1);
  const o = view.opportunities[0];
  assert.equal(o.buildingId, "MC-02");
  assert.deepEqual([o.numbers.earliestFirstSellable, o.numbers.daysEarlier], ["2027-02-05", 49]);
  assert.deepEqual(o.numbers.displacedReservations.map((r) => r.reservation), ["RES-02", "RES-03"]); // 8 nights after 5 Feb
  const d2 = fresh();
  gate(d2, "MC-02", "G7").date = "2027-03-01";
  assert.equal(buildView(d2).opportunities.length, 0);
});

test("4.6 alert list: 14 red, 6 amber, every alert well formed", () => {
  assert.equal(view.alertSummary.red.value, 14);
  assert.equal(view.alertSummary.amber.value, 6);
  const rules = new Set(M.RULES.map((r) => r.id));
  const ids = new Set();
  for (const a of view.alerts) {
    assert.ok(rules.has(a.rule), a.rule);
    assert.ok(["red", "amber"].includes(a.level));
    assert.ok(data.buildings.some((b) => b.id === a.buildingId));
    assert.ok(a.sentence.endsWith(".") && !a.sentence.includes("n/a") && !a.sentence.includes("NaN"), a.sentence);
    assert.ok(a.sources.length > 0 && typeof a.numbers === "object");
    assert.ok(!ids.has(a.id), `duplicate alert ${a.id}`);
    ids.add(a.id);
  }
  const levels = view.alerts.map((a) => a.level);
  assert.deepEqual(levels, [...levels].sort((x, y) => (x === y ? 0 : x === "red" ? -1 : 1)), "red first");
});

// ------------------------------------------------------------------------------------------------
test("5. determinism and a clean source", () => {
  assert.deepEqual(buildView(data), buildView(fresh()));
  const copy = fresh();
  buildView(copy);
  assert.deepEqual(copy, data, "the input is not modified");
  assert.doesNotMatch(source, /Date\.now/);
  assert.doesNotMatch(source, /new Date\(\s*\)/);
  assert.doesNotMatch(source, /Math\.random/);
  assert.doesNotMatch(source, /^\s*import\s/m);
  assert.doesNotMatch(source, /\bdocument\.|\blocalStorage\b|\bfetch\(/);
  for (const b of data.buildings) for (const word of [b.id, b.name, b.nameEn]) assert.ok(!source.includes(word), `${word} appears in model.js`);
  assert.ok(!source.includes(data.meta.town));
  assert.ok(Object.isFrozen(T) && Object.isFrozen(format) && Object.isFrozen(classify));
});

// ------------------------------------------------------------------------------------------------
test("6. decisions: sorted by cost of waiting, five at most, alerts without a request apart", () => {
  const d = view.decisions;
  assert.deepEqual(d.items.map((i) => i.id), ["D-03", "D-02", "D-04", "D-01", "D-05"]);
  const cost = d.items.map((i) => i.costOfWaiting.value);
  for (let i = 1; i < cost.length; i++) assert.ok(cost[i - 1] >= cost[i], "sorted by cost of waiting");
  // rectory: own 2 keys + the 5 keys forecast sellable by the opening that need its reception (oven house 2,
  // loggia house 3; the priest's house is not sellable before 14 Apr) = 6.552 + 13.02 = 19.572
  close(cost[0], 2 * 7 * 0.6 * 0.78 + 5 * 7 * 0.6 * 0.62);
  close(cost[1], 11); // palace: due in 2028, outside the sales windows; V-07 holds work on site: one week of time-related cost
  close(cost[2], 1 * 7 * 0.6 * 2.4); // villa: 10.08
  close(cost[3], 3 * 7 * 0.7 * 0.62); // loggia house, committed inside the Christmas window: 9.114
  close(cost[4], 2 * 7 * 0.6 * 0.62); // priest's house: 5.208
  for (const item of d.items) {
    assert.ok(item.alerts.length > 0);
    for (const id of item.alerts) assert.equal(view.alerts.find((a) => a.id === id).buildingId, item.buildingId);
  }
  assert.deepEqual(d.alertsWithoutDecision.map((a) => a.id).sort(), ["long-lead:MC-11:O-01", "opening-at-risk:MC-11", "opening-at-risk:MC-15", "schedule-index:MC-15"]);
  const six = fresh();
  six.decisionRequests.push({ ...structuredClone(six.decisionRequests[0]), id: "D-06", buildingId: "MC-15" });
  const dv = buildView(six).decisions;
  assert.equal(dv.items.length, T.MAX_DECISIONS);
  assert.equal(dv.waiting.value, 6);
  assert.deepEqual(dv.notShown, ["D-06"]);
});

// ------------------------------------------------------------------------------------------------
test("7. the brief of the week contains no number the model did not compute", () => {
  const brief = view.brief;
  assert.ok(brief.sentences.length >= 4 && brief.sentences.length <= 5);
  assert.match(brief.note, /computed figures only/);
  for (const f of brief.facts) {
    assert.match(f.path, /\.value$|\.date$|\.deadline$/, `${f.path} is a figure or a date`);
    assert.equal(f.text, format[f.format](get(view, f.path)), f.path);
  }
  const allowed = new Set(brief.facts.flatMap((f) => f.text.match(/-?\d+(?:\.\d+)?/g) || []));
  for (const s of brief.sentences) {
    for (const n of s.match(/-?\d+(?:\.\d+)?/g) || []) assert.ok(allowed.has(n), `"${n}" in "${s}" was not computed`);
  }
  assert.match(brief.sentences[0], /102 days away.*5 of the 9 keys.*5 of them need a reception .* 21 May 2027\./);
  assert.match(brief.sentences[1], /SPI is 0\.90 and CPI is 0\.92/);
});

// ------------------------------------------------------------------------------------------------
test("8a. guards: missing records and zero divisors give null, never NaN", () => {
  const d = fresh();
  d.certificates = d.certificates.filter((c) => c.buildingId !== "MC-16"); // no certificate at all
  building(d, "MC-15").contingencyK = 0; // zero contingency
  delete d.revenueAssumptions; // missing collections
  delete d.closures;
  const v = buildView(d);
  const f16 = B(v, "MC-16").figures;
  for (const k of ["progress", "earnedValue", "spi", "cpi", "burnRatio", "constructionReadiness"]) assert.equal(f16[k].value, null, k);
  assert.equal(f16.eac.value, 550, "no cost certified: the estimate falls back to the budget at completion");
  assert.equal(B(v, "MC-15").figures.contingencyLeftShare.value, null);
  assert.equal(B(v, "MC-15").figures.burnRatio.value, null);
  assert.equal(B(v, "MC-13").figures.variationsShare.value, null, "no works contract yet");
  assert.equal(B(v, "MC-11").figures.costPerKey.value, null, "no keys");
  assert.equal(B(v, "MC-16").figures.commercialReadiness.value, null, "back of house");
  assert.equal(v.revenueAtRisk.total.value, 0);
  const walk = (node, path) => {
    if (typeof node === "number") assert.ok(Number.isFinite(node), `${path} is ${node}`);
    else if (node && typeof node === "object") for (const [k, x] of Object.entries(node)) walk(x, `${path}.${k}`);
  };
  walk(v, "view");
  walk(view, "view");
  assert.throws(() => buildView({}), TypeError);
  assert.equal(M.toDayNumber("2027-02-29"), null);
  assert.equal(M.daysBetween("2026-13-01", "2027-01-01"), null);
  assert.equal(M.computeBuildingFigures(data, "no such id"), null);
});

test("8b. every figure carries a definition and its sources", () => {
  let n = 0;
  const walk = (node, path) => {
    if (!node || typeof node !== "object") return;
    if ("definition" in node && "value" in node) {
      n += 1;
      assert.ok(typeof node.definition === "string" && node.definition.length > 10, `${path} definition`);
      assert.ok(Array.isArray(node.sources), `${path} sources`);
      if (node.value !== null) assert.ok(node.sources.length > 0, `${path} has a value but no source`);
    }
    for (const [k, x] of Object.entries(node)) walk(x, `${path}.${k}`);
  };
  walk(view, "view");
  assert.ok(n > 400, `${n} figures checked`);
});

test("8c. format rounds for display as specified, and only format rounds", () => {
  assert.equal(format.money(495), "EUR 495 k");
  assert.equal(format.money(1260), "EUR 1.26 M");
  assert.equal(format.money(9.114), "EUR 9.1 k");
  assert.equal(format.money(-40), "EUR -40 k");
  assert.equal(format.money(14405), "EUR 14.41 M");
  assert.equal(format.money(999.6), "EUR 1.00 M");
  assert.equal(format.ratio(0.855), "0.86");
  assert.equal(format.pct(500 / 3300), "15%");
  assert.equal(format.date("2027-03-26"), "26 Mar 2027");
  assert.equal(format.days(49), "+49 d");
  assert.equal(format.days(-21), "-21 d");
  assert.equal(format.days(0), "0 d");
  assert.equal(format.money(null), "n/a");
  assert.equal(format.date("2027-02-30"), "n/a");
  close(view.portfolio.spi.value, 5406.2 / 5990.4, 1e-12); // the view keeps the raw value
  const start = source.indexOf("// Format: the only place where numbers are rounded");
  const end = source.indexOf("// Date helpers");
  assert.ok(start > 0 && end > start, "the format section is marked");
  const outsideFormat = source.slice(0, start) + source.slice(end);
  assert.doesNotMatch(outsideFormat, /toFixed|Math\.round/, "rounding only inside the format section");
});

// ------------------------------------------------------------------------------------------------
test("9a. contingency counts only what is charged to it; a decided permit stops its clock", () => {
  const d = fresh();
  d.variations.find((v) => v.id === "V-01").chargedToContingency = false; // paid from elsewhere
  const f = B(buildView(d), "MC-08").figures;
  assert.equal(f.contingencyUsed.value, 170); // V-03 95 + V-05 75
  assert.equal(f.contingencyLeft.value, 530); // 700 - 170
  assert.equal(f.contingencyFree.value, 100); // 530 - 190 - 240
  assert.equal(f.variationsApproved.value, 310, "it still counts against the one-sixth line");
  const d2 = fresh();
  const p = d2.permits.find((x) => x.id === "P-04");
  Object.assign(p, { status: "granted", decidedOn: "2026-12-10" });
  p.clock[0].to = "2026-12-10";
  const c = buildView(d2).permits.find((x) => x.id === "P-04");
  assert.equal(c.figures.elapsed.value, 38); // 2 Nov to 10 Dec 2026, not to the data date
  assert.equal(c.figures.withAuthority.value, 38);
  assert.equal(c.level, null, "a decided file raises no overdue alert");
});

test("9b. first sellable rule: a later SUAP filing binds, an undated one leaves the date open", () => {
  const d = fresh();
  d.commercialItems.find((i) => i.buildingId === "MC-02" && i.code === "C8").date = "2027-02-19"; // after G7 15 Jan + 21 = 5 Feb
  const f = B(buildView(d), "MC-02").figures;
  assert.equal(f.earliestFirstSellable.value, "2027-02-19");
  assert.equal(f.daysEarlierPossible.value, 35); // 19 Feb to 26 Mar 2027
  assert.equal(B(view, "MC-05").figures.earliestFirstSellable.value, null, "the loggia house's filing has no date");
  assert.equal(B(view, "MC-16").figures.earliestFirstSellable.value, null, "back of house");
});

test("9c. the on-sale trigger needs both of the last two certificates at SPI 0.95 or better", () => {
  const d = fresh();
  Object.assign(d.certificates.filter((c) => c.buildingId === "MC-02").at(-2), { progressPct: 79, plannedPct: 84 }); // October: SPI 0.94
  assert.equal(buildView(d).opportunities.length, 0);
});

test("9d. revenue at risk across two sales windows and over part weeks", () => {
  const d = fresh();
  building(d, "MC-05").firstSellable.forecast = "2027-04-02"; // 17 Christmas nights at 70%, 7 season nights at 60%
  building(d, "MC-11").firstSellable.forecast = "2027-05-03"; // 38 days of service: 5 3/7 weeks
  const r = Object.fromEntries(buildView(d).revenueAtRisk.rows.map((x) => [x.buildingId, x]));
  assert.equal(r["MC-05"].nights.value, 24);
  close(r["MC-05"].value.value, 3 * 0.62 * (17 * 0.7 + 7 * 0.6)); // 29.9
  close(r["MC-11"].value.value, (38 / 7) * 6 * 38 * 0.085); // 105.2
});

test("9e. cost of waiting adds site time only for a variation that moves the date", () => {
  const d = fresh();
  d.variations.find((v) => v.id === "V-07").days = 0;
  const item = buildView(d).decisions.items.find((i) => i.id === "D-02");
  assert.equal(item.costOfWaiting.value, 0); // due in 2028, after the sales plan; no time effect on site
});

test("9f. late reception, unknown estimates, alert sources, holidays, one-decimal share", () => {
  // The priest's house back at 26 Mar: its 2 keys are sellable at the opening and need the reception too.
  const d = fresh();
  building(d, "MC-14").firstSellable.forecast = "2027-03-26";
  const v = buildView(d);
  assert.equal(v.header.sellableAtOpening.forecast.value, 7);
  assert.equal(v.header.sellableAtOpening.needLateReception.value, 7);
  close(v.decisions.items.find((i) => i.id === "D-03").costOfWaiting.value, 2 * 7 * 0.6 * 0.78 + 7 * 7 * 0.6 * 0.62); // 24.78
  // The rectory ready for the opening: nothing depends on a late reception.
  const d2 = fresh();
  gate(d2, "MC-07", "G1").date = "2027-02-26";
  building(d2, "MC-07").firstSellable.forecast = "2027-03-26";
  const v2 = buildView(d2);
  assert.equal(v2.header.sellableAtOpening.needLateReception.value, 0);
  assert.equal(v2.decisions.items.find((i) => i.id === "D-03").costOfWaiting.parts.length, 1, "only its own keys");
  assert.doesNotMatch(v2.brief.sentences[0], /need a reception/);
  // An estimate that cannot be computed makes the programme total unknown, not smaller.
  const d3 = fresh();
  latestCert(d3, "MC-13").progressPct = 0; // cost certified, no progress: CPI 0
  const v3 = buildView(d3);
  assert.equal(B(v3, "MC-13").figures.eac.value, null);
  assert.equal(v3.portfolio.eac.value, null);
  assert.equal(v3.portfolio.eacVsBudget.value, null);
  assert.equal(v3.header.forecastCost.value, null);
  // Each count lists its own alerts as sources.
  assert.deepEqual(view.alertSummary.red.sources, view.alerts.filter((a) => a.level === "red").map((a) => a.id));
  assert.deepEqual(view.alertSummary.amber.sources, view.alerts.filter((a) => a.level === "amber").map((a) => a.id));
  // 4 October is a national holiday again from 2026 (Law 151 of 8 October 2025).
  assert.ok(M.italianHolidays(2027).includes("2027-10-04"));
  assert.ok(!M.italianHolidays(2025).includes("2025-10-04"));
  assert.equal(M.isSundayOrHoliday("2027-10-04"), true); // a Monday
  // 15.15% would read "15%" next to a band that starts above 15%: the alert shows one decimal.
  assert.match(alerts(view, "variations-share", "MC-08")[0].sentence, /15\.2% of the works contract/);
});
