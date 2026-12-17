/**
 * @file Hand-written SVG for the dashboard. Pure functions: values in, SVG strings out, no DOM,
 * so the same code runs in the browser and in the tests.
 *
 * Geometry only. Every figure a chart prints arrives already formatted by the caller (render.js,
 * through `format` of model.js). The one exception is the date axis: its year and month labels
 * are read off the dates of the view. Colours are classes, set in css/style.css:
 * grey = plan or committed, accent = forecast, ink = actual or certified.
 */
import { toDayNumber, fromDayNumber, format } from "./model.js";

const ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" };
const esc = (s) => Array.from(String(s ?? ""), (ch) => ESC[ch] || ch).join("");
const px = (x) => Math.round(x * 10) / 10;
const DAY_MS = 864e5;

const svg = (w, h, body, cls = "") =>
  `<svg class="svg ${cls}" width="${px(w)}" height="${px(h)}" viewBox="0 0 ${px(w)} ${px(h)}" aria-hidden="true" focusable="false">${body}</svg>`;

/** A linear scale from ISO dates to pixels. */
export function timeScale(fromIso, toIso, x0, x1) {
  const a = toDayNumber(fromIso);
  const b = toDayNumber(toIso);
  const k = (x1 - x0) / Math.max(1, b - a);
  return (iso) => x0 + (toDayNumber(iso) - a) * k;
}

/** First day of every month from `fromIso` to `toIso`, both included when they fall on one. */
export function monthStarts(fromIso, toIso) {
  const [y0, m0] = fromIso.split("-").map(Number);
  const out = [];
  for (let i = 0; i < 600; i++) {
    const y = y0 + Math.floor((m0 - 1 + i) / 12);
    const m = ((m0 - 1 + i) % 12) + 1;
    const iso = fromDayNumber(Date.UTC(y, m - 1, 1) / DAY_MS);
    if (iso > toIso) break;
    if (iso >= fromIso) out.push({ iso, month: m, year: y });
  }
  return out;
}

/** First of the month on or before a date, and first of the month `after` months later. */
export function monthFloor(iso, after = 0) {
  const [y, m] = iso.split("-").map(Number);
  return fromDayNumber(Date.UTC(y, m - 1 + after, 1) / DAY_MS);
}

const monthName = (iso) => format.date(iso).split(" ")[1];
const yearOf = (iso) => iso.split("-")[0];

const diamond = (cx, cy, r, cls) =>
  `<path class="${cls}" d="M${px(cx)} ${px(cy - r)}L${px(cx + r)} ${px(cy)}L${px(cx)} ${px(cy + r)}L${px(cx - r)} ${px(cy)}Z"/>`;

const vline = (x, y1, y2, cls) => `<line class="${cls}" x1="${px(x)}" x2="${px(x)}" y1="${px(y1)}" y2="${px(y2)}"/>`;

// ---------------------------------------------------------------------------------------------
// Road to first sellable night: one track per building, all on one time scale
// ---------------------------------------------------------------------------------------------

const ROAD_PAD = 10;

/**
 * Axis above the tracks: years, quarters, and the names of the reference lines.
 * @param {{from: string, to: string}} range
 * @param {{iso: string, kind: string, label: string, short?: string}[]} marks reference lines (opening, data date)
 * @param {number} [room] pixels free to the left of the axis (the label of the data date ends at its
 *   line and may run into them); where the label would be cut, its short form or nothing is printed
 */
