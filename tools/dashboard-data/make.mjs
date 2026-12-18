// Made-up records of an invented albergo diffuso, Borgo Montecalendro, for the operating dashboard.
// node tools/dashboard-data/make.mjs          writes site/dashboard/data/portfolio.json
// node tools/dashboard-data/make.mjs --check  exits 1 if the file differs from what make() returns
//
// Plain node, no dependencies, no clock: a seeded random generator gives the same file on every run.
// The file holds only what a team records (houses, prices set, stays, closures, repairs, reviews, the plan).
// Every figure the screen shows is counted from these records by site/dashboard/js/model.js.
//
// How the stays come about:
//  1. For every house and every night from 1 Dec 2024 to 30 Jun 2027 a guest may arrive. The chance depends on
//     the season, the weekday (Thursday and Friday arrivals fill the weekend) and the house.
//  2. A stay has a length allowed by the season's minimum stay, a channel and a lead time drawn for that channel.
//     The booking date is the arrival minus the lead time. Only stays booked on or before the data day are kept:
//     the past is complete, the future holds what was on the books that morning.
//  3. Some stays are cancelled. A cancellation dated after the data day has not happened yet, so the stay stays.
//  4. Prices follow each house's band for the season of each night: weekdays near the bottom of the band,
//     Friday and Saturday and the festive peak nights at the top, tour operators at the bottom.
//  5. The situations the screen must show are shaped by rules (SHAPES, JANUARY_DIP, TICKETS_OPEN), never by hand.
import { writeFileSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

export const DATA_DATE = '2026-12-17';
const GEN_FROM = '2024-12-01';
const RECORDS_FROM = '2025-01-01';
const GEN_TO = '2027-06-30';
const PRICE_DAYS = 60;
const SEED = 20261217;

// ---------------------------------------------------------------------------------------------
// Small helpers (dates are ISO strings, days are counted in UTC)
// ---------------------------------------------------------------------------------------------
const DAY = 86400000;
const dn = (iso) => Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10)) / DAY;
const iso = (n) => new Date(n * DAY).toISOString().slice(0, 10);
const add = (d, n) => iso(dn(d) + n);
const wd = (d) => new Date(dn(d) * DAY).getUTCDay(); // 0 Sunday
const md = (d) => d.slice(5);
const round10 = (x) => Math.round(x / 10) * 10;
const round100 = (x) => Math.round(x / 100) * 100;

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------------------------------------------------------------------------------------------
// What the team set up: seasons, houses, channels, closures
// ---------------------------------------------------------------------------------------------
const SEASONS = [
  { season: 'festive', from: '12-19', to: '01-06' },
  { season: 'low', from: '01-07', to: '03-31' },
  { season: 'mid', from: '04-01', to: '06-14' },
  { season: 'high', from: '06-15', to: '09-15' },
  { season: 'mid', from: '09-16', to: '11-01' },
  { season: 'low', from: '11-02', to: '12-18' },
];
// Every free text a reader may meet has an Italian counterpart beside it, in an `it` object; the English fields
// and every figure stay as they are.
const SEASON_INFO = {
  low: { label: 'Low season', minStay: 2, it: { label: 'Bassa stagione' } },
  mid: { label: 'Mid season', minStay: 2, it: { label: 'Media stagione' } },
  high: { label: 'High season', minStay: 3, it: { label: 'Alta stagione' } },
  festive: { label: 'Christmas and New Year', minStay: 3, it: { label: 'Natale e Capodanno' } },
};
const PEAK_NIGHTS = ['12-24', '12-25', '12-31']; // priced at the top of the band

export function seasonOf(d) {
  const m = md(d);
  for (const s of SEASONS) {
    if (s.from <= s.to ? m >= s.from && m <= s.to : m >= s.from || m <= s.to) return s.season;
  }
  throw new Error(`no season for ${d}`);
}

