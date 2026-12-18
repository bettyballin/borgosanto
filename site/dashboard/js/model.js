/**
 * The model of the operating dashboard of Borgo Montecalendro (an invented albergo diffuso).
 *
 * Pure functions only: no DOM, no clock, no randomness. The day the screen describes is data.meta.dataDate.
 * buildView(data) returns everything the screen prints, already counted, rounded, formatted and put into
 * sentences. Every figure is an object { value, unit, text, label, definition, from, term? }:
 *   value       the exact number (never rounded here, so sums and identities hold)
 *   unit        "houses", "nights", "EUR", "EUR per night", "share", "guests", "score", "reviews", "stays"
 *   text        the value as the screen prints it (the only place numbers are rounded is `format`)
 *   label       the plain hotel words for it
 *   definition  one plain sentence: what is counted
 *   from        what it is counted from (records of portfolio.json)
 *   term        the trade term, where there is one, for the info box only
 *
 * Words on the screen are plain: "how full", "nights sold", "average price per night", "free nights".
 * Trade terms (occupancy, ADR, RevPAR, pace, OTA, lead time) appear only in `glossary` and in figure.term.
 */

import { italianView } from "./model-it.js";

// ---------------------------------------------------------------------------------------------
// Rules: every threshold the model uses, with its reason
// ---------------------------------------------------------------------------------------------

export const RULES = Object.freeze({
  windowNights: 14, // "the next two weeks": tonight and the 13 nights after it
  lowReview: 6, // a review scoring this or less out of 10 needs a personal answer
  answerWithinDays: 2, // ... within two days of being posted
  paceBehind: 0.15, // a month 15 per cent or more behind last year at this date needs a decision
  paceHorizonDays: 60, // ... if it starts within 60 days: later months still fill
  paceDecideDaysBefore: 10, // decide a sales action at least 10 days before the month starts
  gapDecideDaysBefore: 3, // decide on short free gaps at least 3 days before the first free night
  scoreDays: 365, // the guest score counts the reviews of the last 365 days
  maxDecisions: 4, // the screen shows at most four decisions
  onPlan: 0.01, // revenue within one per cent of the plan reads "on plan" (never a bare "0%")
  urgentDays: 1, // a decision due today or tomorrow is urgent (a filled marker)
});

export const ROLES = Object.freeze({
  gm: "General manager",
  revenue: "Reservations and prices",
  upkeep: "Housekeeping and maintenance",
  marketing: "Marketing",
});

// ---------------------------------------------------------------------------------------------
// Format: the only place where numbers, money and dates are rounded and written
// ---------------------------------------------------------------------------------------------

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MINUS = "\u2212";
const EPS = 1e-9;

const isNum = (x) => typeof x === "number" && Number.isFinite(x);

/** Rounds half away from zero; never returns -0. */
export function roundTo(x, decimals = 0) {
  const f = 10 ** decimals;
  const r = (Math.sign(x) * Math.round(Math.abs(x) * f + EPS)) / f;
  return r === 0 ? 0 : r;
}
const group = (n) => String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");

export const format = Object.freeze({
  /** 1234 -> "1,234" (whole number, thousands with commas) */
  count: (n) => (isNum(n) ? `${n < 0 ? MINUS : ""}${group(roundTo(n))}` : "n/a"),
  /** 1234.4 -> "1,234 €" (whole euros; a no-break space keeps the sign with its figure) */
  money: (x) => (isNum(x) ? `${roundTo(x) < 0 ? MINUS : ""}${group(roundTo(x))}\u00a0€` : "n/a"),
  /** 0.4712 -> "47%" */
  pct: (share) => (isNum(share) ? `${roundTo(share * 100)}%` : "n/a"),
  /** a change as a share: 0.06 -> "+6%", -0.04 -> "−4%", 0.001 -> "0%" */
  change: (share) => {
    if (!isNum(share)) return "n/a";
    const p = roundTo(share * 100);
    return p > 0 ? `+${p}%` : p < 0 ? `${MINUS}${-p}%` : "0%";
  },
  /** a change as a count: 17 -> "+17", -11 -> "−11" */
  diff: (n) => {
    if (!isNum(n)) return "n/a";
    const r = roundTo(n);
    return r > 0 ? `+${group(r)}` : r < 0 ? `${MINUS}${group(r)}` : "0";
  },
  /** guest score: 9.04 -> "9.0" */
  score: (x) => (isNum(x) ? roundTo(x, 1).toFixed(1) : "n/a"),
  /** "2026-12-19" -> "19 Dec" */
  dayMonth: (d) => (validDate(d) ? `${+d.slice(8)} ${MONTHS[+d.slice(5, 7) - 1].slice(0, 3)}` : "n/a"),
  /** "2026-12-19" -> "Sat 19 Dec" */
  day: (d) => (validDate(d) ? `${WEEKDAYS[weekday(d)].slice(0, 3)} ${format.dayMonth(d)}` : "n/a"),
  /** "2026-12-17" -> "Thursday 17 December 2026" */
  longDate: (d) => (validDate(d) ? `${WEEKDAYS[weekday(d)]} ${+d.slice(8)} ${MONTHS[+d.slice(5, 7) - 1]} ${d.slice(0, 4)}` : "n/a"),
  /** "2026-12-17" -> "17 Dec 2026" */
  date: (d) => (validDate(d) ? `${format.dayMonth(d)} ${d.slice(0, 4)}` : "n/a"),
  /** "2026-12" -> "December 2026" */
  month: (m) => `${MONTHS[+m.slice(5, 7) - 1]} ${m.slice(0, 4)}`,
  /** "2026-12" -> "December" */
  monthName: (m) => MONTHS[+m.slice(5, 7) - 1],
  /** "2026-12" -> "Dec" */
  monthShort: (m) => MONTHS[+m.slice(5, 7) - 1].slice(0, 3),
  /** "2026-12-19" -> "Sat" */
  weekdayShort: (d) => WEEKDAYS[weekday(d)].slice(0, 3),
  /** 1 -> "1 night", 3 -> "3 nights" (and any other noun) */
  plural: (n, one, many = `${one}s`) => `${format.count(n)} ${roundTo(n) === 1 ? one : many}`,
  /** a deadline in words, relative to the data day: "today", "tomorrow", "Tue 22 Dec", "2 days late" */
  deadline: (d, today) => {
    const n = daysBetween(today, d);
    if (n === 0) return "today";
    if (n === 1) return "tomorrow";
    if (n < 0) return `${format.plural(-n, "day")} late`;
    return format.day(d);
  },
});

/** The season an offer is named after, by month. */
const SEASON_WORD = ["winter", "winter", "spring", "spring", "spring", "summer", "summer", "summer", "autumn", "autumn", "autumn", "winter"];
/** Nights a hotel calls by name. */
const NIGHT_NAMES = { "12-24": "Christmas Eve", "12-25": "Christmas Day", "12-31": "New Year’s Eve" };
const NUMBER_WORDS = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
/** Small counts in words inside sentences ("two free nights"), digits from 11. */
export const words = (n) => (Number.isInteger(n) && n >= 0 && n <= 10 ? NUMBER_WORDS[n] : format.count(n));
const capital = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// ---------------------------------------------------------------------------------------------
// Dates: ISO strings "YYYY-MM-DD", whole days in UTC
// ---------------------------------------------------------------------------------------------

const DAY_MS = 86400000;
export function validDate(d) {
  if (typeof d !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(d)) return false;
  const t = new Date(`${d}T00:00:00Z`);
  return !Number.isNaN(t.getTime()) && t.toISOString().slice(0, 10) === d;
}
export const dayNumber = (d) => Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)) / DAY_MS;
export const fromDayNumber = (n) => new Date(n * DAY_MS).toISOString().slice(0, 10);
export const addDays = (d, n) => fromDayNumber(dayNumber(d) + n);
export const daysBetween = (from, to) => dayNumber(to) - dayNumber(from);
/** 0 Sunday .. 6 Saturday */
export const weekday = (d) => new Date(dayNumber(d) * DAY_MS).getUTCDay();
/** A weekend night is the night of a Friday or a Saturday. */
export const isWeekendNight = (d) => weekday(d) === 5 || weekday(d) === 6;
export const monthOf = (d) => d.slice(0, 7);
export const daysInMonth = (m) => new Date(Date.UTC(+m.slice(0, 4), +m.slice(5, 7), 0)).getUTCDate();
export const nightsOfMonth = (m) => Array.from({ length: daysInMonth(m) }, (_, i) => `${m}-${String(i + 1).padStart(2, "0")}`);
export const addMonths = (m, k) => {
  const t = +m.slice(0, 4) * 12 + (+m.slice(5, 7) - 1) + k;
  return `${Math.floor(t / 12)}-${String((t % 12) + 1).padStart(2, "0")}`;
};
/** The same calendar date a year earlier (29 February becomes 28 February). */
export function sameDayLastYear(d) {
  const y = +d.slice(0, 4) - 1;
  const md = d.slice(5) === "02-29" ? "02-28" : d.slice(5);
  return `${y}-${md}`;
}
/** The nights of a stay: arrival, arrival + 1, ..., the night before departure. */
export const stayNights = (s) => Array.from({ length: s.nights }, (_, k) => addDays(s.arrival, k));
export const departureOf = (s) => addDays(s.arrival, s.nights);
const sum = (list, f = (x) => x) => list.reduce((a, x) => a + f(x), 0);

/** Season of a night from the season table of the data ("MM-DD" ranges, the festive one runs over New Year). */
export function seasonOf(seasons, night) {
  const md = night.slice(5);
  const hit = seasons.find((s) => (s.from <= s.to ? md >= s.from && md <= s.to : md >= s.from || md <= s.to));
  return hit ? hit.season : null;
}