export function roadAxis(range, marks, w, h = 34, room = Infinity) {
  const x = timeScale(range.from, range.to, ROAD_PAD, w - ROAD_PAD);
  const roomy = w > 520;
  // Lines first, labels after with a paper halo, so a mark line never runs through a year.
  let lines = "";
  let labels = "";
  for (const t of monthStarts(range.from, range.to)) {
    const xt = x(t.iso);
    if (t.month === 1) {
      lines += vline(xt, h - 12, h, "tick tick--year");
      labels += `<text class="axis halo" x="${px(xt + 3)}" y="${h - 3}">${esc(yearOf(t.iso))}</text>`;
    } else if (t.month % 3 === 1) {
      lines += vline(xt, h - 6, h, "tick");
      if (roomy) labels += `<text class="axis axis--quiet halo" x="${px(xt + 3)}" y="${h - 3}">${esc(monthName(t.iso))}</text>`;
    }
  }
  // A generous estimate of the width of a label at 14 px, so that a label is never cut by the screen edge.
  const fitsLeft = (xm, s) => xm - 4 - s.length * 7.8 >= -room;
  for (const m of marks) {
    const xm = x(m.iso);
    const right = m.kind !== "today";
    const text = right || fitsLeft(xm, m.label) ? m.label : m.short && fitsLeft(xm, m.short) ? m.short : "";
    // The opening carries the flag of the key to the symbols at the top of its line.
    const flag = m.kind === "opening";
    if (flag) lines += `<path class="flag" d="M${px(xm)} ${15}V${2}H${px(xm + 9)}L${px(xm + 6.5)} ${5}L${px(xm + 9)} ${8}H${px(xm)}"/>`;
    if (text) labels += `<text class="axis axis--${esc(m.kind)}" x="${px(right ? xm + (flag ? 13 : 4) : xm - 4)}" y="${12}" text-anchor="${right ? "start" : "end"}">${esc(text)}</text>`;
    lines += vline(xm, flag ? 2 : 15, h, `ref ref--${m.kind}`);
  }
  return svg(w, h, lines + labels);
}

/**
 * One building on the road: thin bar for the baseline works, thick bar for the forecast works
 * (outlined while the works have not started), a hairline to the first sellable night, a hollow
 * diamond for the committed first sellable night and a filled one for the forecast.
 */
export function roadTrack(t, range, marks, w, h = 44) {
  const x = timeScale(range.from, range.to, ROAD_PAD, w - ROAD_PAD);
  const mid = h / 2;
  let s = "";
  for (const m of marks) s += vline(x(m.iso), 0, h, `ref ref--${m.kind}`);
  if (t.baselineStart && t.baselineFinish) {
    const a = x(t.baselineStart);
    s += `<rect class="bar-plan" x="${px(a)}" y="${px(mid + 6)}" width="${px(Math.max(2, x(t.baselineFinish) - a))}" height="3" rx="1.5"/>`;
  }
  if (t.start && t.forecastFinish) {
    const a = x(t.start);
    s += `<rect class="bar-fc${t.started ? "" : " bar-fc--later"}" x="${px(a)}" y="${px(mid - 8)}" width="${px(Math.max(2, x(t.forecastFinish) - a))}" height="10" rx="2"/>`;
  }
  if (t.forecastFinish && t.forecastFirstSellable && t.forecastFirstSellable > t.forecastFinish) {
    s += `<line class="link" x1="${px(x(t.forecastFinish))}" x2="${px(x(t.forecastFirstSellable))}" y1="${px(mid - 3)}" y2="${px(mid - 3)}"/>`;
  }
  if (t.committedFirstSellable && t.committedFirstSellable !== t.forecastFirstSellable) s += diamond(x(t.committedFirstSellable), mid - 3, 6, "dia dia--committed");
  if (t.forecastFirstSellable) s += diamond(x(t.forecastFirstSellable), mid - 3, 6, "dia dia--forecast");
  return svg(w, h, s);
}

// ---------------------------------------------------------------------------------------------
// Sellable keys: committed and forecast as two step lines
// ---------------------------------------------------------------------------------------------

/**
 * @param {object} o
 * @param {{date: string, committed: number, forecast: number}[]} o.steps
 * @param {string} o.from first date of the axis (the data date)
 * @param {string} o.to last date of the axis
 * @param {{iso: string, label: string}} o.opening reference line
 * @param {{committed: string, forecast: string, end: string, top: string, zero: string}} o.labels direct labels and the two y-axis ticks, formatted
 * @param {string[]} o.tips one readout per step, formatted
 */