// Bands for 2026; 2025 about 5 per cent lower, 2027 as 2026 (prices are set once a year in autumn).
const HOUSES = [
  { id: 'H01', name: 'Casa del Forno', sleeps: 2, bedrooms: 1, setting: 'inside the walls', walk: 60, map: { x: 46, y: 41 }, pull: 1.05, q: 9.2,
    band: { low: [180, 230], mid: [240, 300], high: [300, 360], festive: [260, 320] } },
  { id: 'H02', name: 'Casa delle Logge', sleeps: 4, bedrooms: 2, setting: 'inside the walls', walk: 120, map: { x: 58, y: 36 }, pull: 1.0, q: 9.0,
    band: { low: [260, 330], mid: [340, 420], high: [430, 520], festive: [380, 460] } },
  { id: 'H03', name: 'La Canonica', sleeps: 4, bedrooms: 2, setting: 'inside the walls', walk: 40, map: { x: 52, y: 52 }, pull: 1.1, q: 9.4,
    band: { low: [280, 350], mid: [360, 440], high: [460, 560], festive: [400, 490] } },
  { id: 'H04', name: 'Casa del Pievano', sleeps: 2, bedrooms: 1, setting: 'inside the walls', walk: 90, map: { x: 40, y: 56 }, pull: 0.95, q: 8.9,
    band: { low: [170, 220], mid: [230, 290], high: [290, 350], festive: [250, 310] } },
  { id: 'H05', name: 'Il Frantoio', sleeps: 6, bedrooms: 3, setting: 'inside the walls', walk: 180, map: { x: 64, y: 58 }, pull: 0.95, q: 8.8,
    band: { low: [340, 430], mid: [450, 560], high: [580, 700], festive: [500, 620] } },
  { id: 'H06', name: 'Il Granaio', sleeps: 4, bedrooms: 2, setting: 'inside the walls', walk: 150, map: { x: 35, y: 44 }, pull: 1.0, q: 9.1,
    band: { low: [240, 310], mid: [320, 400], high: [410, 500], festive: [360, 440] } },
  { id: 'H07', name: 'La Rimessa', sleeps: 2, bedrooms: 1, setting: 'inside the walls', walk: 70, map: { x: 56, y: 64 }, pull: 0.9, q: 8.7,
    band: { low: [160, 200], mid: [210, 270], high: [270, 330], festive: [230, 290] } },
  { id: 'H08', name: 'Palazzo del Podestà', sleeps: 6, bedrooms: 3, setting: 'inside the walls', walk: 30, map: { x: 48, y: 30 }, pull: 1.1, q: 9.5,
    band: { low: [420, 520], mid: [560, 680], high: [720, 860], festive: [620, 760] } },
  { id: 'H09', name: 'Podere Calendrino', sleeps: 8, bedrooms: 4, setting: 'outside the walls', walk: 900, map: { x: 18, y: 78 }, pull: 1.0, q: 9.3,
    band: { low: [480, 600], mid: [650, 800], high: [900, 1100], festive: [700, 860] } },
  { id: 'H10', name: 'Casale Valcalendra', sleeps: 6, bedrooms: 3, setting: 'outside the walls', walk: 1300, map: { x: 82, y: 82 }, pull: 0.9, q: 9.0,
    band: { low: [380, 470], mid: [500, 620], high: [650, 800], festive: [540, 660] } },
];

function bandsOf(h) {
  const y2025 = {};
  for (const [s, [lo, hi]] of Object.entries(h.band)) y2025[s] = [round10(lo * 0.95), round10(hi * 0.95)];
  return { 2025: y2025, 2026: h.band, 2027: h.band };
}

const CHANNELS = [
  { id: 'website', label: 'Our website', commission: 0, it: { label: 'Il nostro sito' } },
  { id: 'direct', label: 'Phone and e-mail', commission: 0, it: { label: 'Telefono ed e-mail' } },
  { id: 'platforms', label: 'Booking platforms', commission: 0.18, it: { label: 'Portali di prenotazione' } },
  { id: 'operators', label: 'Tour operators', commission: 0.2, it: { label: 'Tour operator' } },
];

const CLOSURES = [
  { id: 'C01', house: 'H09', from: '2025-01-07', to: '2025-03-31', reason: 'Closed for the winter', it: { reason: 'Chiusura invernale' } },
  { id: 'C02', house: 'H03', from: '2025-11-10', to: '2025-11-27', reason: 'Walls and shutters painted', it: { reason: 'Tinteggiatura di muri e persiane' } },
  { id: 'C03', house: 'H09', from: '2026-01-07', to: '2026-03-31', reason: 'Closed for the winter', it: { reason: 'Chiusura invernale' } },
  { id: 'C04', house: 'H09', from: '2027-01-07', to: '2027-03-31', reason: 'Closed for the winter', it: { reason: 'Chiusura invernale' } },
  { id: 'C05', house: 'H10', from: '2027-01-11', to: '2027-02-28', reason: 'Two new bathrooms', it: { reason: 'Due bagni nuovi' } },
];

