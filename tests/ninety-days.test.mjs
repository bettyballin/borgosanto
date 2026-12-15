/**
 * "The next 90 days" (print/90-days): the copy rules and the form of briefs/90-days.md, sections 4 to 8.
 *
 * On the text of the HTML page (body, title, and the attributes that are shown or read out):
 *  1. no banned word or relative of one;
 *  2. no dash between clauses (no en or em dash, no spaced hyphen, no figure range with a hyphen);
 *  3. no exclamation mark and no ellipsis;
 *  4. never "our";
 *  5. no e-mail address and no telephone number;
 *  6. no tag, analytics, listing or company ID (Google tag IDs, a CIN, numbered property, hotel or register IDs);
 *  7. no rating pattern (a score "from" a count of reviews, a review or follower count in figures or words, a score
 *     out of 5 or 10, a score on a named platform, "rated 4.9");
 *  8. 600 to 800 words (the binding rules are one A4 page and the print type sizes);
 *  9. one h1, with the name, the role and "Borgo Santo, Chiusure" in the line under it;
 * 10. every block of section 4, each with its heading and its number of items;
 * 11. "five-star" only as Borgo Santo's own aim, and no star claim;
 * 12. the first mention of Borgo Santo carries Chiusure; money as "EUR 300"; British spelling;
 * 13. never the vendor's or the near-namesake's name, and none of the verdict words section 4 rules out;
 * 14. no script and no request to another host (page and style sheet);
 * 15. print type: the body 9 to 9.5 pt and nothing below 7.5 pt (style sheet, outside the screen-only blocks).
 * Text that the style sheet adds with `content` is checked with the page text.
 * On the PDF: it exists, is A4 portrait, has exactly one page and is set in Hanken Grotesk.
 *
 * NINETY_DAYS_DIR points the test at another copy of the folder: it was run once against a broken copy
 * in a scratch folder to show that every rule bites (see briefs/90-days-notes.md).
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIR = process.env.NINETY_DAYS_DIR ? path.resolve(process.env.NINETY_DAYS_DIR) : path.join(ROOT, "print", "90-days");
const HTML = fs.readFileSync(path.join(DIR, "index.html"), "utf8");
const CSS = fs.readFileSync(path.join(DIR, "style.css"), "utf8");
const PDF = path.join(DIR, "the-next-90-days.pdf");

const decode = (s) =>
  s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&nbsp;/g, " ")
    .replace(/&ndash;/g, "–")
    .replace(/&mdash;/g, "—")
    .replace(/&hellip;/g, "…")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
const SOURCE = HTML.replace(/<!--[\s\S]*?-->/g, "");
const textOf = (html) => decode(html.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
const BODY = textOf((/<body\b[^>]*>([\s\S]*)<\/body>/i.exec(SOURCE) || [])[1] || "");
const TITLE = textOf((/<title>([\s\S]*?)<\/title>/i.exec(SOURCE) || [])[1] || "");
const SHOWN_ATTRS = [...SOURCE.matchAll(/\s(?:alt|title|aria-label|placeholder)="([^"]*)"/gi)].map((m) => decode(m[1]));
const cssUnescape = (s) => s.replace(/\\([0-9a-f]{1,6})\s?/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/\\(.)/g, "$1");
const CSS_CONTENT = [...CSS.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/\bcontent\s*:\s*(["'])((?:\\.|(?!\1)[^\\])*)\1/g)].map((m) => cssUnescape(m[2]));
const TEXT = [TITLE, BODY, ...SHOWN_ATTRS, ...CSS_CONTENT].join("\n");
const words = (s) => s.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w));

/** The inner HTML of the section with this id (sections are not nested). */
const section = (id) => (new RegExp(`<section\\b[^>]*\\bid="${id}"[^>]*>([\\s\\S]*?)</section>`, "i").exec(SOURCE) || [])[1] ?? null;
const items = (html, listClass) => {
  const list = listClass ? new RegExp(`<[ou]l\\b[^>]*class="[^"]*\\b${listClass}\\b[^"]*"[^>]*>([\\s\\S]*?)</[ou]l>`, "i").exec(html) : /<[ou]l\b[^>]*>([\s\S]*?)<\/[ou]l>/i.exec(html);
  return list ? [...list[1].matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)].map((m) => textOf(m[1])) : [];
};
const hits = (patterns, s) => patterns.flatMap((p) => [...s.matchAll(new RegExp(p.source, p.flags.includes("g") ? p.flags : p.flags + "g"))].map((m) => m[0]));

