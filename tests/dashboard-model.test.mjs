/**
 * Tests of site/dashboard/js/model.js against site/dashboard/data/portfolio.json.
 *
 * Every figure is checked against a value counted again inside this file by a second route: a night-by-night
 * table built here from the raw records (house x night -> stay), without the model's helpers. Then:
 *  - identities: houses with guests + free + closed = all houses; booked + free + closed nights = houses x 14;
 *    channel shares add up to 100 per cent; the month equals the sum of its houses; plan rows add up.
 *  - the decisions: which ones, their order, their deadlines and their costs, counted again.
 *  - every figure carries value, unit, text, label, definition and from; trade terms only in info fields.
 *  - format: rounding, money, percentages, signs and dates.
 *  - edge cases: nothing to decide, an empty month, a cancellation made after last year's date, 29 February,
 *    purity (same input, same output, the input untouched, no clock and no randomness in the source).
 */
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { buildView, format, sameDayLastYear, words, RULES, roundTo, fullLine } from "../site/dashboard/js/model.js";

const raw = readFileSync(new URL("../site/dashboard/data/portfolio.json", import.meta.url), "utf8");
const data = JSON.parse(raw);
const view = buildView(data);
const D = data.meta.dataDate;
const clone = () => JSON.parse(raw);

// --- the second route: a night table built here ---
const DAY = 86400000;
const dn = (s) => Date.parse(`${s}T00:00:00Z`) / DAY;
const iso = (n) => new Date(n * DAY).toISOString().slice(0, 10);
const plus = (s, k) => iso(dn(s) + k);
const counts = (s, asOf) => s.booked <= asOf && !(s.cancelled && s.cancelled <= asOf);
function table(d, asOf) {
  const t = new Map(); // "H01 2026-12-17" -> { stay, rate }
  for (const s of d.stays) if (counts(s, asOf)) for (let k = 0; k < s.nights; k++) t.set(`${s.house} ${plus(s.arrival, k)}`, { stay: s, rate: s.rates[k] });
  return t;
}
const T = table(data, D);
const closedNight = (d, h, n) => d.closures.some((c) => c.house === h && n >= c.from && n <= c.to) ||
  d.tickets.some((x) => x.house === h && x.outOfOrder && n >= x.outOfOrder.from && n < x.outOfOrder.backInSale);
const state = (h, n) => (T.has(`${h} ${n}`) ? "booked" : closedNight(data, h, n) ? "closed" : "free");
const ids = data.houses.map((h) => h.id);
const monthNights = (m) => {
  const days = new Date(Date.UTC(+m.slice(0, 4), +m.slice(5, 7), 0)).getUTCDate();
  return Array.from({ length: days }, (_, i) => `${m}-${String(i + 1).padStart(2, "0")}`);
};
function month(d, m, asOf, house = null) {
  const t = table(d, asOf);
  let nights = 0, revenue = 0;
  const ch = {};
  for (const h of d.houses.map((x) => x.id)) {
    if (house && h !== house) continue;
    for (const n of monthNights(m)) {
      const x = t.get(`${h} ${n}`);
      if (!x) continue;
      nights++; revenue += x.rate;
      ch[x.stay.channel] = (ch[x.stay.channel] || 0) + x.rate;
    }
  }
  return { nights, revenue, ch };
}
const close = (a, b, msg) => assert.ok(Math.abs(a - b) < 1e-9, `${msg}: ${a} vs ${b}`);
const priceOn = (h, n) => { const p = data.prices.find((x) => x.house === h); return p.price[dn(n) - dn(p.from)]; };

// ---------------------------------------------------------------------------------------------

test("today: houses with guests, free and closed add up to all houses, and match a count by night", () => {
  const t = view.today;
  const st = ids.map((h) => state(h, D));
  assert.equal(t.withGuests.value, st.filter((x) => x === "booked").length);
  assert.equal(t.closed.value, st.filter((x) => x === "closed").length);
  assert.equal(t.free.value, st.filter((x) => x === "free").length);
  assert.equal(t.withGuests.value + t.free.value + t.closed.value, t.houses.value);
  assert.equal(t.houses.value, data.houses.length);
  close(t.howFull.value, t.withGuests.value / (t.houses.value - t.closed.value), "how full tonight");
  const guests = ids.reduce((a, h) => a + (T.get(`${h} ${D}`)?.stay.guests || 0), 0);
  assert.equal(t.guests.value, guests);
  const live = data.stays.filter((s) => counts(s, D));
  assert.deepEqual(t.arrivals.map((a) => a.stayId).sort(), live.filter((s) => s.arrival === D).map((s) => s.id).sort());
  assert.deepEqual(t.departures.map((a) => a.stayId).sort(), live.filter((s) => plus(s.arrival, s.nights) === D).map((s) => s.id).sort());
  assert.equal(t.arrivalsCount.value, t.arrivals.length);
  assert.match(t.sentence, /^[A-Z].*\.$/);
});