// ---------------------------------------------------------------------------------------------
// Price rule (the same rule set the published prices and the prices guests paid)
// ---------------------------------------------------------------------------------------------
export function listPrice(house, night) {
  const [lo, hi] = bandsOf(house)[night.slice(0, 4)][seasonOf(night)];
  const w = wd(night);
  if (w === 5 || w === 6 || PEAK_NIGHTS.includes(md(night))) return hi;
  return round10(lo + 0.3 * (hi - lo));
}
function paidPrice(house, night, channel) {
  if (channel === 'operators') return bandsOf(house)[night.slice(0, 4)][seasonOf(night)][0];
  return listPrice(house, night);
}

// ---------------------------------------------------------------------------------------------
// Demand
// ---------------------------------------------------------------------------------------------
const BASE = { low: 0.1, mid: 0.24, high: 0.4, festive: 0.25 };
const WEEKDAY = [0.5, 0.6, 0.6, 0.8, 1.7, 2.6, 0.8]; // arrival on Sunday .. Saturday
const YEAR = { 2024: 1, 2025: 1, 2026: 1.05, 2027: 1.05 };
function arrivalChance(h, d) {
  const s = seasonOf(d);
  let p = BASE[s] * WEEKDAY[wd(d)] * h.pull * YEAR[d.slice(0, 4)];
  const m = md(d);
  if (['12-22', '12-23', '12-24', '12-28', '12-29', '12-30'].includes(m)) p *= 2.2;
  return Math.min(p, 0.9);
}
const LENGTHS = { low: [2, 2, 2, 3, 3, 4], mid: [2, 3, 3, 3, 4, 5], high: [3, 4, 5, 6, 7, 7], festive: [3, 3, 4, 4, 5, 6] };
const MIX = {
  low: [['website', 0.32], ['direct', 0.16], ['platforms', 0.46], ['operators', 0.06]],
  mid: [['website', 0.28], ['direct', 0.14], ['platforms', 0.44], ['operators', 0.14]],
  high: [['website', 0.3], ['direct', 0.14], ['platforms', 0.44], ['operators', 0.12]],
  festive: [['website', 0.36], ['direct', 0.2], ['platforms', 0.4], ['operators', 0.04]],
};
const LEAD = { website: [10, 45], direct: [5, 40], platforms: [1, 24], operators: [60, 90] }; // minimum, mean extra
const TOPICS = ['welcome', 'the house', 'cleanliness', 'breakfast', 'the village', 'quiet', 'the view'];
const TOPICS_IT = ['l’accoglienza', 'la casa', 'la pulizia', 'la colazione', 'il paese', 'la quiete', 'la vista'];

function pick(rng, weighted) {
  let u = rng();
  for (const [v, w] of weighted) { if ((u -= w) < 0) return v; }
  return weighted[weighted.length - 1][0];
}

