/**
 * "The next 90 days" (print/90-days): the copy rules and the form of briefs/90-days.md, for the English page
 * (index.html) and the Italian page (it.html), which share style.css.
 *
 * On the text of each page (body, title, and the attributes that are shown or read out):
 *  1. no banned word or relative of one (the English and the Italian lists);
 *  2. no dash between clauses (no en or em dash, no spaced hyphen, no figure range with a hyphen);
 *  3. no exclamation mark, no ellipsis, no straight apostrophe or quotation mark;
 *  4. never "our" in English, never "nostro" and its forms in Italian;
 *  5. no e-mail address and no telephone number;
 *  6. no tag, analytics, listing or company ID (Google tag IDs, a CIN, numbered property, hotel or register IDs);
 *  7. no rating pattern (a score "from" a count, a review or follower count in figures or words, a score out of
 *     5 or 10, a score on a named platform), in English and in Italian;
 *  8. the word count (English 450 to 635, Italian 450 to 680; the binding rules are one A4 page and the type sizes);
 *  9. one h1 with the title, the line under it with name, role and "Borgo Santo, Chiusure", the lang attribute;
 * 10. every block of section 4, each with its heading and its number of items;
 * 11. "five-star" / "cinque stelle" only as Borgo Santo's own aim, and no star claim;
 * 12. the first mention of Borgo Santo carries Chiusure; money as "300 €" with a no-break space; British spelling;
 *     Italian: lower-case months and weekdays, accents and not apostrophes;
 * 13. never the vendor's or the near-namesake's name, and none of the verdict words section 4 rules out;
 * 14. no script and no request to another host (pages and style sheet);
 * 15. the EN and IT switch: links both ways with hreflang, lang and aria-current, hidden in print;
 * 16. print type: the body at least 10 pt and nothing below 8 pt (style sheet, outside the screen-only blocks).
 * Text that the style sheet adds with `content` is checked with the page text.
 * On each PDF: it exists, is A4 portrait, has exactly one page and is set in Hanken Grotesk.
 *
 * NINETY_DAYS_DIR points the test at another copy of the folder (to show on a broken copy that a rule bites).
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIR = process.env.NINETY_DAYS_DIR ? path.resolve(process.env.NINETY_DAYS_DIR) : path.join(ROOT, "print", "90-days");
const CSS = fs.readFileSync(path.join(DIR, "style.css"), "utf8");

const decode = (s) =>
  s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&nbsp;/g, "\u00a0")
    .replace(/&ndash;/g, "–")
    .replace(/&mdash;/g, "—")
    .replace(/&hellip;/g, "…")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
const textOf = (html) => decode(html.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]+>/g, " ")).replace(/[ \t\r\n]+/g, " ").trim();
const cssUnescape = (s) => s.replace(/\\([0-9a-f]{1,6})\s?/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/\\(.)/g, "$1");
const CSS_CONTENT = [...CSS.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/\bcontent\s*:\s*(["'])((?:\\.|(?!\1)[^\\])*)\1/g)].map((m) => cssUnescape(m[2]));
const words = (s) => s.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w));
const hits = (patterns, s) => patterns.flatMap((p) => [...s.matchAll(new RegExp(p.source, p.flags.includes("g") ? p.flags : p.flags + "g"))].map((m) => m[0]));

function load(file) {
  const html = fs.readFileSync(path.join(DIR, file), "utf8");
  const source = html.replace(/<!--[\s\S]*?-->/g, "");
  const body = textOf((/<body\b[^>]*>([\s\S]*)<\/body>/i.exec(source) || [])[1] || "");
  const title = textOf((/<title>([\s\S]*?)<\/title>/i.exec(source) || [])[1] || "");
  const attrs = [...source.matchAll(/\s(?:alt|title|aria-label|placeholder)="([^"]*)"/gi)].map((m) => decode(m[1]));
  const section = (id) => (new RegExp(`<section\\b[^>]*\\bid="${id}"[^>]*>([\\s\\S]*?)</section>`, "i").exec(source) || [])[1] ?? null;
  return { file, source, body, title, text: [title, body, ...attrs, ...CSS_CONTENT].join("\n"), section };
}
const items = (html, listClass) => {
  const list = listClass ? new RegExp(`<[ou]l\\b[^>]*class="[^"]*\\b${listClass}\\b[^"]*"[^>]*>([\\s\\S]*?)</[ou]l>`, "i").exec(html) : /<[ou]l\b[^>]*>([\s\S]*?)<\/[ou]l>/i.exec(html);
  return list ? [...list[1].matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)].map((m) => textOf(m[1])) : [];
};
const sentences = (s) => s.split(/(?<=[.?:;])\s+(?=[A-ZÀ-Ý])/).filter(Boolean);
const para = (html, cls) => textOf((new RegExp(`<p\\b[^>]*class="${cls}"[^>]*>([\\s\\S]*?)</p>`, "i").exec(html) || [])[1] || "");

const PAGES = [
  {
    lang: "en", file: "index.html", pdf: "the-next-90-days.pdf", h1: "The next 90 days", words: [450, 635],
    goal: /^By day 90, every online account belongs to you, /,
    months: [["days-1-30", "Days 1 to 30", "By day 30:"], ["days-31-60", "Days 31 to 60", "By day 60:"], ["days-61-90", "Days 61 to 90", "By day 90:"]],
    our: [/\bour(?:s|selves)?\b/i],
    person: /\ba person\b/, policy: /\bpolicy\b/, days: /\bthree to four days\b/,
    star: { allowed: [/[“"‘']five-star[”"’']/gi, /\bfive-star level you describe\b/gi], banned: [/\bfive[- ]?stars?\b/i, /\b(?:[1-5]|one|two|three|four)[- ]?stars?\b/i, /\bstelle\b/i] },
  },
  {
    lang: "it", file: "it.html", pdf: "i-prossimi-90-giorni.pdf", h1: "I prossimi 90 giorni", words: [450, 680],
    goal: /^Entro il giorno 90 /,
    months: [["days-1-30", "Dal giorno 1 al 30", "Entro il giorno 30:"], ["days-31-60", "Dal giorno 31 al 60", "Entro il giorno 60:"], ["days-61-90", "Dal giorno 61 al 90", "Entro il giorno 90:"]],
    our: [/\bnostr[oaie]\b/i, /\bour(?:s|selves)?\b/i],
    person: /\buna persona\b/, policy: /\bregolamento\b/, days: /\b[Tt]re o quattro giorni\b/,
    star: { allowed: [/[“"«]cinque stelle[”"»]/gi, /\blivello cinque stelle che descrivete\b/gi, /\bnon ha stelle\b/gi], banned: [/\bcinque stelle\b/i, /\b(?:[1-5]|una|due|tre|quattro)\s+stell[ae]\b/i, /\bstell[ae]\b/i, /\bstars?\b/i] },
  },
];

const BANNED_EN = [
  /\bluxur\w*/i, /\bunique\w*/i, /\bauthentic(?!at)\w*/i, /\bbreathtaking\w*/i, /\bunforgettabl\w*/i, /\bexclusiv\w*/i,
  /\boas[ie]s\b/i, /\bnestl\w*/i, /heart of tuscany/i, /\bdiscover\w*/i, /\bsuites?\b/i, /\bapartment\w*/i,
  /\bleverag\w*/i, /\bsynerg\w*/i, /\bunlock\w*/i, /\belevat\w*/i, /\bseamless\w*/i, /\bjourney\w*/i, /\bholistic\w*/i,
  /\bempower\w*/i, /\brobust\w*/i, /\bworld[- ]class\b/i, /\bbest[- ]in[- ]class\b/i, /\bcutting[- ]edge\b/i, /\bgame[- ]?changer\w*/i,
];
const BANNED_IT = [
  /\bluss\w*/i, /\bunic[oaih]\w*/i, /\bautentic\w*/i, /\bmozzafiato\b/i, /\bindimenticabil\w*/i, /\besclusiv\w*/i, /\boasi\b/i,
  /\bimmers[oaie]\b/i, /cuore della toscana/i, /\bscopr\w*/i, /\bscopert\w*/i, /\bappartament\w*/i, /\bsinergi\w*/i, /\bolistic\w*/i, /\beccellenz\w*/i,
];

