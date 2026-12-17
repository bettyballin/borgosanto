/**
 * @file Calculation model of the dashboard "From building site to first sellable night".
 *
 * One plain ES module: no imports, no DOM, no clock, no randomness. Everything is computed
 * from the dataset passed in, and the data date is read from that dataset. Numbers stay
 * unrounded; the exported `format` object is the only place that rounds, for display.
 *
 * A derived figure is a plain object `{ value, unit, definition, sources }`: the definition
 * is one sentence and `sources` lists the ids of the records the value came from. Gates and
 * commercial items have no id of their own and are written "building id.code" (for example
 * "<building>.G7"); values of the frame are written "meta.dataDate" or "meta.opening".
 * When a figure cannot be computed, because a record is missing or a divisor is zero, its
 * value is null and the screen should show "n/a".
 *
 * Entry point for the screen: `buildView(data)`.
 */

// ---------------------------------------------------------------------------------------------
// Thresholds
// ---------------------------------------------------------------------------------------------

/**
 * Every threshold the model uses, by name. Each comment gives the basis as the dossier (section
 * 3.7 unless stated) gives it: a published convention, a legal marker, or a PROPOSAL, which is
 * a choice of this dashboard. Frozen so that no caller can change a rule at run time.
 * @type {Readonly<Record<string, number>>}
 */
export const THRESHOLDS = Object.freeze({
  // Schedule: SPI below 0.95 amber, below 0.90 red. Published earned-value convention [FEMA][INFOR].
  SPI_AMBER_BELOW: 0.95,
  SPI_RED_BELOW: 0.9,
  // Cost: CPI below 0.95 amber, below 0.90 red. Same convention [FEMA][INFOR].
  CPI_AMBER_BELOW: 0.95,
  CPI_RED_BELOW: 0.9,
  // Opening at risk: forecast end of works leaves fewer than 21 days before the committed first
  // sellable date. PROPOSAL. Red when the end of works falls on or after that date (our choice).
  OPENING_BUFFER_DAYS: 21,
  // Permit overdue: elapsed days above the statutory term (amber) or above 1.5 times it (red).
  // Statutory terms as in dossier 3.8; the two ratios are a PROPOSAL.
  PERMIT_AMBER_RATIO: 1,
  PERMIT_RED_RATIO: 1.5,
  // Lever unused: 60 days since the Soprintendenza received a landscape file without giving an
  // opinion; the administration may then decide anyway [C146].
  OPINION_DAYS: 60,
  // Variation waiting: a priced variation without a decision for more than 14 days. PROPOSAL.
  VARIATION_WAIT_DAYS: 14,
  // Variations approaching one-sixth: approved + pending above 10% (amber) or 15% (red) of the
  // works contract. The legal marker is one-sixth of the price [CC1660][CC1661].
  VARIATIONS_AMBER_SHARE: 0.1,
  VARIATIONS_RED_SHARE: 0.15,
  ONE_SIXTH: 1 / 6,
  // Contingency: burn ratio above 1.0 (amber) or 1.3 (red). PROPOSAL. Contingency left smaller
  // than pending variations plus claims is red (same row of 3.7).
  BURN_AMBER_ABOVE: 1,
  BURN_RED_ABOVE: 1.3,
  // Habitability not filed: alert from day 10 after the end of works; the limit is 15 days [T24].
  HABITABILITY_WARN_DAY: 10,
  HABITABILITY_LIMIT_DAYS: 15,
  // SUAP filing late: alert from day 10 after a change of capacity; limit 15 days [LR61 art. 48].
  SUAP_WARN_DAY: 10,
  SUAP_LIMIT_DAYS: 15,
  // Finished but not sellable: construction readiness 100% and commercial readiness below 60%
  // for more than 14 days. PROPOSAL.
  NOT_SELLABLE_COMMERCIAL_BELOW: 0.6,
  NOT_SELLABLE_DAYS: 14,
  // Readiness gap (dossier 6.4): construction readiness at 80% or more and commercial readiness
  // more than 25 points behind. PROPOSAL.
  GAP_CONSTRUCTION_FROM: 0.8,
  GAP_POINTS: 0.25,
  // Outside the radius: a unit of an albergo diffuso more than 200 m on foot from its reception
  // [LR61 art. 47][REG47 art. 21].
  RADIUS_M: 200,
  // First sellable date rule (dossier 6.4): hand-over to operations plus 21 days, and not before
  // the filing at the SUAP. PROPOSAL.
  HANDOVER_BUFFER_DAYS: 21,
  // Finish slip bands (dossier 3.4): amber above 14 days, red above 30. PROPOSAL.
  FINISH_SLIP_AMBER_ABOVE: 14,
  FINISH_SLIP_RED_ABOVE: 30,
  // First-sellable slip band (dossier 3.4): any slip within 120 days of the committed date is
  // amber. PROPOSAL.
  SELLABLE_SLIP_WINDOW_DAYS: 120,
  // Readiness matrix (dossier 6.3, widget 7): only buildings due in the next 120 days.
  READINESS_HORIZON_DAYS: 120,
  // On-sale trigger (dossier 6.4): SPI at 0.95 or better over the last two certificates.
  // PROPOSAL; used by the early-sale opportunity.
  ON_SALE_SPI_FROM: 0.95,
  ON_SALE_CERTIFICATES: 2,
  // Early-sale opportunity: the gate rule lets guests in at least 28 days before the committed
  // date. Our choice.
  OPPORTUNITY_MIN_DAYS: 28,
  // "Needs a decision this week" (dossier 6.5): at most five items.
  MAX_DECISIONS: 5,
});

const T = THRESHOLDS;
/** Tolerance for comparing differences of floating-point shares with a threshold. */
const EPS = 1e-9;

/**
 * The alert rules in the order the screen should list them within one colour, with the basis.
 * @type {ReadonlyArray<{id: string, label: string, basis: string}>}
 */
export const RULES = Object.freeze([
  { id: "reception-late", label: "Reception not ready for the opening", basis: "Reception within 200 m of every unit of an albergo diffuso [LR61 art. 47]; the rule is a PROPOSAL" },
  { id: "finished-not-sellable", label: "Finished but not sellable", basis: "PROPOSAL (dossier 3.7)" },
  { id: "opening-at-risk", label: "Opening at risk", basis: "PROPOSAL (dossier 3.7)" },
  { id: "schedule-index", label: "Schedule: SPI", basis: "Convention [FEMA][INFOR] (dossier 3.7)" },
  { id: "cost-index", label: "Cost: CPI", basis: "Convention [FEMA][INFOR] (dossier 3.7)" },
  { id: "cost-overrun", label: "Cost: estimate at completion above the budget including contingency", basis: "Dossier 3.7" },
  { id: "contingency-short", label: "Contingency smaller than pending variations and claims", basis: "PROPOSAL (dossier 3.7)" },
  { id: "contingency-burn", label: "Contingency burn ratio", basis: "PROPOSAL (dossier 3.7)" },
  { id: "variations-share", label: "Variations approaching one-sixth of the contract", basis: "[CC1660][CC1661] (dossier 3.7)" },
  { id: "variation-waiting", label: "Priced variation waiting for a decision", basis: "PROPOSAL (dossier 3.7)" },
  { id: "permit-overdue", label: "Permit past its statutory term", basis: "Statutory terms of dossier 3.8; ratios PROPOSAL" },
  { id: "opinion-overdue", label: "Lever unused: no opinion after 60 days", basis: "[C146] (dossier 3.7)" },
  { id: "long-lead", label: "Long-lead order arrives too late", basis: "PROPOSAL; long-lead equipment is a cause of delay in dossier 3.8" },
  { id: "booked-in-closure", label: "Booked nights inside a closure", basis: "PROPOSAL (dossier 3.7)" },
  { id: "readiness-gap", label: "Commercial readiness far behind construction", basis: "PROPOSAL (dossier 6.4)" },
  { id: "habitability-due", label: "Habitability attestation not filed", basis: "[T24] (dossier 3.7)" },
  { id: "suap-filing-late", label: "Filing at the SUAP late", basis: "[LR61 art. 48] (dossier 3.7)" },
  { id: "outside-radius", label: "Unit outside the 200 m radius", basis: "[LR61 art. 47][REG47 art. 21] (dossier 3.7)" },
]);

/**
 * Rules of dossier 3.7 that this model does not evaluate, with the reason.
 * @type {ReadonlyArray<{id: string, reason: string}>}
 */
export const NOT_EVALUATED = Object.freeze([
  { id: "unpaid-certificate", reason: "The dataset records no payment dates." },
  { id: "permit-expiry", reason: "No permit in the dataset carries a grant date, so no validity period runs yet." },
]);

/**
 * Pure classifiers behind the alerts: each returns "red", "amber" or null. A null or missing
 * input returns null (no alert can be raised on a figure that cannot be computed).
 */