// ---------------------------------------------------------------------------------------------
// Definitions: one place for what every figure means and what it is counted from
// ---------------------------------------------------------------------------------------------

export const DEFS = Object.freeze({
  houses: { label: "Houses", definition: "All houses of the albergo diffuso, each let whole.", from: "houses" },
  withGuests: { label: "Houses with guests tonight", definition: "Houses where a stay covers tonight, the night of the data day.", from: "stays" },
  freeTonight: { label: "Free tonight", definition: "Houses open for sale with nobody booked for tonight.", from: "stays, closures, tickets" },
  closedTonight: { label: "Closed tonight", definition: "Houses with nobody booked that are out of sale tonight, for a planned closure or a repair.", from: "closures, tickets (outOfOrder)" },
  howFullTonight: { label: "How full tonight", definition: "Houses with guests tonight out of the houses open tonight (all houses minus the closed ones).", from: "stays, closures, tickets", term: "Occupancy" },
  guestsTonight: { label: "Guests sleeping here tonight", definition: "People in the stays that cover tonight.", from: "stays (guests)" },
  arrivals: { label: "Arrive today", definition: "Stays that begin today.", from: "stays (arrival)" },
  departures: { label: "Leave today", definition: "Stays whose last night was last night.", from: "stays (arrival plus nights)" },
  nightsSold: { label: "Nights sold", definition: "Nights of the month in stays that are booked and not cancelled: nights already spent and nights still to come.", from: "stays (rates, one per night)", term: "Room nights on the books" },
  revenue: { label: "Revenue", definition: "What the nights sold in the month cost the guests: the sum of their nightly prices, without VAT and tourist tax.", from: "stays (rates)", term: "Rooms revenue" },
  averagePrice: { label: "Average price per night", definition: "Revenue divided by nights sold.", from: "stays (rates)", term: "ADR, average daily rate" },
  howFullMonth: { label: "How full", definition: "Nights sold out of the nights the houses are open in the month.", from: "stays, closures, tickets", term: "Occupancy" },
  revenuePerNightOpen: { label: "Revenue per open night", definition: "Revenue divided by the nights the houses are open: price and how full in one figure.", from: "stays, closures, tickets", term: "RevPAR, revenue per available room" },
  plan: { label: "Plan", definition: "The plan made in autumn for each house and month: nights and revenue.", from: "plan" },
  lastYearAtThisDate: { label: "Last year at this date", definition: "The same month a year earlier, as it stood on the same date a year ago: stays booked by then and not cancelled by then.", from: "stays (booked, cancelled)", term: "Pace, same time last year" },
  lastYearFinal: { label: "Last year in the end", definition: "The same month a year earlier, as it ended.", from: "stays" },
  websiteShare: { label: "Through our website", definition: "Share of the month’s revenue from stays booked on our own website.", from: "stays (channel), channels", term: "Direct share (website)" },
  directShare: { label: "Booked with us", definition: "Share of the month’s revenue booked on our website or by phone and e-mail, with no commission to pay.", from: "stays (channel), channels", term: "Direct share" },
  commission: { label: "Commission paid", definition: "Revenue booked through booking platforms and tour operators times their commission.", from: "stays (channel, rates), channels (commission)", term: "Distribution cost" },
  freeNights: { label: "Free nights", definition: "Nights in the next two weeks when a house is open and nobody is booked.", from: "stays, closures, tickets, prices", term: "Availability" },
  freeValue: { label: "Free nights at today’s prices", definition: "What the free nights of the next two weeks would bring at the prices published today.", from: "prices" },
  gapNights: { label: "Free nights the minimum stay blocks", definition: "Free nights between two bookings, or a booking and a closure, fewer than the minimum stay of the first of them: no guest can book them as the rules stand.", from: "stays, prices (minStay)", term: "Orphan nights" },
  bookedNights: { label: "Booked nights", definition: "Nights in the next two weeks with a stay booked.", from: "stays" },
  closedNights: { label: "Closed nights", definition: "Nights in the next two weeks when a house is out of sale and nobody is booked.", from: "closures, tickets" },
  score: { label: "Guest score", definition: "Average score out of 10 of the guest reviews posted in the last 365 days.", from: "reviews" },
  reviews: { label: "Reviews", definition: "Guest reviews posted in the last 365 days.", from: "reviews" },
  stayValue: { label: "Booked stay at risk", definition: "What the guests pay for the stay: the sum of its nightly prices.", from: "stays (rates)" },
  paceGap: { label: "Behind last year", definition: "Revenue of the month on the books a year ago on the same date, minus revenue on the books today.", from: "stays (booked, cancelled, rates)" },
  openFix: { label: "Repairs open", definition: "Repairs reported and not yet done.", from: "tickets" },
});

function fig(key, value, unit, text, extra = {}) {
  const d = DEFS[key];
  if (!d) throw new Error(`no definition for ${key}`);
  const out = { value, unit, text, label: d.label, definition: d.definition, from: d.from };
  if (d.term) out.term = d.term;
  return Object.assign(out, extra);
}
const nightsText = (n) => format.plural(n, "night");
/** How full a month is, in words, against its plan: "Half full, as planned." Within two points of the plan counts as planned. */
export function fullLine(now, plan) {
  const half = Math.abs(now - 0.5) < 0.015;
  const head = half ? "Half full" : `${format.pct(now)} full`;
  if (!Number.isFinite(plan) || plan <= 0) return `${head}.`;
  const d = now - plan;
  return `${head}, ${Math.abs(d) <= 0.02 ? "as planned" : `plan ${format.pct(plan)}`}.`;
}

export const GLOSSARY = Object.freeze([
  { plain: "How full", term: "Occupancy", definition: "Nights sold out of nights open for sale." },
  { plain: "Average price per night", term: "ADR (average daily rate)", definition: "Revenue divided by nights sold." },
  { plain: "Last year at this date", term: "Pace, same time last year", definition: "Bookings for a month compared with the bookings the same month had a year ago on the same date." },
  { plain: "Nights sold", term: "Room nights on the books", definition: "Nights booked and not cancelled, past and future." },
  { plain: "Booking platforms", term: "OTA (online travel agency)", definition: "Websites that sell many hotels and take a commission on each stay." },
  { plain: "Booked with us", term: "Direct share", definition: "Bookings on our own website or by phone and e-mail, with no commission." },
  { plain: "Free nights the minimum stay blocks", term: "Orphan nights", definition: "Gaps between bookings shorter than the minimum stay." },
]);

// ---------------------------------------------------------------------------------------------
// Preparing the records
// ---------------------------------------------------------------------------------------------

/** Does the stay count as booked on date `asOf`: booked by then and not cancelled by then. */
export const bookedOn = (s, asOf) => s.booked <= asOf && (!s.cancelled || s.cancelled > asOf);

function prepare(data) {
  const today = data.meta.dataDate;
  const houses = [...data.houses].sort((a, b) => (a.id < b.id ? -1 : 1));
  const houseById = new Map(houses.map((h) => [h.id, h]));
  const live = data.stays.filter((s) => bookedOn(s, today));
  const occupancy = new Map(houses.map((h) => [h.id, new Map()])); // house -> night -> stay
  for (const s of live) for (const n of stayNights(s)) occupancy.get(s.house).set(n, s);
  const priceRow = new Map(data.prices.map((p) => [p.house, p]));
  const channelById = new Map(data.channels.map((c) => [c.id, c]));
  const repairs = data.tickets.filter((t) => t.outOfOrder);

  /** Why a house is out of sale that night, or null: a planned closure or a repair. */
  const closedBy = (hid, night) => {
    const c = data.closures.find((x) => x.house === hid && night >= x.from && night <= x.to);
    if (c) return { kind: "closure", id: c.id, reason: c.reason, until: c.to, backInSale: addDays(c.to, 1) };
    const t = repairs.find((x) => x.house === hid && night >= x.outOfOrder.from && night < x.outOfOrder.backInSale);
    if (t) return { kind: "repair", id: t.id, ticket: t, reason: t.what, until: addDays(t.outOfOrder.backInSale, -1), backInSale: t.outOfOrder.backInSale };
    return null;
  };
  const stayOn = (hid, night) => occupancy.get(hid).get(night) || null;
  /** State of a house on a night: "booked" beats "closed" beats "free". */
  const stateOn = (hid, night) => (stayOn(hid, night) ? "booked" : closedBy(hid, night) ? "closed" : "free");
  const calendar = (hid, night, field) => {
    const row = priceRow.get(hid);
    if (!row) return null;
    const k = daysBetween(row.from, night);
    return k >= 0 && k < row[field].length ? row[field][k] : null;
  };
  const priceOn = (hid, night) => calendar(hid, night, "price");
  const minStayOn = (hid, night) => {
    const m = calendar(hid, night, "minStay");
    if (m !== null) return m;
    const s = seasonOf(data.seasons, night);
    return s ? data.seasonInfo[s].minStay : 1;
  };
  const priceEnd = (hid) => {
    const row = priceRow.get(hid);
    return row ? addDays(row.from, row.price.length - 1) : today;
  };
  return { data, today, houses, houseById, live, stayOn, stateOn, closedBy, priceOn, minStayOn, priceEnd, channelById };
}

// ---------------------------------------------------------------------------------------------
// Counting a month (as booked on a given date)
// ---------------------------------------------------------------------------------------------

/**
 * Nights and revenue of month `m` as they stood on date `asOf`, optionally for one house.
 * @returns {{nights:number, revenue:number, byChannel:Object<string,{nights:number,revenue:number}>, stays:string[]}}
 */