test("the month: nights, revenue, average price, how full, against plan and last year, counted again", () => {
  const m = view.month;
  const cur = D.slice(0, 7);
  assert.equal(m.month, cur);
  const now = month(data, cur, D);
  assert.equal(m.nightsSold.value, now.nights);
  assert.equal(m.revenue.value, now.revenue);
  close(m.averagePrice.value, now.revenue / now.nights, "average price");
  const plan = data.plan.filter((p) => p.month === cur);
  assert.equal(m.nightsSold.plan.value, plan.reduce((a, p) => a + p.nights, 0));
  assert.equal(m.revenue.plan.value, plan.reduce((a, p) => a + p.revenue, 0));
  const lyMonth = `${+cur.slice(0, 4) - 1}${cur.slice(4)}`;
  const ly = month(data, lyMonth, sameDayLastYear(D));
  assert.equal(m.nightsSold.lastYear.value, ly.nights);
  assert.equal(m.revenue.lastYear.value, ly.revenue);
  assert.equal(m.nightsSold.lastYearFinal.value, month(data, lyMonth, D).nights);
  close(m.nightsSold.vsPlan.value, now.nights / m.nightsSold.plan.value - 1, "vs plan");
  close(m.revenue.vsLastYear.value, now.revenue / ly.revenue - 1, "vs last year");
  let open = 0;
  for (const h of ids) for (const n of monthNights(cur)) if (state(h, n) !== "closed") open++;
  close(m.howFull.value, now.nights / open, "how full in the month");
  close(m.revenuePerNightOpen.value, now.revenue / open, "revenue per open night");
  close(m.revenuePerNightOpen.value, m.howFull.value * m.averagePrice.value, "revenue per open night = how full x average price");
  assert.equal(m.stayedNights + m.toComeNights, m.nightsSold.value);
  let freeLeft = 0;
  for (const h of ids) for (const n of monthNights(cur)) if (n >= D && state(h, n) === "free") freeLeft++;
  assert.equal(m.freeNightsLeft.value, freeLeft);
  assert.equal(m.nightsToPlan.value, Math.max(0, m.nightsSold.plan.value - now.nights));
});

test("the month equals the sum of its houses, and channel shares add up to 100 per cent", () => {
  const m = view.month;
  assert.equal(m.byHouse.reduce((a, h) => a + h.nights.value, 0), m.nightsSold.value);
  assert.equal(m.byHouse.reduce((a, h) => a + h.revenue.value, 0), m.revenue.value);
  assert.equal(m.byHouse.reduce((a, h) => a + h.plan.nights, 0), m.nightsSold.plan.value);
  assert.equal(m.byHouse.reduce((a, h) => a + h.plan.revenue, 0), m.revenue.plan.value);
  for (const h of m.byHouse) assert.equal(h.nights.value, month(data, m.month, D, h.houseId).nights, h.houseId);
  close(m.channels.reduce((a, c) => a + c.share.value, 0), 1, "shares");
  assert.equal(m.channels.reduce((a, c) => a + c.nights.value, 0), m.nightsSold.value);
  const now = month(data, m.month, D);
  close(m.website.value, (now.ch.website || 0) / now.revenue, "website share");
  close(m.direct.value, ((now.ch.website || 0) + (now.ch.direct || 0)) / now.revenue, "booked with us");
  const commission = data.channels.reduce((a, c) => a + (now.ch[c.id] || 0) * c.commission, 0);
  close(m.commission.value, commission, "commission");
  assert.equal(m.website.target.value, data.meta.targets.websiteShare);
  const printed = m.channels.reduce((a, c) => a + Number(c.share.text.replace("%", "")), 0);
  assert.ok(printed >= 99 && printed <= 101, `printed shares add to ${printed}`);
});

test("the months series matches a count month by month", () => {
  assert.equal(view.months[0].month, `${D.slice(0, 4)}-01`);
  assert.equal(view.months.filter((x) => x.kind === "current").length, 1);
  for (const x of view.months) {
    const now = month(data, x.month, D);
    assert.equal(x.nights, now.nights, x.month);
    assert.equal(x.revenue, now.revenue, x.month);
    const ly = `${+x.month.slice(0, 4) - 1}${x.month.slice(4)}`;
    assert.equal(x.lastYear.nights, month(data, ly, D).nights, x.month);
    if (x.kind !== "past") assert.equal(x.lastYearAtThisDate.nights, month(data, ly, sameDayLastYear(D)).nights, x.month);
    const plan = data.plan.filter((p) => p.month === x.month);
    if (plan.length) assert.equal(x.plan.nights, plan.reduce((a, p) => a + p.nights, 0));
  }
});

test("the next two weeks: booked, free and closed nights add up, per house and in all", () => {
  const w = view.twoWeeks;
  assert.equal(w.nights.length, RULES.windowNights);
  assert.equal(w.nights[0].date, D);
  assert.equal(w.to, plus(D, RULES.windowNights - 1));
  assert.equal(w.booked.value + w.free.value + w.closed.value, data.houses.length * RULES.windowNights);
  let free = 0, value = 0;
  for (const h of w.houses) {
    assert.equal(h.booked + h.free + h.closed, RULES.windowNights, h.houseId);
    h.cells.forEach((c) => assert.equal(c.state, state(h.houseId, c.date), `${h.houseId} ${c.date}`));
    const own = h.cells.filter((c) => c.state === "free").reduce((a, c) => a + priceOn(h.houseId, c.date), 0);
    assert.equal(h.freeValue.value, own, h.houseId);
    free += h.free; value += own;
  }
  assert.equal(w.free.value, free);
  assert.equal(w.freeValue.value, value);
  w.perNight.forEach((p) => assert.equal(p.free + p.booked + p.closed, data.houses.length));
  // A cell with guests in a house out of order is flagged.
  const forno = w.houses.find((h) => h.houseId === "H01");
  assert.ok(forno.cells.some((c) => c.state === "booked" && c.problem));
});