export const classify = Object.freeze({
  /** @param {number|null} spi @returns {"red"|"amber"|null} */
  spi: (spi) => (!isNum(spi) ? null : spi < T.SPI_RED_BELOW ? "red" : spi < T.SPI_AMBER_BELOW ? "amber" : null),
  /** @param {number|null} cpi @returns {"red"|"amber"|null} */
  cpi: (cpi) => (!isNum(cpi) ? null : cpi < T.CPI_RED_BELOW ? "red" : cpi < T.CPI_AMBER_BELOW ? "amber" : null),
  /** @param {number|null} days between forecast end of works and committed first sellable date */
  openingBuffer: (days) => (!isNum(days) ? null : days <= 0 ? "red" : days < T.OPENING_BUFFER_DAYS ? "amber" : null),
  /** @param {number|null} ratio elapsed days over statutory days */
  permitRatio: (ratio) => (!isNum(ratio) ? null : ratio > T.PERMIT_RED_RATIO ? "red" : ratio > T.PERMIT_AMBER_RATIO ? "amber" : null),
  /** @param {number|null} days since the Soprintendenza received the file */
  opinionWait: (days) => (isNum(days) && days > T.OPINION_DAYS ? "amber" : null),
  /** @param {number|null} days since a variation was priced */
  variationWait: (days) => (isNum(days) && days > T.VARIATION_WAIT_DAYS ? "amber" : null),
  /** @param {number|null} share approved + pending variations over the works contract */
  variationShare: (share) => (!isNum(share) ? null : share > T.VARIATIONS_RED_SHARE ? "red" : share > T.VARIATIONS_AMBER_SHARE ? "amber" : null),
  /** @param {number|null} ratio share of contingency used over share of work done */
  burnRatio: (ratio) => (!isNum(ratio) ? null : ratio > T.BURN_RED_ABOVE ? "red" : ratio > T.BURN_AMBER_ABOVE ? "amber" : null),
  /** @param {number|null} free contingency left minus pending variations and claims, kEUR */
  freeContingency: (free) => (isNum(free) && free < -EPS ? "red" : null),
  /** @param {number|null} day days since the end of works without a habitability filing */
  habitability: (day) => (!isNum(day) ? null : day > T.HABITABILITY_LIMIT_DAYS ? "red" : day >= T.HABITABILITY_WARN_DAY ? "amber" : null),
  /** @param {number|null} day days since keys went into service without a filing at the SUAP */
  suapFiling: (day) => (!isNum(day) ? null : day > T.SUAP_LIMIT_DAYS ? "red" : day >= T.SUAP_WARN_DAY ? "amber" : null),
  /**
   * @param {number|null} construction construction readiness, 0 to 1
   * @param {number|null} commercial commercial readiness, 0 to 1
   * @param {number|null} days days since hand-over
   */
  finishedNotSellable: (construction, commercial, days) =>
    isNum(construction) && isNum(commercial) && isNum(days) && construction >= 1 && commercial < T.NOT_SELLABLE_COMMERCIAL_BELOW && days > T.NOT_SELLABLE_DAYS ? "red" : null,
  /** @param {number|null} construction 0 to 1 @param {number|null} commercial 0 to 1 */
  readinessGap: (construction, commercial) =>
    isNum(construction) && isNum(commercial) && construction >= T.GAP_CONSTRUCTION_FROM && construction < 1 && construction - commercial > T.GAP_POINTS + EPS ? "amber" : null,
  /** @param {number|null} metres walking distance from a unit to its reception */
  radius: (metres) => (isNum(metres) && metres > T.RADIUS_M ? "red" : null),
  /** @param {number|null} days finish slip, as a band for the table (not an alert) */
  finishSlip: (days) => (!isNum(days) ? null : days > T.FINISH_SLIP_RED_ABOVE ? "red" : days > T.FINISH_SLIP_AMBER_ABOVE ? "amber" : null),
  /**
   * @param {number|null} slip first-sellable slip in days
   * @param {number|null} daysToCommitted days from the data date to the committed date
   * @returns {"amber"|null} a band for the table (not an alert)
   */
  sellableSlip: (slip, daysToCommitted) => (isNum(slip) && isNum(daysToCommitted) && slip > 0 && daysToCommitted <= T.SELLABLE_SLIP_WINDOW_DAYS ? "amber" : null),
  /**
   * @param {string|null} delivery delivery date of an order
   * @param {string|null} endOfWorks forecast end of works of its building
   * @param {string|null} committed committed first sellable date of its building
   * @returns {"red"|"amber"|null} red after the committed date, amber after the end of works
   */
  delivery: (delivery, endOfWorks, committed) =>
    !delivery ? null : committed && delivery > committed ? "red" : endOfWorks && delivery > endOfWorks ? "amber" : null,
});

// ---------------------------------------------------------------------------------------------
// Definitions: one sentence per derived figure
// ---------------------------------------------------------------------------------------------

/** One-sentence definition of every derived figure, by key. @type {Readonly<Record<string,string>>} */
export const DEFINITIONS = Object.freeze({
  progress: "Physical progress certified in the latest certificate, as a share of the budget at completion.",
  plannedProgress: "Progress the baseline programme planned for the date of the latest certificate.",
  earnedValue: "Budget at completion times the progress certified in the latest certificate.",
  plannedValue: "Budget at completion times the progress planned for the date of the latest certificate.",
  actualCost: "Cost certified to the date of the latest certificate.",
  spi: "Schedule performance index: earned value divided by planned value, at the latest certificate.",
  cpi: "Cost performance index: earned value divided by certified cost, at the latest certificate.",
  budget: "Budget at completion plus contingency.",
  budgetAtCompletion: "Budget at completion without contingency.",
  contingency: "Contingency set aside on top of the budget at completion.",
  eac: "Estimate at completion: budget at completion divided by the CPI, or the budget at completion while no cost is certified (null when cost is certified but no progress).",
  eacVsBudget: "Estimate at completion minus the budget including contingency; above zero means over budget.",
  contingencyUsed: "Approved variations charged to contingency.",
  contingencyPending: "Priced or requested variations not yet decided that would be charged to contingency.",
  contingencyClaims: "Open contractor claims.",
  contingencyLeft: "Contingency minus the approved variations charged to it.",
  contingencyLeftShare: "Contingency left as a share of the original contingency.",
  contingencyFree: "Contingency left minus pending variations and open claims; below zero the cushion is already spoken for.",
  burnRatio: "Share of contingency used divided by share of the work done (null while no work is certified).",
  variationsApproved: "Approved variations, whatever they are charged to.",
  variationsPending: "Priced or requested variations without a decision.",
  variationsShare: "Approved and pending variations as a share of the works contract price; the legal marker is one-sixth.",
  oneSixthHeadroom: "One-sixth of the works contract price minus approved and pending variations.",
  forecastFinish: "Forecast end of works: the date of gate G1, the actual date once G1 is done.",
  finishSlip: "Forecast end of works minus baseline end of works, in days.",
  firstSellableSlip: "Forecast first sellable date minus committed first sellable date, in days.",
  finishToFirstSellable: "Days from the forecast end of works to the forecast first sellable date.",
  bufferToCommitted: "Days from the forecast end of works to the committed first sellable date.",
  earliestFirstSellable: "The later of hand-over to operations (G7) plus 21 days and the filing at the SUAP (C8); null while the filing has no date, and for back of house.",
  daysEarlierPossible: "Days by which the earliest first sellable date under the gate rule precedes the committed date.",
  constructionReadiness: "Certified progress, at most 99%, until every applicable gate is done; 100% from hand-over.",
  commercialReadiness: "Share of the applicable commercial items done, an item in progress counting half (null for back of house).",
  daysSinceHandOver: "Days from hand-over to operations (G7 done) to the data date.",
  itemsWithoutOwner: "Commercial items not done that have no owner.",
  costPerM2: "Budget including contingency divided by gross floor area.",
  eacPerM2: "Estimate at completion divided by gross floor area.",
  costPerKey: "Budget including contingency divided by the number of keys (null for buildings without keys).",
  eacPerKey: "Estimate at completion divided by the number of keys (null for buildings without keys).",
  budgetShare: "Budget of the building as a share of the budget of the programme.",
  trend: "Schedule and cost performance index at each certificate, oldest first.",
  keys: "Keys of the programme.",
  grossM2: "Gross floor area of the programme.",
  permitElapsed: "Days from filing to the decision, or to the data date while the file is open.",
  permitWithAuthority: "Days the file was with the authority.",
  permitWithUs: "Days the file was with us, answering requests.",
  permitRatio: "Elapsed days divided by the statutory term.",
  permitAuthorityRatio: "Days with the authority divided by the statutory term.",
  statutoryEnd: "Filing date plus the statutory term.",
  opinionWait: "Days since the Soprintendenza received the file without giving its opinion.",
  daysToOpening: "Days from the data date to the opening date.",
  sellableCommitted: "Keys of the programme whose committed first sellable date is on or before the date.",
  sellableForecast: "Keys of the programme whose forecast first sellable date is on or before the date.",
  sellableNeedLateReception: "Keys counted as forecast at the opening that belong to units of the albergo diffuso whose reception moves at the opening into a building forecast to be ready later; 0 when the reception is on time.",
  receptionReady: "Forecast first sellable date of the building that houses the reception from the opening.",
  nightsAtRisk: "Nights (for a restaurant, days of service) between the committed and the forecast first sellable date that fall inside a sales window.",
  revenueAtRisk: "Keys times nights at risk times the window's occupancy and the rate; for a restaurant, weeks at risk times services, covers and spend per cover (null where no revenue assumption exists).",
  revenueAtRiskTotal: "Sum of the revenue at risk of every building with a revenue assumption.",
  costOfWaiting: "One week of revenue of the inventory a decision holds back, plus one week of time-related site cost where it holds up work on site; it ranks decisions and is not a forecast of loss.",
  daysToDeadline: "Days from the data date to the deadline of the decision.",
  decisionsWaiting: "Open decision requests.",
  delivery: "Order date plus the lead time; for an order not yet placed, the data date plus the lead time.",
  latestOrderDate: "Date of the gate the order is needed for minus the lead time.",
  nightsInClosure: "Room nights of reservations that fall inside the closure.",
  alertsRed: "Red alerts.",
  alertsAmber: "Amber alerts.",
  alertsWithoutDecision: "Alerts on buildings without an open decision request.",
  keysServed: "Keys of the albergo diffuso whose reception is in this building, its own included.",
  receptionDaysLate: "Days from the opening to the forecast first sellable date of the building that will house the reception.",
});

// ---------------------------------------------------------------------------------------------
// Format: the only place where numbers are rounded
// ---------------------------------------------------------------------------------------------

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function roundTo(x, decimals) {
  const f = 10 ** decimals;
  const r = (Math.sign(x) * Math.round(Math.abs(x) * f + EPS)) / f;
  return r === 0 ? 0 : r; // no "-0"
}
const fixed = (x, decimals) => roundTo(x, decimals).toFixed(decimals);

/**
 * Display formats. Every function returns "n/a" for null or a value that is not a number.
 * money: thousands of euro in, "EUR 9.1 k" below 10 k, "EUR 495 k" below 1,000 k, "EUR 1.26 M" above.
 * ratio: two decimals. pct: a share in, whole percent out. date: "26 Mar 2027". days: "+49 d".
 */