export function monthOnBooks(data, m, asOf, houseId = null) {
  const out = { nights: 0, revenue: 0, byChannel: {}, stays: [] };
  for (const c of data.channels) out.byChannel[c.id] = { nights: 0, revenue: 0 };
  for (const s of data.stays) {
    if (houseId && s.house !== houseId) continue;
    if (!bookedOn(s, asOf)) continue;
    let used = false;
    s.rates.forEach((rate, k) => {
      if (!addDays(s.arrival, k).startsWith(m)) return;
      used = true;
      out.nights += 1;
      out.revenue += rate;
      out.byChannel[s.channel].nights += 1;
      out.byChannel[s.channel].revenue += rate;
    });
    if (used) out.stays.push(s.id);
  }
  return out;
}

function planOf(data, m, houseId = null) {
  const rows = data.plan.filter((p) => p.month === m && (!houseId || p.house === houseId));
  return { nights: sum(rows, (p) => p.nights), revenue: sum(rows, (p) => p.revenue), rows: rows.length };
}

/** House-nights of month m that are open: all nights minus nights closed with nobody booked. */
function openNights(ctx, m, houseId = null) {
  let n = 0;
  for (const h of ctx.houses) {
    if (houseId && h.id !== houseId) continue;
    for (const night of nightsOfMonth(m)) if (ctx.stateOn(h.id, night) !== "closed") n++;
  }
  return n;
}
/** House-nights of month m outside planned closures (what the plan could count on). */
function plannedOpenNights(ctx, m) {
  let n = 0;
  for (const h of ctx.houses) for (const night of nightsOfMonth(m)) {
    const c = ctx.closedBy(h.id, night);
    if (!c || c.kind !== "closure") n++;
  }
  return n;
}

const ratio = (a, b) => (b ? a / b : null);
const change = (a, b) => (b ? a / b - 1 : null);

// ---------------------------------------------------------------------------------------------
// Today
// ---------------------------------------------------------------------------------------------

const STATE_LABEL = { booked: "Guests tonight", free: "Free tonight", closed: "Closed tonight" };

function todayOf(ctx) {
  const t = ctx.today;
  const per = ctx.houses.map((h) => {
    const state = ctx.stateOn(h.id, t);
    const stay = ctx.stayOn(h.id, t);
    const arrival = ctx.live.find((s) => s.house === h.id && s.arrival === t) || null;
    const departure = ctx.live.find((s) => s.house === h.id && departureOf(s) === t) || null;
    const closed = ctx.closedBy(h.id, t);
    return { houseId: h.id, state, stay, arrival, departure, closed };
  });
  const withGuests = per.filter((p) => p.state === "booked");
  const closed = per.filter((p) => p.state === "closed");
  const free = per.filter((p) => p.state === "free");
  const open = ctx.houses.length - closed.length;
  const guests = sum(withGuests, (p) => p.stay.guests);
  const move = (p, s) => ({ stayId: s.id, houseId: p.houseId, house: ctx.houseById.get(p.houseId).name, guests: s.guests, nights: s.nights,
    channel: s.channel });
  const arrivals = per.filter((p) => p.arrival).map((p) => ({ ...move(p, p.arrival), text: `${format.plural(p.arrival.guests, "guest")} ${p.arrival.guests === 1 ? "arrives" : "arrive"} today` }));
  const departures = per.filter((p) => p.departure).map((p) => ({ ...move(p, p.departure), text: `${format.plural(p.departure.guests, "guest")} ${p.departure.guests === 1 ? "leaves" : "leave"} today` }));
  // The short line under the figure: "Nine guests. Six houses are free, one is closed."
  const guestPart = guests === 0 ? "Nobody tonight." : `${capital(words(guests))} ${guests === 1 ? "guest" : "guests"}.`;
  const freePart = free.length === 0 ? "No house is free" : free.length === 1 ? "One house is free" : `${capital(words(free.length))} houses are free`;
  const closedPart = closed.length === 0 ? "" : `, ${words(closed.length)} ${closed.length === 1 ? "is" : "are"} closed`;
  const short = `${guestPart} ${freePart}${closedPart}.`;

  // Tomorrow, for housekeeping: the houses whose guests leave (to clean) and the stays that arrive.
  const tm = addDays(t, 1);
  const name = (s) => ctx.houseById.get(s.house).name;
  const leaveTm = ctx.live.filter((s) => departureOf(s) === tm);
  const arriveTm = ctx.live.filter((s) => s.arrival === tm);
  const names = (list) => (list.length > 1 ? `${list.slice(0, -1).map(name).join(", ")} and ${name(list[list.length - 1])}` : name(list[0]));
  const parts = [leaveTm.length ? `guests leave ${names(leaveTm)}` : "", arriveTm.length ? `${leaveTm.length ? "" : "guests "}arrive at ${names(arriveTm)}` : ""].filter(Boolean);
  const tomorrow = {
    leave: leaveTm.map((s) => ({ stayId: s.id, houseId: s.house, house: name(s), guests: s.guests })),
    arrive: arriveTm.map((s) => ({ stayId: s.id, houseId: s.house, house: name(s), guests: s.guests, nights: s.nights })),
    text: parts.length ? `Tomorrow, ${parts.join(" and ")}.` : "Tomorrow, nobody arrives or leaves.",
  };

  const closedText = closed.map((p) => `${ctx.houseById.get(p.houseId).name} is closed (${p.closed.reason.toLowerCase()})`);
  const sentence = `${capital(words(withGuests.length))} of ${words(open)} open houses have guests tonight; ` +
    `${words(arrivals.length)} ${arrivals.length === 1 ? "arrives" : "arrive"} today and ${words(departures.length)} ${departures.length === 1 ? "leaves" : "leave"}.` +
    (closedText.length ? ` ${closedText.join("; ")}.` : "");

  return {
    date: t,
    dateText: format.longDate(t),
    houses: fig("houses", ctx.houses.length, "houses", format.count(ctx.houses.length)),
    withGuests: fig("withGuests", withGuests.length, "houses", format.count(withGuests.length)),
    free: fig("freeTonight", free.length, "houses", format.count(free.length)),
    closed: fig("closedTonight", closed.length, "houses", format.count(closed.length)),
    open: open,
    howFull: fig("howFullTonight", ratio(withGuests.length, open), "share", format.pct(ratio(withGuests.length, open)), { count: withGuests.length, of: open }),
    guests: fig("guestsTonight", guests, "guests", format.count(guests)),
    arrivalsCount: fig("arrivals", arrivals.length, "stays", format.count(arrivals.length)),
    departuresCount: fig("departures", departures.length, "stays", format.count(departures.length)),
    arrivals,
    departures,
    byHouse: Object.fromEntries(per.map((p) => [p.houseId, p])),
    sentence,
    short,
    tomorrow,
  };
}

// ---------------------------------------------------------------------------------------------
// The month against plan and last year
// ---------------------------------------------------------------------------------------------

function compare(key, unit, now, plan, lastYear, lastYearFinal, fmt) {
  return fig(key, now, unit, fmt(now), {
    plan: plan === null ? null : { value: plan, text: fmt(plan) },
    lastYear: lastYear === null ? null : { value: lastYear, text: fmt(lastYear) },
    lastYearFinal: lastYearFinal === null ? null : { value: lastYearFinal, text: fmt(lastYearFinal) },
    vsPlan: { value: change(now, plan), text: format.change(change(now, plan)) },
    vsLastYear: { value: change(now, lastYear), text: format.change(change(now, lastYear)) },
  });
}

