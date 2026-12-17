/**
 * The home page (site/home): the page as a slow film. briefs/home-film.md sections 2 and 6, with the copy rules
 * of mockups/BRIEF.md section 4.
 *
 * On index.html, it.html and brand.html (text, title, and the attributes that are shown or read out):
 *  1. every image has alt text, the film's photographs in their <template> included;
 *  2. no banned word or relative of one, in English or Italian, and no corporate filler;
 *  3. no dash between clauses, no exclamation mark, no ellipsis, no straight apostrophe; British spelling;
 *  4. every photograph's credit reads "Photograph: …" (English) or "Fotografia: …" (Italian), and the hotel's
 *     film has one credit, "Film: Borgo Santo", in both languages;
 *  5. brand.html: at most 300 words in <main>; the five parts the task asks for (tone, colours, typefaces,
 *     imagery, what changed); written in the first person; it loads no script and not the film sheet.
 * On the opening film (index.html and it.html):
 *  6. five photographs, each with alt text, a caption and a credit, in the same order in both languages;
 *     1920 x 1080 originals from the CDN path the page already uses, with the hero's srcset; at most one of them
 *     also shown elsewhere on the page;
 *  7. the hotel's film is streamed from the hotel's CDN only, allowed unless the connection guess is 2g, and no
 *     video file lies anywhere in the project folder.
 * On the film layer (css/film.css and js/film.js, merged from the scene files):
 *  8. css/style.css and css/film.css are the only style sheets, js/main.js and js/film.js the only scripts,
 *     both deferred; both scripts compile; the film layer keeps to its size caps; no file names the old split files;
 *  9. the head snippet: the same on both pages, before the style sheets; motion only without a reduced-motion
 *     preference; the failsafe withdraws motion when js/film.js does not arrive;
 * 10. every rule of css/film.css that hides, moves or animates sits under .motion, inside a
 *     prefers-reduced-motion: no-preference block; css/style.css is the still page and names no .motion;
 * 11. native scrolling: no scroll-snap, no smooth scrolling, no listener that could hold the wheel or a touch;
 * 12. standing still (no motion, reduced motion, print) the film shows only its current photograph, the first;
 * 13. the Pause controls exist and are named in both languages;
 * 14. English and Italian carry the same ids, data attributes, pictures and link targets in the same order;
 *     every data attribute is read by the page's scripts or style sheets;
 * 15. the page names no host but the hotel's own (and the map a visitor may open).
 *
 * HOME_DIR points the test at another copy of site/home.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIR = process.env.HOME_DIR ? path.resolve(process.env.HOME_DIR) : path.join(ROOT, "site", "home");
const read = (f) => fs.readFileSync(path.join(DIR, f), "utf8");
const CSS = read("css/style.css");
const FILM_CSS = read("css/film.css");
const FILM_JS = read("js/film.js");
const MAIN_JS = read("js/main.js");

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
const tags = (html, name) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, "gi"))].map((m) => m[0]);
const VOID = /^(?:area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)$/i;
/** Every <img> with whether an ancestor hides it from screen readers (aria-hidden="true"). */
const imagesOf = (html) => {
  const out = [];
  const stack = [];
  for (const m of html.matchAll(/<(\/?)([a-z][a-z0-9-]*)\b[^>]*>/gi)) {
    const [tag, close, name] = m;
    if (close) {
      const i = stack.map((e) => e.name).lastIndexOf(name.toLowerCase());
      if (i >= 0) stack.length = i;
    } else if (/^img$/i.test(name)) out.push({ tag, hidden: stack.some((e) => e.hidden) });
    else if (!VOID.test(name) && !tag.endsWith("/>")) stack.push({ name: name.toLowerCase(), hidden: /\saria-hidden="true"/.test(tag) });
  }
  return out;
};
const cssUnescape = (s) => s.replace(/\\([0-9a-f]{1,6})\s?/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/\\(.)/g, "$1");
const contentOf = (css) => [...css.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/\bcontent\s*:\s*(["'])((?:\\.|(?!\1)[^\\])*)\1/g)].map((m) => cssUnescape(m[2]));
const CSS_CONTENT = [...contentOf(CSS), ...contentOf(FILM_CSS)];
// the words js/film.js writes into the page itself
const JS_WORDS = [...FILM_JS.matchAll(/\.textContent\s*=\s*'([^']+)'/g)].map((m) => m[1]);

/** A page: its source without comments, its text, and every attribute that is shown or read out. */
const page = (file) => {
  const raw = read(file);
  const source = raw.replace(/<!--[\s\S]*?-->/g, "");
  const body = textOf((/<body\b[^>]*>([\s\S]*)<\/body>/i.exec(source) || [])[1] || "");
  const title = textOf((/<title>([\s\S]*?)<\/title>/i.exec(source) || [])[1] || "");
  // the Pause buttons take their words from data-pause, data-play and their labels; the chapter marks from data-chapters
  const shown = [...source.matchAll(/\s(?:alt|title|aria-label|placeholder|data-(?:pause|play)(?:-label|-photo)?|data-chapters)="([^"]*)"/gi)].map((m) => decode(m[1]));
  const head = (/<head\b[^>]*>([\s\S]*?)<\/head>/i.exec(source) || [])[1] || "";
  return { file, raw, source, head, body, text: [title, body, ...shown, ...CSS_CONTENT, ...JS_WORDS].join("\n") };
};
const EN = page("index.html");
const IT = page("it.html");
const BRAND = page("brand.html");
const PAGES = [EN, IT, BRAND];
const HOME = [EN, IT];

/**
 * Style rules with every at-rule and every style rule around them, keyframes by name, and @property names.
 * Comments and strings are skipped, brackets are balanced, nested rules (CSS nesting) keep their parents.
 */
const parseCss = (css) => {
  const src = css.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " "));
  const rules = [];
  const keyframes = {};
  const properties = [];
  const stack = [];
  const inRule = () => stack.length && !stack[stack.length - 1].at;
  let buf = "";
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    if (c === '"' || c === "'") {
      let j = i + 1;
      while (j < src.length && src[j] !== c) j += src[j] === "\\" ? 2 : 1;
      buf += src.slice(i, j + 1);
      i = j + 1;
    } else if (c === "(") {
      let depth = 0;
      let j = i;
      for (; j < src.length; j++) {
        if (src[j] === "(") depth++;
        else if (src[j] === ")" && !--depth) break;
      }
      buf += src.slice(i, j + 1);
      i = j + 1;
    } else if (c === "{") {
      const prelude = buf.trim();
      buf = "";
      if (/^@keyframes\s/i.test(prelude)) {
        let depth = 1;
        let j = i + 1;
        for (; depth && j < src.length; j++) depth += src[j] === "{" ? 1 : src[j] === "}" ? -1 : 0;
        keyframes[prelude.slice(10).trim()] = src.slice(i + 1, j - 1);
        i = j;
      } else {
        stack.push({ prelude, at: prelude.startsWith("@"), decls: "" });
        i++;
      }
    } else if (c === "}") {
      const e = stack.pop();
      if (e && !e.at) {
        e.decls += buf;
        rules.push({
          selectors: splitList(e.prelude),
          decls: e.decls,
          at: stack.filter((s) => s.at).map((s) => s.prelude),
          parents: stack.filter((s) => !s.at).map((s) => s.prelude),
        });
      } else if (e && /^@property\s/i.test(e.prelude)) properties.push(e.prelude.slice(10).trim());
      buf = "";
      i++;
    } else if (c === ";") {
      if (inRule()) stack[stack.length - 1].decls += buf + ";";
      buf = "";
      i++;
    } else {
      buf += c;
      i++;
    }
  }
  assert.equal(stack.length, 0, "every block of the style sheet is closed");
  return { rules, keyframes, properties };
};
/** Splits a selector list or a value at its top-level commas. */
function splitList(s) {
  const out = [];
  let depth = 0;
  let cur = "";
  for (const ch of s) {
    if (ch === "(" || ch === "[") depth++;
    if (ch === ")" || ch === "]") depth--;
    if (ch === "," && !depth) {
      out.push(cur.trim());
      cur = "";
    } else cur += ch;
  }
  return [...out, cur.trim()].filter(Boolean);
}
const declsOf = (s) =>
  s.split(";").map((d) => d.trim()).filter((d) => d.includes(":")).map((d) => {
    const k = d.indexOf(":");
    return [d.slice(0, k).trim().toLowerCase(), d.slice(k + 1).replace(/\s*!important\s*$/i, "").trim()];
  });