export const format = Object.freeze({
  /** @param {number|null} k amount in thousands of euro @returns {string} */
  money(k) {
    if (!isNum(k)) return "n/a";
    const a = Math.abs(k);
    if (roundTo(a, 0) >= 1000) return `EUR ${fixed(k / 1000, 2)} M`;
    if (roundTo(a, 1) >= 10) return `EUR ${fixed(k, 0)} k`;
    return `EUR ${fixed(k, 1)} k`;
  },
  /** @param {number|null} x @returns {string} two decimals, for SPI, CPI and burn ratios */
  ratio: (x) => (isNum(x) ? fixed(x, 2) : "n/a"),
  /** @param {number|null} share 0 to 1 @param {number} [decimals] 0 by default @returns {string} percent */
  pct: (share, decimals = 0) => (isNum(share) ? `${fixed(share * 100, decimals)}%` : "n/a"),
  /** @param {string|null} iso "YYYY-MM-DD" @returns {string} "26 Mar 2027" */
  date(iso) {
    const n = toDayNumber(iso);
    if (n === null) return "n/a";
    const [y, m, d] = iso.split("-").map(Number);
    return `${d} ${MONTHS[m - 1]} ${y}`;
  },
  /** @param {number|null} n days @returns {string} "+49 d", "-21 d", "0 d" */
  days: (n) => (isNum(n) ? `${n > 0 ? "+" : ""}${fixed(n, 0)} d` : "n/a"),
  /** @param {number|null} n @returns {string} a whole number */
  count: (n) => (isNum(n) ? fixed(n, 0) : "n/a"),
  /** @param {number|null} m metres @returns {string} "190 m" */
  metres: (m) => (isNum(m) ? `${fixed(m, 0)} m` : "n/a"),
});

// ---------------------------------------------------------------------------------------------
// Date helpers (ISO dates "YYYY-MM-DD", calendar days in UTC, no clock)
// ---------------------------------------------------------------------------------------------

const DAY_MS = 86400000;
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const FIXED_HOLIDAYS = ["01-01", "01-06", "04-25", "05-01", "06-02", "08-15", "11-01", "12-08", "12-25", "12-26"];

/**
 * Day number of an ISO date: days since 1 January 1970.
 * @param {string|null|undefined} iso "YYYY-MM-DD"
 * @returns {number|null} null when the string is not a real calendar date
 */
export function toDayNumber(iso) {
  if (typeof iso !== "string") return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return null;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const ms = Date.UTC(y, mo - 1, d);
  const check = new Date(ms);
  if (check.getUTCFullYear() !== y || check.getUTCMonth() !== mo - 1 || check.getUTCDate() !== d) return null;
  return ms / DAY_MS;
}

/**
 * ISO date of a day number.
 * @param {number} n days since 1 January 1970
 * @returns {string|null} null when n is not a finite number
 */
export function fromDayNumber(n) {
  return isNum(n) ? new Date(n * DAY_MS).toISOString().slice(0, 10) : null;
}

/**
 * Calendar days from one date to another (positive when `to` is later).
 * @param {string|null} from @param {string|null} to
 * @returns {number|null} null when either date is missing or invalid
 */
export function daysBetween(from, to) {
  const a = toDayNumber(from);
  const b = toDayNumber(to);
  return a === null || b === null ? null : b - a;
}

/**
 * Date plus a number of days.
 * @param {string|null} iso @param {number} n
 * @returns {string|null} null when the date is missing or invalid
 */
export function addDays(iso, n) {
  const a = toDayNumber(iso);
  return a === null || !isNum(n) ? null : fromDayNumber(a + n);
}

/**
 * English weekday name of a date.
 * @param {string|null} iso
 * @returns {string|null} "Monday" ... "Sunday", or null for an invalid date
 */
export function weekdayOf(iso) {
  const n = toDayNumber(iso);
  return n === null ? null : WEEKDAYS[(((n % 7) + 7) % 7 + 4) % 7]; // 1 January 1970 was a Thursday
}

/**
 * Easter Sunday of a year (Gregorian calendar, anonymous algorithm).
 * @param {number} year
 * @returns {string} ISO date
 */
export function easterSunday(year) {
  const a = year % 19, b = Math.floor(year / 100), c = year % 100, d = Math.floor(b / 4), e = b % 4;
  const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

/**
 * Italian national public holidays of a year: 1 and 6 January, Easter Monday, 25 April, 1 May,
 * 2 June, 15 August, 1 November, 8, 25 and 26 December, and from 2026 4 October (Law 151 of
 * 8 October 2025, in force from 1 January 2026).
 * @param {number} year
 * @returns {string[]} ISO dates, sorted
 */
export function italianHolidays(year) {
  const fixedDays = year >= 2026 ? [...FIXED_HOLIDAYS, "10-04"] : FIXED_HOLIDAYS;
  return [...fixedDays.map((md) => `${year}-${md}`), addDays(easterSunday(year), 1)].sort();
}

/**
 * True when the date is a Sunday or an Italian public holiday.
 * @param {string} iso
 * @returns {boolean|null} null for an invalid date
 */
export function isSundayOrHoliday(iso) {
  const n = toDayNumber(iso);
  if (n === null) return null;
  return weekdayOf(iso) === "Sunday" || italianHolidays(Number(iso.slice(0, 4))).includes(iso);
}

/**
 * Nights of a stay that fall inside a window. A stay or a window runs from its first night to the
 * day after its last night.
 * @param {string} from @param {string} to @param {string} windowFrom @param {string} windowTo
 * @returns {number} 0 when there is no overlap or a date is invalid
 */
export function nightsInside(from, to, windowFrom, windowTo) {
  const ns = [from, to, windowFrom, windowTo].map(toDayNumber);
  if (ns.some((n) => n === null)) return 0;
  return Math.max(0, Math.min(ns[1], ns[3]) - Math.max(ns[0], ns[2]));
}

// ---------------------------------------------------------------------------------------------
// Small helpers
// ---------------------------------------------------------------------------------------------

function isNum(x) {
  return typeof x === "number" && Number.isFinite(x);
}
const div = (a, b) => (isNum(a) && isNum(b) && b !== 0 ? a / b : null);
const sum = (list, pick) => list.reduce((s, x) => (isNum(pick(x)) ? s + pick(x) : s), 0);
const uniq = (list) => [...new Set(list.filter((x) => x !== null && x !== undefined))];
const list = (x) => (Array.isArray(x) ? x : []);
const later = (a, b) => (a >= b ? a : b);
const dot = (buildingId, code) => `${buildingId}.${code}`;

function fig(key, value, unit, sources) {
  return { value: isNum(value) || typeof value === "string" ? value : null, unit, definition: DEFINITIONS[key], sources: uniq(sources) };
}

function groupBy(records) {
  const m = new Map();
  for (const r of records) {
    if (!m.has(r.buildingId)) m.set(r.buildingId, []);
    m.get(r.buildingId).push(r);
  }
  return m;
}

/** Indexes the dataset once. Throws when the frame (meta.dataDate) is missing. */
function prepare(data) {
  if (!data || !data.meta || toDayNumber(data.meta.dataDate) === null) {
    throw new TypeError("The dataset needs meta.dataDate as an ISO date.");
  }
  const certificates = [...list(data.certificates)].sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : (a.number ?? 0) - (b.number ?? 0)));
  const ra = data.revenueAssumptions || {};
  return {
    data,
    meta: data.meta,
    dataDate: data.meta.dataDate,
    buildings: list(data.buildings),
    byId: new Map(list(data.buildings).map((b) => [b.id, b])),
    certificates: groupBy(certificates),
    gates: groupBy(list(data.gates)),
    items: groupBy(list(data.commercialItems)),
    variations: groupBy(list(data.variations)),
    variationById: new Map(list(data.variations).map((v) => [v.id, v])),
    claims: groupBy(list(data.claims)),
    permits: list(data.permits),
    permitsBy: groupBy(list(data.permits)),
    closures: list(data.closures),
    orders: list(data.orders),
    decisionRequests: list(data.decisionRequests),
    windows: list(ra.windows),
    rates: new Map(list(ra.rates).map((r) => [r.buildingId, r])),
    outlets: new Map(list(ra.outlets).map((r) => [r.buildingId, r])),
  };
}

// ---------------------------------------------------------------------------------------------
// Per building
// ---------------------------------------------------------------------------------------------