export function stepChart(o, w, h = 210) {
  const padL = 30;
  const padR = 92;
  const padT = 26;
  const padB = 24;
  const x = timeScale(o.from, o.to, padL, w - padR);
  const top = Math.max(1, ...o.steps.map((s) => Math.max(s.committed, s.forecast)));
  const y = (v) => h - padB - (v / top) * (h - padT - padB);
  const path = (key) => {
    let d = `M${px(x(o.from))} ${px(y(0))}`;
    let prev = 0;
    for (const s of o.steps) {
      d += `H${px(x(s.date))}`;
      if (s[key] !== prev) d += `V${px(y(s[key]))}`;
      prev = s[key];
    }
    return d + `H${px(x(o.to))}`;
  };
  let s = "";
  s += `<line class="grid" x1="${padL}" x2="${px(w - padR)}" y1="${px(y(top))}" y2="${px(y(top))}"/>`;
  s += `<line class="axisline" x1="${padL}" x2="${px(w - padR)}" y1="${px(y(0))}" y2="${px(y(0))}"/>`;
  s += `<text class="axis" x="${padL - 6}" y="${px(y(top) + 4)}" text-anchor="end">${esc(o.labels.top)}</text>`;
  s += `<text class="axis" x="${padL - 6}" y="${px(y(0) + 4)}" text-anchor="end">${esc(o.labels.zero)}</text>`;
  for (const t of monthStarts(o.from, o.to)) {
    if (t.month !== 1) continue;
    const xt = x(t.iso);
    s += vline(xt, y(0), y(0) + 5, "tick tick--year");
    s += `<text class="axis" x="${px(xt + 3)}" y="${h - 6}">${esc(yearOf(t.iso))}</text>`;
  }
  const xo = x(o.opening.iso);
  // The opening carries the flag of the key to the symbols at the top of its line (as on the road).
  const ft = padT - 22;
  s += `<path class="flag" d="M${px(xo)} ${ft + 12}V${ft}H${px(xo + 9)}L${px(xo + 6.5)} ${ft + 3}L${px(xo + 9)} ${ft + 6}H${px(xo)}"/>`;
  s += vline(xo, ft, y(0), "ref ref--opening");
  s += `<text class="axis axis--opening" x="${px(xo + 13)}" y="${padT - 12}">${esc(o.opening.label)}</text>`;
  // Hit areas for the readout, one per step interval (under the lines, so the lines stay crisp)
  const edges = [o.from, ...o.steps.map((st) => st.date), o.to];
  o.steps.forEach((st, i) => {
    const a = x(edges[i + 1]);
    const b = x(edges[i + 2]);
    s += `<rect class="hit" x="${px(a)}" y="${padT}" width="${px(Math.max(4, b - a))}" height="${px(y(0) - padT)}" data-tip="${esc(o.tips[i])}"/>`;
  });
  s += `<path class="line line--plan" d="${path("committed")}"/>`;
  s += `<path class="line line--fc" d="${path("forecast")}"/>`;
  // Direct labels at the opening, then at the right end
  const at = o.atOpening;
  if (at) {
    const yc = y(at.committed);
    const yf = y(at.forecast);
    const apart = Math.abs(yc - yf) >= 16;
    s += `<text class="lab" x="${px(xo + 5)}" y="${px(yc - 5)}">${esc(o.labels.committed)}</text>`;
    s += `<text class="lab lab--fc" x="${px(xo + 5)}" y="${px(apart ? yf + 16 : yc + 12)}">${esc(o.labels.forecast)}</text>`;
  }
  const last = o.steps[o.steps.length - 1];
  if (last) s += `<text class="lab" x="${px(w - padR + 6)}" y="${px(y(last.committed) + 4)}">${esc(o.labels.end)}</text>`;
  return svg(w, h, s);
}

// ---------------------------------------------------------------------------------------------
// Small inline marks for tables: bullet graph, meter, sparkline
// ---------------------------------------------------------------------------------------------

/** Bullet graph: a bar for the actual share, a marker for the plan, on a 0 to 100% track. */
export function bullet(actual, planned, w = 88, h = 16) {
  const k = (v) => Math.max(0, Math.min(1, v ?? 0)) * w;
  let s = `<rect class="track" x="0" y="${h / 2 - 3}" width="${w}" height="6" rx="1"/>`;
  if (actual !== null && actual !== undefined) s += `<rect class="bar-actual" x="0" y="${h / 2 - 3}" width="${px(Math.max(1, k(actual)))}" height="6" rx="1"/>`;
  if (planned !== null && planned !== undefined) s += `<rect class="mark-plan" x="${px(Math.min(w - 2, k(planned)))}" y="0" width="2" height="${h}"/>`;
  return svg(w, h, s);
}

/**
 * Cost bullet for one building, scaled to its own budget (the budget sits at 80% of the width,
 * so the budget markers of all rows line up): certified cost in ink, the forecast to complete in
 * the accent, the budget as a marker.
 */
