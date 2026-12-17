/**
 * @file The sign system of the dashboard: every symbol the screen prints, drawn as inline SVG on a
 * 16 by 16 grid with one stroke weight, in currentColor, sized in em so it follows the text.
 *
 * Rule of this file, as for the rest of the screen's JavaScript: no figure in a string. The path
 * data sits inside tag literals ('<path d="..."/>'), so its digits are geometry, never text.
 *
 * Every symbol carries the word it replaces (`word`): `sign()` prints it as visually hidden text
 * next to the drawing, so a screen reader hears, and a copy keeps, what a reader saw before. The
 * key to the symbols is built from the same table, so a symbol cannot be printed without being
 * explained.
 */

const ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" };
const esc = (s) => Array.from(String(s ?? ""), (ch) => ESC[ch] || ch).join("");

const SQUARE = '<rect x="2.75" y="2.75" width="10.5" height="10.5" rx="1.5"/>';
const DIAMOND = '<path d="M8 2.5L13.5 8L8 13.5L2.5 8Z"/>';
const DIAMOND_FILLED = '<path fill="currentColor" d="M8 2.5L13.5 8L8 13.5L2.5 8Z"/>';

/**
 * name -> { word: the word it replaces and its accessible name, group: heading in the key,
 * explain: one line in the key, draw: the inner SVG markup }.
 */
export const ICONS = Object.freeze({
  // Alert levels (STATUS_WORDS of render.js): shape carries the level, colour repeats it.
  red: {
    group: "alerts",
    word: "Red",
    explain: "Past the red threshold of a rule. Act now.",
    draw: '<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M5.2 1.5H10.8L14.5 5.2V10.8L10.8 14.5H5.2L1.5 10.8V5.2Z M7.2 4.2H8.8V9.4H7.2Z M8 10.45A1.05 1.05 0 1 1 8 12.55A1.05 1.05 0 1 1 8 10.45Z"/>',
  },
  amber: {
    group: "alerts",
    word: "Amber",
    explain: "Past the amber threshold of a rule. Watch it.",
    draw: '<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M8 1.4L15 14.3H1Z M7.25 5.8H8.75V10.2H7.25Z M8 11.05A0.95 0.95 0 1 1 8 12.95A0.95 0.95 0 1 1 8 11.05Z"/>',
  },
  none: {
    group: "alerts",
    word: "No alert",
    explain: "No rule raises an alert.",
    draw: '<circle cx="8" cy="8" r="4.5"/>',
  },
  // States of gates and commercial items, as the model names them.
  done: {
    group: "states",
    word: "done",
    explain: "Finished.",
    draw: '<rect x="2" y="2" width="12" height="12" rx="2" fill="currentColor" stroke="none"/><path class="ic__knock" d="M4.8 8.3L7 10.5L11.2 5.7"/>',
  },
  "in-progress": {
    group: "states",
    word: "in progress",
    explain: "Under way.",
    draw: `${SQUARE}<path fill="currentColor" stroke="none" d="M2.75 4.25A1.5 1.5 0 0 1 4.25 2.75H8V13.25H4.25A1.5 1.5 0 0 1 2.75 11.75Z"/>`,
  },
  blocked: {
    group: "states",
    word: "blocked",
    explain: "Cannot go on until something else is settled.",
    draw: `${SQUARE}<path d="M5.5 5.5L10.5 10.5M10.5 5.5L5.5 10.5"/>`,
  },
  "not-started": {
    group: "states",
    word: "not started",
    explain: "Not begun yet.",
    draw: SQUARE,
  },
  "not-applicable": {
    group: "states",
    word: "not applicable",
    explain: "Does not apply to this building.",
    draw: '<path d="M4.5 8H11.5"/>',
  },
  // Decisions
  deadline: {
    group: "decisions",
    word: "Decide by",
    explain: "The day by which the decision is needed.",
    draw: '<rect x="2" y="3.5" width="12" height="10.75" rx="1.5"/><path d="M2 7H14M5.5 1.75V5M10.5 1.75V5"/>',
  },
  waiting: {
    group: "decisions",
    word: "Waiting costs",
    explain: "What each week without a decision costs.",
    draw: '<path d="M4 1.75H12M4 14.25H12M5 1.75C5 5.5 8 6.5 8 8S5 10.5 5 14.25M11 1.75C11 5.5 8 6.5 8 8S11 10.5 11 14.25"/>',
  },
  who: {
    group: "decisions",
    word: "Who decides",
    explain: "The roles that take the decision.",
    draw: '<circle cx="8" cy="5" r="2.75"/><path d="M2.75 14.25C3.25 10.75 5.5 9.25 8 9.25S12.75 10.75 13.25 14.25"/>',
  },
  cost: {
    group: "decisions",
    word: "Cost",
    explain: "What an option costs.",
    draw: '<rect x="1.25" y="4" width="13.5" height="8" rx="1.5"/><circle cx="8" cy="8" r="2"/>',
  },
  time: {
    group: "decisions",
    word: "Effect on time",
    explain: "What an option does to the date, in days.",
    draw: '<circle cx="8" cy="8" r="6.25"/><path d="M8 4.5V8L10.5 9.75"/>',
  },
  later: {
    group: "decisions",
    word: "later",
    explain: "The date moves later by the days printed.",
    draw: '<path d="M2 8H13M9.5 4.5L13 8L9.5 11.5"/>',
  },
  earlier: {
    group: "decisions",
    word: "earlier",
    explain: "The date moves earlier by the days printed.",
    draw: '<path d="M14 8H3M6.5 4.5L3 8L6.5 11.5"/>',
  },
  // Dates
  opening: {
    group: "dates",
    word: "Opening",
    explain: "The opening of the new inventory.",
    draw: '<path d="M4 14.5V1.75"/><path fill="currentColor" d="M4 2.5H12.5L10.25 5.25L12.5 8H4Z"/>',
  },
  committed: {
    group: "dates",
    word: "committed",
    explain: "First sellable night as committed, the same mark as on the road.",
    draw: DIAMOND,
  },
  forecast: {
    group: "dates",
    word: "forecast",
    explain: "First sellable night as forecast now.",
    draw: DIAMOND_FILLED,
  },
  // Permits
  authority: {
    group: "permits",
    word: "with the authority",
    explain: "Days the file has been with the authority.",
    draw: '<path d="M1.75 6L8 2.25L14.25 6Z M3.5 8V12.25M6.5 8V12.25M9.5 8V12.25M12.5 8V12.25M1.75 14.25H14.25"/>',
  },
  us: {
    group: "permits",
    word: "with us",
    explain: "Days the authority has waited for documents from us.",
    draw: '<path d="M3.5 1.75H10L12.5 4.25V14.25H3.5Z M10 1.75V4.25H12.5 M5.75 8H10.25M5.75 10.75H10.25"/>',
  },
  term: {
    group: "permits",
    word: "statutory term",
    explain: "The days the law gives the authority to decide.",
    draw: '<path d="M5 1.75H11M5 14.25H11"/><path d="M8 4V12" stroke-dasharray="2 2"/>',
  },
  // Readiness
  construction: {
    group: "readiness",
    word: "Construction readiness",
    explain: "How far the construction gates are done.",
    draw: '<path d="M1.5 12.75H14.5M3 12.75V11.5C3 7.75 5.25 5.25 8 5.25S13 7.75 13 11.5V12.75M6.5 5.6V9M9.5 5.6V9"/>',
  },
  commercial: {
    group: "readiness",
    word: "Commercial readiness",
    explain: "How far the commercial items needed to sell are done.",
    draw: '<path d="M2 2H8.5L14 7.5L7.5 14L2 8.5Z"/><circle cx="5.25" cy="5.25" r="1"/>',
  },
  // Controls
  info: {
    group: "controls",
    word: "More about this",
    explain: "Opens a short note beside it.",
    draw: '<circle cx="8" cy="8" r="6.25"/><path d="M8 7.25V11.5"/><circle cx="8" cy="4.9" r="0.9" fill="currentColor" stroke="none"/>',
  },
  key: {
    group: "controls",
    word: "Key to the symbols",
    explain: "Opens this key.",
    draw: '<rect x="2" y="2" width="4.5" height="4.5" fill="currentColor" stroke="none"/><circle cx="11.75" cy="4.25" r="2.25"/><path d="M4.25 9.5L6.5 13.75H2Z M9.5 11.75H14"/>',
  },
  chevron: {
    group: "controls",
    word: "Opens a list",
    explain: "Opens or closes a list below it.",
    draw: '<path d="M4 6L8 10L12 6"/>',
  },
});