function monthOf_(ctx, m) {
  const { data, today } = ctx;
  const lyDate = sameDayLastYear(today);
  const ly = addMonths(m, -12);
  const now = monthOnBooks(data, m, today);
  const atDate = monthOnBooks(data, ly, lyDate);
  const final = monthOnBooks(data, ly, today);
  const plan = planOf(data, m);
  const open = openNights(ctx, m);
  const openPlan = plannedOpenNights(ctx, m);
  const openLy = openNights(ctx, ly);
  const price = (x) => ratio(x.revenue, x.nights);

  const website = now.byChannel.website.revenue;
  const direct = website + now.byChannel.direct.revenue;
  const lyWebsite = ratio(atDate.byChannel.website.revenue, atDate.revenue);
  const channels = data.channels.map((c) => {
    const x = now.byChannel[c.id];
    const commission = x.revenue * c.commission;
    return { id: c.id, label: c.label, commissionRate: c.commission,
      nights: fig("nightsSold", x.nights, "nights", format.count(x.nights)),
      revenue: fig("revenue", x.revenue, "EUR", format.money(x.revenue)),
      share: { value: ratio(x.revenue, now.revenue), text: format.pct(ratio(x.revenue, now.revenue)) },
      commission: fig("commission", commission, "EUR", format.money(commission)) };
  });
  const commission = sum(channels, (c) => c.commission.value);

  // Nights still free in the month, from tonight to its last night.
  let freeLeft = 0;
  for (const h of ctx.houses) for (const n of nightsOfMonth(m)) if (n >= today && ctx.stateOn(h.id, n) === "free") freeLeft++;
  const toPlan = Math.max(0, plan.nights - now.nights);
  const stayed = sum(ctx.live, (s) => stayNights(s).filter((n) => n.startsWith(m) && n < today).length);

  const byHouse = ctx.houses.map((h) => {
    const x = monthOnBooks(data, m, today, h.id);
    const p = planOf(data, m, h.id);
    return { houseId: h.id, house: h.name,
      nights: fig("nightsSold", x.nights, "nights", format.count(x.nights)),
      plan: { nights: p.nights, revenue: p.revenue, nightsText: format.count(p.nights), revenueText: format.money(p.revenue) },
      revenue: fig("revenue", x.revenue, "EUR", format.money(x.revenue)),
      vsPlanNights: { value: x.nights - p.nights, text: format.diff(x.nights - p.nights) },
      howFull: { value: ratio(x.nights, openNights(ctx, m, h.id)), text: format.pct(ratio(x.nights, openNights(ctx, m, h.id))) } };
  });

  const name = format.monthName(m);
  const nightsVsPlan = now.nights - plan.nights;
  const nightsVsLy = now.nights - atDate.nights;
  const lyPart = nightsVsLy >= 0 ? `${words(nightsVsLy)} more than last year at this date` : `${words(-nightsVsLy)} fewer than last year at this date`;
  const planPart = nightsVsPlan >= 0
    ? `${words(nightsVsPlan)} more than the plan for the whole month`
    : `${words(-nightsVsPlan)} short of the plan`;
  const aim = data.meta.targets.websiteShare;
  const sentence = `${name} has ${nightsText(now.nights)} sold: ${lyPart}, ${planPart}. ` +
    `${format.pct(ratio(website, now.revenue))} of the revenue came through our website, against an aim of ${format.pct(aim)}.`;

  const revenue = compare("revenue", "EUR", now.revenue, plan.revenue, atDate.revenue, final.revenue, format.money);
  const nightsSold = compare("nightsSold", "nights", now.nights, plan.nights, atDate.nights, final.nights, format.count);
  const averagePrice = compare("averagePrice", "EUR per night", price(now), price(plan), price(atDate), price(final), format.money);
  // Against plan in words, never a bare "0%": within one per cent of the plan revenue is "on plan".
  const vp = revenue.vsPlan.value;
  revenue.verdict = vp === null ? "without a plan" : Math.abs(vp) <= RULES.onPlan ? "on plan" : vp > 0 ? "ahead of plan" : "behind plan";
  const lyMoney = now.revenue - atDate.revenue;
  const moreLess = (x) => `${format.money(Math.abs(x))} ${x >= 0 ? "more" : "less"}`;
  revenue.sayShort = `${capital(revenue.verdict)}, and ${moreLess(lyMoney)} than a year ago.`;

  const nightsWord = Math.abs(nightsVsPlan) <= 1 ? "on plan" : nightsVsPlan < 0 ? `${words(-nightsVsPlan)} short` : `${words(nightsVsPlan)} over`;
  const title = `Revenue is ${revenue.verdict}; nights are ${nightsWord}.`;
  // The first screen's month block, under the big revenue figure: nights, price and website, each against the plan.
  const avgDiff = roundTo(price(now)) - roundTo(price(plan));
  const webShare = ratio(website, now.revenue);
  const lines = [
    `${nightsText(now.nights)} sold, ${Math.abs(nightsVsPlan) <= 1 ? "as planned" : `${words(Math.abs(nightsVsPlan))} ${nightsVsPlan < 0 ? "short of" : "over"} plan`}.`,
    `${format.money(price(now))} a night on average, ${avgDiff === 0 ? "as planned" : `${format.money(Math.abs(avgDiff))} ${avgDiff > 0 ? "above" : "below"} plan`}.`,
    `${format.pct(webShare)} of revenue through our website, aim ${format.pct(aim)}.`,
    fullLine(ratio(now.nights, open), ratio(plan.nights, openPlan)),
  ];

  // Four rows on one scale: per cent of the plan (the website row: per cent of the aim).
  const fewerMore = (x, a, b) => `${format.count(Math.abs(x))} ${x >= 0 ? a : b}`;
  const aboveBelow = (x) => `${format.money(Math.abs(x))} ${x >= 0 ? "above" : "below"}`;
  const avgNow = price(now), avgPlan = price(plan), avgLy = price(atDate);
  const webNow = ratio(website, now.revenue);
  const compareRows = [
    { key: "revenue", label: "Revenue", valueText: revenue.text, against: "plan",
      ratioPlan: ratio(now.revenue, plan.revenue), ratioLastYear: ratio(atDate.revenue, plan.revenue),
      say: `${capital(revenue.verdict)}. ${moreLess(lyMoney)} than last year.` },
    { key: "nightsSold", label: "Nights sold", valueText: nightsSold.text, against: "plan",
      ratioPlan: ratio(now.nights, plan.nights), ratioLastYear: ratio(atDate.nights, plan.nights),
      say: `${nightsVsPlan === 0 ? "As planned" : fewerMore(nightsVsPlan, "more than planned", "fewer than planned")}, ${fewerMore(nightsVsLy, "more", "fewer")} than last year.` },
    { key: "averagePrice", label: "Average price per night", valueText: averagePrice.text, against: "plan",
      ratioPlan: ratio(avgNow, avgPlan), ratioLastYear: ratio(avgLy, avgPlan),
      say: `${aboveBelow(roundTo(avgNow) - roundTo(avgPlan))} plan, ${aboveBelow(roundTo(avgNow) - roundTo(avgLy))} last year.` },
    { key: "website", label: "Through our website", valueText: format.pct(webNow), against: "aim",
      ratioPlan: ratio(webNow, aim), ratioLastYear: ratio(lyWebsite, aim),
      say: `Aim ${format.pct(aim)}, last year ${format.pct(lyWebsite)}.` },
  ];

  return {
    month: m,
    label: format.month(m),
    asOf: today,
    lastYearDate: lyDate,
    nightsSold,
    averagePrice,
    revenue,
    title,
    lines,
    compare: compareRows,
    howFull: compare("howFullMonth", "share", ratio(now.nights, open), ratio(plan.nights, openPlan), ratio(atDate.nights, openLy), ratio(final.nights, openLy), format.pct),
    revenuePerNightOpen: compare("revenuePerNightOpen", "EUR per night", ratio(now.revenue, open), ratio(plan.revenue, openPlan), ratio(atDate.revenue, openLy), ratio(final.revenue, openLy), format.money),
    openNights: open,
    stayedNights: stayed,
    toComeNights: now.nights - stayed,
    freeNightsLeft: fig("freeNights", freeLeft, "nights", format.count(freeLeft), { definition: "Nights from tonight to the end of the month when a house is open and nobody is booked." }),
    nightsToPlan: { value: toPlan, text: format.count(toPlan) },
    website: fig("websiteShare", ratio(website, now.revenue), "share", format.pct(ratio(website, now.revenue)), {
      revenue: website, target: { value: data.meta.targets.websiteShare, text: format.pct(data.meta.targets.websiteShare) },
      lastYear: { value: lyWebsite, text: format.pct(lyWebsite) } }),
    direct: fig("directShare", ratio(direct, now.revenue), "share", format.pct(ratio(direct, now.revenue)), { revenue: direct }),
    commission: fig("commission", commission, "EUR", format.money(commission)),
    channels,
    byHouse,
    stays: now.stays,
    sentence,
  };
}

/** Each month from January of the data day’s year to three months after the data day’s month. */
function monthsOf(ctx) {
  const { data, today } = ctx;
  const cur = monthOf(today);
  const first = `${today.slice(0, 4)}-01`;
  const last = addMonths(cur, 3);
  const lyDate = sameDayLastYear(today);
  const out = [];
  for (let m = first; m <= last; m = addMonths(m, 1)) {
    const now = monthOnBooks(data, m, today);
    const ly = addMonths(m, -12);
    const final = monthOnBooks(data, ly, today);
    const atDate = monthOnBooks(data, ly, lyDate);
    const plan = planOf(data, m);
    const kind = m < cur ? "past" : m === cur ? "current" : "future";
    const open = openNights(ctx, m);
    out.push({
      month: m, label: format.monthShort(m), name: format.month(m), kind,
      nights: now.nights, revenue: now.revenue, howFull: ratio(now.nights, open), openNights: open,
      plan: plan.rows ? { nights: plan.nights, revenue: plan.revenue } : null,
      lastYear: { nights: final.nights, revenue: final.revenue },
      lastYearAtThisDate: kind === "past" ? null : { nights: atDate.nights, revenue: atDate.revenue },
      text: { nights: format.count(now.nights), revenue: format.money(now.revenue), howFull: format.pct(ratio(now.nights, open)) },
    });
  }
  return out;
}

// ---------------------------------------------------------------------------------------------
// The next two weeks
// ---------------------------------------------------------------------------------------------

/**
 * Free runs a minimum stay blocks: for each house, runs of free nights starting in the window, with a booked or
 * closed night on both sides, shorter than the minimum stay of their first night. A run that reaches the end of
 * the published prices does not count (what follows is not known), nor does one that was already free last night
 * (it is a free spell the minimum stay did not make).
 */
function gapsOf(ctx, from, nights) {
  const gaps = [];
  for (const h of ctx.houses) {
    const end = ctx.priceEnd(h.id);
    let k = 0;
    while (k < nights) {
      const start = addDays(from, k);
      if (ctx.stateOn(h.id, start) !== "free") { k++; continue; }
      let len = 0;
      while (addDays(start, len) <= end && ctx.stateOn(h.id, addDays(start, len)) === "free") len++;
      const bounded = addDays(start, len) <= end && ctx.stateOn(h.id, addDays(start, -1)) !== "free";
      const min = ctx.minStayOn(h.id, start);
      if (bounded && len < min) {
        const list = Array.from({ length: len }, (_, i) => addDays(start, i));
        gaps.push({ houseId: h.id, house: h.name, nights: list, minStay: min,
          value: sum(list, (n) => ctx.priceOn(h.id, n) || 0) });
      }
      k += len;
    }
  }
  return gaps;
}

