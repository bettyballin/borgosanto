/**
 * Tests of the made-up records site/dashboard/data/portfolio.json (the operating albergo diffuso).
 *
 * What this file proves:
 *  1. The generator tools/dashboard-data/make.mjs reproduces the file byte for byte, twice in a row.
 *  2. Shape: every collection exists, every record has its fields with the right types, ids are unique,
 *     every reference resolves, every date is a real date, nothing derived (totals, shares) is stored.
 *  3. Coherence: no two stays in one house on one night, no stay in a planned closure, guests within what
 *     the house sleeps, stays at least the minimum stay, booked before arrival and by the data day, prices
 *     inside each house's band for the season of each night, the published calendar closed exactly where a
 *     house is closed.
 *  4. Plausibility: weekend nights fuller than weekday nights in every season, a believable spread of
 *     channels and of how long ahead guests book, totals a hotelier would believe for a hill village.
 *  5. The shaped situations exist: a house out of order with guests coming, two blocked nights at Christmas,
 *     January behind last year at this date, a low review without an answer.
 *  6. Words: no banned word, no brand name of a booking platform or review site, no real Borgo Santo name.
 * The checks here count from the raw file with their own small helpers; they do not use the model.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { make, serialise, OUT } from "../tools/dashboard-data/make.mjs";

const text = readFileSync(new URL("../site/dashboard/data/portfolio.json", import.meta.url), "utf8");
const data = JSON.parse(text);
const D = data.meta.dataDate;

// --- own helpers (deliberately not the model's) ---
const DAY = 86400000;
const dn = (s) => Date.parse(`${s}T00:00:00Z`) / DAY;
const iso = (n) => new Date(n * DAY).toISOString().slice(0, 10);
const plus = (s, k) => iso(dn(s) + k);
const realDate = (s) => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s) && iso(dn(s)) === s;
const nightsOf = (s) => Array.from({ length: s.nights }, (_, k) => plus(s.arrival, k));
const season = (night) => {
  const md = night.slice(5);
  return data.seasons.find((x) => (x.from <= x.to ? md >= x.from && md <= x.to : md >= x.from || md <= x.to))?.season;
};
const live = data.stays.filter((s) => !s.cancelled);
const houses = new Map(data.houses.map((h) => [h.id, h]));
const inClosure = (h, n) => data.closures.some((c) => c.house === h && n >= c.from && n <= c.to);
const inRepair = (h, n) => data.tickets.some((t) => t.house === h && t.outOfOrder && n >= t.outOfOrder.from && n < t.outOfOrder.backInSale);
const median = (xs) => { const a = [...xs].sort((p, q) => p - q); return a[Math.floor(a.length / 2)]; };

test("the generator reproduces the file, the same on every run", () => {
  const once = serialise(make());
  const twice = serialise(make());
  assert.equal(once, twice);
  assert.equal(once, text, "portfolio.json differs from make(): run node tools/dashboard-data/make.mjs");
  assert.ok(OUT.endsWith("site/dashboard/data/portfolio.json"));
});

test("shape: collections, fields and types", () => {
  for (const k of ["meta", "seasons", "seasonInfo", "channels", "houses", "closures", "prices", "stays", "reviews", "tickets", "plan"]) assert.ok(k in data, k);
  assert.ok(realDate(D));
  assert.equal(data.meta.madeUp, "Made-up data");
  assert.equal(data.meta.currency, "EUR");
  assert.ok(data.meta.disclaimer.length > 40);
  const isInt = Number.isInteger;
  for (const h of data.houses) {
    assert.match(h.id, /^H\d\d$/);
    assert.ok(h.name && isInt(h.sleeps) && isInt(h.bedrooms) && isInt(h.walk) && h.map && isInt(h.map.x) && isInt(h.map.y), h.id);
    for (const y of ["2025", "2026", "2027"]) for (const s of ["low", "mid", "high", "festive"]) {
      const [lo, hi] = h.bands[y][s];
      assert.ok(isInt(lo) && isInt(hi) && lo < hi, `${h.id} ${y} ${s}`);
    }
  }
  for (const s of data.stays) {
    const keys = Object.keys(s).sort().join();
    assert.ok(keys === "arrival,booked,channel,guests,house,id,nights,rates" || keys === "arrival,booked,cancelled,channel,guests,house,id,nights,rates", `${s.id}: ${keys}`);
    assert.ok(realDate(s.arrival) && realDate(s.booked) && isInt(s.nights) && s.nights > 0 && isInt(s.guests), s.id);
    assert.equal(s.rates.length, s.nights, s.id);
    assert.ok(s.rates.every(isInt), s.id);
  }
  for (const r of data.reviews) {
    assert.ok(isInt(r.score) && r.score >= 1 && r.score <= data.meta.reviewScale, r.id);
    assert.ok(realDate(r.date) && (r.answered === null || realDate(r.answered)), r.id);
  }
  for (const t of data.tickets) {
    assert.ok(realDate(t.opened) && (t.closed === null || realDate(t.closed)), t.id);
    assert.ok(["urgent", "soon", "routine"].includes(t.urgency), t.id);
  }
  for (const p of data.prices) {
    assert.equal(p.from, D);
    assert.equal(p.price.length, p.minStay.length);
    assert.ok(p.price.length >= 14);
  }
});

test("ids are unique and every reference resolves", () => {
  for (const k of ["houses", "stays", "reviews", "tickets", "closures", "channels"]) {
    const ids = data[k].map((r) => r.id);
    assert.equal(new Set(ids).size, ids.length, k);
  }
  const channels = new Set(data.channels.map((c) => c.id));
  const stays = new Map(data.stays.map((s) => [s.id, s]));
  for (const s of data.stays) { assert.ok(houses.has(s.house), s.id); assert.ok(channels.has(s.channel), s.id); }
  for (const r of data.reviews) assert.ok(stays.has(r.stay), r.id);
  for (const k of ["tickets", "closures", "plan", "prices"]) for (const r of data[k]) assert.ok(houses.has(r.house), `${k} ${r.id || r.month}`);
  assert.deepEqual(data.prices.map((p) => p.house).sort(), [...houses.keys()].sort());
  for (const n of [D, "2026-02-29", "2027-06-15"]) assert.ok(season(n) || n === "2026-02-29");
  for (const s of Object.keys(data.seasonInfo)) assert.ok(data.seasons.some((x) => x.season === s));
});

test("nothing derived is stored", () => {
  const banned = /total|occupancy|share|adr|revpar|average|count|sum|score[A-Z]|forecast/i;
  const walk = (node, path) => {
    if (Array.isArray(node)) node.forEach((x, i) => walk(x, `${path}[${i}]`));
    else if (node && typeof node === "object") for (const [k, v] of Object.entries(node)) {
      if (!(path === ".meta.targets" && k === "websiteShare")) assert.doesNotMatch(k, banned, `${path}.${k}`);
      walk(v, `${path}.${k}`);
    }
  };
  walk(data, "");
});

test("no two stays in one house on one night, and none in a planned closure", () => {
  const seen = new Map();
  for (const s of live) for (const n of nightsOf(s)) {
    const key = `${s.house} ${n}`;
    assert.ok(!seen.has(key), `${key}: ${seen.get(key)} and ${s.id}`);
    seen.set(key, s.id);
    assert.ok(!inClosure(s.house, n), `${s.id} in a closure on ${n}`);
  }
});

test("stays: guests fit the house, length at least the minimum stay, booked before arrival and by the data day", () => {
  for (const s of data.stays) {
    const h = houses.get(s.house);
    assert.ok(s.guests >= 1 && s.guests <= h.sleeps, s.id);
    assert.ok(s.nights >= data.seasonInfo[season(s.arrival)].minStay, `${s.id} ${s.nights} nights`);
    assert.ok(s.booked <= s.arrival && s.booked <= D, s.id);
    assert.ok(s.arrival >= data.meta.recordsFrom, s.id);
    if (s.cancelled) assert.ok(s.cancelled >= s.booked && s.cancelled <= s.arrival && s.cancelled <= D, s.id);
  }
  const cancelled = data.stays.length - live.length;
  assert.ok(cancelled / data.stays.length > 0.02 && cancelled / data.stays.length < 0.12, `${cancelled} cancelled`);
});

test("every price is inside the house's band for the season of its night", () => {
  for (const s of data.stays) nightsOf(s).forEach((n, k) => {
    const [lo, hi] = houses.get(s.house).bands[n.slice(0, 4)][season(n)];
    assert.ok(s.rates[k] >= lo && s.rates[k] <= hi, `${s.id} ${n} ${s.rates[k]} not in ${lo}-${hi}`);
  });
  for (const p of data.prices) p.price.forEach((x, k) => {
    const n = plus(p.from, k);
    const closed = inClosure(p.house, n) || inRepair(p.house, n);
    assert.equal(x === null, closed, `${p.house} ${n}: price ${x}, closed ${closed}`);
    assert.equal(p.minStay[k] === null, closed);
    if (x === null) return;
    const [lo, hi] = houses.get(p.house).bands[n.slice(0, 4)][season(n)];
    assert.ok(x >= lo && x <= hi, `${p.house} ${n}`);
    assert.equal(p.minStay[k], data.seasonInfo[season(n)].minStay);
  });
});

test("weekend nights are fuller than weekday nights in every season of 2025", () => {
  const occ = new Set(live.flatMap((s) => nightsOf(s).map((n) => `${s.house} ${n}`)));
  const tally = {};
  for (let n = "2025-01-01"; n <= "2025-12-31"; n = plus(n, 1)) {
    const w = new Date(`${n}T00:00:00Z`).getUTCDay();
    const key = `${season(n)} ${w === 5 || w === 6 ? "weekend" : "weekday"}`;
    for (const h of houses.keys()) {
      if (inClosure(h, n)) continue;
      tally[key] ??= [0, 0];
      tally[key][0] += occ.has(`${h} ${n}`) ? 1 : 0;
      tally[key][1] += 1;
    }
  }
  for (const s of ["low", "mid", "high", "festive"]) {
    const we = tally[`${s} weekend`][0] / tally[`${s} weekend`][1];
    const wk = tally[`${s} weekday`][0] / tally[`${s} weekday`][1];
    assert.ok(we > wk, `${s}: weekend ${we.toFixed(2)}, weekday ${wk.toFixed(2)}`);
  }
});

test("where bookings come from and how long ahead they are made is believable", () => {
  const y = live.filter((s) => s.arrival.startsWith("2025"));
  const nights = {};
  for (const s of y) nights[s.channel] = (nights[s.channel] || 0) + s.nights;
  const all = Object.values(nights).reduce((a, b) => a + b, 0);
  const share = (c) => nights[c] / all;
  assert.ok(share("website") > 0.2 && share("website") < 0.4, `website ${share("website")}`);
  assert.ok(share("direct") > 0.08 && share("direct") < 0.25, `direct ${share("direct")}`);
  assert.ok(share("platforms") > 0.3 && share("platforms") < 0.55, `platforms ${share("platforms")}`);
  assert.ok(share("operators") > 0.03 && share("operators") < 0.2, `operators ${share("operators")}`);
  const lead = (c) => median(y.filter((s) => s.channel === c).map((s) => dn(s.arrival) - dn(s.booked)));
  assert.ok(lead("operators") > lead("website") && lead("website") > lead("platforms"), "operators book earliest, platforms latest");
  const overall = median(y.map((s) => dn(s.arrival) - dn(s.booked)));
  assert.ok(overall >= 15 && overall <= 90, `median lead ${overall} days`);
});

test("totals a hotelier would believe for a hill village", () => {
  const month = (m) => {
    let n = 0, r = 0, open = 0;
    for (const s of live) nightsOf(s).forEach((x, k) => { if (x.startsWith(m)) { n++; r += s.rates[k]; } });
    const days = new Date(Date.UTC(+m.slice(0, 4), +m.slice(5, 7), 0)).getUTCDate();
    for (const h of houses.keys()) for (let d = 1; d <= days; d++) if (!inClosure(h, `${m}-${String(d).padStart(2, "0")}`)) open++;
    return { full: n / open, price: r / n, revenue: r };
  };
  const months = Array.from({ length: 12 }, (_, i) => month(`2025-${String(i + 1).padStart(2, "0")}`));
  const year = months.reduce((a, m) => a + m.revenue, 0);
  assert.ok(year > 500000 && year < 1200000, `2025 revenue ${year}`);
  assert.ok(months[7].full > 0.65, `August ${months[7].full}`);
  for (const i of [0, 1, 2, 10]) assert.ok(months[i].full < 0.4, `month ${i + 1}: ${months[i].full}`);
  for (const m of months) assert.ok(m.price > 200 && m.price < 700, `price ${m.price}`);
  const dec = month("2026-12");
  assert.ok(dec.full > 0.35 && dec.full < 0.7, `December 2026 ${dec.full}`);
});

test("reviews follow their stays and answers follow reviews", () => {
  const stays = new Map(data.stays.map((s) => [s.id, s]));
  for (const r of data.reviews) {
    const s = stays.get(r.stay);
    assert.ok(!s.cancelled, r.id);
    assert.ok(r.date >= plus(s.arrival, s.nights) && r.date <= D, r.id);
    if (r.answered) assert.ok(r.answered >= r.date && r.answered <= D, r.id);
  }
  assert.equal(new Set(data.reviews.map((r) => r.stay)).size, data.reviews.length, "one review per stay at most");
  const mean = data.reviews.reduce((a, r) => a + r.score, 0) / data.reviews.length;
  assert.ok(mean > 8.3 && mean < 9.6, `mean score ${mean}`);
});

test("repairs and the plan are well formed", () => {
  for (const t of data.tickets) {
    if (t.closed) assert.ok(t.closed >= t.opened, t.id);
    if (t.outOfOrder) assert.ok(t.outOfOrder.backInSale > t.outOfOrder.from && t.outOfOrder.from >= t.opened, t.id);
    assert.ok(t.opened <= D, t.id);
  }
  const months = [...new Set(data.plan.map((p) => p.month))];
  assert.ok(months.includes(D.slice(0, 7)));
  for (const m of months) {
    const rows = data.plan.filter((p) => p.month === m);
    assert.deepEqual(rows.map((p) => p.house).sort(), [...houses.keys()].sort(), m);
    for (const p of rows) {
      assert.ok(Number.isInteger(p.nights) && p.nights >= 0 && Number.isInteger(p.revenue) && p.revenue % 100 === 0, `${m} ${p.house}`);
      const days = new Date(Date.UTC(+m.slice(0, 4), +m.slice(5, 7), 0)).getUTCDate();
      assert.ok(p.nights <= days, `${m} ${p.house}`);
      if (p.nights) {
        const b = houses.get(p.house).bands[m.slice(0, 4)];
        const price = p.revenue / p.nights;
        assert.ok(price >= b.low[0] * 0.8 && price <= b.high[1] * 1.2, `${m} ${p.house} plan price ${price}`);
      }
    }
  }
});

test("the shaped situations are in the records", () => {
  // A house out of order on the data day, with guests booked while it is still out of order.
  const repair = data.tickets.find((t) => !t.closed && t.outOfOrder && t.outOfOrder.from <= D && t.outOfOrder.backInSale > D);
  assert.ok(repair, "an open repair closes a house today");
  const coming = live.filter((s) => s.house === repair.house && s.arrival > D && s.arrival < repair.outOfOrder.backInSale);
  assert.ok(coming.length >= 1, "guests arrive before the repair is done");
  // Two free nights between two stays at Christmas, under a three-night minimum.
  const granaio = live.filter((s) => s.house === "H06").map((s) => [s.arrival, plus(s.arrival, s.nights)]);
  assert.ok(granaio.some(([, out]) => out === "2026-12-26") && granaio.some(([a]) => a === "2026-12-28"));
  assert.equal(data.seasonInfo[season("2026-12-26")].minStay, 3);
  // January 2027 behind January 2026 as it stood a year earlier.
  const onBooks = (m, asOf) => data.stays.filter((s) => s.booked <= asOf && (!s.cancelled || s.cancelled > asOf))
    .reduce((n, s) => n + nightsOf(s).filter((x) => x.startsWith(m)).length, 0);
  assert.ok(onBooks("2027-01", D) <= 0.85 * onBooks("2026-01", "2025-12-17"));
  // A low review without an answer.
  assert.ok(data.reviews.some((r) => r.score <= 6 && !r.answered));
  // Somebody arrives and somebody leaves on the data day.
  assert.ok(live.some((s) => s.arrival === D) && live.some((s) => plus(s.arrival, s.nights) === D));
});

test("words: no banned word, no platform or review-site brand, no real names", () => {
  const strings = [];
  const walk = (x) => (typeof x === "string" ? strings.push(x) : x && typeof x === "object" ? Object.values(x).forEach(walk) : null);
  walk(data);
  const all = strings.join("\n");
  const banned = ["luxury", "unique", "authentic", "breathtaking", "unforgettable", "exclusive", "oasis", "nestled", "discover", "suite",
    "apartment", "leverage", "synergy", "unlock", "elevate", "seamless", "journey", "holistic", "empower", "robust", "world-class",
    "best-in-class", "cutting-edge", "game-changer"];
  for (const w of banned) assert.doesNotMatch(all, new RegExp(`\\b${w}`, "i"), w);
  for (const b of ["booking.com", "expedia", "airbnb", "tripadvisor", "google", "vrbo", "hotels.com", "trivago", "borgo santo"]) assert.ok(!all.toLowerCase().includes(b), b);
  assert.doesNotMatch(all, /!|\.\.\.|…| – | — /);
});

test("repairs: a part on order sets the day the house sells again (fault 5); every ticket has its short words", () => {
  for (const t of data.tickets) {
    assert.ok(typeof t.short === "string" && t.short.length > 3 && t.short.length <= t.what.length + 2, t.id);
    assert.ok(t.fixDue === null || realDate(t.fixDue), t.id);
    if (t.fixDue && t.outOfOrder) assert.equal(t.outOfOrder.backInSale, plus(t.fixDue, 1), `${t.id}: sold again the day after the part is fitted`);
    assert.ok(!t.note || !t.note.includes("'"), t.id);
  }
  const forno = data.tickets.find((t) => t.house === "H01" && !t.closed);
  assert.equal(forno.fixDue, "2026-12-21");
  assert.equal(forno.outOfOrder.backInSale, "2026-12-22");
  assert.match(forno.note, /Monday 21 December.*Tuesday 22 December/);
  // The guests booked into the cold house: all their nights are inside the repair, and the house sells from the 22nd.
  const guests = live.filter((s) => s.house === "H01" && s.arrival > D && s.arrival < forno.outOfOrder.backInSale);
  assert.equal(guests.length, 1);
  for (const n of nightsOf(guests[0])) assert.ok(inRepair("H01", n), n);
  assert.ok(!inRepair("H01", "2026-12-22"));
  const price = data.prices.find((p) => p.house === "H01");
  assert.equal(price.price[dn("2026-12-21") - dn(D)], null);
  assert.notEqual(price.price[dn("2026-12-22") - dn(D)], null);
});