export function costBullet(certified, eac, budget, w = 88, h = 16, tip = "") {
  if (![eac, budget].every((v) => typeof v === "number" && budget > 0)) return "";
  const k = (v) => Math.max(0, Math.min(w, (v / budget) * w * 0.8));
  const c = typeof certified === "number" ? k(Math.min(certified, eac)) : 0;
  let s = `<rect class="track" x="0" y="${h / 2 - 3}" width="${px(k(budget))}" height="6" rx="1"/>`;
  if (c > 0) s += `<rect class="bar-actual" x="0" y="${h / 2 - 3}" width="${px(c)}" height="6"/>`;
  if (k(eac) - c > 0.5) s += `<rect class="bar-fc" x="${px(c + (c > 0 ? 2 : 0))}" y="${h / 2 - 3}" width="${px(Math.max(0.5, k(eac) - c - (c > 0 ? 2 : 0)))}" height="6"/>`;
  s += `<rect class="mark-budget" x="${px(k(budget) - 1)}" y="0" width="2" height="${h}"/>`;
  return `<span class="tipwrap" ${tip ? `data-tip="${esc(tip)}"` : ""}>${svg(w, h, s)}</span>`;
}

/** A short meter: share of a whole, 0 to 100%. */
export function meter(share, cls, w = 56, h = 8) {
  const v = Math.max(0, Math.min(1, share ?? 0));
  let s = `<rect class="track" x="0" y="0" width="${w}" height="${h}" rx="1"/>`;
  if (share !== null && share !== undefined && v > 0) s += `<rect class="${cls}" x="0" y="0" width="${px(Math.max(1.5, v * w))}" height="${h}" rx="1"/>`;
  return svg(w, h, s, "meter");
}

/** Sparkline of an index, with a hairline at 1.00; values outside the band are pinned to its edge. */
export function spark(values, w = 54, h = 18, lo = 0.75, hi = 1.05) {
  const pts = values.filter((v) => typeof v === "number");
  if (!pts.length) return "";
  const y = (v) => px(2 + (1 - (Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo)) * (h - 4));
  const step = pts.length > 1 ? (w - 6) / (pts.length - 1) : 0;
  const xs = pts.map((_, i) => px(3 + i * step));
  let s = `<line class="ref ref--one" x1="0" x2="${w}" y1="${y(1)}" y2="${y(1)}"/>`;
  if (pts.length > 1) s += `<polyline class="spark" points="${pts.map((v, i) => `${xs[i]},${y(v)}`).join(" ")}"/>`;
  s += `<circle class="spark-dot" cx="${xs[xs.length - 1]}" cy="${y(pts[pts.length - 1])}" r="2.5"/>`;
  return svg(w, h, s, "sparkline");
}

// ---------------------------------------------------------------------------------------------
// Money: contingency split, scaled to the building's own contingency
// ---------------------------------------------------------------------------------------------

/**
 * Contingency of one building split into used, pending variations, claims and free. The
 * contingency sits at 80% of the width, like the budget in `costBullet`; when the three parts
 * spoken for exceed it, the bar runs past the marker and the free part is below zero.
 */
export function contingencyBar(parts, contingency, w, h = 10, tips = []) {
  if (!(typeof contingency === "number" && contingency > 0)) return "";
  const k = (v) => (v / contingency) * w * 0.8;
  const end = k(contingency);
  let s = `<rect class="track" x="0" y="0" width="${px(end)}" height="${h}" rx="1"/>`;
  let at = 0;
  parts.forEach((p, i) => {
    if (!(p.value > 0)) return;
    const wid = Math.min(w - at, k(p.value));
    if (wid <= 0) return;
    const gap = at > 0 ? 2 : 0;
    s += `<rect class="${p.cls}" x="${px(at + gap)}" y="0" width="${px(Math.max(0.5, wid - gap))}" height="${h}" data-tip="${esc(tips[i] || "")}"/>`;
    at += wid;
  });
  s += `<rect class="mark-budget" x="${px(end - 1)}" y="${-3}" width="2" height="${h + 6}"/>`;
  return svg(w, h + 6, `<g transform="translate(0 3)">${s}</g>`);
}

// ---------------------------------------------------------------------------------------------
// Permit clocks: days with the authority and days with us, against the statutory term
// ---------------------------------------------------------------------------------------------