function twoWeeksOf(ctx) {
  const n = RULES.windowNights;
  const from = ctx.today;
  const to = addDays(from, n - 1);
  const nights = Array.from({ length: n }, (_, k) => {
    const d = addDays(from, k);
    return { date: d, weekday: format.weekdayShort(d), day: +d.slice(8), text: format.day(d), weekend: isWeekendNight(d), tonight: k === 0, named: d.slice(5) in NIGHT_NAMES };
  });
  const gaps = gapsOf(ctx, from, n);
  const gapNight = new Set(gaps.flatMap((g) => g.nights.map((x) => `${g.houseId}|${x}`)));
  const houses = ctx.houses.map((h) => {
    const cells = nights.map(({ date }) => {
      const state = ctx.stateOn(h.id, date);
      const stay = ctx.stayOn(h.id, date);
      const closed = ctx.closedBy(h.id, date);
      return {
        date, state,
        stayId: stay ? stay.id : null,
        arrival: stay ? stay.arrival === date : false,
        guests: stay ? stay.guests : null,
        price: state === "free" ? ctx.priceOn(h.id, date) : null,
        minStay: state === "free" ? ctx.minStayOn(h.id, date) : null,
        blocked: gapNight.has(`${h.id}|${date}`),
        closedReason: state === "closed" ? closed.reason : null,
        problem: state === "booked" && closed ? closed.reason : null, // guests booked in a house out of sale
      };
    });
    const count = (st) => cells.filter((c) => c.state === st).length;
    const freeValue = sum(cells.filter((c) => c.state === "free"), (c) => c.price || 0);
    return { houseId: h.id, house: h.name, cells,
      booked: count("booked"), free: count("free"), closed: count("closed"), blocked: cells.filter((c) => c.blocked).length,
      freeValue: { value: freeValue, text: format.money(freeValue) } };
  });
  const free = sum(houses, (h) => h.free);
  const booked = sum(houses, (h) => h.booked);
  const closed = sum(houses, (h) => h.closed);
  const value = sum(houses, (h) => h.freeValue.value);
  const blocked = sum(houses, (h) => h.blocked);
  const perNight = nights.map((x, k) => ({ date: x.date, free: houses.filter((h) => h.cells[k].state === "free").length,
    booked: houses.filter((h) => h.cells[k].state === "booked").length, closed: houses.filter((h) => h.cells[k].state === "closed").length }));
  // Each house's strip as runs: a stay (cut at the window's edges), a single free night, a run of closed nights.
  for (const h of houses) {
    const segs = [];
    h.cells.forEach((c, k) => {
      const last = segs[segs.length - 1];
      if (c.state === "booked") {
        if (last && last.kind === "stay" && last.stayId === c.stayId) { last.nights++; if (c.problem) last.problem = true; return; }
        const stay = ctx.stayOn(h.houseId, c.date);
        const seg = { kind: "stay", from: k, nights: 1, stayId: c.stayId, arrivesToday: stay.arrival === from, startsBefore: stay.arrival < c.date, guests: c.guests };
        if (c.problem) seg.problem = true;
        segs.push(seg);
      } else if (c.state === "closed") {
        if (last && last.kind === "closed") { last.nights++; return; }
        segs.push({ kind: "closed", from: k, nights: 1, reason: c.closedReason });
      } else {
        segs.push({ kind: "free", from: k, nights: 1, blocked: c.blocked });
      }
    });
    // A stay with guests in a house out of order: the whole stay is the problem, named from the repair.
    for (const s of segs) if (s.kind === "stay" && s.problem) {
      const stay = ctx.data.stays.find((x) => x.id === s.stayId);
      const t = stayNights(stay).map((n) => ctx.closedBy(h.houseId, n)).find((x) => x && x.ticket);
      s.problemShort = t && t.ticket.effect ? capital(t.ticket.effect) : "Out of order";
    }
    h.segments = segs;
  }
  const sizes = [...new Set(ctx.houses.map((h) => h.sleeps))].sort((a, b) => a - b);
  const groups = sizes.map((n) => ({ sleeps: n, houseIds: ctx.houses.filter((h) => h.sleeps === n).map((h) => h.id) }));
  const order = groups.flatMap((g) => g.houseIds);
  // The title: the free nights to sell and, when a night has no free house, that it is full.
  const full = perNight.filter((p) => p.free === 0).map((p) => NIGHT_NAMES[p.date.slice(5)] || format.day(p.date));
  const fullPart = full.length === 0 ? "" : full.length === 1 ? ` ${full[0]} is full.` : ` ${full.slice(0, -1).join(", ")} and ${full[full.length - 1]} are full.`;
  const titleStrong = `${format.count(free)} free ${free === 1 ? "night" : "nights"}`;
  const title = `${titleStrong} to sell, worth ${format.money(value)}.${fullPart}`;
  const most = [...houses].sort((a, b) => b.free - a.free || (a.houseId < b.houseId ? -1 : 1))[0];
  const sentence = `${capital(words(free))} free nights in the next two weeks, worth ${format.money(value)} at today’s prices. ` +
    `${most.house} has the most: ${words(most.free)}.` + (blocked ? ` ${capital(words(blocked))} of them cannot be sold under the minimum stay.` : "");
  return {
    from, to, label: `${format.dayMonth(from)} to ${format.dayMonth(to)}`,
    heading: monthOf(from) === monthOf(to) ? `Next two weeks, ${+from.slice(8)} to ${+to.slice(8)} ${format.monthName(monthOf(to))}`
      : `Next two weeks, ${+from.slice(8)} ${format.monthName(monthOf(from))} to ${+to.slice(8)} ${format.monthName(monthOf(to))}`,
    nights, houses, perNight, gaps, order, groups, title, titleStrong,
    houseNights: ctx.houses.length * n,
    free: fig("freeNights", free, "nights", format.count(free)),
    booked: fig("bookedNights", booked, "nights", format.count(booked)),
    closed: fig("closedNights", closed, "nights", format.count(closed)),
    freeValue: fig("freeValue", value, "EUR", format.money(value)),
    blocked: fig("gapNights", blocked, "nights", format.count(blocked)),
    sentence,
  };
}

// ---------------------------------------------------------------------------------------------
// Guest scores and repairs
// ---------------------------------------------------------------------------------------------

function reviewsOf(ctx) {
  const since = addDays(ctx.today, -RULES.scoreDays + 1);
  const stayById = new Map(ctx.data.stays.map((s) => [s.id, s]));
  const recent = ctx.data.reviews.filter((r) => r.date >= since && r.date <= ctx.today).map((r) => ({ ...r, house: stayById.get(r.stay).house }));
  const scoreOf = (list) => {
    const avg = list.length ? sum(list, (r) => r.score) / list.length : null;
    return fig("score", avg, "score", format.score(avg), { count: list.length, countText: format.plural(list.length, "review") });
  };
  const byHouse = Object.fromEntries(ctx.houses.map((h) => [h.id, scoreOf(recent.filter((r) => r.house === h.id))]));
  const answered = recent.filter((r) => r.answered).length;
  return { since, all: scoreOf(recent), byHouse, answered: { value: ratio(answered, recent.length), text: format.pct(ratio(answered, recent.length)) }, stayById };
}

function repairsOf(ctx) {
  const open = ctx.data.tickets.filter((t) => !t.closed && t.opened <= ctx.today);
  const URG = { urgent: 0, soon: 1, routine: 2 };
  const list = open.sort((a, b) => URG[a.urgency] - URG[b.urgency] || (a.opened < b.opened ? -1 : 1)).map((t) => {
    const h = ctx.houseById.get(t.house);
    const days = daysBetween(t.opened, ctx.today);
    const part = t.fixDue ? `New part on ${format.day(t.fixDue)}` : "";
    const back = t.outOfOrder ? `guests again from ${format.day(t.outOfOrder.backInSale)}` : "";
    const after = part && back ? ` ${part}; ${back}.` : part ? ` ${part}.` : back ? ` ${capital(back)}.` : "";
    const shortWords = t.short || t.what;
    return { id: t.id, houseId: t.house, house: h.name, what: t.what, urgency: t.urgency, opened: t.opened, daysOpen: days,
      outOfOrder: t.outOfOrder, fixDue: t.fixDue || null, note: t.note,
      sentence: `${t.what}, reported ${format.day(t.opened)}.${after}`,
      short: `${shortWords}.${part ? ` ${part}.` : ""}`,
      reported: `${shortWords}, reported ${format.day(t.opened)}.` };
  });
  return { open: fig("openFix", list.length, "repairs", format.count(list.length)), list };
}

// ---------------------------------------------------------------------------------------------
// Decisions
// ---------------------------------------------------------------------------------------------