function computeBuilding(ctx, b) {
  const id = b.id;
  const certs = ctx.certificates.get(id) || [];
  const latest = certs.length ? certs[certs.length - 1] : null;
  const L = latest ? latest.id : null;
  const bac = isNum(b.budgetAtCompletionK) ? b.budgetAtCompletionK : null;
  const contingency = isNum(b.contingencyK) ? b.contingencyK : 0;
  const budget = bac === null ? null : bac + contingency;

  // Earned value at the latest certificate
  const progress = latest && isNum(latest.progressPct) ? latest.progressPct / 100 : null;
  const planned = latest && isNum(latest.plannedPct) ? latest.plannedPct / 100 : null;
  const ev = bac !== null && progress !== null ? bac * progress : null;
  const pv = bac !== null && planned !== null ? bac * planned : null;
  const ac = latest && isNum(latest.certifiedCostK) ? latest.certifiedCostK : null;
  const spi = div(ev, pv);
  const cpi = div(ev, ac);
  const eac = bac === null ? null : isNum(cpi) && cpi > 0 ? bac / cpi : !isNum(ac) || ac === 0 ? bac : null;

  // Contingency and variations
  const vars = ctx.variations.get(id) || [];
  const approved = vars.filter((v) => v.status === "approved");
  const undecided = vars.filter((v) => v.status === "priced" || v.status === "requested");
  const openClaims = (ctx.claims.get(id) || []).filter((c) => c.status === "open");
  const used = sum(approved.filter((v) => v.chargedToContingency), (v) => v.amountK);
  const pending = sum(undecided.filter((v) => v.chargedToContingency), (v) => v.amountK);
  const claims = sum(openClaims, (c) => c.amountK);
  const left = contingency - used;
  const free = left - pending - claims;
  const burn = progress ? div(div(used, contingency), progress) : null;
  const varApproved = sum(approved, (v) => v.amountK);
  const varPending = sum(undecided, (v) => v.amountK);
  const contract = b.worksContract && isNum(b.worksContract.amountK) ? b.worksContract.amountK : null;
  const varIds = vars.map((v) => v.id);

  // Gates, readiness and dates
  const gates = ctx.gates.get(id) || [];
  const gate = (code) => gates.find((g) => g.code === code) || null;
  const g1 = gate("G1");
  const g7 = gate("G7");
  const forecastFinish = g1 ? g1.date : null;
  const finished = Boolean(g1 && g1.status === "done");
  const onSite = Boolean(b.programme && b.programme.started === true && !finished);
  const applicableGates = gates.filter((g) => g.status !== "not applicable");
  const handedOver = applicableGates.length > 0 && applicableGates.every((g) => g.status === "done");
  const handOverDate = handedOver && g7 ? g7.date : null;
  const construction = handedOver ? 1 : progress === null ? null : Math.min(progress, 0.99);
  const items = ctx.items.get(id) || [];
  const applicableItems = items.filter((i) => i.status !== "not applicable");
  const points = sum(applicableItems, (i) => (i.status === "done" ? 1 : i.status === "in progress" ? 0.5 : 0));
  const commercial = applicableItems.length ? points / applicableItems.length : null;
  const withoutOwner = applicableItems.filter((i) => i.status !== "done" && !i.ownerRole).length;

  const committed = (b.firstSellable && b.firstSellable.committed) || null;
  const forecast = (b.firstSellable && b.firstSellable.forecast) || null;
  const sells = b.type === "keys" || b.type === "outlet";
  const c8 = items.find((i) => i.code === "C8") || null;
  let earliest = null;
  if (sells && g7 && g7.date) {
    const afterHandOver = addDays(g7.date, T.HANDOVER_BUFFER_DAYS);
    if (!c8 || c8.status === "not applicable") earliest = afterHandOver;
    else if (c8.date) earliest = later(afterHandOver, c8.date);
  }
  const finishSlip = daysBetween(b.programme && b.programme.baselineFinish, forecastFinish);
  const sellableSlip = daysBetween(committed, forecast);
  const gateIds = gates.map((g) => dot(id, g.code));
  const itemIds = items.map((i) => dot(id, i.code));

  const figures = {
    budgetAtCompletion: fig("budgetAtCompletion", bac, "kEUR", [id]),
    contingency: fig("contingency", contingency, "kEUR", [id]),
    budget: fig("budget", budget, "kEUR", [id]),
    progress: fig("progress", progress, "share", [L]),
    plannedProgress: fig("plannedProgress", planned, "share", [L]),
    earnedValue: fig("earnedValue", ev, "kEUR", [id, L]),
    plannedValue: fig("plannedValue", pv, "kEUR", [id, L]),
    actualCost: fig("actualCost", ac, "kEUR", [L]),
    spi: fig("spi", spi, "ratio", [L]),
    cpi: fig("cpi", cpi, "ratio", [id, L]),
    eac: fig("eac", eac, "kEUR", [id, L]),
    eacVsBudget: fig("eacVsBudget", eac === null || budget === null ? null : eac - budget, "kEUR", [id, L]),
    contingencyUsed: fig("contingencyUsed", used, "kEUR", [id, ...approved.map((v) => v.id)]),
    contingencyPending: fig("contingencyPending", pending, "kEUR", [id, ...undecided.map((v) => v.id)]),
    contingencyClaims: fig("contingencyClaims", claims, "kEUR", [id, ...openClaims.map((c) => c.id)]),
    contingencyLeft: fig("contingencyLeft", left, "kEUR", [id, ...approved.map((v) => v.id)]),
    contingencyLeftShare: fig("contingencyLeftShare", div(left, contingency), "share", [id, ...approved.map((v) => v.id)]),
    contingencyFree: fig("contingencyFree", free, "kEUR", [id, ...varIds, ...openClaims.map((c) => c.id)]),
    burnRatio: fig("burnRatio", burn, "ratio", [id, L, ...approved.map((v) => v.id)]),
    variationsApproved: fig("variationsApproved", varApproved, "kEUR", [id, ...approved.map((v) => v.id)]),
    variationsPending: fig("variationsPending", varPending, "kEUR", [id, ...undecided.map((v) => v.id)]),
    variationsShare: fig("variationsShare", div(varApproved + varPending, contract), "share", [id, ...varIds]),
    oneSixthHeadroom: fig("oneSixthHeadroom", contract === null ? null : contract * T.ONE_SIXTH - varApproved - varPending, "kEUR", [id, ...varIds]),
    forecastFinish: fig("forecastFinish", forecastFinish, "date", [dot(id, "G1")]),
    finishSlip: fig("finishSlip", finishSlip, "days", [id, dot(id, "G1")]),
    firstSellableSlip: fig("firstSellableSlip", sellableSlip, "days", [id]),
    finishToFirstSellable: fig("finishToFirstSellable", daysBetween(forecastFinish, forecast), "days", [id, dot(id, "G1")]),
    bufferToCommitted: fig("bufferToCommitted", daysBetween(forecastFinish, committed), "days", [id, dot(id, "G1")]),
    earliestFirstSellable: fig("earliestFirstSellable", earliest, "date", [dot(id, "G7"), c8 ? dot(id, "C8") : null]),
    daysEarlierPossible: fig("daysEarlierPossible", daysBetween(earliest, committed), "days", [id, dot(id, "G7"), c8 ? dot(id, "C8") : null]),
    constructionReadiness: fig("constructionReadiness", construction, "share", [L, ...gateIds]),
    commercialReadiness: fig("commercialReadiness", commercial, "share", itemIds),
    daysSinceHandOver: fig("daysSinceHandOver", handOverDate ? daysBetween(handOverDate, ctx.dataDate) : null, "days", [dot(id, "G7"), "meta.dataDate"]),
    itemsWithoutOwner: fig("itemsWithoutOwner", items.length ? withoutOwner : null, "count", itemIds),
    costPerM2: fig("costPerM2", div(budget, b.grossM2), "kEUR per m2", [id]),
    eacPerM2: fig("eacPerM2", div(eac, b.grossM2), "kEUR per m2", [id, L]),
    costPerKey: fig("costPerKey", b.keys > 0 ? div(budget, b.keys) : null, "kEUR per key", [id]),
    eacPerKey: fig("eacPerKey", b.keys > 0 ? div(eac, b.keys) : null, "kEUR per key", [id, L]),
    budgetShare: fig("budgetShare", null, "share", [id]), // set once the programme budget is known
  };

  return {
    id,
    name: b.name,
    nameEn: b.nameEn,
    use: b.use,
    type: b.type,
    keys: b.keys,
    covers: b.covers,
    grossM2: b.grossM2,
    constraints: b.constraints,
    buildingTitle: b.buildingTitle,
    stage: b.stage,
    stageLabel: list(ctx.meta.stages)[b.stage] || null,
    stageNote: b.stageNote,
    waitingOn: b.waitingOn,
    operatingToday: b.operatingToday,
    albergoDiffusoUnit: b.albergoDiffusoUnit,
    receptionBuildingId: b.receptionBuildingId,
    walkToReceptionM: b.walkToReceptionM,
    dates: {
      baselineStart: b.programme ? b.programme.baselineStart : null,
      baselineFinish: b.programme ? b.programme.baselineFinish : null,
      start: b.programme ? b.programme.start : null,
      started: Boolean(b.programme && b.programme.started),
      forecastFinish,
      committedFirstSellable: committed,
      forecastFirstSellable: forecast,
      handOver: handOverDate,
    },
    state: { onSite, finished, handedOver, sells },
    latestCertificate: L,
    figures,
    bands: {
      finishSlip: classify.finishSlip(finishSlip),
      firstSellableSlip: classify.sellableSlip(sellableSlip, daysBetween(ctx.dataDate, committed)),
      spi: classify.spi(spi),
      cpi: classify.cpi(cpi),
    },
    trend: {
      definition: DEFINITIONS.trend,
      sources: certs.map((c) => c.id),
      points: certs.map((c) => ({
        date: c.date,
        certificate: c.id,
        spi: div(c.progressPct, c.plannedPct),
        cpi: bac === null ? null : div((bac * c.progressPct) / 100, c.certifiedCostK),
      })),
    },
    gates: gates.map((g) => ({ id: dot(id, g.code), ...g })),
    commercialItems: items.map((i) => ({ id: dot(id, i.code), ...i })),
  };
}

function computeBuildings(ctx) {
  const views = ctx.buildings.map((b) => computeBuilding(ctx, b));
  const total = sum(views, (v) => v.figures.budget.value);
  for (const v of views) v.figures.budgetShare = fig("budgetShare", div(v.figures.budget.value, total), "share", ctx.buildings.map((b) => b.id));
  return views;
}

/**
 * Figures of one building: earned and planned value, SPI, CPI, estimate at completion, the
 * contingency split, burn ratio, variations against the one-sixth marker, slips, readiness,
 * cost per m2 and per key, and the SPI and CPI trend of its certificates.
 * @param {object} data the dataset
 * @param {string} buildingId
 * @returns {object|null} the building view, or null when no building has that id
 */
export function computeBuildingFigures(data, buildingId) {
  const ctx = prepare(data);
  return computeBuildings(ctx).find((v) => v.id === buildingId) || null;
}

// ---------------------------------------------------------------------------------------------
// Portfolio
// ---------------------------------------------------------------------------------------------