/** Headings of the key, in its order. */
export const ICON_GROUPS = Object.freeze([
  ["alerts", "Alert levels"],
  ["states", "Gates and commercial items"],
  ["decisions", "Decisions"],
  ["dates", "Dates"],
  ["permits", "Permits"],
  ["readiness", "Readiness"],
  ["controls", "On this screen"],
]);

/** Symbols that stand for a status word of the model: alert levels and the states of gates and items. */
export const STATUS_ICONS = Object.freeze(Object.keys(ICONS).filter((n) => ICONS[n].group === "alerts" || ICONS[n].group === "states"));

/** The name of the symbol for a status of the model ("in progress" -> "in-progress"). */
export const iconName = (status) => String(status ?? "").toLowerCase().split(" ").join("-");

/**
 * The drawing alone, hidden from assistive technology. Use it only next to a visible word, or
 * inside a button or summary that has its own name.
 */
export function glyph(name, cls = "") {
  const ic = ICONS[name];
  if (!ic) return "";
  return `<svg class="ic ic--${name}${cls ? ` ${cls}` : ""}" viewBox="0 0 16 16" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${ic.draw}</svg>`;
}

/**
 * A symbol in place of a word: the drawing plus the word as visually hidden text, its accessible
 * name. With `show` the word stays visible beside the drawing (legends, the key).
 */
export function sign(name, { word, show = false, cls = "" } = {}) {
  const ic = ICONS[name];
  if (!ic) return esc(word ?? name);
  return `<span class="sg sg--${name}${show ? " sg--show" : ""}${cls ? ` ${cls}` : ""}" data-sign="${name}">${glyph(name)}<span class="sg__w">${esc(word ?? ic.word)}</span></span>`;
}

/** The key to the symbols: every symbol of ICONS with its word and one line. */
export function keyHtml() {
  const groups = ICON_GROUPS.map(([g, title]) => {
    const rows = Object.entries(ICONS)
      .filter(([, ic]) => ic.group === g)
      .map(([name, ic]) => `<div class="keylist__row" data-key="${name}"><dt>${glyph(name)}<span>${esc(ic.word)}</span></dt><dd>${esc(ic.explain)}</dd></div>`)
      .join("");
    return `<section class="keypanel__group"><h3 class="h h--small">${esc(title)}</h3><dl class="keylist">${rows}</dl></section>`;
  });
  return `<div class="keypanel" id="key" popover role="dialog" aria-labelledby="key-h">
  <div class="keypanel__head"><h2 class="h" id="key-h">Key to the symbols</h2><button type="button" class="keypanel__close" popovertarget="key" popovertargetaction="hide">Close</button></div>
  ${groups.join("")}
  <p class="keypanel__note">Underlined figures open where the number comes from. Names in blue open the building. Red and amber mark alerts only.</p>
</div>`;
}