// ---------------------------------------------------------------------------------------------
// The shaped situations (rules, so the file never needs a hand edit)
// ---------------------------------------------------------------------------------------------
// Each rule keeps chance stays out of a window of one house and puts in the stays that make the situation.
const SHAPES = [
  // Casa del Forno: the boiler failed on 15 Dec; the part comes on 21 Dec, guests again from 22 Dec (see TICKETS_OPEN);
  // guests booked long ago arrive on 19 Dec for three nights, all of them in the cold house.
  { house: 'H01', block: ['2026-12-12', '2026-12-21'],
    stays: [{ arrival: '2026-12-19', nights: 3, guests: 2, channel: 'website', booked: '2026-10-28' }] },
  // Casa del Pievano is free on the nights the Forno guests need, so there is somewhere to move them.
  { house: 'H04', block: ['2026-12-18', '2026-12-21'], stays: [] },
  // Il Granaio: two free nights between two Christmas stays, shorter than the 3-night minimum.
  { house: 'H06', block: ['2026-12-19', '2027-01-03'],
    stays: [{ arrival: '2026-12-23', nights: 3, guests: 3, channel: 'direct', booked: '2026-09-30' },
            { arrival: '2026-12-28', nights: 4, guests: 2, channel: 'platforms', booked: '2026-11-19' }] },
  // Il Frantoio: a family stayed 11 to 14 Dec, the house was cold; the review came on 16 Dec.
  { house: 'H05', block: ['2026-12-07', '2026-12-16'],
    stays: [{ arrival: '2026-12-11', nights: 3, guests: 4, channel: 'platforms', booked: '2026-11-20', review: {
      date: '2026-12-16', score: 5, topic: 'the heating', note: 'The house was cold when we arrived and the bedrooms took a day to warm up.',
      it: { topic: 'il riscaldamento', note: 'La casa era fredda al nostro arrivo e le camere ci hanno messo un giorno a scaldarsi.' } } }] },
  // Arrivals and departures on the data day, so the morning list is not empty.
  { house: 'H08', block: ['2026-12-14', '2026-12-22'],
    stays: [{ arrival: '2026-12-14', nights: 3, guests: 4, channel: 'website', booked: '2026-11-02' },
            { arrival: '2026-12-17', nights: 4, guests: 5, channel: 'direct', booked: '2026-10-15' }] },
  { house: 'H02', block: ['2026-12-15', '2026-12-21'],
    stays: [{ arrival: '2026-12-17', nights: 2, guests: 2, channel: 'platforms', booked: '2026-12-09' }] },
];
// January 2027 sells slower than last January: since 1 Oct 2026 fewer guests have booked a January stay.
// Bookings of stays arriving in January made after 1 Oct (tour operators apart, they book in blocks earlier) are
// left out, latest first, until January holds at most 80 per cent of the nights last January held on the same
// date a year earlier.
const JANUARY_DIP = { month: '2027-01', lastYear: '2026-01', bookedAfter: '2026-10-01', channels: ['website', 'direct', 'platforms'], share: 0.8 };

// Open repairs. A repair with a part on order carries fixDue, the day the part comes and is fitted; the house is
// sold again from the day after (heated through and checked first): outOfOrder.backInSale = fixDue + 1 day.
// `short` is the repair in a few words for one line on the screen; `effect` what guests would miss, if anything.
// In Italian `effect` goes into sentences ("è senza riscaldamento") and `flag` is the two words on the stay's bar.
const TICKETS_OPEN = [
  { house: 'H01', opened: '2026-12-15', what: 'Boiler broken, no heating or hot water', short: 'Boiler broken', effect: 'no heating',
    urgency: 'urgent', fixDue: '2026-12-21', outOfOrderFrom: '2026-12-15',
    it: { what: 'Caldaia guasta, niente riscaldamento né acqua calda', short: 'Caldaia guasta', effect: 'senza riscaldamento', flag: 'al freddo' } },
  { house: 'H05', opened: '2026-12-14', what: 'Upstairs radiators heat slowly', short: 'Upstairs radiators heat slowly', effect: null,
    urgency: 'soon', fixDue: null, outOfOrderFrom: null,
    it: { what: 'I radiatori del piano di sopra scaldano poco', short: 'Radiatori del piano di sopra lenti a scaldare', effect: null, flag: null } },
  { house: 'H08', opened: '2026-12-02', what: 'Wi-Fi weak in the top bedroom', short: 'Weak Wi-Fi in the top bedroom', effect: null,
    urgency: 'routine', fixDue: null, outOfOrderFrom: null,
    it: { what: 'Wi-Fi debole nella camera all’ultimo piano', short: 'Wi-Fi debole nella camera all’ultimo piano', effect: null, flag: null } },
].map((t) => ({ ...t, outOfOrder: t.outOfOrderFrom ? { from: t.outOfOrderFrom, backInSale: add(t.fixDue, 1) } : null }));
const LONG_DATE = (d) => `${['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][wd(d)]} ${+d.slice(8)} ${['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][+d.slice(5, 7) - 1]}`;
const LONG_DATE_IT = (d) => `${['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'][wd(d)]} ${+d.slice(8)} ${['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'][+d.slice(5, 7) - 1]}`;
const ticketNote = (t) => (t.fixDue && t.outOfOrder
  ? `The replacement part arrives on ${LONG_DATE(t.fixDue)}; the house takes guests again from ${LONG_DATE(t.outOfOrder.backInSale)}.`
  : null);