function decisionsOf(ctx, ctxReviews, twoWeeks) {
  const { data, today } = ctx;
  const out = [];
  const windowIndex = (d) => daysBetween(today, d);
  /** "26 and 27 Dec", "19, 20 and 21 Dec" (nights of one month), else each night in full */
  const nightList = (list) => {
    if (list.every((d) => monthOf(d) === monthOf(list[0]))) {
      const days = list.map((d) => String(+d.slice(8)));
      const head = days.length > 1 ? `${days.slice(0, -1).join(", ")} and ${days[days.length - 1]}` : days[0];
      return `${head} ${format.monthShort(monthOf(list[0]))}`;
    }
    const all = list.map(format.dayMonth);
    return `${all.slice(0, -1).join(", ")} and ${all[all.length - 1]}`;
  };
  /** "Saturday" within the coming week, else "Sat 19 Dec" */
  const onDay = (d) => (daysBetween(today, d) <= 6 ? WEEKDAYS[weekday(d)] : format.day(d));

  // 1. Guests booked into a house that is out of order: move them before they arrive.
  for (const t of data.tickets.filter((x) => !x.closed && x.outOfOrder)) {
    const affected = ctx.live.filter((s) => s.house === t.house && departureOf(s) > today &&
      stayNights(s).some((n) => n >= t.outOfOrder.from && n < t.outOfOrder.backInSale));
    for (const s of affected) {
      const h = ctx.houseById.get(s.house);
      const ns = stayNights(s).filter((n) => n >= today);
      const avg = sum(s.rates) / s.nights;
      const options = ctx.houses.filter((o) => o.id !== s.house && o.sleeps >= s.guests && ns.every((n) => ctx.stateOn(o.id, n) === "free"))
        .map((o) => ({ house: o, gap: Math.abs(sum(ns, (n) => ctx.priceOn(o.id, n) || 0) / ns.length - avg) }))
        .sort((a, b) => a.house.sleeps - b.house.sleeps || a.gap - b.gap || (a.house.id < b.house.id ? -1 : 1));
      const alt = options.length ? options[0].house : null;
      const value = sum(s.rates);
      const deadline = s.arrival > today ? addDays(s.arrival, -1) : today;
      const sentence = alt
        ? `${h.name} is out of order (${t.what.toLowerCase()}) when guests arrive on ${format.day(s.arrival)}: move them to ${alt.name}, free for all ${words(ns.length)} nights?`
        : `${h.name} is out of order (${t.what.toLowerCase()}) when guests arrive on ${format.day(s.arrival)}, and no other house is free for their stay: offer another date?`;
      const problem = t.effect ? `has ${t.effect}` : "is out of order";
      const arrive = s.arrival > today ? `guests arrive on ${onDay(s.arrival)}` : "guests are staying";
      const headline = `${h.name} ${problem}, and ${arrive}.`;
      const short = `${h.name} ${problem}, and ${arrive} for ${words(s.nights)} ${s.nights === 1 ? "night" : "nights"}. ` +
        (alt ? `Move them to ${alt.name}, which is free?` : "No house is free for them. Offer another date?");
      const pin = [{ houseId: h.id, from: s.arrival, index: windowIndex(s.arrival), nights: s.nights }];
      if (alt) pin.push({ houseId: alt.id, from: ns[0], index: windowIndex(ns[0]), nights: ns.length, move: true });
      out.push({ kind: "guests-in-closed-house", houseIds: alt ? [h.id, alt.id] : [h.id], sentence, headline, short, deadline, owner: ROLES.gm,
        ownerShort: ROLES.gm,
        cost: fig("stayValue", value, "EUR", format.money(value)),
        costText: `${format.money(value)} of booked stay at risk if the guests cancel${alt ? `, and ${alt.name} may be sold meanwhile` : ""}.`,
        costShort: `${format.money(value)} lost if they cancel.`,
        pin,
        from: [t.id, s.id], details: { stayId: s.id, ticketId: t.id, alternative: alt ? alt.id : null, alternatives: options.map((o) => o.house.id),
          backInSale: t.outOfOrder.backInSale, nights: ns } });
    }
  }

  // 2. Low reviews without an answer.
  const low = data.reviews.filter((r) => r.score <= RULES.lowReview && !r.answered && r.date <= today)
    .sort((a, b) => (a.date < b.date ? -1 : 1));
  if (low.length) {
    const r = low[0];
    const h = ctx.houseById.get(ctxReviews.stayById.get(r.stay).house);
    const deadline = addDays(r.date, RULES.answerWithinDays);
    const more = low.length > 1 ? ` (and ${words(low.length - 1)} more)` : "";
    const topic = r.topic ? ` for ${r.topic}` : "";
    const scored = `A guest scored ${h.name} ${r.score} out of ${data.meta.reviewScale}${topic}`;
    out.push({ kind: "unanswered-review", houseIds: [h.id], deadline, owner: ROLES.gm, ownerShort: ROLES.gm,
      sentence: `A guest scored ${h.name} ${r.score} out of ${data.meta.reviewScale}${topic} on ${format.day(r.date)}, and nobody has answered${more}: who replies?`,
      headline: `${scored}, and nobody has answered.`,
      short: `${scored}. Nobody has answered${more}. Reply today?`,
      cost: null, costText: "No money yet, but while it stays unanswered it sits at the top of the reviews that the next guests read.",
      costShort: "Unanswered, it stays at the top of the reviews.",
      pin: [{ houseId: h.id }],
      from: low.map((x) => x.id), details: { reviewIds: low.map((x) => x.id), note: r.note || null, score: r.score, date: r.date } });
  }

  // 3. A month starting soon that is well behind last year at this date.
  const lyDate = sameDayLastYear(today);
  const cur = monthOf(today);
  let worst = null;
  for (let m = addMonths(cur, 1); daysBetween(today, `${m}-01`) <= RULES.paceHorizonDays; m = addMonths(m, 1)) {
    const now = monthOnBooks(data, m, today);
    const then = monthOnBooks(data, addMonths(m, -12), lyDate);
    const c = change(now.nights, then.nights);
    if (c !== null && c <= -RULES.paceBehind && (!worst || c < worst.c)) worst = { m, now, then, c };
  }
  if (worst) {
    const gap = worst.then.revenue - worst.now.revenue;
    const fewer = worst.then.nights - worst.now.nights;
    const plan = planOf(data, worst.m);
    let deadline = addDays(`${worst.m}-01`, -RULES.paceDecideDaysBefore);
    if (deadline < today) deadline = today;
    const name = format.monthName(worst.m);
    const offer = SEASON_WORD[+worst.m.slice(5, 7) - 1];
    out.push({ kind: "month-behind", houseIds: [], deadline, owner: `${ROLES.revenue} with ${ROLES.marketing.toLowerCase()}`,
      ownerShort: `${ROLES.revenue.split(" ")[0]}, ${ROLES.marketing.toLowerCase()}`,
      sentence: `${name} has ${nightsText(worst.now.nights)} booked, ${words(fewer)} fewer than last year at this date: start a ${offer} offer on our website?`,
      headline: `${name} has ${words(fewer)} fewer nights booked than a year ago.`,
      short: `${name} has ${nightsText(worst.now.nights)} booked, ${words(fewer)} fewer than a year ago. Start a ${offer} offer on our website?`,
      cost: fig("paceGap", gap, "EUR", format.money(gap)),
      costText: `${format.money(gap)} behind last year at this date, with a plan of ${nightsText(plan.nights)} for the month; every week without an offer leaves less time to sell.`,
      costShort: `${format.money(gap)} behind last year.`,
      pin: [{ month: worst.m }],
      from: [...worst.now.stays], details: { month: worst.m, nights: worst.now.nights, lastYearNights: worst.then.nights, change: worst.c, plan: plan.nights } });
  }

  // 4. Free nights the minimum stay blocks in the next two weeks.
  if (twoWeeks.gaps.length) {
    const g = twoWeeks.gaps;
    const value = sum(g, (x) => x.value);
    const nights = g.flatMap((x) => x.nights).sort();
    let deadline = addDays(nights[0], -RULES.gapDecideDaysBefore);
    if (deadline < today) deadline = today;
    const one = g.length === 1 ? g[0] : null;
    const sentence = one
      ? `${one.house} has ${words(one.nights.length)} free ${one.nights.length === 1 ? "night" : "nights"}, ${one.nights.map(format.dayMonth).join(" and ")}, that the ${one.minStay}-night minimum stay keeps from selling: allow ${words(one.nights.length)}-night stays?`
      : `${capital(words(nights.length))} free nights in ${words(new Set(g.map((x) => x.houseId)).size)} houses are shorter than the minimum stay: allow shorter stays for them?`;
    const headline = one
      ? `${one.house} has ${words(one.nights.length)} free ${one.nights.length === 1 ? "night" : "nights"} the minimum stay keeps from selling.`
      : `${capital(words(nights.length))} free nights are shorter than the minimum stay.`;
    const short = one
      ? `${one.house} is free on ${nightList(one.nights)}, but its minimum stay is ${words(one.minStay)} nights. Allow ${words(one.nights.length)}?`
      : `${capital(words(nights.length))} free nights in ${words(new Set(g.map((x) => x.houseId)).size)} houses are shorter than the minimum stay. Allow shorter stays?`;
    out.push({ kind: "blocked-nights", houseIds: [...new Set(g.map((x) => x.houseId))], deadline, owner: ROLES.revenue, ownerShort: ROLES.revenue.split(" ")[0],
      sentence, headline, short,
      cost: fig("freeValue", value, "EUR", format.money(value), { label: "Free nights at today’s prices" }),
      costText: `${format.money(value)} at today’s prices, lost night by night if nothing changes.`,
      costShort: `${format.money(value)} lost if nothing changes.`,
      pin: g.map((x) => ({ houseId: x.houseId, from: x.nights[0], index: windowIndex(x.nights[0]), nights: x.nights.length })),
      from: g.map((x) => x.houseId), details: { gaps: g, nightsText: one ? nightList(one.nights) : null } });
  }

  const KIND = ["guests-in-closed-house", "unanswered-review", "month-behind", "blocked-nights"];
  out.sort((a, b) => (a.deadline < b.deadline ? -1 : a.deadline > b.deadline ? 1 : 0) ||
    ((b.cost ? b.cost.value : -1) - (a.cost ? a.cost.value : -1)) || KIND.indexOf(a.kind) - KIND.indexOf(b.kind));
  return out.map((d, i) => {
    const deadlineText = format.deadline(d.deadline, today);
    const daysLeft = daysBetween(today, d.deadline);
    return {
      id: `D${i + 1}`, rank: i + 1, ...d,
      deadlineText,
      deadlineDate: format.day(d.deadline),
      daysLeft,
      when: daysLeft < 0 ? capital(deadlineText) : `By ${deadlineText}`,
      urgent: daysLeft <= RULES.urgentDays,
    };
  });
}

// ---------------------------------------------------------------------------------------------
// Houses: one line each
// ---------------------------------------------------------------------------------------------