for (const P of PAGES) {
  const L = load(P.file);
  const tag = `[${P.lang}]`;

  // -------------------------------------------------------------------------
  // Copy rules
  // -------------------------------------------------------------------------

  test(`${tag} no banned word or relative of one`, () => {
    assert.deepEqual(hits([...BANNED_EN, ...BANNED_IT], L.text), []);
  });

  test(`${tag} no dash between clauses: no en or em dash, no spaced hyphen, no figure range with a hyphen`, () => {
    assert.deepEqual(hits([/[‒–—―−]/, /(?:^|\s)-(?:\s|$)/m, /--/, /\d\s*-\s*\d/], L.text), []);
    assert.doesNotMatch(L.source, /&(?:ndash|mdash|#821[12]|#x201[34]);/i, "dash entity in the source");
  });

  test(`${tag} no exclamation mark, no ellipsis, no straight apostrophe or quotation mark`, () => {
    assert.deepEqual(hits([/!/, /…/, /\.\s?\.\s?\./, /'/, /"/], L.text), []);
  });

  test(`${tag} never "our"${P.lang === "it" ? ' and never "nostro"' : ""}`, () => {
    assert.deepEqual(hits(P.our, L.text), []);
  });

  test(`${tag} no e-mail address and no telephone number`, () => {
    const MAIL = /[\p{L}\p{N}._%+-]+@[\p{L}\p{N}.-]+\.\p{L}{2,}/u;
    const PHONE = /(?:\+\s?)?\(?\d(?:[\s.\/()-]?\d){7,}/;
    assert.deepEqual(hits([MAIL, PHONE], L.text), []);
    assert.deepEqual(hits([MAIL, /\b(?:mailto|tel|sms|callto):/i], L.source), []);
  });

  test(`${tag} no tag, analytics, listing or company ID`, () => {
    const IDS = [
      /\b(?:GTM|G|UA|AW|DC|GT|MC|AP)-[A-Z0-9]{4,}(?:-\d+)?\b/, // Google tag, analytics and ads IDs
      /\bIT\d{6}[A-Z]\d[A-Z0-9]{6,10}\b/i, // a national identification code (CIN)
      /\b(?:ID|id_albergo|pixel|property|hotel|project|container|reference|account|kit|REA|VAT|P\.?\s?IVA|codice|partita)\s*(?:ID|no\.?|number|code|n\.?|numero|IVA)?\s*[:=#]?\s*[A-Z]{0,2}\d{3,}\b/i,
    ];
    assert.deepEqual(hits(IDS, L.text), []);
    assert.deepEqual(hits([IDS[0]], L.source), []);
  });

  test(`${tag} no rating pattern: no score from a count or on a platform, no review or follower count, no score out of 5 or 10`, () => {
    const COUNTED = "(?:reviews?|ratings?|followers?|posts?|opinions?|recensioni|valutazioni|giudizi|opinioni|seguaci)";
    const RATINGS = [
      /\b\d+(?:[.,]\d+)?\s*(?:\/\s*\d+\s*)?(?:stars?\s+|stelle\s+)?(?:from|su|da)\s+\d[\d,.]*/i, // 4.9 from 37, 4,9 su 37
      new RegExp(`\\b\\d[\\d,.]*\\s*(?:k|thousand|mila)?\\s+${COUNTED}\\b`, "i"), // 37 reviews, 37 recensioni
      new RegExp(`\\b(?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundreds?|thousands?|dozens?|dieci|venti|trenta|quaranta|cinquanta|sessanta|settanta|ottanta|novanta|cento|centinaia|mille|migliaia|decine)\\b[\\w-]*\\s+${COUNTED}\\b`, "i"),
      /\b\d+(?:[.,]\d+)?\s*(?:\/\s*(?:5|10)\b|(?:out of|su) (?:5|10)\b)/i, // 4.9/5, 9,7 su 10
      /\b\d[.,]\d\s+(?:on|at|in|su)\s+(?:Google|Booking(?:\.com)?|Tripadvisor|Expedia|Trip\.com|Vrbo|OpenTable|TheFork|Hotels\.com)\b/i,
      /\b(?:rated|rating|score[sd]?|scoring|voto|punteggio|valutazione)\s+(?:of\s+|at\s+|di\s+)?\d[.,]\d\b/i,
    ];
    assert.deepEqual(hits(RATINGS, L.text), []);
  });

  test(`${tag} ${P.words[0]} to ${P.words[1]} words`, () => {
    const n = words(L.body).length;
    assert.ok(n >= P.words[0] && n <= P.words[1], `${n} words`);
  });

  // -------------------------------------------------------------------------
  // Form and blocks
  // -------------------------------------------------------------------------

  test(`${tag} one h1, the title, and the line under it with name, role and place`, () => {
    assert.match(L.source, new RegExp(`<html\\b[^>]*\\blang="${P.lang}"`, "i"));
    assert.ok(L.title.startsWith(P.h1), `the <title> starts with "${P.h1}"`);
    const h1 = [...L.source.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
    assert.equal(h1.length, 1, "exactly one h1");
    assert.equal(textOf(h1[0][1]), P.h1);
    const byline = para(L.source, "byline");
    for (const part of ["Bettina Ballin", "Digital Marketing, Technology & AI Specialist", "Borgo Santo, Chiusure"]) {
      assert.ok(byline.includes(part), `the line under the title names "${part}"`);
    }
    assert.match(para(L.source, "goal"), P.goal, "the aim for day 90 under the title");
  });

  test(`${tag} every block of the brief is there, with a heading and its number of items`, () => {
    const ids = ["start", "measures", "days-1-30", "days-31-60", "days-61-90", "needs", "wait", "noticed", "ai", "assumptions"];
    const b = {};
    for (const id of ids) {
      b[id] = L.section(id);
      assert.ok(b[id] !== null, `section #${id}`);
      assert.match(b[id], /<h2\b[^>]*>[\s\S]*?\S[\s\S]*?<\/h2>/i, `#${id} has an h2`);
    }
    const start = sentences(textOf(b.start.replace(/<h2\b[\s\S]*?<\/h2>/i, ""))).length;
    assert.ok(start >= 3 && start <= 5, `where I would start: three to five sentences (${start})`);
    assert.equal(items(b.measures).length, 5, "the five numbers");

    for (const [id, label, result] of P.months) {
      assert.equal(textOf(/<h2\b[^>]*>([\s\S]*?)<\/h2>/i.exec(b[id])[1]), label);
      assert.ok(para(b[id], "theme").length > 0, `${label}: a theme`);
      const actions = items(b[id], "actions");
      assert.ok(actions.length >= 3 && actions.length <= 4, `${label}: three or four actions (${actions.length})`);
      for (const a of actions) assert.match(a, /^\p{Lu}[\s\S]*\.$/u, `${label}: an action that is not a full sentence: ${a.slice(0, 50)}`);
      assert.ok(para(b[id], "result").startsWith(result), `${label}: a result that starts "${result}"`);
    }

    const needs = items(b.needs).length;
    assert.ok(needs >= 3 && needs <= 4, `what I need from you: three or four decisions (${needs})`);
    const wait = items(b.wait).length;
    assert.ok(wait >= 3 && wait <= 4, `what can wait: three or four items (${wait})`);
    const questions = items(b.noticed);
    assert.equal(questions.length, 3, "three things noticed from outside");
    for (const q of questions) assert.match(q, /\?$/, `asked as a question: ${q.slice(0, 50)}`);

    const ai = textOf(b.ai);
    assert.match(ai, P.person, "AI: a person decides");
    assert.match(ai, P.policy, "AI: the staff AI policy");
    assert.match(ai, /\bchatbot\b/, "AI: the chatbot already on the site");

    const assumptions = textOf(b.assumptions);
    assert.match(assumptions, /\b300\u00a0€/, "assumptions: the tool budget");
    assert.match(assumptions, P.days, "assumptions: days on site");
    assert.match(assumptions, /\b2027\b/, "assumptions: the start");
  });

  test(`${tag} the five-star level only as Borgo Santo's own aim, and no star claim`, () => {
    let rest = L.text;
    for (const a of P.star.allowed) rest = rest.replace(a, "");
    assert.deepEqual(hits(P.star.banned, rest), []);
  });

  test(`${tag} the first mention of Borgo Santo carries Chiusure; money as "300 €"; ${P.lang === "en" ? "British spelling" : "Italian conventions"}`, () => {
    const first = L.body.indexOf("Borgo Santo");
    assert.ok(first >= 0 && L.body.startsWith("Borgo Santo, Chiusure", first), `first mention: "${L.body.slice(first, first + 25)}"`);
    // the euro sign after the figure with a no-break space; no EUR, no euro written out, no sign before the figure
    assert.deepEqual(hits([/\bEUR\b/, /\beur[oi]s?\b/i, /€\s?\d/, /\d(?:[ \t]|)€/, /(?<!\d\u00a0)€/], L.text), []);
    if (P.lang === "en") {
      const AMERICAN = [/\borganiz\w*/i, /\bprogram\b/i, /\bcenter\b/i, /\bcolor\w*/i, /\bprioritiz\w*/i, /\banalyz\w*/i, /\boptimiz\w*/i, /\bminimiz\w*/i, /\bbehavior\w*/i, /\bcatalog\b/i, /\blicense\b/i, /\bfavorite\w*/i];
      assert.deepEqual(hits(AMERICAN, L.text), []);
      assert.deepEqual(hits([/\d\.\d{3}\b/], L.text), [], "English thousands take a comma");
    } else {
      const MONTHS = /\b(?:Gennaio|Febbraio|Marzo|Aprile|Maggio|Giugno|Luglio|Agosto|Settembre|Ottobre|Novembre|Dicembre|Lunedì|Martedì|Mercoledì|Giovedì|Venerdì|Sabato|Domenica)\b/;
      assert.deepEqual(hits([MONTHS], L.text), [], "months and weekdays in lower case");
      assert.deepEqual(hits([/\b(?:e|piu|gia|perche|cosi|puo|citta|qualita|attivita|novita)['’](?!\p{L})/iu, /\b(?:piu|gia|perche|cosi|puo)\b/i], L.text), [], "accents, not apostrophes");
      assert.deepEqual(hits([/\d,\d{3}\b/], L.text), [], "Italian thousands take a full stop");
    }
  });

  test(`${tag} never the vendor or the near-namesake by name, and no verdict words`, () => {
    assert.deepEqual(hits([/blastness/i, /santo pietro/i, /chiusdino/i], L.text), []);
    const VERDICTS = [
      /\b(?:empty|broken|missing|(?:un|not\s+)enforced|unlawful\w*|illegal\w*|non-?compliant|violat\w*|breach\w*|infring\w*)\b/i,
      /\b(?:vuot[oaie]|rott[oaie]|mancant[ei]|illegal\w*|illecit\w*|abusiv\w*|non conform\w*|violazion\w*|viola(?:no|to|ta)?)\b/i,
    ];
    assert.deepEqual(hits(VERDICTS, L.text), []);
  });

  test(`${tag} no script and no request to another host`, () => {
    assert.doesNotMatch(L.source, /<script\b/i, "a script element");
    assert.doesNotMatch(L.source, /\son[a-z]+\s*=/i, "an inline event handler");
    assert.deepEqual(hits([/\b(?:src|href)\s*=\s*"(?:https?:)?\/\/[^"]*"/i], L.source), []);
  });

  test(`${tag} the EN and IT switch links both ways and marks the current language`, () => {
    for (const [l, href] of [["en", "index.html"], ["it", "it.html"]]) {
      assert.match(L.source, new RegExp(`<link\\b[^>]*rel="alternate"[^>]*hreflang="${l}"[^>]*href="${href}"`, "i"), `alternate link ${l}`);
    }
    const nav = (/<nav\b[^>]*class="lang"[^>]*>([\s\S]*?)<\/nav>/i.exec(L.source) || [])[1];
    assert.ok(nav, "a nav.lang in the page");
    const links = [...nav.matchAll(/<a\b([^>]*)>/gi)].map((m) => m[1]);
    assert.equal(links.length, 2, "two links");
    for (const [l, href] of [["en", "index.html"], ["it", "it.html"]]) {
      const a = links.find((x) => x.includes(`hreflang="${l}"`));
      assert.ok(a && a.includes(`href="${href}"`) && a.includes(`lang="${l}"`), `the ${l} link`);
      assert.equal(/aria-current="(?:true|page)"/.test(a), l === P.lang, `aria-current on the ${l} link`);
    }
  });
}

// ---------------------------------------------------------------------------
// The shared style sheet
// ---------------------------------------------------------------------------

test("the style sheet requests nothing from another host and hides the switch in print", () => {
  assert.deepEqual(hits([/url\(\s*["']?(?:https?:)?\/\/[^)]*\)/i, /@import\b/i], CSS), []);
  const print = (/@media\s+print\s*\{((?:[^{}]*\{[^{}]*\})*[^{}]*)\}/.exec(CSS.replace(/\/\*[\s\S]*?\*\//g, "")) || [])[1] || "";
  assert.match(print, /\.lang\s*\{[^}]*display\s*:\s*none/, "the switch is hidden in print");
});

test("print type: body at least 10 pt, nothing below 8 pt", () => {
  // The screen-only blocks (the phone layout) are dropped; what is left is what prints.
  const print = CSS.replace(/\/\*[\s\S]*?\*\//g, "").replace(/@media\s+screen[^{]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g, "");
  const root = /:root\s*\{[^}]*?(?:^|[;{\s])font-size\s*:\s*([\d.]+)pt/m.exec(print);
  assert.ok(root, "the root size is set in pt");
  const rootPt = Number(root[1]);
  assert.ok(rootPt >= 10 && rootPt <= 10.5, `body ${rootPt} pt`);
  const sizes = [...print.matchAll(/(font-size|--fs-[\w-]+)\s*:\s*([\d.]+)(rem|pt|px|em)\b/g)];
  assert.ok(sizes.length > 3, "type sizes found");
  for (const [, name, n, unit] of sizes) {
    const pt = unit === "rem" ? n * rootPt : unit === "px" ? n * 0.75 : unit === "em" ? n * rootPt : Number(n);
    if (unit === "em" && Number(n) >= 1) continue; // relative growth only
    assert.ok(pt >= 8 - 0.01, `${name}: ${pt.toFixed(2)} pt`);
  }
});

// ---------------------------------------------------------------------------
// The PDFs
// ---------------------------------------------------------------------------

for (const P of PAGES) {
  test(`[${P.lang}] the PDF exists, is A4 portrait, has exactly one page and is set in Hanken Grotesk`, () => {
    const file = path.join(DIR, P.pdf);
    assert.ok(fs.existsSync(file), P.pdf);
    const pdf = fs.readFileSync(file, "latin1");
    const box = /\/MediaBox\s*\[\s*0\s+0\s+([\d.]+)\s+([\d.]+)\s*\]/.exec(pdf);
    assert.ok(box && Math.abs(box[1] - 595.28) < 1.5 && Math.abs(box[2] - 841.89) < 1.5, `A4 portrait (${box ? box.slice(1).join(" x ") : "no MediaBox"})`);
    assert.equal((pdf.match(/\/Type\s*\/Page(?![s\w])/g) || []).length, 1, "number of /Type /Page objects");
    assert.match(pdf, /\/FontName\s*\/[A-Z]{6}\+HankenGrotesk/, "Hanken Grotesk embedded");
    assert.doesNotMatch(pdf, /\/URI\s*\(/, "no link in the PDF");
  });
}