test("blocked nights: free gaps between bookings shorter than the minimum stay", () => {
  const g = view.twoWeeks.gaps;
  assert.deepEqual(g.map((x) => [x.houseId, x.nights]), [["H06", ["2026-12-26", "2026-12-27"]]]);
  for (const x of g) {
    for (const n of x.nights) assert.equal(state(x.houseId, n), "free");
    assert.notEqual(state(x.houseId, plus(x.nights[0], -1)), "free");
    assert.notEqual(state(x.houseId, plus(x.nights[x.nights.length - 1], 1)), "free");
    const p = data.prices.find((r) => r.house === x.houseId);
    assert.ok(x.nights.length < p.minStay[dn(x.nights[0]) - dn(p.from)]);
    assert.equal(x.value, x.nights.reduce((a, n) => a + priceOn(x.houseId, n), 0));
  }
  assert.equal(view.twoWeeks.blocked.value, g.reduce((a, x) => a + x.nights.length, 0));
});

test("decisions: at most four, ordered by deadline, each one sentence with a deadline, an owner and its cost", () => {
  const ds = view.decisions;
  assert.ok(ds.length >= 1 && ds.length <= RULES.maxDecisions);
  assert.deepEqual(ds.map((d) => d.kind), ["guests-in-closed-house", "unanswered-review", "month-behind", "blocked-nights"]);
  for (let i = 1; i < ds.length; i++) assert.ok(ds[i - 1].deadline <= ds[i].deadline);
  for (const d of ds) {
    assert.match(d.sentence, /^[A-Z][^.]*\?$/, d.sentence);
    assert.ok(d.owner && d.costText && d.deadlineText, d.id);
    assert.equal(d.daysLeft, dn(d.deadline) - dn(D));
  }
  assert.equal(view.headline.decisionId, ds[0].id);
  assert.equal(view.headline.urgent, `Most urgent: ${ds[0].headline}`);
});

test("decision costs, counted again", () => {
  const [move, review, behind, blocked] = view.decisions;
  // Guests booked into the house out of order: the cost is the value of their stay; the house offered is free and big enough.
  const stay = data.stays.find((s) => s.id === move.details.stayId);
  assert.equal(move.cost.value, stay.rates.reduce((a, b) => a + b, 0));
  assert.equal(move.deadline, plus(stay.arrival, -1));
  const alt = data.houses.find((h) => h.id === move.details.alternative);
  assert.ok(alt.sleeps >= stay.guests);
  for (let k = 0; k < stay.nights; k++) assert.equal(state(alt.id, plus(stay.arrival, k)), "free");
  assert.equal(move.details.alternative, "H04");
  // The review: the lowest-scoring unanswered one, answer within two days.
  const r = data.reviews.find((x) => x.id === review.details.reviewIds[0]);
  assert.ok(r.score <= RULES.lowReview && !r.answered);
  assert.equal(review.deadline, plus(r.date, RULES.answerWithinDays));
  assert.equal(review.cost, null);
  // January: revenue on the books a year ago at this date minus revenue on the books now.
  const now = month(data, behind.details.month, D);
  const then = month(data, `${+behind.details.month.slice(0, 4) - 1}${behind.details.month.slice(4)}`, sameDayLastYear(D));
  assert.equal(behind.cost.value, then.revenue - now.revenue);
  assert.ok(now.nights / then.nights - 1 <= -RULES.paceBehind);
  assert.equal(behind.deadline, plus(`${behind.details.month}-01`, -RULES.paceDecideDaysBefore));
  // Blocked nights: their value at today's prices.
  assert.equal(blocked.cost.value, priceOn("H06", "2026-12-26") + priceOn("H06", "2026-12-27"));
  assert.equal(blocked.deadline, plus("2026-12-26", -RULES.gapDecideDaysBefore));
});

test("houses: one line each, a guest score counted again, open repairs, links to decisions", () => {
  const since = plus(D, -RULES.scoreDays + 1);
  const stayHouse = new Map(data.stays.map((s) => [s.id, s.house]));
  assert.deepEqual(view.houses.map((h) => h.id), ids);
  for (const h of view.houses) {
    const rs = data.reviews.filter((r) => stayHouse.get(r.stay) === h.id && r.date >= since && r.date <= D);
    close(h.score.value, rs.reduce((a, r) => a + r.score, 0) / rs.length, `${h.id} score`);
    assert.equal(h.score.count, rs.length);
    assert.equal(h.today.state, state(h.id, D));
    assert.deepEqual(h.issues.map((i) => i.id).sort(), data.tickets.filter((t) => t.house === h.id && !t.closed).map((t) => t.id).sort());
    assert.match(h.line, /^[A-Z].*\.$/);
    assert.ok(h.line.length < 160, `${h.id} line is ${h.line.length} characters`);
  }
  const all = data.reviews.filter((r) => r.date >= since && r.date <= D);
  close(view.guestScore.value, all.reduce((a, r) => a + r.score, 0) / all.length, "guest score");
  assert.deepEqual(view.houses.find((h) => h.id === "H01").decisions, ["D1"]);
  assert.equal(view.repairs.open.value, data.tickets.filter((t) => !t.closed).length);
});

