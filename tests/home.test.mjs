/**
 * The home page (site/home): briefs/home-motion.md section 6, with the copy rules of mockups/BRIEF.md section 4
 * and briefs/home-motion.md section 4.
 *
 * On index.html, it.html and brand.html (text, title, and the attributes that are shown or read out):
 *  1. every image has alt text, the film's photographs in their <template> included;
 *  2. no banned word or relative of one, in English or Italian, and no corporate filler;
 *  3. no dash between clauses, no exclamation mark, no ellipsis, no straight apostrophe; British spelling;
 *  4. every credit reads "Photograph: …" (English) or "Fotografia: …" (Italian);
 *  5. brand.html: at most 550 words in <main>, and a Motion note of at most 60 words.
 * On the opening film (index.html and it.html):
 *  6. five photographs, each with alt text, a caption and a credit, in the same order in both languages;
 *     1920 x 1080 originals from the CDN path the page already uses, with the hero's srcset; at most one of them
 *     also shown elsewhere on the page.
 * On the motion:
 *  7. js/motion.js is at most 12 KB (12,000 bytes) and loads deferred on both home pages;
 *  8. both home pages carry the inline <head> snippet that sets html.motion, before the style sheet;
 *  9. every hidden starting state in css/style.css (and every keyframe that starts hidden) is scoped to .motion,
 *     inside a prefers-reduced-motion: no-preference block; the 2.5 s failsafe and the reduced-motion stop exist;
 * 10. standing still (no motion, reduced motion, print) the film shows only its current photograph, the first;
 * 11. nothing jumps or turns soft where motion changes the layout: a panel's picture waits at the scale its entrance
 *     starts from, the film's photographs are sized for a film that runs edge to edge, and the pictures that motion
 *     enlarges carry their own sizes for it, the same in both languages.
 *
 * HOME_DIR points the test at another copy of site/home.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIR = process.env.HOME_DIR ? path.resolve(process.env.HOME_DIR) : path.join(ROOT, "site", "home");
const read = (f) => fs.readFileSync(path.join(DIR, f), "utf8");
const CSS = read("css/style.css");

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
const textOf = (html) => decode(html.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
const words = (s) => s.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w));
const hits = (patterns, s) => patterns.flatMap((p) => [...s.matchAll(new RegExp(p.source, p.flags.includes("g") ? p.flags : p.flags + "g"))].map((m) => m[0]));
const attr = (tag, name) => {
  const m = new RegExp(`\\s${name}="([^"]*)"`, "i").exec(tag);
  return m ? decode(m[1]) : null;
};
const cssUnescape = (s) => s.replace(/\\([0-9a-f]{1,6})\s?/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/\\(.)/g, "$1");
const CSS_CONTENT = [...CSS.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/\bcontent\s*:\s*(["'])((?:\\.|(?!\1)[^\\])*)\1/g)].map((m) => cssUnescape(m[2]));

/** A page: its source without comments, its text, and every attribute that is shown or read out. */
const page = (file) => {
  const source = read(file).replace(/<!--[\s\S]*?-->/g, "");
  const body = textOf((/<body\b[^>]*>([\s\S]*)<\/body>/i.exec(source) || [])[1] || "");
  const title = textOf((/<title>([\s\S]*?)<\/title>/i.exec(source) || [])[1] || "");
  // the film's button takes its words from data-pause, data-play and their labels
  const shown = [...source.matchAll(/\s(?:alt|title|aria-label|placeholder|data-(?:pause|play)(?:-label)?)="([^"]*)"/gi)].map((m) => decode(m[1]));
  return { file, source, body, text: [title, body, ...shown, ...CSS_CONTENT].join("\n") };
};
const EN = page("index.html");
const IT = page("it.html");
const BRAND = page("brand.html");
const PAGES = [EN, IT, BRAND];

// ---------------------------------------------------------------------------
// Images and copy
// ---------------------------------------------------------------------------