function portfolioOf(ctx, views) {
  const ids = ctx.buildings.map((b) => b.id);
  const certIds = views.map((v) => v.latestCertificate);
  const s = (key) => sum(views, (v) => v.figures[key].value);
  const bac = s("budgetAtCompletion");
  const contingency = s("contingency");
  const budget = bac + contingency;
  const ev = s("earnedValue");
  const pv = s("plannedValue");
  const ac = s("actualCost");
  // A building whose estimate cannot be computed makes the total unknown, not smaller.
  const eac = views.every((v) => isNum(v.figures.eac.value) || v.figures.budgetAtCompletion.value === null) ? s("eac") : null;
  const used = s("contingencyUsed");
  const left = contingency - used;
  const pending = s("contingencyPending");
  const claims = s("contingencyClaims");
  const varSources = list(ctx.data.variations).map((v) => v.id);
  const all = [...ids, ...certIds];
  return {
    budgetAtCompletion: fig("budgetAtCompletion", bac, "kEUR", ids),
    contingency: fig("contingency", contingency, "kEUR", ids),
    budget: fig("budget", budget, "kEUR", ids),
    earnedValue: fig("earnedValue", ev, "kEUR", all),
    plannedValue: fig("plannedValue", pv, "kEUR", all),
    actualCost: fig("actualCost", ac, "kEUR", certIds),
    progress: fig("progress", div(ev, bac), "share", all),
    spi: fig("spi", div(ev, pv), "ratio", all),
    cpi: fig("cpi", div(ev, ac), "ratio", all),
    eac: fig("eac", eac, "kEUR", all),
    eacVsBudget: fig("eacVsBudget", eac === null ? null : eac - budget, "kEUR", all),
    contingencyUsed: fig("contingencyUsed", used, "kEUR", [...ids, ...varSources]),
    contingencyPending: fig("contingencyPending", pending, "kEUR", [...ids, ...varSources]),
    contingencyClaims: fig("contingencyClaims", claims, "kEUR", [...ids, ...list(ctx.data.claims).map((c) => c.id)]),
    contingencyLeft: fig("contingencyLeft", left, "kEUR", [...ids, ...varSources]),
    contingencyLeftShare: fig("contingencyLeftShare", div(left, contingency), "share", [...ids, ...varSources]),
    contingencyFree: fig("contingencyFree", left - pending - claims, "kEUR", [...ids, ...varSources]),
    burnRatio: fig("burnRatio", div(div(used, contingency), div(ev, bac)), "ratio", [...all, ...varSources]),
    variationsApproved: fig("variationsApproved", s("variationsApproved"), "kEUR", varSources),
    variationsPending: fig("variationsPending", s("variationsPending"), "kEUR", varSources),
    keys: fig("keys", sum(ctx.buildings, (b) => b.keys), "keys", ids),
    grossM2: fig("grossM2", sum(ctx.buildings, (b) => b.grossM2), "m2", ids),
    costPerM2: fig("costPerM2", div(budget, sum(ctx.buildings, (b) => b.grossM2)), "kEUR per m2", ids),
  };
}

/**
 * Portfolio roll-ups, summed from unrounded building values: budget, earned and planned value,
 * certified cost, SPI, CPI, estimates at completion, contingency split and burn ratio.
 * @param {object} data the dataset
 * @returns {object} figures by name
 */
export function computePortfolio(data) {
  const ctx = prepare(data);
  return portfolioOf(ctx, computeBuildings(ctx));
}

// ---------------------------------------------------------------------------------------------
// Permit clocks
// ---------------------------------------------------------------------------------------------

function permitsOf(ctx) {
  return ctx.permits.map((p) => {
    const end = p.decidedOn || ctx.dataDate;
    const elapsed = p.filedOn ? daysBetween(p.filedOn, end) : null;
    let withAuthority = 0;
    let withUs = 0;
    for (const period of list(p.clock)) {
      const d = daysBetween(period.from, period.to || end);
      if (!isNum(d)) continue;
      if (period.holder === "us") withUs += d;
      else withAuthority += d;
    }
    const hasClock = Boolean(p.filedOn) && list(p.clock).length > 0;
    const ratio = div(elapsed, p.statutoryDays);
    const opinionWait = p.opinion && p.opinion.receivedOn && !p.opinion.givenOn ? daysBetween(p.opinion.receivedOn, ctx.dataDate) : null;
    const src = [p.id, "meta.dataDate"];
    return {
      id: p.id,
      buildingId: p.buildingId,
      buildingName: ctx.byId.has(p.buildingId) ? ctx.byId.get(p.buildingId).name : null,
      procedure: p.procedure,
      authority: p.authority,
      status: p.status,
      filedOn: p.filedOn || null,
      plannedFilingOn: p.plannedFilingOn || null,
      statutoryDays: isNum(p.statutoryDays) ? p.statutoryDays : null,
      statutoryBasis: p.statutoryBasis || null,
      programmeAllowsDays: isNum(p.programmeAllowsDays) ? p.programmeAllowsDays : null,
      waitsFor: p.waitsFor || null,
      figures: {
        elapsed: fig("permitElapsed", elapsed, "days", src),
        withAuthority: fig("permitWithAuthority", hasClock ? withAuthority : null, "days", src),
        withUs: fig("permitWithUs", hasClock ? withUs : null, "days", src),
        ratio: fig("permitRatio", ratio, "ratio", src),
        authorityRatio: fig("permitAuthorityRatio", hasClock ? div(withAuthority, p.statutoryDays) : null, "ratio", src),
        statutoryEnd: fig("statutoryEnd", p.filedOn && isNum(p.statutoryDays) ? addDays(p.filedOn, p.statutoryDays) : null, "date", [p.id]),
        opinionWait: fig("opinionWait", opinionWait, "days", src),
      },
      level: p.status === "open" ? classify.permitRatio(ratio) : null,
    };
  });
}

/**
 * Permit clocks: days elapsed against the statutory term, split into days with the authority
 * and days with us, the statutory end date, and the days the Soprintendenza has held a file
 * without an opinion. Permits not filed yet get null clocks.
 * @param {object} data the dataset
 * @returns {object[]} one entry per permit, in the order of the dataset
 */
export function computePermitClocks(data) {
  return permitsOf(prepare(data));
}

// ---------------------------------------------------------------------------------------------
// Sellable keys and revenue at risk
// ---------------------------------------------------------------------------------------------

/**
 * The reception that moves at the opening (meta.opening.newReceptionBuildingId) and, when its
 * building is forecast to be ready after the opening, the other units of the albergo diffuso
 * served by it that are forecast to be sellable by the opening: they cannot take guests from the
 * opening without it.
 */
function lateReceptionOf(ctx) {
  const opening = ctx.meta.opening || {};
  const host = ctx.byId.get(opening.newReceptionBuildingId) || null;
  const ready = host && host.firstSellable ? host.firstSellable.forecast || null : null;
  const late = Boolean(host && opening.date && ready && ready > opening.date);
  const units = !late ? [] : ctx.buildings.filter((u) => u.id !== host.id && u.albergoDiffusoUnit && u.keys > 0 &&
    u.receptionBuildingId === host.id && u.firstSellable && u.firstSellable.forecast && u.firstSellable.forecast <= opening.date);
  return { host, ready, late, units };
}

function sellableOf(ctx) {
  const keyed = ctx.buildings.filter((b) => b.keys > 0 && b.firstSellable);
  const ids = keyed.map((b) => b.id);
  const count = (field, date) => sum(keyed.filter((b) => b.firstSellable[field] && b.firstSellable[field] <= date), (b) => b.keys);
  const dates = uniq(keyed.flatMap((b) => [b.firstSellable.committed, b.firstSellable.forecast])).sort();
  const opening = ctx.meta.opening ? ctx.meta.opening.date : null;
  const reception = lateReceptionOf(ctx);
  const receptionSources = reception.host ? [reception.host.id, ...reception.units.map((u) => u.id), "meta.opening"] : ["meta.opening"];
  return {
    definition: "Cumulative keys of the programme whose first sellable date is on or before each date, committed against forecast; keys operating before their closure are not counted.",
    sources: ids,
    steps: dates.map((date) => ({ date, committed: count("committed", date), forecast: count("forecast", date) })),
    atOpening: {
      date: opening,
      committed: fig("sellableCommitted", opening ? count("committed", opening) : null, "keys", [...ids, "meta.opening"]),
      forecast: fig("sellableForecast", opening ? count("forecast", opening) : null, "keys", [...ids, "meta.opening"]),
      needLateReception: fig("sellableNeedLateReception", opening && reception.host ? sum(reception.units, (u) => u.keys) : null, "keys", receptionSources),
      receptionReady: fig("receptionReady", reception.ready, "date", reception.host ? [reception.host.id] : []),
    },
  };
}

/**
 * Sellable keys over time: a step series of cumulative keys, committed against forecast, and
 * the two counts at the opening date.
 * @param {object} data the dataset
 * @returns {{definition: string, sources: string[], steps: object[], atOpening: object}}
 */
export function computeSellableKeys(data) {
  return sellableOf(prepare(data));
}

function weeklyRevenue(ctx, b, win) {
  const rate = ctx.rates.get(b.id);
  const outlet = ctx.outlets.get(b.id);
  if (b.keys > 0 && rate && win) return { value: b.keys * 7 * win.occupancy * rate.ratePerKeyNightK, sources: [rate.id, win.id] };
  if (outlet) return { value: outlet.servicesPerWeek * outlet.coversPerService * outlet.spendPerCoverK, sources: [outlet.id] };
  return null;
}

function windowFor(ctx, night) {
  if (!night) return null;
  return ctx.windows.find((w) => w.from <= night && night < w.to) || null;
}

function revenueOf(ctx) {
  const rows = [];
  for (const b of ctx.buildings) {
    const fs = b.firstSellable;
    if (!fs || !fs.committed || !fs.forecast || !(daysBetween(fs.committed, fs.forecast) > 0)) continue;
    const rate = ctx.rates.get(b.id);
    const outlet = ctx.outlets.get(b.id);
    const perWindow = ctx.windows
      .map((w) => ({ window: w.id, label: w.label, occupancy: w.occupancy, nights: nightsInside(fs.committed, fs.forecast, w.from, w.to) }))
      .filter((x) => x.nights > 0);
    const nights = sum(perWindow, (x) => x.nights);
    let value = null;
    let assumptions = null;
    const sources = [b.id, ...perWindow.map((x) => x.window)];
    if (b.keys > 0 && rate) {
      value = sum(perWindow, (x) => b.keys * x.nights * x.occupancy * rate.ratePerKeyNightK);
      assumptions = { keys: b.keys, ratePerKeyNightK: rate.ratePerKeyNightK, windows: perWindow };
      sources.push(rate.id);
    } else if (outlet) {
      value = sum(perWindow, (x) => (x.nights / 7) * outlet.servicesPerWeek * outlet.coversPerService * outlet.spendPerCoverK);
      assumptions = { servicesPerWeek: outlet.servicesPerWeek, coversPerService: outlet.coversPerService, spendPerCoverK: outlet.spendPerCoverK, windows: perWindow };
      sources.push(outlet.id);
    }
    rows.push({
      buildingId: b.id,
      buildingName: b.name,
      from: fs.committed,
      to: fs.forecast,
      modelled: value !== null,
      note: value === null ? "No revenue assumption for this building." : null,
      nights: fig("nightsAtRisk", nights, b.keys > 0 ? "nights" : "days", sources),
      value: fig("revenueAtRisk", value, "kEUR", sources),
      assumptions,
    });
  }
  rows.sort((a, b) => (b.value.value ?? -1) - (a.value.value ?? -1));
  return {
    rows,
    total: fig("revenueAtRiskTotal", sum(rows, (r) => r.value.value), "kEUR", rows.flatMap((r) => r.value.sources)),
    note: (ctx.data.revenueAssumptions && ctx.data.revenueAssumptions.note) || null,
  };
}