const STILL = parseCss(CSS);
const FILM = parseCss(FILM_CSS);

const NO_PREFERENCE = /prefers-reduced-motion:\s*no-preference/i;
const MOTION = /^(?::root|html)?(?:\[[^\]]*\])*\.motion\b/;
const underMotion = (r) => r.at.some((a) => NO_PREFERENCE.test(a));
const fullSelectors = (r) => (r.parents.length ? r.parents.map(splitList).flat() : r.selectors);

// ---------------------------------------------------------------------------
// Images and copy
// ---------------------------------------------------------------------------

test("every image has alt text, the film's photographs in their template included", () => {
  for (const p of PAGES) {
    const imgs = imagesOf(p.source);
    assert.ok(imgs.length > 0, `${p.file}: no image found`);
    for (const { tag, hidden } of imgs) {
      const alt = attr(tag, "alt");
      assert.ok(alt !== null, `${p.file}: no alt: ${tag.slice(0, 120)}`);
      // a picture the film layer repeats (the title card's wordmark, the last shot, the credits' wordmark) sits in
      // markup hidden from screen readers, and says nothing twice; every other picture is described
      if (hidden && alt === "") continue;
      assert.ok(alt.trim().length > 0, `${p.file}: ${tag.slice(0, 120)}`);
    }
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

test('every photograph\'s credit reads "Photograph: …" or "Fotografia: …", and the film has its own credit', () => {
  for (const [p, word] of [[EN, "Photograph"], [IT, "Fotografia"]]) {
    const credits = [...p.source.matchAll(/<(\w+)\b[^>]*class="[^"]*\bcaption-credit\b[^"]*"[^>]*>([\s\S]*?)<\/\1>/gi)].map((m) => textOf(m[2]));
    const film = credits.filter((c) => /^Film:/.test(c));
    assert.deepEqual(film, ["Film: Borgo Santo"], `${p.file}: one credit for the hotel's film`);
    const photographs = credits.filter((c) => !/^Film:/.test(c));
    assert.ok(photographs.length >= 5, `${p.file}: ${photographs.length} credits`);
    for (const c of photographs) assert.match(c, new RegExp(`^${word}: (?:Alessandro Coyle|Borgo Santo)$`), `${p.file}: "${c}"`);
    // the film's credit belongs to the film's own caption
    assert.match(p.source, /<span\b[^>]*class="film-cap film-cap-reel"[^>]*>[\s\S]*?<span class="caption-credit">Film: Borgo Santo<\/span>/, `${p.file}: the film's credit in its caption`);
  }
});

test("brand notes: at most 300 words in <main>, the five parts the task asks for, in the first person", () => {
  const main = textOf((/<main\b[^>]*>([\s\S]*?)<\/main>/i.exec(BRAND.source) || [])[1] || "");
  assert.ok(words(main).length <= 300, `${words(main).length} words in <main>`);
  // the task's order: tone, colours, typefaces, imagery, then what changed
  let last = -1;
  for (const id of ["n-tone", "n-colours", "n-type", "n-images", "n-changed"]) {
    const at = BRAND.source.search(new RegExp(`<h2\\b[^>]*\\sid="${id}"`));
    assert.ok(at > last, `a heading with id ${id}, after the one before it`);
    last = at;
  }
  assert.match(main, /\bI\b/, "written in the first person");
  // the specimen: six colours with their values, two type specimens, and the before-and-after table
  assert.equal((BRAND.source.match(/<li class="swatch\b/g) || []).length, 6, "six swatches");
  assert.equal((BRAND.source.match(/<p class="hex">#[0-9A-F]{6}<\/p>/g) || []).length, 6, "six hex values");
  assert.equal((BRAND.source.match(/<div class="specimen">/g) || []).length, 2, "two type specimens");
  const table = (/<table class="changes">([\s\S]*?)<\/table>/.exec(BRAND.source) || [])[1] || "";
  assert.match(table, /<caption\b/, "the table has a caption");
  assert.equal((table.match(/<th scope="col"/g) || []).length, 2, "Before and After as column headings");
  assert.ok((table.match(/<tr>/g) || []).length >= 5, "a heading row and at least four rows");
  assert.match(table, /First load without the film: about \d+&nbsp;KB at 1440&nbsp;px, \d+&nbsp;KB on a phone\./, "the first load, as measured");
});

test("brand.html loads no script and not the film sheet", () => {
  assert.equal(tags(BRAND.source, "script").length, 0, "no <script>");
  assert.doesNotMatch(BRAND.source, /\son[a-z]+="/i, "no inline event handler");
  const sheets = tags(BRAND.source, "link").filter((l) => /\brel="stylesheet"/i.test(l)).map((l) => attr(l, "href"));
  assert.deepEqual(sheets, ["css/style.css"]);
  assert.doesNotMatch(BRAND.source, /film\.(?:css|js)/);
});

// ---------------------------------------------------------------------------
// The opening film
// ---------------------------------------------------------------------------

const CDN = /^https:\/\/cdn\.blastness\.biz\/cdn-cgi\/image\/format=auto,w=\d+\/storage\/1447\/(top\/1920-[^"\s]+\.jpg)$/;

const filmOf = (p) => {
  const figure = (/<figure\b[^>]*\bdata-film\b[^>]*>([\s\S]*?)<\/figure>/i.exec(p.source) || [])[1];
  assert.ok(figure, `${p.file}: a figure with data-film`);
  const imgs = tags(figure, "img");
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
    assert.equal(tags(template, "img").length, 4, `${p.file}: four photographs wait in the template`);
    assert.equal(caps.length, 5, `${p.file}: captions of the photographs`);
    imgs.forEach((img, i) => assert.ok((attr(img, "alt") || "").length >= 20, `${p.file}: alt of photograph ${i + 1}`));
    caps.forEach((c, i) => {
      assert.ok(c.body.length >= 20, `${p.file}: caption ${i + 1} "${c.body}"`);
      assert.match(c.credit, new RegExp(`^${word}: (?:Alessandro Coyle|Borgo Santo)$`), `${p.file}: credit ${i + 1}`);
      assert.equal(c.hidden, i > 0, `${p.file}: only the first caption shows before motion`);
    });
    assert.match(p.source, /<span\b[^>]*class="film-cap film-cap-reel"[^>]*\shidden\b/, `${p.file}: the film's caption waits hidden`);
  }
});

test("the film: the same photographs, credits and order in English and Italian", () => {
  const en = filmOf(EN);
  const it = filmOf(IT);
  assert.deepEqual(en.imgs.map((i) => attr(i, "src")), it.imgs.map((i) => attr(i, "src")));
  assert.deepEqual(en.caps.map((c) => c.credit.split(": ")[1]), it.caps.map((c) => c.credit.split(": ")[1]));
  assert.deepEqual(en.imgs.map((i) => attr(i, "data-shot")), it.imgs.map((i) => attr(i, "data-shot")));
});

test("the film: 1920 x 1080 originals from the CDN path the page uses, with the hero's srcset; at most one shown elsewhere", () => {
  for (const p of HOME) {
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
      // the film runs edge to edge, so at the widest screens its photographs are as wide as the screen
      assert.match(attr(img, "sizes"), /^\(min-width: 105em\) 100vw,/, `${p.file}: sizes of photograph ${i + 1}`);
      assert.equal(attr(img, "decoding"), "async", `${p.file}: decoding of photograph ${i + 1}`);
      return m[1];
    });
    assert.equal(attr(imgs[0], "fetchpriority"), "high", `${p.file}: the first photograph is fetched first`);
    assert.equal(new Set(files).size, 5, `${p.file}: five different photographs`);
    // the last shot repeats the first photograph for the film layer only (brief section 5), hidden from screen readers
    const outside = imagesOf(p.source.replace(/<figure\b[^>]*\bdata-film\b[\s\S]*?<\/figure>/i, "")).filter((i) => !i.hidden);
    const elsewhere = files.filter((f) => outside.some((i) => (attr(i.tag, "src") || "").endsWith(f)));
    assert.ok(elsewhere.length <= 1, `${p.file}: shown elsewhere too: ${elsewhere.join(", ")}`);
  }
});

test("standing still, the film shows only its current photograph, and the first one is current", () => {
  const still = STILL.rules.find((r) => !r.at.length && r.selectors.includes(".film-shot:not(.is-current)") && /(?:^|;)\s*display\s*:\s*none/.test(r.decls));
  assert.ok(still, "css/style.css, outside every media query: .film-shot:not(.is-current) { display: none }");
  // only the film layer shows the other photographs again: on screen, under .motion, with no preference
  const showing = FILM.rules.filter((r) => r.selectors.some((s) => /\.film-shot\b/.test(s)) && declsOf(r.decls).some(([k, v]) => k === "display" && v !== "none"));
  assert.ok(showing.length > 0, "css/film.css shows the film's photographs");
  for (const r of [...STILL.rules, ...FILM.rules].filter((r) => declsOf(r.decls).some(([k, v]) => k === "display" && v !== "none"))) {
    for (const s of r.selectors.filter((s) => /\.film-shot\b/.test(s))) {
      assert.ok(MOTION.test(s) && r.at.some((a) => NO_PREFERENCE.test(a) && /\bscreen\b/.test(a)), `${s} shows film photographs`);
    }
  }
  for (const p of HOME) {
    const { imgs } = filmOf(p);
    assert.match(attr(imgs[0], "class"), /(?:^|\s)is-current(?:\s|$)/, `${p.file}: the first photograph is current`);
    imgs.slice(1).forEach((img, i) => assert.doesNotMatch(attr(img, "class"), /is-current/, `${p.file}: photograph ${i + 2} is not current`));
  }
});

test("the hotel's film is streamed from its CDN only, allowed unless the connection guess is 2g", () => {
  const sources = [...FILM_JS.matchAll(/'([^']*\.(?:mp4|webm|mov|m4v|ogv)(?:\?[^']*)?)'/gi)].map((m) => m[1]);
  assert.ok(sources.length > 0, "js/film.js names the film");
  for (const s of sources) assert.match(s, /^https:\/\/cdn\.blastness\.biz\/video\/1447\/[^/]+\.mp4$/, s);
  for (const p of HOME) assert.doesNotMatch(p.source, /<video\b|<source\b|\.(?:mp4|webm|mov|m4v|ogv)\b/i, `${p.file}: no video in the markup`);
  assert.doesNotMatch(FILM_CSS, /\.(?:mp4|webm|mov|m4v|ogv)\b/i, "no video in css/film.css");
  // the browser's connection guess rules out 2g only: Chrome reports "3g" on many good lines
  const guesses = [...FILM_JS.matchAll(/^.*effectiveType.*$/gm)].map((m) => m[0].trim());
  assert.ok(guesses.length > 0, "js/film.js asks for the connection guess");
  for (const g of guesses) {
    assert.match(g, /2g/, `rules out 2g: ${g}`);
    assert.doesNotMatch(g, /[34]g/, `does not ask for a faster line: ${g}`);
  }
});

test("there is no video file anywhere in the project folder", () => {
  const found = [];
  const walk = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (e.name === "node_modules" || e.name === ".git") continue;
      const f = path.join(dir, e.name);
      if (e.isDirectory()) walk(f);
      else if (/\.(?:mp4|webm|mov|m4v|ogv|mkv|avi|m3u8|ts)$/i.test(e.name)) found.push(path.relative(ROOT, f));
    }
  };
  walk(ROOT);
  assert.deepEqual(found, []);
});

// ---------------------------------------------------------------------------
// The film layer: files, sizes, head snippet
// ---------------------------------------------------------------------------

// Today's sizes: css/film.css 111,464 bytes, js/film.js 97,725 bytes. The caps are about 10 % above them.
const CAPS = { "css/film.css": 123000, "js/film.js": 108000 };

test("css/style.css and css/film.css are the only style sheets, js/main.js and js/film.js the only scripts, both deferred", () => {
  for (const p of HOME) {
    const sheets = tags(p.source, "link").filter((l) => /\brel="stylesheet"/i.test(l)).map((l) => attr(l, "href"));
    assert.deepEqual(sheets, ["css/style.css", "css/film.css"], `${p.file}: style sheets`);
    const scripts = tags(p.source, "script");
    const external = scripts.filter((s) => attr(s, "src") !== null);
    assert.deepEqual(external.map((s) => attr(s, "src")), ["js/main.js", "js/film.js"], `${p.file}: scripts`);
    for (const s of external) assert.match(s, /\sdefer(?:[\s>=]|$)/, `${p.file}: ${attr(s, "src")} deferred`);
    assert.equal(scripts.length - external.length, 1, `${p.file}: one inline script, the head snippet`);
    assert.doesNotMatch(p.source, /<style\b/i, `${p.file}: no <style> element`);
  }
  assert.deepEqual(fs.readdirSync(path.join(DIR, "css")).sort(), ["film.css", "style.css"], "css/ holds the two sheets only");
  assert.deepEqual(fs.readdirSync(path.join(DIR, "js")).sort(), ["film.js", "main.js"], "js/ holds the two scripts only");
});

test("both scripts compile", () => {
  for (const [file, code] of [["js/main.js", MAIN_JS], ["js/film.js", FILM_JS]]) {
    assert.doesNotThrow(() => new vm.Script(code, { filename: file }), file);
  }
});

test("css/film.css and js/film.js keep to their size caps", () => {
  for (const [file, cap] of Object.entries(CAPS)) {
    const size = fs.statSync(path.join(DIR, file)).size;
    assert.ok(size <= cap, `${file}: ${size} bytes, cap ${cap}`);
  }
});

test("no file of the page names a file that is not there, such as the scene files the film layer was merged from", () => {
  const missing = [];
  for (const file of ["index.html", "it.html", "brand.html", "css/style.css", "css/film.css", "js/main.js", "js/film.js"]) {
    const src = read(file).replace(/https?:\/\/[^\s"')]+/g, " ");
    for (const m of src.matchAll(/(?<![\w./-])([\w./-]*[\w-]+\.(?:js|css|html))\b/g)) {
      const name = m[1];
      const there = [name, path.join("css", name), path.join("js", name)].some((f) => fs.existsSync(path.join(DIR, f)));
      if (!there) missing.push(`${file}: ${name}`);
    }
    // the folders and the engine file the film layer was merged from
    for (const m of src.matchAll(/(?:css|js)\/scenes\/(?![\w-]+\.(?:js|css)\b)|\bfilm-core\b(?!\.js)/g)) missing.push(`${file}: ${m[0]}`);
  }
  assert.deepEqual(missing, []);
});

const snippetOf = (p) => {
  const m = /<script>([\s\S]*?)<\/script>/i.exec(p.head);
  assert.ok(m, `${p.file}: an inline script in <head>`);
  return { code: m[1], index: m.index };
};

/** Runs the head snippet against a stand-in for the browser and reports the classes on <html>. */
const runSnippet = (code, { reduce = false, film = null } = {}) => {
  const classes = new Set();
  const timers = [];
  const ready = [];
  let clock = 0;
  const window = {
    matchMedia: (q) => ({ matches: /no-preference/.test(q) ? !reduce : reduce }),
    IntersectionObserver: function () {},
    ResizeObserver: function () {},
    performance: { getEntriesByType: () => [{ type: "navigate" }] },
    location: { hash: "" },
    scrollY: 0,
    sessionStorage: { getItem: () => null, setItem: () => {} },
    setTimeout: (fn, ms) => timers.push({ fn, at: clock + ms, id: timers.length + 1 }) && timers.length,
    clearTimeout: (id) => { const t = timers.find((t) => t.id === id); if (t) t.fn = null; },
    document: {
      documentElement: { classList: { add: (...c) => c.forEach((x) => classes.add(x)), remove: (...c) => c.forEach((x) => classes.delete(x)), contains: (c) => classes.has(c) } },
      addEventListener: (type, fn) => type === "DOMContentLoaded" && ready.push(fn),
    },
  };
  window.window = window;
  const context = vm.createContext(window);
  vm.runInContext(code, context);
  const advance = (ms) => {
    const until = clock + ms;
    for (;;) {
      const next = timers.filter((t) => t.fn && t.at <= until).sort((a, b) => a.at - b.at)[0];
      if (!next) break;
      clock = next.at;
      const fn = next.fn;
      next.fn = null;
      fn();
    }
    clock = until;
  };
  return {
    classes,
    parsed: () => ready.splice(0).forEach((fn) => fn()),
    filmArrives: () => { window.Film = film; },
    advance,
  };
};

test("the head snippet: the same on both pages, before the style sheets, motion only without a reduced-motion preference", () => {
  const en = snippetOf(EN);
  const it = snippetOf(IT);
  assert.equal(en.code, it.code, "the same snippet in both languages");
  for (const p of HOME) {
    const { code, index } = snippetOf(p);
    assert.ok(index < p.head.search(/<link\b[^>]*rel="stylesheet"/i), `${p.file}: before the style sheets`);
    assert.match(code, /matchMedia\(\s*'\(prefers-reduced-motion: no-preference\)'\s*\)\.matches/, `${p.file}: asks for no-preference`);
  }
  const reduced = runSnippet(en.code, { reduce: true });
  assert.ok(!reduced.classes.has("motion"), "no motion for a visitor who asked for reduced motion");
  assert.ok(!reduced.classes.has("overture"), "and no title card");
  const moving = runSnippet(en.code);
  assert.ok(moving.classes.has("motion"), "motion without a preference");
});

test("the head snippet's failsafe withdraws motion when js/film.js does not arrive, and keeps it when it does", () => {
  const { code } = snippetOf(EN);
  // the script never arrives: motion is withdrawn a few seconds after the parse
  const lost = runSnippet(code);
  lost.parsed();
  lost.advance(5000);
  assert.ok(!lost.classes.has("motion"), "motion withdrawn without js/film.js");
  assert.ok(!lost.classes.has("overture"), "and the title card with it");
  // the parse itself never ends: withdrawn all the same
  const stuck = runSnippet(code);
  stuck.advance(20000);
  assert.ok(!stuck.classes.has("motion"), "motion withdrawn when the page never finishes parsing");
  // the script arrives and opens the film: motion stays
  const fine = runSnippet(code, { film: { opened: true } });
  fine.filmArrives();
  fine.parsed();
  fine.advance(20000);
  assert.ok(fine.classes.has("motion"), "motion kept once js/film.js has opened the film");
  // and js/film.js is what says so
  assert.match(FILM_JS, /window\.Film\s*=/, "js/film.js sets window.Film");
  assert.match(FILM_JS, /Film\.opened\s*=\s*true/, "js/film.js sets Film.opened");
});

// ---------------------------------------------------------------------------
// The film layer: the style sheets
// ---------------------------------------------------------------------------

/** A declaration that hides, moves or animates something. */
const MOVES = ([prop, value]) => {
  if (/^(?:transform|translate|scale|rotate|clip-path|offset-path|animation|animation-name|transition|transition-property)$/.test(prop)) return !/^none$/i.test(value);
  if (prop === "opacity") return !/^1(?:\.0*)?$/.test(value);
  if (prop === "visibility") return /^(?:hidden|collapse)$/i.test(value);
  if (prop === "display") return /^none$/i.test(value);
  return false;
};
// Markup that exists only for the film, kept out of the still page with display: none; css/film.css shows it
// again under .motion. Nothing here moves.
const FILM_ONLY = [".pool-window", ".tbl-ghost", ".chiusure .pan-card", ".lnd-ghost", ".lnd-num", ".finale-shot", ".booking-ring", ".credits-roll", ".credits-mark"];
// Pieces js/film.js makes, kept off paper
const OFF_PAPER = [".figures .odo", ".figures .fig-slate"];

test("every rule of css/film.css that hides, moves or animates sits under .motion, inside a no-preference block", () => {
  assert.ok(FILM.rules.length > 300, `${FILM.rules.length} rules parsed`);
  assert.ok(Object.keys(FILM.keyframes).length >= 5, `${Object.keys(FILM.keyframes).length} keyframes parsed`);
  const wrong = [];
  for (const r of FILM.rules) {
    const moving = declsOf(r.decls).filter(MOVES);
    if (!moving.length) continue;
    const onlyHides = moving.every(([k, v]) => k === "display" && v === "none");
    for (const s of fullSelectors(r)) {
      if (onlyHides && !r.at.length && FILM_ONLY.includes(s)) continue;
      if (onlyHides && r.at.length === 1 && /^@media print$/i.test(r.at[0]) && OFF_PAPER.includes(s)) continue;
      if (!MOTION.test(s) || !underMotion(r)) wrong.push(`${r.at.join(" ")} ${s} { ${moving.map((d) => d.join(": ")).join("; ")} }`.trim());
    }
  }
  assert.deepEqual(wrong, []);
  // the film-only markup is shown again by the film layer, and only there
  for (const s of FILM_ONLY) {
    const shown = FILM.rules.some((r) => underMotion(r) && r.selectors.some((x) => MOTION.test(x) && x.includes(s.split(" ").pop())) && declsOf(r.decls).some(([k, v]) => k === "display" && v !== "none"));
    assert.ok(shown, `${s} is shown under .motion`);
  }
  // every keyframe is used, and only from a rule under .motion with no preference
  for (const name of Object.keys(FILM.keyframes)) {
    const users = [...STILL.rules, ...FILM.rules].filter((r) => declsOf(r.decls).some(([k, v]) => /^animation(?:-name)?$/.test(k) && new RegExp(`(?:^|[\\s,])${name}(?:$|[\\s,])`).test(v)));
    assert.ok(users.length > 0, `@keyframes ${name} is used`);
    for (const r of users) for (const s of fullSelectors(r)) assert.ok(MOTION.test(s) && underMotion(r), `${s} uses @keyframes ${name}`);
  }
});

test("css/style.css is the still page: no rule names .motion, and reduced motion stops every animation", () => {
  const named = STILL.rules.flatMap((r) => fullSelectors(r)).filter((s) => /\.motion\b/.test(s));
  assert.deepEqual(named, [], "css/style.css names no .motion");
  // what moves in the still page is the chooser opening and the colour of links, under no-preference
  for (const r of STILL.rules) {
    const moving = declsOf(r.decls).filter(MOVES).filter(([k]) => /^(?:animation|animation-name|transition|transition-property)$/.test(k));
    if (moving.length) assert.ok(underMotion(r), `${r.selectors.join(", ")}: ${moving.map((d) => d.join(": ")).join("; ")}`);
  }
  const stop = STILL.rules.find((r) => r.at.some((a) => /prefers-reduced-motion:\s*reduce/i.test(a)) && r.selectors.includes("*"));
  assert.ok(stop, "a reduced-motion block for every element");
  assert.match(stop.decls, /animation\s*:\s*none\s*!important/);
  assert.match(stop.decls, /transition\s*:\s*none\s*!important/);
  assert.match(stop.decls, /scroll-behavior\s*:\s*auto\s*!important/);
});

test("native scrolling: no scroll-snap, no smooth scrolling, no listener that could hold the wheel or a touch", () => {
  for (const [file, css] of [["css/style.css", STILL], ["css/film.css", FILM]]) {
    for (const r of css.rules) {
      for (const [k, v] of declsOf(r.decls)) {
        assert.ok(!/^scroll-snap/.test(k), `${file}: ${r.selectors.join(", ")} { ${k} }`);
        assert.ok(!(k === "scroll-behavior" && /smooth/.test(v)), `${file}: ${r.selectors.join(", ")} { scroll-behavior: smooth }`);
        assert.ok(!(k === "overscroll-behavior" && /none/.test(v) && /^(?:html|body|:root)\b/.test(r.selectors.join(""))), `${file}: overscroll held on the page`);
      }
    }
  }
  for (const [file, js] of [["js/main.js", MAIN_JS], ["js/film.js", FILM_JS]]) {
    assert.doesNotMatch(js, /preventDefault\s*\(/, `${file}: no preventDefault`);
    assert.doesNotMatch(js, /['"](?:touchmove|mousewheel|DOMMouseScroll)['"]/, `${file}: no touchmove or old wheel listener`);
    assert.doesNotMatch(js, /\bon(?:wheel|touchmove|touchstart|scroll)\s*=/, `${file}: no wheel, touch or scroll handler property`);
    assert.doesNotMatch(js, /behavior:\s*'smooth'/, `${file}: no smooth scrolling`);
    // a listener for the wheel or a touch may only listen: passive, so it can never hold the scroll
    for (const m of js.matchAll(/addEventListener\(\s*(\w+|'[^']+')[^;]*/g)) {
      const type = m[1];
      if (!/wheel|touch/.test(type) && type !== "e") continue;
      if (type === "e") {
        const list = /for\s*\(const e of \[([^\]]*)\]\)\s*$/.exec(js.slice(Math.max(0, m.index - 120), m.index));
        if (!list || !/wheel|touch/.test(list[1])) continue;
      }
      assert.match(m[0], /passive:\s*true/, `${file}: ${m[0].slice(0, 120)}`);
    }
  }
});

// ---------------------------------------------------------------------------
// Pause, the two languages, hosts
// ---------------------------------------------------------------------------

test("the Pause controls exist and are named in both languages", () => {
  const controls = (p) => tags(p.source, "button").filter((b) => /\bclass="film-(?:play|pause)"/.test(b));
  const en = controls(EN);
  const it = controls(IT);
  assert.deepEqual(en.map((b) => attr(b, "class")), ["film-play", "film-pause"], "index.html: Pause on the film and for the whole page");
  assert.deepEqual(it.map((b) => attr(b, "class")), en.map((b) => attr(b, "class")), "it.html: the same");
  const NAMES = ["data-pause", "data-play", "data-pause-label", "data-play-label", "data-pause-photo", "data-play-photo"];
  for (const [p, list] of [[EN, en], [IT, it]]) {
    for (const b of list) {
      assert.equal(attr(b, "type"), "button", `${p.file}: a real button`);
      for (const n of NAMES) assert.ok((attr(b, n) || "").trim().length > 0, `${p.file}: ${attr(b, "class")} ${n}`);
      assert.equal(attr(b, "aria-label"), attr(b, "data-pause-label"), `${p.file}: ${attr(b, "class")} is named before the script runs`);
      // the visible word is part of the name, for every state
      for (const [word, ...labels] of [["data-pause", "data-pause-label", "data-pause-photo"], ["data-play", "data-play-label", "data-play-photo"]]) {
        for (const l of labels) assert.ok(attr(b, l).toLowerCase().includes(attr(b, word).toLowerCase()), `${p.file}: "${attr(b, word)}" in "${attr(b, l)}"`);
      }
    }
  }
  assert.equal(textOf(/<button\b[^>]*class="film-play"[^>]*>([\s\S]*?)<\/button>/.exec(IT.source)[1]), "Pausa", "the Italian button is in Italian");
  for (const n of NAMES) assert.notEqual(attr(en[0], n), attr(it[0], n), `${n} is translated`);
  // js/film.js names them from these attributes
  assert.match(FILM_JS, /\.film-play, \.film-pause/, "js/film.js finds both controls");
  for (const k of ["playPhoto", "playLabel", "pausePhoto", "pauseLabel"]) assert.match(FILM_JS, new RegExp(`\\.${k}\\b`), `js/film.js reads ${k}`);
});

// attributes whose values are words, and so differ between the languages
const WORDED = /^data-(?:(?:pause|play)(?:-label|-photo)?|chapters)$/;
const structure = (p) => {
  const body = (/<body\b[^>]*>([\s\S]*)<\/body>/i.exec(p.source) || [])[1] || "";
  const all = tags(body, "[a-z][a-z0-9-]*");
  return {
    ids: all.map((t) => attr(t, "id")).filter((v) => v !== null),
    data: all.flatMap((t) => [...t.matchAll(/\s(data-[a-z-]+)(?:="([^"]*)")?/g)].map((m) => (WORDED.test(m[1]) ? m[1] : `${m[1]}=${m[2] ?? ""}`))),
    pictures: tags(p.source, "img").map((t) => attr(t, "src")),
    // the language links (EN, IT) name their language and are the same in both pages
    links: tags(body, "a").map((t) => (attr(t, "hreflang") && /^(?:index|it)\.html$/.test(attr(t, "href")) ? `${attr(t, "hreflang")}: ${attr(t, "href")}` : attr(t, "href"))),
  };
};
/** A link target with the language taken out: the hotel's pages by host and language, the rest as it is. */
const target = (href, lang) => {
  if (href === (lang === "en" ? "index.html" : "it.html")) return "this page";
  if (href === (lang === "en" ? "it.html" : "index.html")) return "the other page";
  const booking = /^https:\/\/www\.blastnessbooking\.com\/reservations\/index\.html\?lingua_int=(eng|ita)(&.*)$/.exec(href);
  if (booking) {
    assert.equal(booking[1], lang === "en" ? "eng" : "ita", `booking in ${lang}: ${href}`);
    return `booking${booking[2]}`;
  }
  const hotel = /^https:\/\/www\.borgosanto\.com\/(en|it)(\/.*)?$/.exec(href);
  if (hotel) {
    assert.equal(hotel[1], lang, `the hotel's page in ${lang}: ${href}`);
    return `borgosanto.com/${hotel[2] ? hotel[2].split("/").length - 1 : 0}`;
  }
  return href;
};

test("English and Italian have the same ids, data attributes, pictures and link targets in the same order", () => {
  const en = structure(EN);
  const it = structure(IT);
  assert.ok(en.ids.length >= 15, `${en.ids.length} ids`);
  assert.deepEqual(it.ids, en.ids, "ids");
  assert.deepEqual(it.data, en.data, "data attributes");
  assert.deepEqual(it.pictures, en.pictures, "pictures");
  assert.equal(it.links.length, en.links.length, "as many links");
  assert.deepEqual(it.links.map((h) => target(h, "it")), en.links.map((h) => target(h, "en")), "link targets");
  // the houses link to the same house in both languages
  const house = (h) => (/\/(beatrice|caterina|diana|eleonora|franca|gina|isabella|jenner|luna|maria|ortensia|patrizia)$/.exec(h) || [])[1] || null;
  assert.deepEqual(it.links.map(house), en.links.map(house), "the same house");
  // the pictures that the film layer draws larger carry their larger sources in both languages alike
  const larger = (p) => tags(p.source, "img").filter((t) => attr(t, "data-panel-srcset")).map((t) => attr(t, "data-panel-srcset"));
  assert.deepEqual(larger(IT), larger(EN), "larger sources for the film layer");
});

test("each of the twelve house names carries its own photograph for the print beside the pointer", () => {
  for (const p of [EN, IT]) {
    const rows = [...p.source.matchAll(/<li\b([^>]*)>\s*<a\b[^>]*href="https:\/\/www\.borgosanto\.com\/[^"]*\/([a-z]+)"/g)]
      .filter((m) => /^(beatrice|caterina|diana|eleonora|franca|gina|isabella|jenner|luna|maria|ortensia|patrizia)$/.test(m[2]));
    assert.equal(rows.length, 12, `${p.file}: twelve house rows`);
    const prints = rows.map((m) => (/\sdata-print="([^"]+)"/.exec(m[1]) || [])[1]);
    for (const [i, path] of prints.entries()) {
      assert.match(path || "", /^\/storage\/1447\/(top|gallery)\/[\w.-]+\.jpg$/, `${p.file}: ${rows[i][2]} names a photograph on the hotel's server`);
      assert.match(rows[i][1], /\sdata-print-at="\d+% \d+%"/, `${p.file}: ${rows[i][2]} says which part the mat shows`);
    }
    assert.equal(new Set(prints).size, 12, `${p.file}: twelve different photographs`);
  }
});

test("every data attribute of the markup is read by the page's scripts or style sheets", () => {
  const code = [CSS, FILM_CSS, MAIN_JS, FILM_JS].join("\n");
  const names = new Set(HOME.flatMap((p) => [...p.source.matchAll(/\s(data-[a-z-]+)(?=[\s=>])/g)].map((m) => m[1])));
  const camel = (n) => n.slice(5).replace(/-([a-z])/g, (_, c) => c.toUpperCase());
  // read as [data-x] in a selector, or as dataset.x (or through a name the script gives an element's dataset)
  const aliases = ["dataset", ...[...code.matchAll(/\b(?:const|let)\s+(\w+)\s*=\s*[\w.]+\.dataset\b/g)].map((m) => m[1])];
  const unread = [...names].filter((n) => !code.includes(n) && !aliases.some((a) => new RegExp(`\\b${a}\\.${camel(n)}\\b`).test(code)));
  assert.deepEqual(unread, []);
});

// The hosts the page names, from the page as it is: the hotel's CDN for every picture, the film and the
// wordmark; the hotel's own site and its booking engine for links; and a map that a visitor may open.
const LOADED_FROM = ["cdn.blastness.biz"];
const LINKED = ["cdn.blastness.biz", "www.blastnessbooking.com", "www.borgosanto.com", "www.google.com"];

test("the page names no host except the hotel's own (and the map a visitor may open)", () => {
  for (const p of PAGES) {
    const loaded = [
      ...tags(p.source, "img").flatMap((t) => [attr(t, "src"), ...(attr(t, "srcset") || "").split(",").map((c) => c.trim().split(/\s+/)[0])]),
      ...tags(p.source, "link").map((t) => attr(t, "href")),
      ...tags(p.source, "script").map((t) => attr(t, "src")),
      ...tags(p.source, "source").map((t) => attr(t, "src")),
    ].filter((u) => u && /^(?:https?:)?\/\//.test(u));
    for (const u of loaded) assert.ok(LOADED_FROM.includes(new URL(u, "https://x/").host), `${p.file}: loads from ${u}`);
    const named = [...p.raw.matchAll(/(?:https?:)?\/\/([a-z0-9.-]+\.[a-z]{2,})/gi)].map((m) => m[1].toLowerCase());
    for (const h of named) assert.ok(LINKED.includes(h), `${p.file}: names ${h}`);
    const maps = tags(p.source, "a").filter((t) => /www\.google\.com/.test(attr(t, "href") || ""));
    for (const a of maps) assert.match(attr(a, "href"), /^https:\/\/www\.google\.com\/maps\/search\/\?api=1&query=/, `${p.file}: the map is a link only`);
  }
  for (const [file, src] of [["css/style.css", CSS], ["css/film.css", FILM_CSS], ["js/main.js", MAIN_JS], ["js/film.js", FILM_JS]]) {
    // the SVG namespace in a data URL is a name, not a host the page asks
    const named = [...src.replace(/xmlns='http:\/\/www\.w3\.org\/2000\/svg'/g, "").matchAll(/(?:https?:)?\/\/([a-z0-9.-]+\.[a-z]{2,})/gi)].map((m) => m[1].toLowerCase());
    for (const h of named) assert.ok(LOADED_FROM.includes(h), `${file}: names ${h}`);
    assert.doesNotMatch(src, /@import|\bfetch\(|XMLHttpRequest|sendBeacon|new WebSocket|EventSource/, `${file}: asks no server`);
  }
});

test("the larger sources of the film layer continue the picture's own srcset and never ask past the original", () => {
  for (const p of HOME) {
    for (const img of tags(p.source, "img").filter((t) => attr(t, "data-panel-srcset"))) {
      const widths = (s) => s.trim().split(/,\s+/).map((c) => c.trim().split(/\s+/)).map(([url, w]) => ({ url, w: parseInt(w, 10) }));
      const own = widths(attr(img, "srcset"));
      const more = widths(attr(img, "data-panel-srcset"));
      const file = (u) => u.replace(/^.*\/storage\//, "");
      const max = Math.max(...own.map((c) => c.w));
      for (const c of more) {
        assert.equal(file(c.url), file(own[0].url), `${p.file}: the same photograph`);
        assert.equal(Number((/w=(\d+)/.exec(c.url) || [])[1]), c.w, `${p.file}: asks the width it names`);
        assert.ok(c.w > max, `${p.file}: ${c.w}w is larger than the srcset's ${max}w`);
        const orig = Number((/\/(\d{3,4})-?[^/]*$/.exec(c.url) || [])[1] || Infinity);
        assert.ok(c.w <= orig, `${p.file}: ${file(c.url)} not asked wider than its ${orig} px original`);
      }
    }
  }
});