function housesOf(ctx, today, month, twoWeeks, reviews, repairs, decisions) {
  const scores = ctx.houses.map((h) => reviews.byHouse[h.id].value).filter(isNum);
  const top = Math.max(...scores), bottom = Math.min(...scores);
  const rec = ctx.data.meta.reception.map;
  const inside = ctx.houses.filter((h) => h.setting === "inside the walls");
  /** Which side of its mark a house name sits on the plan: towards the open side, away from a near neighbour. */
  const side = (h) => {
    if (h.setting !== "inside the walls") return h.map.x < rec.x ? "start" : "end";
    if (h.map.x >= rec.x) return "start";
    const crowded = inside.some((o) => o.id !== h.id && o.map.x < h.map.x && h.map.x - o.map.x <= 15 && Math.abs(o.map.y - h.map.y) <= 8);
    return crowded ? "start" : "end";
  };
  const nightsWords = (n) => `${words(n)} ${n === 1 ? "night" : "nights"}`;
  return ctx.houses.map((h) => {
    const t = today.byHouse[h.id];
    const w = twoWeeks.houses.find((x) => x.houseId === h.id);
    const m = month.byHouse.find((x) => x.houseId === h.id);
    const score = reviews.byHouse[h.id];
    const issues = repairs.list.filter((r) => r.houseId === h.id);
    const mine = decisions.filter((d) => d.houseIds.includes(h.id));
    const decisionIds = mine.map((d) => d.id);
    let todayText = STATE_LABEL[t.state];
    if (t.state === "closed") todayText = `Closed tonight (${t.closed.reason.toLowerCase()})`;
    else if (t.arrival && t.departure) todayText = `${format.plural(t.departure.guests, "guest")} ${t.departure.guests === 1 ? "leaves" : "leave"} and ${format.count(t.arrival.guests)} ${t.arrival.guests === 1 ? "arrives" : "arrive"} today`;
    else if (t.arrival) todayText = `${format.plural(t.arrival.guests, "guest")} ${t.arrival.guests === 1 ? "arrives" : "arrive"} today`;
    else if (t.departure && t.state === "free") todayText = "Guests leave today, free tonight";
    const monthText = `${nightsText(m.nights.value)} sold in ${format.monthName(month.month)}, plan ${m.plan.nightsText}`;
    const line = `${h.name}: ${todayText.charAt(0).toLowerCase()}${todayText.slice(1)}; ${words(w.free)} free ${w.free === 1 ? "night" : "nights"} in the next two weeks; ${monthText}; score ${score.text}.`;

    // The detail that opens under the house's row: four short texts.
    const next = ctx.live.filter((s) => s.house === h.id && s.arrival > ctx.today).sort((a, b) => (a.arrival < b.arrival ? -1 : 1))[0] || null;
    let dToday;
    if (t.state === "closed") {
      const c = t.closed;
      const fix = c.ticket && c.ticket.fixDue ? ` The new part comes on ${format.day(c.ticket.fixDue)};` : "";
      dToday = `Closed. ${c.reason}.${fix}${fix ? " guests" : " Guests"} again from ${format.day(c.backInSale)}.`;
    } else if (t.arrival && t.departure) {
      dToday = `${format.plural(t.departure.guests, "guest")} left this morning; ${format.count(t.arrival.guests)} ${t.arrival.guests === 1 ? "arrives" : "arrive"} today for ${nightsWords(t.arrival.nights)}.`;
    } else if (t.arrival) {
      dToday = `${format.plural(t.arrival.guests, "guest")} ${t.arrival.guests === 1 ? "arrives" : "arrive"} today for ${nightsWords(t.arrival.nights)}.`;
    } else if (t.state === "booked") {
      dToday = `${format.plural(t.stay.guests, "guest")} ${t.stay.guests === 1 ? "is" : "are"} staying until ${format.day(departureOf(t.stay))}.`;
    } else {
      const left = t.departure ? `${format.plural(t.departure.guests, "guest")} left this morning. ` : "";
      const coming = !next ? " No guests are booked yet."
        : next.arrival === addDays(ctx.today, 1) ? ` ${format.plural(next.guests, "guest")} ${next.guests === 1 ? "arrives" : "arrive"} tomorrow for ${nightsWords(next.nights)}.`
          : ` The next guests arrive on ${format.day(next.arrival)}.`;
      const tonight = w.cells[0] && w.cells[0].state === "free" && isNum(w.cells[0].price) ? `, at ${format.money(w.cells[0].price)}` : "";
      dToday = `${left}Free tonight${tonight}.${coming}`;
    }
    const fixes = issues.filter((i) => !i.outOfOrder).map((i) => i.reported);
    if (fixes.length) dToday += ` ${fixes.join(" ")}`;

    const freeNights = w.cells.filter((c) => c.state === "free").map((c) => c.date);
    let dWeeks = w.free === 0 ? "No free nights."
      : w.free === 1 ? `1 free night, ${freeNights[0] === ctx.today ? "tonight" : format.day(freeNights[0])}, worth ${w.freeValue.text}.`
        : `${format.count(w.free)} free nights, worth ${w.freeValue.text}.`;
    for (const d of mine) {
      if (d.kind === "guests-in-closed-house" && d.pin[0].houseId === h.id) {
        const s = ctx.live.find((x) => x.id === d.details.stayId);
        dWeeks += ` Guests arrive on ${format.day(s.arrival)} for ${nightsWords(s.nights)} while the house is closed: see decision ${d.rank}.`;
      } else if (d.kind === "guests-in-closed-house") {
        const from = ctx.houseById.get(d.pin[0].houseId).name;
        const list = d.details.nights;
        const days = list.map((x) => String(+x.slice(8)));
        const dayText = `${days.length > 1 ? `${days.slice(0, -1).join(", ")} and ${days[days.length - 1]}` : days[0]} ${format.monthShort(monthOf(list[0]))}`;
        dWeeks += ` Free on ${dayText}, the nights the guests of ${from} need: see decision ${d.rank}.`;
      } else if (d.kind === "blocked-nights") {
        const g = d.details.gaps.find((x) => x.houseId === h.id);
        const days = g.nights.map((x) => String(+x.slice(8)));
        const dayText = `${days.length > 1 ? `${days.slice(0, -1).join(", ")} and ${days[days.length - 1]}` : days[0]} ${format.monthShort(monthOf(g.nights[0]))}`;
        dWeeks += ` ${capital(words(g.nights.length))} of them, ${dayText}, fall under the ${words(g.minStay)}-night minimum stay: see decision ${d.rank}.`;
      }
    }

    const planNights = m.plan.nights;
    const dMonth = `${nightsText(m.nights.value)} sold, ${m.nights.value === planNights ? "as planned" : `plan ${m.plan.nightsText}`}. Revenue ${m.revenue.text}, plan ${m.plan.revenueText}.`;

    let dGuests = score.count ? `${score.text} out of ${ctx.data.meta.reviewScale} from ${score.countText}` : "No reviews in the last year";
    if (isNum(score.value) && score.value === top) dGuests += ", the highest";
    else if (isNum(score.value) && score.value === bottom) dGuests += ", the lowest";
    dGuests += ".";
    for (const d of mine.filter((x) => x.kind === "unanswered-review")) {
      dGuests += ` A guest scored ${d.details.score} on ${format.day(d.details.date)}: see decision ${d.rank}.`;
    }

    const mapGuests = t.state === "booked" ? format.plural(t.stay.guests, "guest") : t.state === "closed" ? "closed" : null;
    return {
      id: h.id, name: h.name, sleeps: h.sleeps, bedrooms: h.bedrooms, setting: h.setting, walk: h.walk, map: h.map,
      walkText: `${roundTo(h.walk / 1000, 1).toFixed(1)} km`,
      today: { state: t.state, label: STATE_LABEL[t.state], text: todayText, guests: t.stay ? t.stay.guests : 0,
        arrival: t.arrival ? t.arrival.id : null, departure: t.departure ? t.departure.id : null, closedReason: t.closed ? t.closed.reason : null },
      twoWeeks: { cells: w.cells, segments: w.segments, free: w.free, booked: w.booked, closed: w.closed, blocked: w.blocked, freeValue: w.freeValue },
      month: { nights: m.nights, revenue: m.revenue, plan: m.plan, vsPlanNights: m.vsPlanNights, howFull: m.howFull },
      score,
      issues,
      decisions: decisionIds,
      ranks: mine.map((d) => d.rank),
      attention: decisionIds.length > 0 || issues.some((i) => i.urgency !== "routine"),
      line,
      detail: { today: dToday, twoWeeks: dWeeks, month: dMonth, guests: dGuests },
      buttonLabel: `${h.name}: ${t.state === "booked" ? "guests" : t.state} tonight, ${w.free === 0 ? "no free nights" : format.plural(w.free, "free night")} in the next two weeks`,
      mapLabel: side(h),
      mapGuests,
    };
  });
}

// ---------------------------------------------------------------------------------------------
// buildView
// ---------------------------------------------------------------------------------------------

/**
 * Everything the screen prints, counted from the records.
 * @param {object} data the parsed portfolio.json
 * @param {string} [lang] "it" for the Italian view (model-it.js): the same figures, the words in Italian.
 *   Without it (or with "en") the English view, as before.
 */