/**
 * Revenue at risk: for each building whose forecast first sellable date is later than the
 * committed one, keys x nights inside the sales windows x occupancy x rate (restaurants: weeks x
 * services x covers x spend). Buildings without a revenue assumption get a row with value null.
 * @param {object} data the dataset
 * @returns {{rows: object[], total: object, note: string|null}}
 */
export function computeRevenueAtRisk(data) {
  return revenueOf(prepare(data));
}

// ---------------------------------------------------------------------------------------------
// Alerts
// ---------------------------------------------------------------------------------------------

function alertsOf(ctx, views, permits) {
  const out = [];
  const f = format;
  const view = new Map(views.map((v) => [v.id, v]));
  const push = (rule, level, v, numbers, sentence, sources, recordId) => {
    if (!level) return;
    out.push({ id: recordId ? `${rule}:${v.id}:${recordId}` : `${rule}:${v.id}`, rule, level, buildingId: v.id, buildingName: v.name, numbers, sentence, sources: uniq(sources) });
  };

  for (const v of views) {
    const x = v.figures;
    const n = v.name;
    const L = v.latestCertificate;

    push("schedule-index", classify.spi(x.spi.value), v,
      { spi: x.spi.value, progress: x.progress.value, plannedProgress: x.plannedProgress.value, certificate: L },
      `${n}: SPI ${f.ratio(x.spi.value)} at the latest certificate, with ${f.pct(x.progress.value)} of the work certified against ${f.pct(x.plannedProgress.value)} planned.`,
      [L]);

    push("cost-index", classify.cpi(x.cpi.value), v,
      { cpi: x.cpi.value, earnedValue: x.earnedValue.value, actualCost: x.actualCost.value },
      `${n}: CPI ${f.ratio(x.cpi.value)}; ${f.money(x.actualCost.value)} certified for ${f.money(x.earnedValue.value)} of work done.`,
      [v.id, L]);

    if (isNum(x.eacVsBudget.value) && x.eacVsBudget.value > EPS) {
      push("cost-overrun", "red", v,
        { eac: x.eac.value, budget: x.budget.value, over: x.eacVsBudget.value },
        `${n}: the estimate at completion is ${f.money(x.eac.value)} against a budget of ${f.money(x.budget.value)}, ${f.money(x.eacVsBudget.value)} over.`,
        [v.id, L]);
    }

    const buffer = x.bufferToCommitted.value;
    push("opening-at-risk", classify.openingBuffer(buffer), v,
      { forecastFinish: v.dates.forecastFinish, committedFirstSellable: v.dates.committedFirstSellable, bufferDays: buffer, requiredDays: T.OPENING_BUFFER_DAYS },
      buffer <= 0
        ? `${n}: works are forecast to end on ${f.date(v.dates.forecastFinish)}, ${f.count(-buffer)} days after the committed first sellable date of ${f.date(v.dates.committedFirstSellable)}.`
        : `${n}: works are forecast to end on ${f.date(v.dates.forecastFinish)}, only ${f.count(buffer)} days before the committed first sellable date of ${f.date(v.dates.committedFirstSellable)}; the plan allows ${f.count(T.OPENING_BUFFER_DAYS)}.`,
      [v.id, dot(v.id, "G1")]);

    const share = x.variationsShare.value;
    push("variations-share", classify.variationShare(share), v,
      { approved: x.variationsApproved.value, pending: x.variationsPending.value, share, oneSixthHeadroom: x.oneSixthHeadroom.value },
      `${n}: approved and pending variations reach ${f.money(x.variationsApproved.value + x.variationsPending.value)}, ${f.pct(share, 1)} of the works contract; ${f.money(x.oneSixthHeadroom.value)} are left below the one-sixth line.`,
      x.variationsShare.sources);

    push("contingency-burn", classify.burnRatio(x.burnRatio.value), v,
      { burnRatio: x.burnRatio.value, usedShare: div(x.contingencyUsed.value, x.contingency.value), progress: x.progress.value },
      `${n}: ${f.pct(div(x.contingencyUsed.value, x.contingency.value))} of the contingency is used with ${f.pct(x.progress.value)} of the work done, a burn ratio of ${f.ratio(x.burnRatio.value)}.`,
      x.burnRatio.sources);

    push("contingency-short", classify.freeContingency(x.contingencyFree.value), v,
      { left: x.contingencyLeft.value, leftShare: x.contingencyLeftShare.value, pending: x.contingencyPending.value, claims: x.contingencyClaims.value, free: x.contingencyFree.value },
      `${n}: ${f.pct(x.contingencyLeftShare.value)} of the contingency looks left (${f.money(x.contingencyLeft.value)}), but pending variations and claims of ${f.money(x.contingencyPending.value + x.contingencyClaims.value)} leave ${f.money(x.contingencyFree.value)} free.`,
      x.contingencyFree.sources);

    if (v.state.sells) {
      push("finished-not-sellable", classify.finishedNotSellable(x.constructionReadiness.value, x.commercialReadiness.value, x.daysSinceHandOver.value), v,
        { handOver: v.dates.handOver, daysSinceHandOver: x.daysSinceHandOver.value, commercialReadiness: x.commercialReadiness.value, itemsWithoutOwner: x.itemsWithoutOwner.value },
        `${n} was handed over ${f.count(x.daysSinceHandOver.value)} days ago and stands at ${f.pct(x.commercialReadiness.value)} commercial readiness; ${f.count(x.itemsWithoutOwner.value)} open commercial items have no owner.`,
        [dot(v.id, "G7"), ...x.commercialReadiness.sources]);

      push("readiness-gap", classify.readinessGap(x.constructionReadiness.value, x.commercialReadiness.value), v,
        { constructionReadiness: x.constructionReadiness.value, commercialReadiness: x.commercialReadiness.value },
        `${n}: construction readiness ${f.pct(x.constructionReadiness.value)} against commercial readiness ${f.pct(x.commercialReadiness.value)}.`,
        [...x.constructionReadiness.sources, ...x.commercialReadiness.sources]);

      const c8 = v.commercialItems.find((i) => i.code === "C8");
      const forecast = v.dates.forecastFirstSellable;
      if (c8 && c8.status !== "done" && c8.status !== "not applicable" && forecast && forecast <= ctx.dataDate) {
        const day = daysBetween(forecast, ctx.dataDate);
        push("suap-filing-late", classify.suapFiling(day), v, { inServiceSince: forecast, days: day },
          `${n}: keys in service since ${f.date(forecast)} and the filing at the SUAP is not done; the limit is ${f.count(T.SUAP_LIMIT_DAYS)} days.`,
          [v.id, dot(v.id, "C8")]);
      }
    }

    const g4 = v.gates.find((g) => g.code === "G4");
    if (v.state.finished && g4 && g4.status !== "done" && g4.status !== "not applicable") {
      const day = daysBetween(v.dates.forecastFinish, ctx.dataDate);
      push("habitability-due", classify.habitability(day), v, { endOfWorks: v.dates.forecastFinish, days: day },
        `${n}: works ended ${f.count(day)} days ago and the habitability attestation is not filed; the limit is ${f.count(T.HABITABILITY_LIMIT_DAYS)} days.`,
        [dot(v.id, "G1"), dot(v.id, "G4")]);
    }

    if (v.albergoDiffusoUnit) {
      push("outside-radius", classify.radius(v.walkToReceptionM), v, { metres: v.walkToReceptionM, limit: T.RADIUS_M },
        `${n} is ${f.metres(v.walkToReceptionM)} on foot from its reception; units of an albergo diffuso must be within ${f.metres(T.RADIUS_M)}.`,
        [v.id]);
    }
  }

  // The building that will house the reception from the opening
  const opening = ctx.meta.opening || {};
  const host = view.get(opening.newReceptionBuildingId);
  if (host && opening.date && host.dates.forecastFirstSellable && host.dates.forecastFirstSellable > opening.date) {
    const served = ctx.buildings.filter((b) => b.albergoDiffusoUnit && b.keys > 0 && b.receptionBuildingId === host.id);
    const keysServed = sum(served, (b) => b.keys);
    const late = daysBetween(opening.date, host.dates.forecastFirstSellable);
    push("reception-late", "red", host,
      { openingDate: opening.date, receptionReady: host.dates.forecastFirstSellable, daysLate: late, keysServed, buildingsServed: served.map((b) => b.id) },
      `${host.name} will house the reception that ${f.count(keysServed)} keys need from ${f.date(opening.date)}, but its first sellable date is forecast for ${f.date(host.dates.forecastFirstSellable)}, ${f.count(late)} days later.`,
      [host.id, "meta.opening", ...served.map((b) => b.id)]);
  }

  for (const p of permits) {
    const v = view.get(p.buildingId);
    if (!v) continue;
    const c = p.figures;
    push("permit-overdue", p.level, v,
      { permit: p.id, elapsed: c.elapsed.value, statutoryDays: p.statutoryDays, ratio: c.ratio.value, withAuthority: c.withAuthority.value, withUs: c.withUs.value },
      `${v.name}: ${p.procedure} (${p.id}) has run ${f.count(c.elapsed.value)} days against a statutory ${f.count(p.statutoryDays)}; the file was with us for ${f.count(c.withUs.value)} of them.`,
      [p.id, "meta.dataDate"], p.id);
    if (p.status === "open") {
      push("opinion-overdue", classify.opinionWait(c.opinionWait.value), v,
        { permit: p.id, days: c.opinionWait.value, limit: T.OPINION_DAYS },
        `${v.name}: the Soprintendenza has had file ${p.id} for ${f.count(c.opinionWait.value)} days without giving an opinion; after ${f.count(T.OPINION_DAYS)} days the administration may decide without it.`,
        [p.id, "meta.dataDate"], p.id);
    }
  }

  for (const vr of list(ctx.data.variations)) {
    const v = view.get(vr.buildingId);
    if (!v || vr.status !== "priced" || vr.waitsFor || vr.decidedOn) continue;
    const waited = daysBetween(vr.pricedOn, ctx.dataDate);
    push("variation-waiting", classify.variationWait(waited), v,
      { variation: vr.id, amount: vr.amountK, days: vr.days, waited },
      `${v.name}: variation ${vr.id} (${f.money(vr.amountK)}, ${f.days(vr.days)}) was priced ${f.count(waited)} days ago and still waits for a decision.`,
      [vr.id, "meta.dataDate"], vr.id);
  }

  for (const o of ctx.orders) {
    const v = view.get(o.buildingId);
    if (!v || !isNum(o.leadWeeks)) continue;
    const lead = 7 * o.leadWeeks;
    if (o.orderedOn) {
      const delivery = addDays(o.orderedOn, lead);
      const level = classify.delivery(delivery, v.dates.forecastFinish, v.dates.committedFirstSellable);
      const red = level === "red";
      push("long-lead", level, v,
        { order: o.id, orderedOn: o.orderedOn, leadWeeks: o.leadWeeks, delivery, endOfWorks: v.dates.forecastFinish, committedFirstSellable: v.dates.committedFirstSellable },
        `${v.name}: ${o.item.toLowerCase()} ordered on ${f.date(o.orderedOn)} with a lead of ${f.count(o.leadWeeks)} weeks arrives on ${f.date(delivery)}, after the end of works on ${f.date(v.dates.forecastFinish)}${red ? ` and after the committed first sellable date of ${f.date(v.dates.committedFirstSellable)}` : ""}.`,
        [o.id, dot(v.id, "G1"), v.id], o.id);
    } else {
      const g = v.gates.find((x) => x.code === o.neededForGate);
      const latest = g && g.date ? addDays(g.date, -lead) : null;
      if (latest && ctx.dataDate > latest) {
        push("long-lead", "red", v,
          { order: o.id, leadWeeks: o.leadWeeks, latestOrderDate: latest, neededFor: g.id },
          `${v.name}: ${o.item.toLowerCase()} is not ordered; with a lead of ${f.count(o.leadWeeks)} weeks it had to be ordered by ${f.date(latest)}.`,
          [o.id, g.id], o.id);
      }
    }
  }

  for (const cl of ctx.closures) {
    const v = view.get(cl.buildingId);
    if (!v) continue;
    const after = addDays(cl.to, 1);
    const inside = list(cl.reservations).filter((r) => nightsInside(r.arrival, r.departure, cl.from, after) > 0);
    if (!inside.length) continue;
    const nights = sum(inside, (r) => (r.keys || 1) * nightsInside(r.arrival, r.departure, cl.from, after));
    push("booked-in-closure", "red", v,
      { closure: cl.id, reservations: inside.map((r) => r.id), count: inside.length, roomNights: nights, from: cl.from, to: cl.to },
      `${v.name}: ${f.count(inside.length)} reservations (${f.count(nights)} room nights) fall inside the closure from ${f.date(cl.from)} to ${f.date(cl.to)}.`,
      [cl.id, ...inside.map((r) => r.id)], cl.id);
  }

  const ruleOrder = new Map(RULES.map((r, i) => [r.id, i]));
  const buildingOrder = new Map(ctx.buildings.map((b, i) => [b.id, i]));
  return out.sort((a, b) =>
    (a.level === b.level ? 0 : a.level === "red" ? -1 : 1) ||
    ruleOrder.get(a.rule) - ruleOrder.get(b.rule) ||
    buildingOrder.get(a.buildingId) - buildingOrder.get(b.buildingId) ||
    (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
}

/**
 * All alerts: rule id, "red" or "amber", building id, the numbers behind it and one plain
 * sentence. Red first, then in the order of RULES, then in the order of the buildings.
 * @param {object} data the dataset
 * @returns {object[]}
 */
export function computeAlerts(data) {
  const ctx = prepare(data);
  return alertsOf(ctx, computeBuildings(ctx), permitsOf(ctx));
}

// ---------------------------------------------------------------------------------------------
// Decisions, opportunities
// ---------------------------------------------------------------------------------------------

function costOfWaitingOf(ctx, d, views) {
  const b = ctx.byId.get(d.buildingId);
  const parts = [];
  const sources = [d.id];
  if (!b) return { ...fig("costOfWaiting", null, "kEUR per week", sources), parts };
  sources.push(b.id);
  const view = views.find((v) => v.id === b.id);
  const committed = b.firstSellable ? b.firstSellable.committed : null;

  // 1. One week of the building's own inventory, if its committed date falls in a sales window.
  const own = weeklyRevenue(ctx, b, windowFor(ctx, committed));
  if (own && windowFor(ctx, committed)) {
    parts.push({ what: "One week of the building's own keys or covers", value: own.value, sources: own.sources });
  }
  // 2. The building that will house the reception: the keys forecast to be sellable by the
  //    opening that need it from then.
  const opening = ctx.meta.opening || {};
  const reception = lateReceptionOf(ctx);
  if (reception.late && reception.host.id === b.id) {
    const w = windowFor(ctx, opening.date);
    for (const u of reception.units) {
      const r = weeklyRevenue(ctx, u, w);
      if (r && w) parts.push({ what: `One week of the keys that need this reception (${u.id})`, value: r.value, sources: [u.id, ...r.sources, "meta.opening"] });
    }
  }
  // 3. A priced variation with a time effect, waiting for us, on a building on site.
  const holdsWork = list(d.refs).some((ref) => {
    const v = ctx.variationById.get(ref);
    return v && v.buildingId === b.id && v.status === "priced" && !v.waitsFor && v.days > 0;
  });
  const weekOnSite = b.worksContract ? b.worksContract.timeRelatedCostPerWeekK : null;
  if (holdsWork && view && view.state.onSite && isNum(weekOnSite)) {
    parts.push({ what: "One week of the contractor's time-related cost", value: weekOnSite, sources: [b.id] });
  }
  return { ...fig("costOfWaiting", sum(parts, (p) => p.value), "kEUR per week", [...sources, ...parts.flatMap((p) => p.sources)]), parts };
}

function decisionsOf(ctx, views, alerts) {
  const open = ctx.decisionRequests.filter((d) => d.status === "open");
  const byBuilding = new Set(open.map((d) => d.buildingId));
  const items = open.map((d) => {
    const v = views.find((x) => x.id === d.buildingId);
    const cost = costOfWaitingOf(ctx, d, views);
    const name = v ? v.name : d.buildingId;
    const roles = list(d.deciderRoles).join(" with ");
    return {
      id: d.id,
      buildingId: d.buildingId,
      buildingName: name,
      question: d.question,
      raisedOn: d.raisedOn,
      deadline: d.deadline,
      daysToDeadline: fig("daysToDeadline", daysBetween(ctx.dataDate, d.deadline), "days", [d.id, "meta.dataDate"]),
      deciderRoles: list(d.deciderRoles),
      options: list(d.options),
      defaultIfNoDecision: d.defaultIfNoDecision,
      refs: list(d.refs),
      alerts: alerts.filter((a) => a.buildingId === d.buildingId).map((a) => a.id),
      costOfWaiting: cost,
      sentence: `${d.question} Decide by ${format.date(d.deadline)} (${roles}); waiting costs about ${format.money(cost.value)} a week.`,
    };
  });
  items.sort((a, b) => (b.costOfWaiting.value ?? 0) - (a.costOfWaiting.value ?? 0) || (a.deadline < b.deadline ? -1 : a.deadline > b.deadline ? 1 : 0) || (a.id < b.id ? -1 : 1));
  return {
    waiting: fig("decisionsWaiting", open.length, "count", open.map((d) => d.id)),
    items: items.slice(0, T.MAX_DECISIONS),
    notShown: items.slice(T.MAX_DECISIONS).map((i) => i.id),
    alertsWithoutDecision: alerts.filter((a) => !byBuilding.has(a.buildingId)),
  };
}

/**
 * "Needs a decision this week": open decision requests joined with the alerts of their building
 * and a computed cost of waiting (kEUR per week), sorted by it (then by deadline), five at most.
 * Alerts on buildings without an open decision request are listed separately.
 * @param {object} data the dataset
 * @returns {{waiting: object, items: object[], notShown: string[], alertsWithoutDecision: object[]}}
 */
export function computeDecisions(data) {
  const ctx = prepare(data);
  const views = computeBuildings(ctx);
  return decisionsOf(ctx, views, alertsOf(ctx, views, permitsOf(ctx)));
}

function opportunitiesOf(ctx, views) {
  const out = [];
  for (const v of views) {
    if (!(v.keys > 0)) continue;
    const x = v.figures;
    const earlier = x.daysEarlierPossible.value;
    const lastTwo = v.trend.points.slice(-T.ON_SALE_CERTIFICATES);
    const onTrack = lastTwo.length === T.ON_SALE_CERTIFICATES && lastTwo.every((p) => isNum(p.spi) && p.spi >= T.ON_SALE_SPI_FROM);
    const openPermit = (ctx.permitsBy.get(v.id) || []).some((p) => p.status === "open" || p.status === "waiting");
    const notLate = !(x.firstSellableSlip.value > 0);
    if (!(isNum(earlier) && earlier >= T.OPPORTUNITY_MIN_DAYS && onTrack && !openPermit && notLate)) continue;
    const from = x.earliestFirstSellable.value;
    const to = v.dates.committedFirstSellable;
    const displaced = [];
    for (const cl of ctx.closures) {
      if (cl.buildingId === v.id) continue;
      for (const r of list(cl.reservations)) {
        if (r.arrival >= from && r.departure <= to && (r.keys || 1) <= v.keys) displaced.push({ closure: cl.id, reservation: r.id, nights: daysBetween(r.arrival, r.departure) });
      }
    }
    const nights = sum(displaced, (r) => r.nights);
    out.push({
      id: `early-sale:${v.id}`,
      kind: "early-sale",
      buildingId: v.id,
      buildingName: v.name,
      numbers: { earliestFirstSellable: from, committedFirstSellable: to, daysEarlier: earlier, handOverDue: (v.gates.find((g) => g.code === "G7") || {}).date || null, displacedReservations: displaced },
      sentence: `${v.name} could take guests from ${format.date(from)}, ${format.count(earlier)} days before its committed date of ${format.date(to)}` +
        (displaced.length ? `; ${format.count(displaced.length)} reservations displaced by a closure (${format.count(nights)} room nights) fall in that period.` : "."),
      sources: uniq([v.id, ...x.daysEarlierPossible.sources, ...displaced.map((r) => r.reservation)]),
    });
  }
  return out;
}

// ---------------------------------------------------------------------------------------------
// Brief of the week
// ---------------------------------------------------------------------------------------------

function getPath(obj, path) {
  return path.split(".").reduce((o, k) => (o === null || o === undefined ? undefined : o[k]), obj);
}

/**
 * The brief of the week: four or five sentences written only from figures of the view. Each
 * number in the text is listed in `facts` with the path of the figure it came from and the
 * format used, so that a reader (or a test) can trace it.
 * @param {object} view the result of buildView without its brief
 * @returns {{note: string, sentences: string[], facts: {path: string, format: string, text: string}[]}}
 */
export function briefOfTheWeek(view) {
  const facts = [];
  const use = (path, fmt) => {
    const text = format[fmt](getPath(view, path));
    facts.push({ path, format: fmt, text });
    return text;
  };
  const s = [];
  if (view.frame.opening && view.frame.opening.date) {
    const atOpening = view.header.sellableAtOpening;
    const needReception = atOpening.needLateReception && atOpening.needLateReception.value > 0;
    s.push(`The ${view.frame.opening.label || "opening"} is ${use("header.daysToOpening.value", "count")} days away, on ${use("frame.opening.date", "date")}: ` +
      `${use("header.sellableAtOpening.forecast.value", "count")} of the ${use("header.sellableAtOpening.committed.value", "count")} keys committed for that date are forecast to be sellable` +
      (needReception
        ? `, and ${use("header.sellableAtOpening.needLateReception.value", "count")} of them need a reception that is forecast to be ready only on ${use("header.sellableAtOpening.receptionReady.value", "date")}.`
        : "."));
  }
  s.push(`Across the programme SPI is ${use("portfolio.spi.value", "ratio")} and CPI is ${use("portfolio.cpi.value", "ratio")}; ` +
    `the estimates at completion add up to ${use("portfolio.eac.value", "money")} against a budget of ${use("portfolio.budget.value", "money")}, ` +
    `with ${use("portfolio.contingencyLeft.value", "money")} of contingency left.`);
  let worst = -1;
  view.buildings.forEach((b, i) => {
    const over = b.figures.eacVsBudget.value;
    if (isNum(over) && over > EPS && (worst < 0 || over > view.buildings[worst].figures.eacVsBudget.value)) worst = i;
  });
  if (worst >= 0) {
    const p = `buildings.${worst}.figures`;
    s.push(`The averages hide ${view.buildings[worst].name}: CPI ${use(`${p}.cpi.value`, "ratio")}, ${use(`${p}.eacVsBudget.value`, "money")} over its budget, ` +
      `and free contingency of ${use(`${p}.contingencyFree.value`, "money")} once pending variations and claims are counted.`);
  } else {
    s.push("No building is forecast over its budget.");
  }
  s.push(`${use("alertSummary.red.value", "count")} alerts are red and ${use("alertSummary.amber.value", "count")} amber; ` +
    `${use("alertSummary.withoutDecision.value", "count")} of them sit on buildings with no decision request yet.`);
  if (view.decisions.items.length) {
    s.push(`${use("decisions.waiting.value", "count")} decisions are waiting; the costliest to delay is ${view.decisions.items[0].buildingName}, ` +
      `at about ${use("decisions.items.0.costOfWaiting.value", "money")} a week, to be decided by ${use("decisions.items.0.deadline", "date")}.`);
  }
  return { note: "Written automatically from the computed figures only.", sentences: s, facts };
}

// ---------------------------------------------------------------------------------------------
// The view
// ---------------------------------------------------------------------------------------------

function severityOrder(views, alerts) {
  const count = (id, level) => alerts.filter((a) => a.buildingId === id && a.level === level).length;
  return [...views]
    .map((v, i) => ({ v, i, red: count(v.id, "red"), amber: count(v.id, "amber") }))
    .sort((a, b) => b.red - a.red || b.amber - a.amber || a.i - b.i)
    .map((x) => x.v.id);
}

/**
 * Everything the screen needs, computed from the dataset alone: frame and header figures, the
 * brief of the week, buildings (with figures, trend, gates and items) and their order by
 * severity, the road to first sellable night, portfolio roll-ups, permit clocks, sellable keys,
 * revenue at risk, readiness matrix, closures, orders, alerts, decisions and opportunities.
 * Calling it twice with the same data returns deep-equal results.
 * @param {object} data the dataset (site/dashboard/data/portfolio.json)
 * @returns {object} the view
 * @throws {TypeError} when meta.dataDate is missing or not an ISO date
 */
export function buildView(data) {
  const ctx = prepare(data);
  const meta = ctx.meta;
  const buildings = computeBuildings(ctx);
  const permits = permitsOf(ctx);
  const alerts = alertsOf(ctx, buildings, permits);
  const portfolio = portfolioOf(ctx, buildings);
  const sellableKeys = sellableOf(ctx);
  const decisions = decisionsOf(ctx, buildings, alerts);
  const opening = meta.opening || {};
  const horizon = addDays(ctx.dataDate, T.READINESS_HORIZON_DAYS);
  const due = (v) => [v.dates.committedFirstSellable, v.dates.forecastFirstSellable].some((d) => d && d >= ctx.dataDate && d <= horizon);

  const view = {
    frame: {
      title: meta.title,
      town: meta.town,
      property: meta.property,
      disclaimer: meta.disclaimer,
      dataDate: ctx.dataDate,
      dataWeekday: weekdayOf(ctx.dataDate),
      certificateDate: meta.certificateDate,
      opening,
      money: meta.money,
    },
    header: {
      daysToOpening: fig("daysToOpening", daysBetween(ctx.dataDate, opening.date), "days", ["meta.dataDate", "meta.opening"]),
      sellableAtOpening: sellableKeys.atOpening,
      forecastCost: portfolio.eac,
      budget: portfolio.budget,
      decisionsWaiting: decisions.waiting,
    },
    buildings,
    buildingOrder: severityOrder(buildings, alerts),
    timeline: [...buildings]
      .sort((a, b) => (b.figures.firstSellableSlip.value ?? 0) - (a.figures.firstSellableSlip.value ?? 0) || (b.figures.finishSlip.value ?? 0) - (a.figures.finishSlip.value ?? 0))
      .map((v) => ({ buildingId: v.id, name: v.name, ...v.dates, finishSlip: v.figures.finishSlip.value, firstSellableSlip: v.figures.firstSellableSlip.value })),
    portfolio,
    permits,
    sellableKeys,
    revenueAtRisk: revenueOf(ctx),
    readinessMatrix: buildings.filter(due).map((v) => ({
      buildingId: v.id,
      name: v.name,
      gates: v.gates.map((g) => ({ code: g.code, status: g.status, date: g.date, ownerRole: g.ownerRole })),
      commercialItems: v.commercialItems.map((i) => ({ code: i.code, status: i.status, date: i.date, ownerRole: i.ownerRole })),
      constructionReadiness: v.figures.constructionReadiness,
      commercialReadiness: v.figures.commercialReadiness,
    })),
    closures: ctx.closures.map((cl) => {
      const after = addDays(cl.to, 1);
      const reservations = list(cl.reservations).map((r) => ({ ...r, nightsInside: nightsInside(r.arrival, r.departure, cl.from, after) }));
      return { ...cl, reservations, nightsInside: fig("nightsInClosure", sum(reservations, (r) => (r.keys || 1) * r.nightsInside), "room nights", [cl.id, ...reservations.map((r) => r.id)]) };
    }),
    orders: ctx.orders.map((o) => {
      const v = buildings.find((x) => x.id === o.buildingId);
      const lead = isNum(o.leadWeeks) ? 7 * o.leadWeeks : null;
      const g = v ? v.gates.find((x) => x.code === o.neededForGate) : null;
      return {
        ...o,
        delivery: fig("delivery", lead === null ? null : addDays(o.orderedOn || ctx.dataDate, lead), "date", [o.id, o.orderedOn ? null : "meta.dataDate"]),
        latestOrderDate: fig("latestOrderDate", g && g.date && lead !== null ? addDays(g.date, -lead) : null, "date", [o.id, g ? g.id : null]),
      };
    }),
    alerts,
    alertSummary: {
      red: fig("alertsRed", alerts.filter((a) => a.level === "red").length, "count", alerts.filter((a) => a.level === "red").map((a) => a.id)),
      amber: fig("alertsAmber", alerts.filter((a) => a.level === "amber").length, "count", alerts.filter((a) => a.level === "amber").map((a) => a.id)),
      withoutDecision: fig("alertsWithoutDecision", decisions.alertsWithoutDecision.length, "count", decisions.alertsWithoutDecision.map((a) => a.id)),
    },
    decisions,
    opportunities: opportunitiesOf(ctx, buildings),
    rules: RULES,
    notEvaluated: NOT_EVALUATED,
    thresholds: THRESHOLDS,
    glossary: list(data.glossary),
    assumptions: list(meta.assumptions),
  };
  view.brief = briefOfTheWeek(view);
  return view;
}