const ticketNoteIt = (t) => (t.fixDue && t.outOfOrder
  ? `Il pezzo di ricambio arriva ${LONG_DATE_IT(t.fixDue)}; la casa riapre agli ospiti ${LONG_DATE_IT(t.outOfOrder.backInSale)}.`
  : null);
const TICKET_KINDS = ['Dripping tap in the bathroom', 'Shutter in the bedroom does not close', 'Light on the stairs broken',
  'Door lock sticks', 'Boiler pressure low', 'Wi-Fi drops in the evening', 'Shower drains slowly', 'Kitchen hob does not light'];
const TICKET_KINDS_IT = ['Il rubinetto del bagno gocciola', 'La persiana della camera non si chiude', 'Luce delle scale guasta',
  'La serratura della porta si blocca', 'Pressione della caldaia bassa', 'Il Wi-Fi cade la sera', 'La doccia scarica piano', 'Il piano cottura non si accende'];

// ---------------------------------------------------------------------------------------------
// make()
// ---------------------------------------------------------------------------------------------
export function make() {
  const rng = mulberry32(SEED);
  const D = dn(DATA_DATE);
  const blocked = (hid, night) =>
    CLOSURES.some((c) => c.house === hid && night >= c.from && night <= c.to) ||
    SHAPES.some((s) => s.house === hid && night >= s.block[0] && night <= s.block[1]) ||
    TICKETS_OPEN.some((t) => t.house === hid && t.outOfOrder && night >= t.outOfOrder.from && night < t.outOfOrder.backInSale);

  const raw = [];
  for (const h of HOUSES) {
    let d = GEN_FROM;
    while (d <= GEN_TO) {
      if (blocked(h.id, d)) { d = add(d, 1); continue; }
      if (rng() >= arrivalChance(h, d)) { d = add(d, 1); continue; }
      const s = seasonOf(d);
      let nights = LENGTHS[s][Math.floor(rng() * 6)];
      let room = 0;
      while (room < nights && !blocked(h.id, add(d, room))) room++;
      nights = Math.min(nights, room);
      const channel = pick(rng, MIX[s]);
      const [minLead, meanLead] = LEAD[channel];
      const lead = Math.round(minLead + -meanLead * (s === 'festive' ? 1.5 : 1) * Math.log(1 - rng()));
      const guests = h.sleeps === 2 ? (rng() < 0.85 ? 2 : 1) : Math.min(h.sleeps, 2 + Math.floor(rng() * rng() * (h.sleeps - 1)));
      const cancelRoll = rng();
      const cancelAt = rng();
      if (nights < SEASON_INFO[s].minStay) { d = add(d, 1); continue; }
      raw.push({ house: h.id, arrival: d, nights, guests, channel, booked: add(d, -Math.max(lead, 0)),
        cancelled: cancelRoll < 0.06 ? add(d, -Math.max(lead, 0) + Math.floor(cancelAt * Math.max(lead, 1))) : null });
      d = add(d, nights);
    }
  }
  const kept = raw.slice();
  const shapedReviews = [];
  for (const shape of SHAPES) for (const st of shape.stays) {
    kept.push({ house: shape.house, arrival: st.arrival, nights: st.nights, guests: st.guests, channel: st.channel, booked: st.booked, cancelled: null, review: st.review, shaped: true });
  }
  // Keep what the team knows on the data day: stays booked by then, nights from RECORDS_FROM on.
  const known = kept
    .filter((s) => dn(s.booked) <= D && s.arrival >= RECORDS_FROM)
    .map((s) => ({ ...s, cancelled: s.cancelled && dn(s.cancelled) <= D ? s.cancelled : null }))
    .sort((a, b) => (a.arrival < b.arrival ? -1 : a.arrival > b.arrival ? 1 : a.house < b.house ? -1 : 1));

  // Short gaps: when two bookings of a house would leave fewer free nights between them than the minimum stay,
  // the guests are offered those nights and take them (the earlier stay is lengthened, or the later one starts
  // earlier when the earlier one is shaped). Only the gaps the shaped situations need stay open.
  for (const h of HOUSES) {
    const list = known.filter((s) => s.house === h.id && !s.cancelled).sort((a, b) => (a.arrival < b.arrival ? -1 : 1));
    for (let i = 0; i + 1 < list.length; i++) {
      const a = list[i], b = list[i + 1];
      const out = add(a.arrival, a.nights);
      const gap = dn(b.arrival) - dn(out);
      if (gap <= 0 || gap >= SEASON_INFO[seasonOf(out)].minStay) continue;
      let free = true;
      for (let k = 0; k < gap; k++) if (blocked(h.id, add(out, k))) free = false;
      if (!free) continue;
      if (!a.shaped) a.nights += gap;
      else if (!b.shaped && b.booked <= out) { b.arrival = out; b.nights += gap; }
    }
  }
  known.sort((a, b) => (a.arrival < b.arrival ? -1 : a.arrival > b.arrival ? 1 : a.house < b.house ? -1 : 1));

  // The January rule (see JANUARY_DIP).
  const nightsIn = (s, month) => { let n = 0; for (let k = 0; k < s.nights; k++) if (add(s.arrival, k).startsWith(month)) n++; return n; };
  const onBooks = (list, month, date) => list.filter((s) => s.booked <= date && (!s.cancelled || s.cancelled > date))
    .reduce((n, s) => n + nightsIn(s, month), 0);
  const sameDayLastYear = `${+DATA_DATE.slice(0, 4) - 1}${DATA_DATE.slice(4)}`;
  const limit = Math.floor(JANUARY_DIP.share * onBooks(known, JANUARY_DIP.lastYear, sameDayLastYear));
  const candidates = known.filter((s) => !s.cancelled && s.arrival.startsWith(JANUARY_DIP.month) && s.booked > JANUARY_DIP.bookedAfter && JANUARY_DIP.channels.includes(s.channel) && !s.shaped)
    .sort((a, b) => (a.booked > b.booked ? -1 : a.booked < b.booked ? 1 : a.house < b.house ? -1 : 1));
  for (const c of candidates) {
    if (onBooks(known, JANUARY_DIP.month, DATA_DATE) <= limit) break;
    known.splice(known.indexOf(c), 1);
  }

  const houseOf = Object.fromEntries(HOUSES.map((h) => [h.id, h]));
  const stays = known.map((s, i) => {
    const h = houseOf[s.house];
    const rates = [];
    for (let k = 0; k < s.nights; k++) rates.push(paidPrice(h, add(s.arrival, k), s.channel));
    const rec = { id: `S${String(i + 1).padStart(4, '0')}`, house: s.house, arrival: s.arrival, nights: s.nights, guests: s.guests,
      channel: s.channel, booked: s.booked, rates };
    if (s.cancelled) rec.cancelled = s.cancelled;
    if (s.review) shapedReviews.push({ stay: rec.id, ...s.review });
    return rec;
  });

  // Reviews: about four in ten departed stays leave one, a few days after leaving.
  const reviews = [];
  const shapedIds = new Set(shapedReviews.map((r) => r.stay));
  for (const s of stays) {
    const u1 = rng(), u2 = rng(), u3 = rng(), u4 = rng(), u5 = rng(), u6 = rng();
    if (s.cancelled || shapedIds.has(s.id)) continue;
    const out = add(s.arrival, s.nights);
    if (u1 >= 0.4) continue;
    const date = add(out, 1 + Math.floor(u2 * 9));
    if (dn(date) > D) continue;
    const q = houseOf[s.house].q;
    const noise = (u3 + u4 - 1) * 2.2;
    const score = Math.max(6, Math.min(10, Math.round(q + noise)));
    const answered = add(date, score <= 6 ? 1 : 1 + Math.floor(u5 * 3));
    const topic = Math.floor(u6 * TOPICS.length);
    reviews.push({ stay: s.id, date, score, topic: TOPICS[topic], answered: dn(answered) <= D ? answered : null, it: { topic: TOPICS_IT[topic] } });
  }
  for (const r of shapedReviews) reviews.push({ stay: r.stay, date: r.date, score: r.score, topic: r.topic, note: r.note, answered: null, it: r.it });
  reviews.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : a.stay < b.stay ? -1 : 1));
  const reviewRecs = reviews.map((r, i) => ({ id: `R${String(i + 1).padStart(4, '0')}`, ...r }));

  // Repairs: a few small ones a year in every house, done within days and never closing the house; and the open ones.
  const tickets = [];
  for (const h of HOUSES) {
    const count = 2 + Math.floor(rng() * 3);
    for (let k = 0; k < count; k++) {
      const opened = add(RECORDS_FROM, Math.floor(rng() * (D - dn(RECORDS_FROM) - 20)));
      const closed = add(opened, Math.floor(rng() * 6));
      const kind = Math.floor(rng() * TICKET_KINDS.length);
      const what = TICKET_KINDS[kind];
      tickets.push({ house: h.id, opened, closed, what, short: what, effect: null,
        urgency: rng() < 0.3 ? 'soon' : 'routine', fixDue: null, outOfOrder: null, note: null,
        it: { what: TICKET_KINDS_IT[kind], short: TICKET_KINDS_IT[kind], effect: null, flag: null, note: null } });
    }
  }
  for (const t of TICKETS_OPEN) tickets.push({ house: t.house, opened: t.opened, closed: null, what: t.what, short: t.short, effect: t.effect,
    urgency: t.urgency, fixDue: t.fixDue, outOfOrder: t.outOfOrder, note: ticketNote(t), it: { ...t.it, note: ticketNoteIt(t) } });
  tickets.sort((a, b) => (a.opened < b.opened ? -1 : a.opened > b.opened ? 1 : a.house < b.house ? -1 : 1));
  const ticketRecs = tickets.map((t, i) => ({ id: `T${String(i + 1).padStart(3, '0')}`, ...t }));

  // The plan, made in autumn for the year after. For the whole albergo and each month: last year's nights and
  // revenue of the month, grown 8 and 12 per cent, scaled to the house-nights open this year against last year.
  // Each house gets its part by its share of last year's nights (and revenue) over the whole year, times the
  // share of the month it is open. Nights are shared out whole by largest remainder, never more than the nights
  // the house is open, revenue in hundreds.
  const openNights = (hid, month) => {
    const [y, m] = month.split('-').map(Number);
    const days = new Date(Date.UTC(y, m, 0)).getUTCDate();
    let n = 0;
    for (let k = 1; k <= days; k++) {
      const night = `${month}-${String(k).padStart(2, '0')}`;
      if (!CLOSURES.some((c) => c.house === hid && night >= c.from && night <= c.to)) n++;
    }
    return n;
  };
  const actual = (hid, prefix) => {
    let nights = 0, revenue = 0;
    for (const s of stays) {
      if ((hid && s.house !== hid) || s.cancelled) continue;
      s.rates.forEach((r, k) => { if (add(s.arrival, k).startsWith(prefix)) { nights++; revenue += r; } });
    }
    return { nights, revenue };
  };
  const share = (weights, total, unit) => {
    const sumW = weights.reduce((a, w) => a + w, 0);
    if (!sumW || !total) return weights.map(() => 0);
    const units = Math.round(total / unit);
    const exact = weights.map((w) => (w / sumW) * units);
    const out = exact.map(Math.floor);
    let left = units - out.reduce((a, x) => a + x, 0);
    const order = exact.map((x, i) => [x - Math.floor(x), i]).sort((p, q) => q[0] - p[0] || p[1] - q[1]);
    for (const [, i] of order) { if (left <= 0) break; out[i]++; left--; }
    return out.map((x) => x * unit);
  };
  const plan = [];
  const months = [];
  for (let y = 2026, m = 1; y < 2027 || m <= 3; m === 12 ? (y++, m = 1) : m++) months.push(`${y}-${String(m).padStart(2, '0')}`);
  for (const month of months) {
    const last = `${+month.slice(0, 4) - 1}${month.slice(4)}`;
    const lastYear = last.slice(0, 4);
    const a = actual(null, last);
    const open = HOUSES.reduce((n, h) => n + openNights(h.id, month), 0);
    const openLast = HOUSES.reduce((n, h) => n + openNights(h.id, last), 0);
    const f = open / openLast;
    const days = openNights('none', month);
    const year = HOUSES.map((h) => actual(h.id, lastYear));
    // Nights: no house gets more nights than it is open in the month; what is over goes to the others.
    const caps = HOUSES.map((h) => openNights(h.id, month));
    let weights = HOUSES.map((h, i) => year[i].nights * caps[i] / days);
    let nights = share(weights, a.nights * 1.08 * f, 1);
    while (nights.some((n, i) => n > caps[i])) {
      const fixed = nights.map((n, i) => n >= caps[i]);
      const rest = Math.round(a.nights * 1.08 * f) - caps.reduce((t, c, i) => t + (fixed[i] ? c : 0), 0);
      weights = weights.map((w, i) => (fixed[i] ? 0 : w));
      const more = share(weights, rest, 1);
      nights = nights.map((n, i) => (fixed[i] ? caps[i] : more[i]));
    }
    const revenue = share(HOUSES.map((h, i) => year[i].revenue * openNights(h.id, month) / days), a.revenue * 1.12 * f, 100);
    HOUSES.forEach((h, i) => plan.push({ month, house: h.id, nights: nights[i], revenue: nights[i] ? revenue[i] : 0 }));
  }

  // Published prices and minimum stays for the next 60 nights; null where the house is closed.
  const prices = HOUSES.map((h) => {
    const price = [], minStay = [];
    for (let k = 0; k < PRICE_DAYS; k++) {
      const night = add(DATA_DATE, k);
      const closed = CLOSURES.some((c) => c.house === h.id && night >= c.from && night <= c.to) ||
        TICKETS_OPEN.some((t) => t.house === h.id && t.outOfOrder && night >= t.outOfOrder.from && night < t.outOfOrder.backInSale);
      price.push(closed ? null : listPrice(h, night));
      minStay.push(closed ? null : SEASON_INFO[seasonOf(night)].minStay);
    }
    return { house: h.id, from: DATA_DATE, price, minStay };
  });

  return {
    meta: {
      property: 'Borgo Montecalendro',
      town: 'Montecalendro',
      kind: 'albergo diffuso',
      about: 'An invented albergo diffuso: eight houses in the lanes of an invented hill town in southern Tuscany and two farmhouses below its walls, ten in all, each let whole, with reception in the piazza.',
      madeUp: 'Made-up data',
      disclaimer: 'Everything in this file is invented for a work sample: the town, the houses, the stays, the prices, the reviews and the plan. It describes no real place or business.',
      dataDate: DATA_DATE,
      recordsFrom: RECORDS_FROM,
      currency: 'EUR',
      money: 'Room revenue in whole euros, without VAT and tourist tax. A rate is the price of one night of the whole house.',
      reception: { name: 'Reception', map: { x: 50, y: 47 } },
      targets: { websiteShare: 0.35 },
      reviewScale: 10,
      it: {
        madeUp: 'Dati inventati',
        about: 'Un albergo diffuso inventato: otto case nei vicoli di un paese di collina, anch’esso inventato, nel sud della Toscana e due casali sotto le mura, dieci in tutto, ognuna affittata per intero, con la reception in piazza.',
        disclaimer: 'Tutto ciò che contiene questo file è inventato per una prova pratica: il paese, le case, i soggiorni, i prezzi, le recensioni e la previsione. Non descrive nessun luogo né attività reale.',
        money: 'Ricavo delle case in euro interi, IVA e tassa di soggiorno escluse. Una tariffa è il prezzo di una notte dell’intera casa.',
        reception: 'Reception',
      },
    },
    seasons: SEASONS,
    seasonInfo: SEASON_INFO,
    channels: CHANNELS,
    houses: HOUSES.map((h) => ({ id: h.id, name: h.name, sleeps: h.sleeps, bedrooms: h.bedrooms, setting: h.setting, walk: h.walk, map: h.map, bands: bandsOf(h) })),
    closures: CLOSURES,
    prices,
    stays,
    reviews: reviewRecs,
    tickets: ticketRecs,
    plan,
  };
}

// Compact JSON: one record per line, so the file stays small and readable.
export function serialise(data) {
  const parts = Object.entries(data).map(([k, v]) => {
    if (Array.isArray(v)) return `  ${JSON.stringify(k)}: [\n${v.map((r) => `    ${JSON.stringify(r)}`).join(',\n')}\n  ]`;
    return `  ${JSON.stringify(k)}: ${JSON.stringify(v, null, 2).replace(/\n/g, '\n  ')}`;
  });
  return `{\n${parts.join(',\n')}\n}\n`;
}

export const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'site', 'dashboard', 'data', 'portfolio.json');

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const text = serialise(make());
  if (process.argv.includes('--check')) {
    const same = readFileSync(OUT, 'utf8') === text;
    console.log(same ? 'ok: the file is what the generator makes' : 'the file differs from the generator');
    process.exit(same ? 0 : 1);
  }
  writeFileSync(OUT, text);
  console.log(`wrote ${OUT} (${text.length} bytes)`);
}