export function permitBar(withAuthority, withUs, statutory, maxDays, w, h = 12, tips = {}) {
  const k = (v) => (v / maxDays) * (w - 4);
  let s = "";
  const a = k(withAuthority || 0);
  const u = k(withUs || 0);
  if (a > 0) s += `<rect class="bar-actual" x="0" y="3" width="${px(a)}" height="${h - 6}" rx="1" data-tip="${esc(tips.authority || "")}"/>`;
  if (u > 0) s += `<rect class="bar-fc" x="${px(a + (a > 0 ? 2 : 0))}" y="3" width="${px(Math.max(0.5, u - (a > 0 ? 2 : 0)))}" height="${h - 6}" rx="1" data-tip="${esc(tips.us || "")}"/>`;
  if (typeof statutory === "number") s += vline(k(statutory), 0, h, "ref ref--term");
  return svg(w, h, s);
}

// ---------------------------------------------------------------------------------------------
// Line chart for the building detail: progress curve and the SPI and CPI trend
// ---------------------------------------------------------------------------------------------

/**
 * @param {object} o
 * @param {{cls: string, points: {iso: string, v: number}[]}[]} o.series
 * @param {number} o.yMin @param {number} o.yMax
 * @param {{v: number, label: string, cls: string}[]} o.refs reference lines with their name and number
 * @param {string[]} o.tips one readout per date, formatted
 * @param {{first: string, last: string}} o.xLabels formatted first and last date
 */
export function lineChart(o, w, h = 190) {
  const padL = 8;
  const padR = o.gutter || 8; // a gutter on the right holds the reference labels, clear of the lines
  const padT = 14;
  const padB = 22;
  const dates = [...new Set(o.series.flatMap((s) => s.points.map((p) => p.iso)))].sort();
  if (!dates.length) return "";
  const first = dates[0];
  const last = dates[dates.length - 1];
  const single = first === last;
  const x = single ? () => (w - padR + padL) / 2 : timeScale(first, last, padL + 6, w - padR - 6);
  const y = (v) => padT + (1 - (v - o.yMin) / (o.yMax - o.yMin)) * (h - padT - padB);
  let s = `<line class="axisline" x1="${padL}" x2="${w - padR}" y1="${px(y(o.yMin))}" y2="${px(y(o.yMin))}"/>`;
  let lastLabel = -Infinity;
  for (const r of [...(o.refs || [])].sort((a, b) => b.v - a.v)) {
    const yr = y(r.v);
    s += `<line class="ref ${r.cls}" x1="${padL}" x2="${w - padR}" y1="${px(yr)}" y2="${px(yr)}"/>`;
    if (o.gutter) {
      lastLabel = Math.max(yr + 5, lastLabel + 16);
      s += `<text class="axis" x="${w - padR + 8}" y="${px(lastLabel)}">${esc(r.label)}</text>`;
    } else if (r.at === "start") s += `<text class="axis halo" x="${padL}" y="${px(yr - 5)}">${esc(r.label)}</text>`;
    else s += `<text class="axis" x="${w - padR}" y="${px(yr - 4)}" text-anchor="end">${esc(r.label)}</text>`;
  }
  s += `<text class="axis" x="${padL}" y="${h - 5}">${esc(o.xLabels.first)}</text>`;
  if (!single) s += `<text class="axis" x="${w - padR}" y="${h - 5}" text-anchor="end">${esc(o.xLabels.last)}</text>`;
  dates.forEach((iso, i) => {
    const xi = x(iso);
    const half = dates.length > 1 ? (w - padL - padR) / (dates.length - 1) / 2 : w / 2;
    s += `<rect class="hit" x="${px(Math.max(0, xi - half))}" y="${padT}" width="${px(Math.min(w, half * 2))}" height="${px(h - padT - padB)}" data-tip="${esc(o.tips[i] || "")}"/>`;
  });
  for (const ser of o.series) {
    const pts = ser.points.filter((p) => typeof p.v === "number");
    if (pts.length > 1) s += `<polyline class="line ${ser.cls}" points="${pts.map((p) => `${px(x(p.iso))},${px(y(p.v))}`).join(" ")}"/>`;
    const lp = pts[pts.length - 1];
    if (lp) s += `<circle class="dot ${ser.cls}" cx="${px(x(lp.iso))}" cy="${px(y(lp.v))}" r="4"/>`;
  }
  return svg(w, h, s);
}