// ---------------------------------------------------------------------------
// Copy rules
// ---------------------------------------------------------------------------

test("no banned word or relative of one", () => {
  const BANNED = [
    /\bluxur\w*/i, /\bunique\w*/i, /\bauthentic(?!at)\w*/i, /\bbreathtaking\w*/i, /\bunforgettabl\w*/i, /\bexclusiv\w*/i,
    /\boas[ie]s\b/i, /\bnestl\w*/i, /heart of tuscany/i, /\bdiscover\w*/i, /\bsuites?\b/i, /\bapartment\w*/i,
    /\bleverag\w*/i, /\bsynerg\w*/i, /\bunlock\w*/i, /\belevat\w*/i, /\bseamless\w*/i, /\bjourney\w*/i, /\bholistic\w*/i,
    /\bempower\w*/i, /\brobust\w*/i, /\bworld[- ]class\b/i, /\bbest[- ]in[- ]class\b/i, /\bcutting[- ]edge\b/i, /\bgame[- ]?changer\w*/i,
  ];
  assert.deepEqual(hits(BANNED, TEXT), []);
});

test("no dash between clauses: no en or em dash, no spaced hyphen, no figure range with a hyphen", () => {
  const DASHES = [/[‒–—―−]/, /(?:^|\s)-(?:\s|$)/m, /--/, /\d\s*-\s*\d/];
  assert.deepEqual(hits(DASHES, TEXT), []);
  assert.doesNotMatch(SOURCE, /&(?:ndash|mdash|#821[12]|#x201[34]);/i, "dash entity in the source");
});

test("no exclamation mark and no ellipsis", () => {
  assert.deepEqual(hits([/!/, /…/, /\.\s?\.\s?\./], TEXT), []);
});

test('never "our"', () => {
  assert.deepEqual(hits([/\bour(?:s|selves)?\b/i], TEXT), []);
});

test("no e-mail address and no telephone number", () => {
  const MAIL = /[\p{L}\p{N}._%+-]+@[\p{L}\p{N}.-]+\.\p{L}{2,}/u;
  const PHONE = /(?:\+\s?)?\(?\d(?:[\s.\/()-]?\d){7,}/;
  assert.deepEqual(hits([MAIL, PHONE], TEXT), []);
  assert.deepEqual(hits([MAIL, /\b(?:mailto|tel|sms|callto):/i], SOURCE), []);
});

test("no tag, analytics, listing or company ID", () => {
  const IDS = [
    /\b(?:GTM|G|UA|AW|DC|GT|MC|AP)-[A-Z0-9]{4,}(?:-\d+)?\b/, // Google tag, analytics and ads IDs
    /\bIT\d{6}[A-Z]\d[A-Z0-9]{6,10}\b/i, // a national identification code (CIN)
    /\b(?:ID|id_albergo|pixel|property|hotel|project|container|reference|account|kit|REA|VAT|P\.?\s?IVA)\s*(?:ID|no\.?|number|code)?\s*[:=#]?\s*[A-Z]{0,2}\d{3,}\b/i,
  ];
  assert.deepEqual(hits(IDS, TEXT), []);
  assert.deepEqual(hits([IDS[0]], SOURCE), []);
});

test("no rating pattern: no score from a count or on a platform, no review or follower count, no score out of 5 or 10", () => {
  const COUNTED = "(?:reviews?|ratings?|followers?|posts?|opinions?|recensioni)";
  const RATINGS = [
    /\b\d+(?:[.,]\d+)?\s*(?:\/\s*\d+\s*)?(?:stars?\s+)?from\s+\d[\d,.]*/i, // 4.9 from 37
    new RegExp(`\\b\\d[\\d,.]*\\s*(?:k|thousand)?\\s+${COUNTED}\\b`, "i"), // 37 reviews, 2.3k followers
    new RegExp(`\\b(?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundreds?|thousands?|dozens?)\\b[\\w-]*\\s+${COUNTED}\\b`, "i"), // thirty-seven reviews
    /\b\d+(?:[.,]\d+)?\s*(?:\/\s*(?:5|10)\b|out of (?:5|10)\b)/i, // 4.9/5, 9.7 out of 10
    /\b\d[.,]\d\s+(?:on|at|in)\s+(?:Google|Booking(?:\.com)?|Tripadvisor|Expedia|Trip\.com|Vrbo|OpenTable|TheFork|Hotels\.com)\b/i, // 9.7 on Booking.com
    /\b(?:rated|rating|score[sd]?|scoring)\s+(?:of\s+|at\s+)?\d[.,]\d\b/i, // rated 4.9, a score of 9.7
  ];
  assert.deepEqual(hits(RATINGS, TEXT), []);
});

test("600 to 800 words", () => {
  const n = words(BODY).length;
  assert.ok(n >= 600 && n <= 800, `${n} words`);
});

// ---------------------------------------------------------------------------
// Form and blocks
// ---------------------------------------------------------------------------

test("one h1, the title, and the line under it with name, role and place", () => {
  assert.match(SOURCE, /<html\b[^>]*\blang="en"/i);
  assert.ok(TITLE.length > 0, "a <title>");
  const h1 = [...SOURCE.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
  assert.equal(h1.length, 1, "exactly one h1");
  assert.equal(textOf(h1[0][1]), "The next 90 days");
  const byline = textOf((/<p\b[^>]*class="byline"[^>]*>([\s\S]*?)<\/p>/i.exec(SOURCE) || [])[1] || "");
  for (const part of ["Bettina Ballin", "Digital Marketing, Technology & AI Specialist", "Borgo Santo, Chiusure"]) {
    assert.ok(byline.includes(part), `the line under the title names "${part}"`);
  }
});

test("every block of the brief is there, with a heading and its number of items", () => {
  const blocks = {
    diagnosis: null, questions: null, baselines: null, "days-1-30": null, "days-31-60": null, "days-61-90": null,
    decisions: null, "not-yet": null, ai: null, assumptions: null,
  };
  for (const id of Object.keys(blocks)) {
    blocks[id] = section(id);
    assert.ok(blocks[id] !== null, `section #${id}`);
    assert.match(blocks[id], /<h2\b[^>]*>[\s\S]*?\S[\s\S]*?<\/h2>/i, `#${id} has an h2`);
  }
  const sentences = textOf(blocks.diagnosis.replace(/<h2\b[\s\S]*?<\/h2>/i, "")).split(/(?<=\.)\s+(?=[A-Z])/).length;
  assert.ok(sentences >= 2 && sentences <= 3, `diagnosis in two or three sentences (${sentences})`);
  const questions = items(blocks.questions);
  assert.ok(questions.length >= 1 && questions.length <= 3, `at most three outside-in observations (${questions.length})`);

  for (const [id, label] of [["days-1-30", "Days 1 to 30"], ["days-31-60", "Days 31 to 60"], ["days-61-90", "Days 61 to 90"]]) {
    assert.equal(textOf(/<h2\b[^>]*>([\s\S]*?)<\/h2>/i.exec(blocks[id])[1]), label);
    const outcomes = items(blocks[id], "outcomes");
    assert.ok(outcomes.length >= 3 && outcomes.length <= 4, `${label}: three or four outcomes (${outcomes.length})`);
    for (const o of outcomes) assert.match(o, /\bDone when\b \S/, `${label}: an outcome without a "done when" test: ${o.slice(0, 60)}`);
  }

  const counts = [["baselines", 5, 5], ["decisions", 5, 6], ["not-yet", 5, 7]];
  for (const [id, min, max] of counts) {
    const n = items(blocks[id]).length;
    assert.ok(n >= min && n <= max, `#${id}: ${min} to ${max} items (${n})`);
  }
  for (const item of items(blocks["not-yet"])) assert.match(item, /^No\b/, `not-to-do item: ${item.slice(0, 40)}`);

  const ai = textOf(blocks.ai);
  const uses = items(blocks.ai, "uses");
  assert.ok(uses.length >= 2 && uses.length <= 4, `AI: two to four named uses (${uses.length})`);
  for (const u of uses) assert.match(u, /\b(?:a person|I check|native)\b/, `AI use without a human check: ${u}`);
  assert.match(ai, /\bpolicy\b/, "AI: the staff AI policy");
  assert.match(ai, /\bchatbot\b/, "AI: the chatbot already on the site");

  const assumptions = textOf(blocks.assumptions);
  assert.match(assumptions, /\bEUR 300\b/, "assumptions: the tool budget");
  assert.match(assumptions, /\bthree to four days\b/, "assumptions: days on site");
});

test('"five-star" only as Borgo Santo\'s own aim, and no star claim', () => {
  const rest = TEXT.replace(/[“"‘']five-star[”"’']/gi, "").replace(/\bfive-star level you describe\b/gi, "");
  assert.deepEqual(hits([/\bfive[- ]?stars?\b/i, /\b(?:[1-5]|one|two|three|four)[- ]?stars?\b/i, /\bstelle\b/i], rest), []);
});

test('the first mention of Borgo Santo carries Chiusure; money as "EUR 300"; British spelling', () => {
  const first = BODY.indexOf("Borgo Santo");
  assert.ok(first >= 0 && BODY.startsWith("Borgo Santo, Chiusure", first), `first mention: "${BODY.slice(first, first + 25)}"`);
  assert.deepEqual(hits([/€/, /\b\d[\d,.]*\s*euros?\b/i, /\beuros?\s*\d/i, /\bEUR\d/], TEXT), []);
  const AMERICAN = [/\borganiz\w*/i, /\bprogram\b/i, /\bcenter\b/i, /\bcolor\w*/i, /\bprioritiz\w*/i, /\banalyz\w*/i, /\boptimiz\w*/i, /\bminimiz\w*/i, /\bbehavior\w*/i, /\bcatalog\b/i, /\blicense\b/i, /\bfavorite\w*/i];
  assert.deepEqual(hits(AMERICAN, TEXT), []);
});

test("never the vendor or the near-namesake by name, and no verdict words", () => {
  assert.deepEqual(hits([/blastness/i, /santo pietro/i, /chiusdino/i], TEXT), []);
  assert.deepEqual(hits([/\b(?:empty|broken|missing|(?:un|not\s+)enforced|unlawful\w*|illegal\w*|non-?compliant|violat\w*|breach\w*|infring\w*)\b/i], TEXT), []);
});

test("no script and no request to another host", () => {
  assert.doesNotMatch(SOURCE, /<script\b/i, "a script element");
  assert.doesNotMatch(SOURCE, /\son[a-z]+\s*=/i, "an inline event handler");
  assert.deepEqual(hits([/\b(?:src|href)\s*=\s*"(?:https?:)?\/\/[^"]*"/i], SOURCE), []);
  assert.deepEqual(hits([/url\(\s*["']?(?:https?:)?\/\/[^)]*\)/i, /@import\b/i], CSS), []);
});

test("print type: body 9 to 9.5 pt, nothing below 7.5 pt", () => {
  // The screen-only blocks (the phone layout) are dropped; what is left is what prints.
  const print = CSS.replace(/\/\*[\s\S]*?\*\//g, "").replace(/@media\s+screen[^{]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g, "");
  const root = /:root\s*\{[^}]*?(?:^|[;{\s])font-size\s*:\s*([\d.]+)pt/m.exec(print);
  assert.ok(root, "the root size is set in pt");
  const rootPt = Number(root[1]);
  assert.ok(rootPt >= 9 && rootPt <= 9.5, `body ${rootPt} pt`);
  const sizes = [...print.matchAll(/(font-size|--fs-[\w-]+)\s*:\s*([\d.]+)(rem|pt|px)\b/g)];
  assert.ok(sizes.length > 3, "type sizes found");
  for (const [, name, n, unit] of sizes) {
    const pt = unit === "rem" ? n * rootPt : unit === "px" ? n * 0.75 : Number(n);
    assert.ok(pt >= 7.5 - 0.01, `${name}: ${pt.toFixed(2)} pt`);
  }
});

// ---------------------------------------------------------------------------
// The PDF
// ---------------------------------------------------------------------------

test("the PDF exists, is A4 portrait, has exactly one page and is set in Hanken Grotesk", () => {
  assert.ok(fs.existsSync(PDF), "the-next-90-days.pdf");
  const pdf = fs.readFileSync(PDF, "latin1");
  const box = /\/MediaBox\s*\[\s*0\s+0\s+([\d.]+)\s+([\d.]+)\s*\]/.exec(pdf);
  assert.ok(box && Math.abs(box[1] - 595.28) < 1.5 && Math.abs(box[2] - 841.89) < 1.5, `A4 portrait (${box ? box.slice(1).join(" x ") : "no MediaBox"})`);
  assert.equal((pdf.match(/\/Type\s*\/Page(?![s\w])/g) || []).length, 1, "number of /Type /Page objects");
  assert.match(pdf, /\/FontName\s*\/[A-Z]{6}\+HankenGrotesk/, "Hanken Grotesk embedded");
});