test("every figure carries value, unit, text, label, definition and what it was counted from", () => {
  let n = 0;
  const walk = (x, path) => {
    if (Array.isArray(x)) return x.forEach((y, i) => walk(y, `${path}[${i}]`));
    if (!x || typeof x !== "object") return;
    if ("value" in x && "unit" in x) {
      n++;
      for (const k of ["text", "label", "definition", "from"]) assert.equal(typeof x[k], "string", `${path}.${k}`);
      assert.ok(x.value === null || typeof x.value === "number", path);
    }
    for (const [k, v] of Object.entries(x)) walk(v, `${path}.${k}`);
  };
  walk(view, "view");
  assert.ok(n > 60, `${n} figures`);
});

test("words on the screen: plain hotel words, trade terms only in info fields, no banned words or loud punctuation", () => {
  const strings = [];
  const walk = (x, key) => {
    if (typeof x === "string") { if (!["term", "glossary"].includes(key)) strings.push(x); return; }
    if (Array.isArray(x)) return x.forEach((y) => walk(y, key));
    if (x && typeof x === "object") for (const [k, v] of Object.entries(x)) walk(v, key === "glossary" ? "glossary" : k);
  };
  walk(view, "");
  const all = strings.join("\n");
  for (const t of ["occupancy", "ADR", "RevPAR", "pace", "OTA", "lead time", "room nights"]) assert.doesNotMatch(all, new RegExp(`\\b${t}\\b`, "i"), t);
  for (const w of ["luxury", "unique", "authentic", "exclusive", "discover", "suite", "apartment", "journey", "seamless"]) assert.doesNotMatch(all, new RegExp(`\\b${w}`, "i"), w);
  assert.doesNotMatch(all, /!|\.\.\.|…| – | — | - /);
  assert.doesNotMatch(all, /undefined|NaN|null|\[object/);
  for (const g of view.glossary) assert.ok(g.plain && g.term && g.definition);
});

test("format: the one place for rounding and writing numbers, money and dates", () => {
  assert.equal(format.money(68160), "68,160\u00a0€");
  assert.equal(format.money(444.5), "445\u00a0€");
  assert.equal(format.money(-1234), "\u22121,234\u00a0€");
  assert.equal(format.money(null), "n/a");
  assert.equal(format.count(1234567), "1,234,567");
  assert.equal(format.pct(0.4712), "47%");
  assert.equal(format.pct(0.005), "1%");
  assert.equal(format.change(0.06), "+6%");
  assert.equal(format.change(-0.04), "\u22124%");
  assert.equal(format.change(-0.004), "0%");
  assert.equal(format.diff(-11), "\u221211");
  assert.equal(format.score(9.05), "9.1");
  assert.equal(format.score(9), "9.0");
  assert.equal(roundTo(-0.4), 0);
  assert.ok(Object.is(roundTo(-0.4), 0));
  assert.equal(format.day("2026-12-19"), "Sat 19 Dec");
  assert.equal(format.longDate("2026-12-17"), "Thursday 17 December 2026");
  assert.equal(format.month("2027-01"), "January 2027");
  assert.equal(format.deadline("2026-12-18", "2026-12-17"), "tomorrow");
  assert.equal(format.deadline("2026-12-17", "2026-12-17"), "today");
  assert.equal(format.deadline("2026-12-15", "2026-12-17"), "2 days late");
  assert.equal(format.deadline("2026-12-22", "2026-12-17"), "Tue 22 Dec");
  assert.equal(format.plural(1, "night"), "1 night");
  assert.equal(format.date("2026-02-30"), "n/a");
  assert.equal(words(2), "two");
  assert.equal(words(11), "11");
  assert.equal(sameDayLastYear("2028-02-29"), "2027-02-28");
  assert.equal(view.today.howFull.text, format.pct(view.today.howFull.value));
  assert.equal(view.month.revenue.text, format.money(view.month.revenue.value));
});

test("edge: with nothing to decide the headline says so", () => {
  const d = clone();
  for (const t of d.tickets) if (t.outOfOrder) { t.outOfOrder = null; t.closed = d.meta.dataDate; }
  for (const r of d.reviews) if (!r.answered) r.answered = d.meta.dataDate;
  d.prices = d.prices.map((p) => (p.house === "H06" ? { ...p, minStay: p.minStay.map((m) => (m === null ? null : 1)) } : p));
  // January: the stays on the books a year ago are made to arrive in February instead, so January is not behind.
  for (const s of d.stays) if (s.arrival.startsWith("2026-01") && s.booked <= "2025-12-17") s.booked = "2026-01-01";
  const v = buildView(d);
  assert.equal(v.decisions.length, 0);
  assert.equal(v.headline.decisionId, null);
  assert.equal(v.headline.urgent, "Nothing needs a decision today.");
  assert.equal(v.headline.sentence, `${v.headline.month} Nothing needs a decision today.`);
  assert.equal(v.today.closed.value, 0);
  assert.equal(v.today.withGuests.value + v.today.free.value, v.today.houses.value);
});

test("edge: a cancellation made after last year's date still counts for last year at this date", () => {
  const d = clone();
  const s = d.stays.find((x) => x.arrival.startsWith("2025-12-2") && !x.cancelled && x.booked <= "2025-12-17");
  const before = buildView(d).month.nightsSold.lastYear.value;
  s.cancelled = "2025-12-18";
  const v = buildView(d);
  assert.equal(v.month.nightsSold.lastYear.value, before, "still on the books on 17 Dec 2025");
  assert.equal(v.month.nightsSold.lastYearFinal.value, buildView(clone()).month.nightsSold.lastYearFinal.value - s.nights);
  s.cancelled = "2025-12-17";
  assert.equal(buildView(d).month.nightsSold.lastYear.value, before - s.nights, "cancelled on the date itself no longer counts");
});

test("edge: a month with no nights gives n/a, not a broken number", () => {
  const d = clone();
  d.stays = d.stays.filter((s) => !(plus(s.arrival, s.nights) > "2026-12-01" && s.arrival <= "2026-12-31"));
  d.reviews = d.reviews.filter((r) => d.stays.some((s) => s.id === r.stay));
  const v = buildView(d);
  assert.equal(v.month.nightsSold.value, 0);
  assert.equal(v.month.averagePrice.value, null);
  assert.equal(v.month.averagePrice.text, "n/a");
  assert.equal(v.month.website.text, "n/a");
  assert.equal(v.today.withGuests.value, 0);
  assert.equal(v.twoWeeks.booked.value, 0);
});

test("edge: the guest score counts the last 365 days, the first of them included", () => {
  const d = clone();
  const first = plus(D, -RULES.scoreDays + 1);
  const r = d.reviews.find((x) => x.date < first);
  const house = d.stays.find((s) => s.id === r.stay).house;
  const before = buildView(d).houses.find((h) => h.id === house).score.count;
  r.date = plus(first, -1);
  assert.equal(buildView(d).houses.find((h) => h.id === house).score.count, before, "the day before the window is out");
  r.date = first;
  assert.equal(buildView(d).houses.find((h) => h.id === house).score.count, before + 1, "the first day of the window is in");
});

test("purity: same input, same output, the input untouched, no clock, no randomness, no page", () => {
  const d = clone();
  const before = JSON.stringify(d);
  assert.deepEqual(buildView(d), buildView(d));
  assert.equal(JSON.stringify(d), before);
  const src = readFileSync(new URL("../site/dashboard/js/model.js", import.meta.url), "utf8");
  assert.doesNotMatch(src, /Date\.now|new Date\(\)|Math\.random|performance\.now|\bdocument\.|\bwindow\.|\bfetch\(/);
  // Moving the data day moves the whole view: the day comes from the data.
  d.meta.dataDate = "2026-12-18";
  d.prices = d.prices.map((p) => ({ ...p, from: "2026-12-18", price: p.price.slice(1), minStay: p.minStay.slice(1) }));
  const v = buildView(d);
  assert.equal(v.today.date, "2026-12-18");
  assert.equal(v.twoWeeks.nights[0].date, "2026-12-18");
});

// ---------------------------------------------------------------------------------------------
// The fields the screen prints (spec section 9), each counted again or checked against the records
// ---------------------------------------------------------------------------------------------

const walkStrings = (x, out = [], path = "view") => {
  if (typeof x === "string") out.push([path, x]);
  else if (Array.isArray(x)) x.forEach((y, i) => walkStrings(y, out, `${path}[${i}]`));
  else if (x && typeof x === "object") for (const [k, v] of Object.entries(x)) walkStrings(v, out, `${path}.${k}`);
  return out;
};
const NUM = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const eur = (n) => `${Math.round(n).toLocaleString("en-GB")}\u00a0€`;

test("fault 2: no straight apostrophe anywhere in what buildView returns", () => {
  const bad = walkStrings(view).filter(([, s]) => s.includes("'"));
  assert.deepEqual(bad, []);
  // and the records the model passes on (notes, reasons) are clean too
  const rec = walkStrings(data).filter(([, s]) => s.includes("'"));
  assert.deepEqual(rec, []);
});

test("headline: the month and the most urgent decision, at most 130 characters (fault 8)", () => {
  const h = view.headline;
  const m = view.month;
  const ly = month(data, `${+m.month.slice(0, 4) - 1}${m.month.slice(4)}`, sameDayLastYear(D));
  const now = month(data, m.month, D);
  const pct = Math.round(Math.abs(now.revenue / ly.revenue - 1) * 100);
  assert.equal(h.month, `December is on plan and ${pct}% ahead of last year.`);
  assert.equal(pct, 18);
  assert.equal(h.urgent, "Most urgent: Casa del Forno has no heating, and guests arrive on Saturday.");
  assert.equal(h.sentence, `${h.month} ${h.urgent}`);
  assert.ok(h.sentence.length <= 130, `${h.sentence.length} characters`);
});

test("fault 3: revenue against plan is a verdict in words, never a bare 0%", () => {
  const r = view.month.revenue;
  const plan = data.plan.filter((p) => p.month === view.month.month).reduce((a, p) => a + p.revenue, 0);
  const now = month(data, view.month.month, D).revenue;
  assert.ok(Math.abs(now / plan - 1) <= 0.01);
  assert.equal(r.verdict, "on plan");
  const ly = month(data, "2025-12", sameDayLastYear(D)).revenue;
  assert.equal(r.sayShort, `On plan, and ${eur(now - ly)} more than a year ago.`);
  assert.equal(r.sayShort, "On plan, and 10,280\u00a0€ more than a year ago.");
  // What the screen prints of the month never holds a bare 0%.
  const printed = [view.headline.sentence, r.sayShort, view.month.title, ...view.month.compare.map((c) => c.say)].join(" ");
  assert.doesNotMatch(printed, /(^|[^0-9])0%/);
  // A month 3 per cent behind its plan says so.
  const d = clone();
  for (const p of d.plan) if (p.month === view.month.month) p.revenue = Math.round(p.revenue * 1.03 / 100) * 100;
  assert.equal(buildView(d).month.revenue.verdict, "behind plan");
});

test("today: the short line and the arrival texts (fault 4)", () => {
  const t = view.today;
  const guests = ids.reduce((a, h) => a + (T.get(`${h} ${D}`)?.stay.guests || 0), 0);
  const free = ids.filter((h) => state(h, D) === "free").length;
  const closed = ids.filter((h) => state(h, D) === "closed").length;
  assert.equal(t.short, `${cap(NUM[guests])} guests. ${cap(NUM[free])} houses are free, ${NUM[closed]} is closed.`);
  assert.equal(t.short, "Nine guests. Six houses are free, one is closed.");
  for (const a of t.arrivals) {
    const s = data.stays.find((x) => x.id === a.stayId);
    assert.equal(a.text, `${s.guests} guests arrive today`);
  }
  assert.equal(view.houses.find((h) => h.id === "H08").today.text, "4 guests leave and 5 arrive today");
});

test("the month: title, the four compare rows on one scale, the sentence without the 46 (fault 1)", () => {
  const m = view.month;
  const cur = m.month;
  const now = month(data, cur, D);
  const ly = month(data, "2025-12", sameDayLastYear(D));
  const plan = data.plan.filter((p) => p.month === cur);
  const pn = plan.reduce((a, p) => a + p.nights, 0), pr = plan.reduce((a, p) => a + p.revenue, 0);
  assert.equal(m.title, `Revenue is on plan; nights are ${NUM[pn - now.nights]} short.`);
  assert.deepEqual(m.compare.map((c) => c.label), ["Revenue", "Nights sold", "Average price per night", "Through our website"]);
  const [rev, nights, price, web] = m.compare;
  close(rev.ratioPlan, now.revenue / pr, "revenue ratio");
  close(rev.ratioLastYear, ly.revenue / pr, "revenue last year ratio");
  close(nights.ratioPlan, now.nights / pn, "nights ratio");
  close(nights.ratioLastYear, ly.nights / pn, "nights last year ratio");
  close(price.ratioPlan, (now.revenue / now.nights) / (pr / pn), "price ratio");
  close(web.ratioPlan, (now.ch.website / now.revenue) / data.meta.targets.websiteShare, "website ratio");
  assert.equal(nights.say, `${pn - now.nights} fewer than planned, ${now.nights - ly.nights} more than last year.`);
  assert.equal(price.say, `${eur(Math.round(now.revenue / now.nights) - Math.round(pr / pn))} above plan, ${eur(Math.round(now.revenue / now.nights) - Math.round(ly.revenue / ly.nights))} above last year.`);
  assert.equal(web.say, "Aim 35%, last year 31%.");
  assert.equal(web.against, "aim");
  assert.doesNotMatch(m.sentence, new RegExp(`\\b${m.freeNightsLeft.value}\\b`));
  assert.match(m.sentence, /aim of 35%/);
  assert.doesNotMatch(m.sentence, /target/);
});

test("fault 7: last year's website share, counted from the stays as December 2025 stood on 17 Dec 2025", () => {
  let web = 0, all = 0;
  for (const s of data.stays) {
    if (!(s.booked <= "2025-12-17" && !(s.cancelled && s.cancelled <= "2025-12-17"))) continue;
    s.rates.forEach((r, k) => { if (plus(s.arrival, k).startsWith("2025-12")) { all += r; if (s.channel === "website") web += r; } });
  }
  close(view.month.website.lastYear.value, web / all, "website share last year");
  assert.equal(view.month.website.lastYear.text, `${Math.round((web / all) * 100)}%`);
  assert.equal(view.month.website.lastYear.text, "31%");
});

test("the book: segments rebuild every house's fourteen nights; order and groups by how many a house sleeps", () => {
  const w = view.twoWeeks;
  for (const h of w.houses) {
    const rebuilt = [];
    for (const s of h.segments) for (let k = 0; k < s.nights; k++) rebuilt.push(s.kind === "stay" ? "booked" : s.kind);
    assert.deepEqual(rebuilt, h.cells.map((c) => c.state), h.houseId);
    for (const s of h.segments.filter((x) => x.kind === "stay")) {
      const st = data.stays.find((x) => x.id === s.stayId);
      assert.equal(s.arrivesToday, st.arrival === D, s.stayId);
      for (let k = 0; k < s.nights; k++) assert.equal(T.get(`${h.houseId} ${plus(D, s.from + k)}`).stay.id, s.stayId);
    }
    for (const s of h.segments.filter((x) => x.kind === "free")) assert.equal(s.blocked, w.gaps.some((g) => g.houseId === h.houseId && g.nights.includes(plus(D, s.from))));
  }
  // The broken stay: every one of its nights is inside the repair (fault 5), and it is named.
  const forno = w.houses.find((h) => h.houseId === "H01");
  const broken = forno.segments.filter((s) => s.problem);
  assert.equal(broken.length, 1);
  const st = data.stays.find((x) => x.id === broken[0].stayId);
  const ticket = data.tickets.find((t) => t.house === "H01" && t.outOfOrder && !t.closed);
  for (let k = 0; k < st.nights; k++) {
    const n = plus(st.arrival, k);
    assert.ok(n >= ticket.outOfOrder.from && n < ticket.outOfOrder.backInSale, n);
    assert.ok(forno.cells.find((c) => c.date === n).problem, n);
  }
  assert.equal(broken[0].problemShort, "No heating");
  const sorted = [...data.houses].sort((a, b) => a.sleeps - b.sleeps || (a.id < b.id ? -1 : 1)).map((h) => h.id);
  assert.deepEqual(w.order, sorted);
  assert.deepEqual(w.groups.map((g) => g.sleeps), [...new Set(data.houses.map((h) => h.sleeps))].sort((a, b) => a - b));
  assert.deepEqual(w.groups.flatMap((g) => g.houseIds), w.order);
  // Title: the free nights, their value, and the night with no free house.
  const fullNights = w.nights.filter((n) => ids.every((h) => state(h, n.date) !== "free")).map((n) => n.date);
  assert.deepEqual(fullNights, ["2026-12-24"]);
  assert.equal(w.title, `${w.free.value} free nights to sell, worth ${eur(w.freeValue.value)}. Christmas Eve is full.`);
  assert.ok(w.title.startsWith(w.titleStrong));
  assert.equal(w.heading, "Next two weeks, 17 to 30 December");
});

test("decisions: the short texts, when, owner, cost, pins and urgency", () => {
  const ds = view.decisions;
  assert.deepEqual(ds.map((d) => d.short), [
    "Casa del Forno has no heating, and guests arrive on Saturday for three nights. Move them to Casa del Pievano, which is free?",
    "A guest scored Il Frantoio 5 out of 10 for the heating. Nobody has answered. Reply today?",
    `January has ${month(data, "2027-01", D).nights} nights booked, ten fewer than a year ago. Start a winter offer on our website?`,
    "Il Granaio is free on 26 and 27 Dec, but its minimum stay is three nights. Allow two?",
  ]);
  assert.deepEqual(ds.map((d) => d.when), ["By tomorrow", "By tomorrow", "By Tue 22 Dec", "By Wed 23 Dec"]);
  assert.deepEqual(ds.map((d) => d.ownerShort), ["General manager", "General manager", "Reservations, marketing", "Reservations"]);
  assert.deepEqual(ds.map((d) => d.costShort), [`${eur(ds[0].cost.value)} lost if they cancel.`, "Unanswered, it stays at the top of the reviews.",
    `${eur(ds[2].cost.value)} behind last year.`, `${eur(ds[3].cost.value)} lost if nothing changes.`]);
  assert.deepEqual(ds.map((d) => d.urgent), ds.map((d) => dn(d.deadline) - dn(D) <= 1));
  for (const d of ds) { assert.ok(d.short.length <= 130, d.short); assert.match(d.short, /\?$/); assert.match(d.headline, /\.$/); }
  const stay = data.stays.find((s) => s.id === ds[0].details.stayId);
  assert.deepEqual(ds[0].pin, [{ houseId: "H01", from: stay.arrival, index: dn(stay.arrival) - dn(D), nights: stay.nights },
    { houseId: "H04", from: stay.arrival, index: dn(stay.arrival) - dn(D), nights: stay.nights, move: true }]);
  assert.deepEqual(ds[1].pin, [{ houseId: "H05" }]);
  assert.deepEqual(ds[2].pin, [{ month: "2027-01" }]);
  assert.deepEqual(ds[3].pin, [{ houseId: "H06", from: "2026-12-26", index: 9, nights: 2 }]);
});

test("months ahead: this month and three more, booked now against a year ago on this date", () => {
  const a = view.monthsAhead;
  assert.deepEqual(a.rows.map((r) => r.month), ["2026-12", "2027-01", "2027-02", "2027-03"]);
  for (const r of a.rows) {
    assert.equal(r.now, month(data, r.month, D).nights, r.month);
    assert.equal(r.ago, month(data, `${+r.month.slice(0, 4) - 1}${r.month.slice(4)}`, sameDayLastYear(D)).nights, r.month);
    assert.equal(r.plan, data.plan.filter((p) => p.month === r.month).reduce((x, p) => x + p.nights, 0));
  }
  const behind = a.rows.filter((r) => r.now < r.ago).map((r) => r.name);
  assert.deepEqual(behind, ["January"]);
  assert.equal(a.title, "Only January is behind where last year stood on this date.");
  assert.deepEqual(a.rows.map((r) => r.decision), [null, 3, null, null]);
});

test("guest score, best and worst house; repairs in one line, with the part day and the first sellable day (fault 5)", () => {
  const scores = view.houses.map((h) => [h.id, h.score.value]);
  const best = scores.reduce((a, b) => (b[1] > a[1] ? b : a)), worst = scores.reduce((a, b) => (b[1] < a[1] ? b : a));
  assert.equal(view.guestScore.best.houseId, best[0]);
  assert.equal(view.guestScore.worst.houseId, worst[0]);
  assert.equal(view.guestScore.say, `From ${view.guestScore.count} reviews, ${view.reviewsAnswered.text} answered. La Canonica scores 9.4, Il Frantoio 8.5.`);
  const forno = view.repairs.list.find((r) => r.houseId === "H01");
  const t = data.tickets.find((x) => x.id === forno.id);
  assert.equal(t.outOfOrder.backInSale, plus(t.fixDue, 1));
  assert.equal(forno.short, "Boiler broken. New part on Mon 21 Dec.");
  assert.equal(forno.sentence, "Boiler broken, no heating or hot water, reported Tue 15 Dec. New part on Mon 21 Dec; guests again from Tue 22 Dec.");
  assert.deepEqual(view.repairs.list.map((r) => r.short), ["Boiler broken. New part on Mon 21 Dec.", "Upstairs radiators heat slowly.", "Weak Wi-Fi in the top bedroom."]);
});

test("houses: the detail that opens in place, the map labels and the button names", () => {
  const H = (id) => view.houses.find((h) => h.id === id);
  assert.deepEqual(H("H01").detail, {
    today: "Closed. Boiler broken, no heating or hot water. The new part comes on Mon 21 Dec; guests again from Tue 22 Dec.",
    twoWeeks: "No free nights. Guests arrive on Sat 19 Dec for three nights while the house is closed: see decision 1.",
    month: `${month(data, "2026-12", D, "H01").nights} nights sold, plan ${data.plan.find((p) => p.month === "2026-12" && p.house === "H01").nights}. Revenue ${eur(month(data, "2026-12", D, "H01").revenue)}, plan ${eur(data.plan.find((p) => p.month === "2026-12" && p.house === "H01").revenue)}.`,
    guests: `${H("H01").score.text} out of 10 from ${H("H01").score.count} reviews.`,
  });
  assert.equal(H("H08").detail.today, "4 guests left this morning; 5 arrive today for four nights. Weak Wi-Fi in the top bedroom, reported Wed 2 Dec.");
  assert.equal(H("H03").detail.twoWeeks, `1 free night, tonight, worth ${eur(priceOn("H03", D))}.`);
  assert.match(H("H04").detail.twoWeeks, /Free on 19, 20 and 21 Dec, the nights the guests of Casa del Forno need: see decision 1\.$/);
  assert.match(H("H06").detail.twoWeeks, /Two of them, 26 and 27 Dec, fall under the three-night minimum stay: see decision 4\.$/);
  assert.equal(H("H05").detail.guests, "8.5 out of 10 from 21 reviews, the lowest. A guest scored 5 on Wed 16 Dec: see decision 2.");
  for (const h of view.houses) {
    const st = state(h.id, D);
    assert.equal(h.mapGuests, st === "booked" ? `${T.get(`${h.id} ${D}`).stay.guests} guests` : st === "closed" ? "closed" : null, h.id);
    assert.ok(["start", "end"].includes(h.mapLabel), h.id);
    assert.ok(h.buttonLabel.startsWith(`${h.name}: ${st === "booked" ? "guests" : st} tonight, `), h.id);
  }
  assert.equal(view.village.title, "Three houses are lit tonight. The two farmhouses are free.");
  assert.equal(view.meta.reception.mapLabel, "end");
});

test("last polish: how full in words, the channels and commission in the month's info, the glossary holds only terms in use", () => {
  // how full, against plan: within two points is "as planned"; a half is said in words
  assert.equal(fullLine(0.5, 0.51), "Half full, as planned.");
  assert.equal(fullLine(0.62, 0.7), "62% full, plan 70%.");
  assert.equal(fullLine(0.62, 0.63), "62% full, as planned.");
  assert.equal(fullLine(0.62, null), "62% full.");
  const m = view.month;
  assert.equal(m.lines.length, 4);
  assert.equal(m.lines[3], fullLine(m.howFull.value, m.howFull.plan.value));
  assert.equal(m.lines[3], "Half full, as planned.");
  // the month's info box: every channel's share, booked with us and the commission
  const info = view.info.month.flat().map((p) => `${p.plain || ""}${p.term ? ` (${p.term})` : ""}${p.text || ""}`).join(" ");
  for (const c of m.channels) assert.ok(info.includes(c.share.text), c.label);
  assert.ok(info.includes(m.direct.text) && info.includes(m.commission.text) && info.includes(m.howFull.text));
  assert.equal(m.commission.text, "4,230\u00a0€");
  // every trade term in the glossary is one an info box uses
  const terms = Object.values(view.info).flat(2).map((p) => (p.term || "").toLowerCase()).join(" | ");
  for (const g of view.glossary) assert.ok(terms.includes(g.term.split(/[ ,(]/)[0].toLowerCase()), g.term);
  // decision 2 in plain words: the score, the subject, then the question
  assert.match(view.decisions[1].short, /^A guest scored Il Frantoio 5 out of 10 for the heating\./);
  assert.match(view.info.decisions[0][0].text, /the chart of the next two weeks/);
});