test("every image has alt text, the film's photographs in their template included", () => {
  for (const p of PAGES) {
    const imgs = [...p.source.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
    assert.ok(imgs.length > 0, `${p.file}: no image found`);
    for (const img of imgs) assert.ok((attr(img, "alt") || "").trim().length > 0, `${p.file}: ${img.slice(0, 120)}`);
  }
});

test("no banned word or relative of one, in either language, and no corporate filler", () => {
  const BANNED = [
    /\bluxur\w*/i, /\bunique\w*/i, /\bauthentic(?!at)\w*/i, /\bbreathtaking\w*/i, /\bunforgettabl\w*/i, /\bexclusiv\w*/i,
    /\boas[ie]s\b/i, /\bnestl\w*/i, /heart of tuscany/i, /\bdiscover\w*/i, /\bsuites?\b/i, /\bapartment\w*/i, /\bresorts?\b/i,
    /\bhidden gems?\b/i, /\btimeless\w*/i, /\benchant\w*/i, /\bparadise\w*/i, /\bbest prices?\b/i,
    /\bfive[- ]?stars?\b/i, /\b(?:[1-5]|one|two|three|four)[- ]?stars?\b/i, /\bstars?\b/i,
    /\blusso\b/i, /\blussuos\w*/i, /\besclusiv\w*/i, /\bunic[aeio]\b/i, /\buniche\b/i, /\bautentic\w*/i, /\bmozzafiato\b/i,
    /\bindimenticabil\w*/i, /\boasi\b/i, /\bimmers[aeio]\b/i, /cuore della toscana/i, /\bscopri(?:te)?\b/i, /\bappartament\w*/i,
    /\bincantat\w*/i, /\bparadis[oi]\b/i, /\bstelle\b/i, /\bmiglior prezzo\b/i,
    /\bleverag\w*/i, /\bsynerg\w*/i, /\bunlock\w*/i, /\belevat\w*/i, /\bseamless\w*/i, /\bjourney\w*/i, /\bholistic\w*/i,
    /\bempower\w*/i, /\brobust\w*/i, /\bworld[- ]class\b/i, /\bbest[- ]in[- ]class\b/i, /\bcutting[- ]edge\b/i, /\bgame[- ]?changer\w*/i,
  ];
  for (const p of PAGES) assert.deepEqual(hits(BANNED, p.text), [], p.file);
});

test("no dash between clauses, no exclamation mark, no ellipsis, no straight apostrophe", () => {
  const DASHES = [/[‒–—―−]/, /(?:^|\s)-(?:\s|$)/m, /--/, /\d\s*-\s*\d/];
  for (const p of PAGES) {
    assert.deepEqual(hits(DASHES, p.text), [], `${p.file}: dash`);
    assert.doesNotMatch(p.source, /&(?:ndash|mdash|#821[12]|#x201[34]);/i, `${p.file}: dash entity`);
    assert.deepEqual(hits([/!/, /…/, /\.\s?\.\s?\./], p.text), [], `${p.file}: exclamation mark or ellipsis`);
    assert.deepEqual(hits([/\S*'\S*/], p.text), [], `${p.file}: straight apostrophe (use ’)`);
  }
});

test("British spelling", () => {
  const AMERICAN = [
    /\borganiz\w*/i, /\bcenter\w*/i, /\bcolor\w*/i, /\bfavorit\w*/i, /\bneighbor\w*/i, /\bgray\b/i, /\btraveler\w*/i,
    /\bflavor\w*/i, /\bhonor\w*/i, /\b(?:kilo|centi)?meters?\b/i, /\btheater\w*/i, /\bcatalog\b/i, /\bjewelry\b/i, /\bcozy\b/i,
  ];
  for (const p of [EN, BRAND]) assert.deepEqual(hits(AMERICAN, p.text), [], p.file);
});

test('every credit reads "Photograph: …" in English and "Fotografia: …" in Italian', () => {
  for (const [p, word] of [[EN, "Photograph"], [IT, "Fotografia"]]) {
    const credits = [...p.source.matchAll(/<(\w+)\b[^>]*class="[^"]*\bcaption-credit\b[^"]*"[^>]*>([\s\S]*?)<\/\1>/gi)].map((m) => textOf(m[2]));
    assert.ok(credits.length >= 5, `${p.file}: ${credits.length} credits`);
    for (const c of credits) assert.match(c, new RegExp(`^${word}: (?:Alessandro Coyle|Borgo Santo)$`), `${p.file}: "${c}"`);
  }
});

test("brand notes: at most 550 words in <main>, and a Motion note of at most 60 words", () => {
  const main = textOf((/<main\b[^>]*>([\s\S]*?)<\/main>/i.exec(BRAND.source) || [])[1] || "");
  assert.ok(words(main).length <= 550, `${words(main).length} words in <main>`);
  const note = /<section\b[^>]*aria-labelledby="n-motion"[^>]*>([\s\S]*?)<\/section>/i.exec(BRAND.source);
  assert.ok(note, "a Motion note");
  const body = textOf(note[1].replace(/<h2\b[\s\S]*?<\/h2>/i, ""));
  assert.ok(words(body).length > 0 && words(body).length <= 60, `${words(body).length} words in the Motion note`);
  assert.match(body, /\bI\b/, "written in the first person");
});

// ---------------------------------------------------------------------------
// The opening film
// ---------------------------------------------------------------------------

const CDN = /^https:\/\/cdn\.blastness\.biz\/cdn-cgi\/image\/format=auto,w=\d+\/storage\/1447\/(top\/1920-[^"\s]+\.jpg)$/;

const filmOf = (p) => {
  const figure = (/<figure\b[^>]*\bdata-film\b[^>]*>([\s\S]*?)<\/figure>/i.exec(p.source) || [])[1];
  assert.ok(figure, `${p.file}: a figure with data-film`);
  const imgs = [...figure.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
  const caps = [...figure.matchAll(/<span\b([^>]*)class="film-cap"([^>]*)>([\s\S]*?<\/span>[\s\S]*?<\/span>)\s*<\/span>/gi)].map((m) => ({
    hidden: /\shidden\b/.test(m[1] + m[2]),
    body: textOf((/class="caption-body"[^>]*>([\s\S]*?)<\/span>\s*<span\b[^>]*class="caption-credit"/i.exec(m[3]) || [])[1] || ""),
    credit: textOf((/class="caption-credit"[^>]*>([\s\S]*?)<\/span>/i.exec(m[3]) || [])[1] || ""),
  }));
  const template = (/<template\b[^>]*class="film-reel"[^>]*>([\s\S]*?)<\/template>/i.exec(figure) || [])[1] || "";
  return { figure, imgs, caps, template };
};

test("the film: five photographs, each with alt text, a caption and a credit, in both languages", () => {
  for (const [p, word] of [[EN, "Photograph"], [IT, "Fotografia"]]) {
    const { imgs, caps, template } = filmOf(p);
    assert.equal(imgs.length, 5, `${p.file}: photographs in the film`);
    assert.equal([...template.matchAll(/<img\b/gi)].length, 4, `${p.file}: four photographs wait in the template`);
    assert.equal(caps.length, 5, `${p.file}: captions in the film`);
    imgs.forEach((img, i) => assert.ok((attr(img, "alt") || "").length >= 20, `${p.file}: alt of photograph ${i + 1}`));
    caps.forEach((c, i) => {
      assert.ok(c.body.length >= 20, `${p.file}: caption ${i + 1} "${c.body}"`);
      assert.match(c.credit, new RegExp(`^${word}: (?:Alessandro Coyle|Borgo Santo)$`), `${p.file}: credit ${i + 1}`);
      assert.equal(c.hidden, i > 0, `${p.file}: only the first caption shows before motion`);
    });
  }
});

test("the film: the same photographs, credits and order in English and Italian", () => {
  const en = filmOf(EN);
  const it = filmOf(IT);
  assert.deepEqual(en.imgs.map((i) => attr(i, "src")), it.imgs.map((i) => attr(i, "src")));
  assert.deepEqual(en.caps.map((c) => c.credit.split(": ")[1]), it.caps.map((c) => c.credit.split(": ")[1]));
  assert.deepEqual(en.imgs.map((i) => attr(i, "data-shot")), it.imgs.map((i) => attr(i, "data-shot")));
  const enButton = /<button\b[^>]*class="film-toggle"[^>]*>/i.exec(en.figure)[0];
  const itButton = /<button\b[^>]*class="film-toggle"[^>]*>/i.exec(it.figure)[0];
  for (const b of [enButton, itButton]) {
    assert.match(b, /\shidden\b/, "the Pause button shows only with motion");
    for (const [visible, label] of [["data-pause", "data-pause-label"], ["data-play", "data-play-label"]]) {
      assert.ok(attr(b, label).toLowerCase().includes(attr(b, visible).toLowerCase()), `label in name: ${attr(b, visible)} / ${attr(b, label)}`);
    }
  }
  assert.notEqual(attr(enButton, "data-pause"), attr(itButton, "data-pause"), "the Italian button is in Italian");
});

test("the film: 1920 x 1080 originals from the CDN path the page uses, with the hero's srcset; at most one shown elsewhere", () => {
  for (const p of [EN, IT]) {
    const { imgs } = filmOf(p);
    const widthsOf = (img) => attr(img, "srcset").split(/,\s+/).map((c) => c.trim().split(/\s+/));
    const pattern = widthsOf(imgs[0]).map(([, w]) => w);
    assert.ok(pattern.includes("640w") && pattern.includes("1920w"), `${p.file}: the hero's srcset runs from 640w to 1920w`);
    const files = imgs.map((img, i) => {
      const src = attr(img, "src");
      const m = CDN.exec(src);
      assert.ok(m, `${p.file}: photograph ${i + 1} from ${src}`);
      assert.equal(attr(img, "width"), "1920", `${p.file}: width of photograph ${i + 1}`);
      assert.equal(attr(img, "height"), "1080", `${p.file}: height of photograph ${i + 1}`);
      const widths = widthsOf(img).map(([url, w]) => {
        assert.equal(CDN.exec(url)?.[1], m[1], `${p.file}: srcset of photograph ${i + 1} names another file`);
        return w;
      });
      assert.deepEqual(widths, pattern, `${p.file}: srcset of photograph ${i + 1}`);
      assert.equal(attr(img, "sizes"), attr(imgs[0], "sizes"), `${p.file}: sizes of photograph ${i + 1}`);
      assert.equal(attr(img, "decoding"), "async", `${p.file}: decoding of photograph ${i + 1}`);
      return m[1];
    });
    assert.equal(attr(imgs[0], "fetchpriority"), "high", `${p.file}: the first photograph is fetched first`);
    assert.equal(new Set(files).size, 5, `${p.file}: five different photographs`);
    const outside = p.source.replace(/<figure\b[^>]*\bdata-film\b[\s\S]*?<\/figure>/i, "");
    const elsewhere = files.filter((f) => [...outside.matchAll(/<img\b[^>]*>/gi)].some((m) => (attr(m[0], "src") || "").endsWith(f)));
    assert.ok(elsewhere.length <= 1, `${p.file}: shown elsewhere too: ${elsewhere.join(", ")}`);
  }
});

// ---------------------------------------------------------------------------
// Motion: the script, the head snippet and the style sheet
// ---------------------------------------------------------------------------

test("js/motion.js is at most 12 KB and loads deferred on both home pages", () => {
  const size = fs.statSync(path.join(DIR, "js", "motion.js")).size;
  assert.ok(size <= 12000, `${size} bytes`);
  for (const p of [EN, IT]) assert.match(p.source, /<script\s+src="js\/motion\.js"\s+defer><\/script>/, p.file);
});

test("both home pages carry the inline head snippet that sets html.motion, before the style sheet", () => {
  for (const p of [EN, IT]) {
    const head = (/<head\b[^>]*>([\s\S]*?)<\/head>/i.exec(p.source) || [])[1] || "";
    const snippet = /<script>([\s\S]*?)<\/script>/i.exec(head);
    assert.ok(snippet, `${p.file}: an inline script in <head>`);
    assert.match(snippet[1], /matchMedia\(\s*'\(prefers-reduced-motion: no-preference\)'\s*\)\.matches/, `${p.file}: asks for no-preference`);
    assert.match(snippet[1], /'IntersectionObserver' in window/, `${p.file}: asks for IntersectionObserver`);
    assert.match(snippet[1], /document\.documentElement\.classList\.add\('motion'\)/, `${p.file}: sets html.motion`);
    assert.ok(snippet.index < head.search(/<link\b[^>]*rel="stylesheet"/i), `${p.file}: before the style sheet`);
  }
});

/** Style rules with the at-rules around them, and keyframes by name. Enough for this style sheet. */
const parseCss = (css) => {
  const src = css.replace(/\/\*[\s\S]*?\*\//g, "");
  const rules = [];
  const keyframes = {};
  const stack = [];
  const split = (s) => {
    const out = [];
    let depth = 0;
    let cur = "";
    for (const ch of s) {
      if (ch === "(") depth++;
      if (ch === ")") depth--;
      if (ch === "," && !depth) { out.push(cur.trim()); cur = ""; } else cur += ch;
    }
    return [...out, cur.trim()];
  };
  let start = 0;
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (c === ";" ) start = i + 1;
    else if (c === "}") { stack.pop(); start = i + 1; }
    else if (c === "{") {
      const prelude = src.slice(start, i).trim();
      if (/^@keyframes\s/i.test(prelude)) {
        let depth = 1;
        let j = i + 1;
        for (; depth && j < src.length; j++) depth += src[j] === "{" ? 1 : src[j] === "}" ? -1 : 0;
        keyframes[prelude.slice(10).trim()] = src.slice(i + 1, j - 1);
        i = j - 1;
        start = j;
      } else if (/^@(?:media|supports|layer|container)\b/i.test(prelude)) {
        stack.push(prelude);
        start = i + 1;
      } else {
        const end = src.indexOf("}", i);
        rules.push({ selectors: split(prelude), decls: src.slice(i + 1, end), at: [...stack] });
        i = end;
        start = end + 1;
      }
    }
  }
  return { rules, keyframes };
};

const HIDING = [
  /(?:^|;)\s*opacity\s*:\s*0(?:\.0*)?\s*(?:!important\s*)?(?:;|$)/i,
  /(?:^|;)\s*visibility\s*:\s*hidden/i,
  /(?:^|;)\s*clip-path\s*:\s*inset\((?!\s*0\s*\))/i,
  /(?:^|;)\s*translate\s*:(?!\s*none\b)/i,
  /(?:^|;)\s*scale\s*:(?!\s*(?:none|1)\s*(?:;|$))/i,
  /(?:^|;)\s*transform\s*:\s*(?:translate|scale)/i,
];
// Hiding rules that are not about motion and were there before it, each with its reason
const NOT_MOTION = new Map([
  [".vh", "words for screen readers only"],
  [".skip-link", "above the page until it has focus"],
  [".site-nav li + li::before", "centres the dot between two links"],
]);
// Keyframes that start hidden but are not an entrance of the page's content
const NOT_ENTRANCE = new Map([["open-chooser", "the chooser fades in when a visitor opens it, under no-preference"]]);
const NO_PREFERENCE = /prefers-reduced-motion:\s*no-preference/i;
const MOTION = /^(?:html)?\.motion\b/;

test("every hidden starting state is scoped to .motion, inside a no-preference block", () => {
  const { rules, keyframes } = parseCss(CSS);
  assert.ok(rules.length > 200, `${rules.length} rules parsed`);
  const wrong = [];
  for (const r of rules) {
    if (!HIDING.some((h) => h.test(r.decls))) continue;
    for (const s of r.selectors) {
      if (NOT_MOTION.has(s)) continue;
      if (!MOTION.test(s) || !r.at.some((a) => NO_PREFERENCE.test(a))) wrong.push(`${s} { ${r.decls.trim().replace(/\s+/g, " ")} }`);
    }
  }
  assert.deepEqual(wrong, []);

  const starting = Object.entries(keyframes).filter(([name, body]) => !NOT_ENTRANCE.has(name) && HIDING.some((h) => h.test(body.replace(/[{}]/g, ";"))));
  assert.ok(starting.length >= 3, `keyframes that start hidden: ${starting.map(([n]) => n).join(", ")}`);
  for (const [name] of starting) {
    const users = rules.filter((r) => new RegExp(`(?:^|;)\\s*animation(?:-name)?\\s*:[^;]*\\b${name}\\b`).test(r.decls));
    assert.ok(users.length > 0, `@keyframes ${name} is used`);
    for (const r of users) {
      for (const s of r.selectors) assert.ok(MOTION.test(s) && r.at.some((a) => NO_PREFERENCE.test(a)), `${s} uses @keyframes ${name}`);
    }
  }
});

test("the failsafe shows everything after 2.5 s without motion.js, and reduced motion stops every animation", () => {
  const { rules, keyframes } = parseCss(CSS);
  const failsafe = rules.filter((r) => r.selectors.every((s) => s.startsWith(".motion:not(.motion-ready)")) && /animation\s*:\s*motion-failsafe\b[^;]*\b2\.5s\b/.test(r.decls));
  assert.equal(failsafe.length, 1, "one failsafe rule");
  const end = keyframes["motion-failsafe"].replace(/\s+/g, " ");
  for (const d of [/opacity: 1/, /translate: none/, /clip-path: inset\(0\)/]) assert.match(end, d);
  // every element with a hidden state under .motion is listed in the failsafe (or is a film photograph or caption,
  // which motion.js alone shows and hides, and which never hold content the page needs)
  const listed = failsafe[0].selectors.join(",");
  for (const cls of ["section-label", "title", "figure", "ledger-row", "spread-text", "booking-choice", "plate-frame", "figure-number", "names > li", "plate > .caption"]) {
    assert.ok(listed.includes(cls), `the failsafe lists .${cls}`);
  }
  const stop = rules.find((r) => r.at.some((a) => /prefers-reduced-motion:\s*reduce/i.test(a)) && r.selectors.includes("*"));
  assert.ok(stop, "a reduced-motion block for every element");
  assert.match(stop.decls, /animation\s*:\s*none\s*!important/);
  assert.match(stop.decls, /transition\s*:\s*none\s*!important/);
  assert.match(stop.decls, /scroll-behavior\s*:\s*auto\s*!important/);
});

test("standing still, the film shows only its current photograph, and the first one is current", () => {
  const { rules } = parseCss(CSS);
  const still = rules.find((r) => !r.at.length && r.selectors.includes(".film-shot:not(.is-current)") && /(?:^|;)\s*display\s*:\s*none/.test(r.decls));
  assert.ok(still, "outside every media query: .film-shot:not(.is-current) { display: none }");
  // only motion shows the other photographs again: on screen, under .motion, with no preference
  for (const r of rules.filter((r) => /(?:^|;)\s*display\s*:(?!\s*none)/.test(r.decls))) {
    for (const s of r.selectors.filter((s) => /\.film-shot\b/.test(s))) {
      assert.ok(MOTION.test(s) && r.at.some((a) => NO_PREFERENCE.test(a) && /\bscreen\b/.test(a)), `${s} shows film photographs`);
    }
  }
  for (const p of [EN, IT]) {
    const { imgs } = filmOf(p);
    assert.match(attr(imgs[0], "class"), /(?:^|\s)is-current(?:\s|$)/, `${p.file}: the first photograph is current`);
    imgs.slice(1).forEach((img, i) => assert.doesNotMatch(attr(img, "class"), /is-current/, `${p.file}: photograph ${i + 2} is not current`));
  }
});

test("where motion changes the layout, nothing jumps and no picture is fetched too small", () => {
  const { rules, keyframes } = parseCss(CSS);
  // a panel opens from an inset that already shows its picture: the picture waits at the scale the entrance starts from
  const start = /scale\s*:\s*([\d.]+)/.exec(keyframes["settle-panel"] || "");
  assert.ok(start, "@keyframes settle-panel starts from a scale");
  const waiting = rules.find((r) => r.selectors.some((s) => /\.panel:not\(\.is-in\)[^,]*\bimg\b/.test(s)) && /(?:^|;)\s*scale\s*:/.test(r.decls));
  assert.ok(waiting, "a rule for the picture of a panel that has not opened");
  assert.equal(/scale\s*:\s*([\d.]+)/.exec(waiting.decls)[1], start[1], "it waits at the entrance's first scale");
  for (const p of [EN, IT]) {
    // the film runs edge to edge, so at the widest screens its photographs are as wide as the screen
    for (const img of filmOf(p).imgs) assert.match(attr(img, "sizes"), /^\(min-width: 105em\) 100vw,/, `${p.file}: ${attr(img, "alt").slice(0, 40)}`);
  }
  const enlarged = (p) => [...p.source.matchAll(/<img\b[^>]*\bdata-panel-sizes="[^"]+"[^>]*>/gi)].map((m) => /storage\/1447\/([^ ,"]+)/.exec(m[0])[1]);
  assert.ok(enlarged(EN).length >= 3, `index.html: ${enlarged(EN).length} pictures with sizes for motion`);
  assert.deepEqual(enlarged(IT), enlarged(EN), "the same pictures in both languages");
});