export function buildView(data, lang = "en") {
  const ctx = prepare(data);
  const today = todayOf(ctx);
  const month = monthOf_(ctx, monthOf(ctx.today));
  const months = monthsOf(ctx);
  const twoWeeks = twoWeeksOf(ctx);
  const reviews = reviewsOf(ctx);
  const repairs = repairsOf(ctx);
  const all = decisionsOf(ctx, reviews, twoWeeks);
  const decisions = all.slice(0, RULES.maxDecisions);
  const houses = housesOf(ctx, today, month, twoWeeks, reviews, repairs, decisions);
  const urgent = decisions[0] || null;

  // The headline in two parts: the month in one sentence, then the most urgent decision.
  const n = roundTo(Math.abs((month.revenue.vsLastYear.value || 0) * 100));
  const vsLy = month.revenue.vsLastYear.value === null ? "" : n < 1 ? " and level with last year"
    : ` and ${n}% ${month.revenue.vsLastYear.value > 0 ? "ahead of" : "behind"} last year`;
  const headMonth = `${format.monthName(month.month)} is ${month.revenue.verdict}${vsLy}.`;
  const headUrgent = urgent ? `Most urgent: ${urgent.headline}` : "Nothing needs a decision today.";

  // Months ahead: this month and the three after it, booked now against a year ago on this date.
  const ahead = months.filter((x) => x.kind !== "past").map((x) => {
    const d = decisions.find((y) => y.pin.some((p) => p.month === x.month));
    return { month: x.month, name: format.monthName(x.month), now: x.nights, ago: x.lastYearAtThisDate.nights,
      nowText: format.count(x.nights), agoText: format.count(x.lastYearAtThisDate.nights),
      plan: x.plan ? x.plan.nights : null, planText: x.plan ? format.count(x.plan.nights) : null, decision: d ? d.rank : null };
  });
  // The screen shows the months after this one (this month is the block of the first screen); the title speaks of those.
  const next = ahead.filter((r) => r.month !== month.month);
  const behind = next.filter((r) => r.now < r.ago).map((r) => r.name);
  const listed = behind.length > 1 ? `${behind.slice(0, -1).join(", ")} and ${behind[behind.length - 1]}` : behind[0];
  const aheadTitle = behind.length === 0 ? "Every month ahead is level with or ahead of last year on this date."
    : behind.length === 1 ? `Only ${listed} is behind where last year stood on this date.` : `${listed} are behind where last year stood on this date.`;
  const planned = ahead.filter((r) => r.month !== month.month && r.plan !== null);
  const plansText = planned.length ? `Plans: ${planned.map((r, i) => `${r.name} ${format.count(r.plan)}${i === 0 ? " nights" : ""}`).join(", ")}.` : "";

  // Guest score: the highest and lowest house.
  const scored = houses.filter((h) => isNum(h.score.value));
  const pickScore = (f) => { const h = scored.reduce((a, b) => (f(b.score.value, a.score.value) ? b : a)); return { houseId: h.id, house: h.name, text: h.score.text }; };
  const best = scored.length ? pickScore((x, y) => x > y) : null;
  const worst = scored.length ? pickScore((x, y) => x < y) : null;
  const scoreSay = `From ${reviews.all.countText}, ${reviews.answered.text} answered.` +
    (best && worst && best.houseId !== worst.houseId ? ` ${best.house} scores ${best.text}, ${worst.house} ${worst.text}.` : "");

  // The village tonight: the houses with guests are lit.
  const lit = houses.filter((h) => h.today.state === "booked");
  const farms = houses.filter((h) => h.setting !== "inside the walls");
  const farmState = (h) => (h.today.state === "booked" ? "has guests" : h.today.state === "closed" ? "is closed" : "is free");
  let farmPart = "";
  if (farms.length === 2 && farms.every((h) => h.today.state === farms[0].today.state)) {
    farmPart = farms[0].today.state === "booked" ? " Both farmhouses have guests." : ` The two farmhouses are ${farms[0].today.state === "closed" ? "closed" : "free"}.`;
  } else if (farms.length) farmPart = ` ${farms.map((h) => `${h.name} ${farmState(h)}`).join("; ")}.`;
  const villageTitle = `${lit.length === 0 ? "No house is" : lit.length === 1 ? "One house is" : `${capital(words(lit.length))} houses are`} lit tonight.${farmPart}`;
  const byState = (st) => houses.filter((h) => h.today.state === st).map((h) => h.name);
  const join = (l) => (l.length > 1 ? `${l.slice(0, -1).join(", ")} and ${l[l.length - 1]}` : l[0] || "");
  const villageDesc = `Plan of ${data.meta.town}.` + (lit.length ? ` Guests tonight in ${join(byState("booked"))}.` : "") +
    (byState("closed").length ? ` Closed: ${join(byState("closed"))}.` : "") + (byState("free").length ? ` Free: ${join(byState("free"))}.` : "");

  // The texts behind the info buttons, one per block. Each paragraph is a list of parts {plain, term, text}: the plain
  // word set apart, the trade term beside it (the only place trade terms appear), then the rest of the sentence.
  const mName = format.monthName(month.month);
  const lyMonth = addMonths(month.month, -12);
  const info = {
    tonight: [[{ plain: "How full", term: "occupancy", text: `: houses with guests out of the houses open tonight, ${today.howFull.count} of ${today.howFull.of} (${today.howFull.text}). Each house is let whole, so one booking fills it. A house under repair is not open.` }]],
    month: [
      [{ plain: "Revenue", text: `: what guests pay for the ${mName} nights booked so far, spent and to come, without VAT and tourist tax.` },
        { plain: " A year ago", term: "pace", text: `: what ${format.month(lyMonth)} had booked on ${format.longDate(month.lastYearDate).replace(/^\S+ /, "")}.` }],
      [{ plain: "Nights sold", term: "room nights on the books", text: `: ${format.count(month.nightsSold.value)} in all, ${format.count(month.stayedNights)} already spent and ${format.count(month.toComeNights)} still to come.` },
        { plain: " Average price per night", term: "ADR", text: ": revenue divided by nights sold." }],
      [{ plain: "Plan", text: ` for the whole of ${mName}: ${format.count(month.nightsSold.plan.value)} nights, ${month.averagePrice.plan.text} a night, ${month.revenue.plan.text}.` },
        { plain: " Through our website", term: "direct share", text: `: revenue booked on our own website; the aim is ${format.pct(data.meta.targets.websiteShare)}, last year ${month.website.lastYear.text}.` }],
      [{ plain: "How full", term: "occupancy", text: `: nights sold out of the nights the houses are open in ${mName}, ${month.howFull.text}; the plan ${month.howFull.plan.text}.` }],
      [{ plain: "Where the revenue came from", text: `: ${month.channels.map((c, i) => `${i ? c.label.toLowerCase() : c.label.replace(/^Our/, "our")} ${c.share.text}`).join(", ")}.` },
        { plain: " Booked with us", text: ` (website, phone and e-mail): ${month.direct.text}, with no commission.` },
        { plain: " Booking platforms", term: "OTA", text: ` and tour operators take a commission: ${month.commission.text} so far.` }],
    ],
    decisions: [[{ text: `At most ${words(RULES.maxDecisions)}, the nearest deadline first, then the most money. A filled number is due today or tomorrow. The grey line says what waiting costs. The numbers also sit on the chart of the next two weeks.` }]],
    book: [
      [{ text: "Each row is a house, each column a night, tonight first. Houses that sleep the same number stand together, so the house that can take another’s guests is close by." }],
      [{ plain: "Free nights", term: "availability", text: " are valued at today’s prices." },
        { plain: " Blocked nights", term: "orphan nights", text: ": crossed squares, free nights the minimum stay keeps from selling." },
        { text: " A dark edge marks guests who arrive today." }],
    ],
    compare: [[{ text: `Each bar is ${mName} as it stands this morning. The upright line is the plan, the ring last year on this date.` },
      { plain: " Through our website", term: "direct share", text: `: revenue booked on our own website; its line is the aim of ${format.pct(data.meta.targets.websiteShare)}.` }]],
    monthsAhead: [[{ plain: "Nights booked now", text: " for each month, against what the same month had booked a year ago on this date" }, { term: "pace", text: `. ${plansText}` }]],
    village: [[{ plain: "Lit", text: ": a house with guests tonight, with how many sleep there. An outlined house is free; a hatched one is closed." },
      { text: ` The lanes run from reception in the piazza. The two farmhouses are drawn below the walls, not to scale, with the walk from reception.` }]],
    guests: [[{ plain: "Guest score", text: `: the average of the guest reviews of the last ${format.count(RULES.scoreDays)} days, out of ${data.meta.reviewScale}.` },
      { plain: " Answered", text: ": reviews with a reply from us." }]],
  };
  const labels = { monthSoFar: `${mName}, as booked this morning`, monthPlan: `${mName} against the plan`, detailMonth: mName,
    monthsAhead: `The next ${words(next.length)} ${next.length === 1 ? "month" : "months"}` };

  const view = {
    meta: {
      title: "This morning at Borgo Montecalendro",
      property: data.meta.property,
      town: data.meta.town,
      kind: data.meta.kind,
      madeUp: data.meta.madeUp,
      disclaimer: data.meta.disclaimer,
      about: data.meta.about,
      money: data.meta.money,
      dataDate: ctx.today,
      dataDateText: format.longDate(ctx.today),
      reception: { ...data.meta.reception, mapLabel: "end" },
      asOfText: `Made-up data, as of the morning of ${format.longDate(ctx.today)}.`,
      note: `${data.meta.property} and its town are invented. Every figure here is made up for a work sample.`,
    },
    headline: {
      month: headMonth,
      urgent: headUrgent,
      sentence: `${headMonth} ${headUrgent}`,
      decisionId: urgent ? urgent.id : null,
      purpose: "The morning view of the houses: tonight, the month against plan, the free nights to sell, and what needs a decision.",
    },
    today,
    month,
    months,
    twoWeeks,
    decisions,
    moreDecisions: all.length - decisions.length,
    houses,
    monthsAhead: { rows: ahead, next, title: aheadTitle, plans: plansText },
    guestScore: { ...reviews.all, best, worst, say: scoreSay, scale: data.meta.reviewScale, scaleText: `out of ${data.meta.reviewScale}` },
    village: { title: villageTitle, desc: villageDesc },
    reviewsAnswered: reviews.answered,
    repairs,
    info,
    labels,
    roles: ROLES,
    rules: RULES,
    glossary: GLOSSARY,
  };
  return lang === "it" ? italianView(view, data) : view;
}
