/*
 * What goes online. The project's GitHub Pages site is built from this repository, so three things
 * must hold: only the front page, site/ and print/90-days/ are served (_config.yml leaves the rest
 * out); every served page asks search engines to stay away; and no served page links to something
 * that is not served. The front page links to exactly seven things: the five parts, and the Italian version of the dashboard and of the plan.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { problems, publicFiles, PUBLIC, FRONT_LINKS } from "../tools/publish/check.mjs";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

test("what is served keeps its rules: noindex on every page, no link that leaves it, seven links on the front page", () => {
  assert.deepEqual(problems(ROOT), []);
  assert.ok(publicFiles(ROOT).length >= 30, "the pages are there");
});

test("every top-level entry is either served on purpose or left out in _config.yml", () => {
  const config = readFileSync(path.join(ROOT, "_config.yml"), "utf8");
  const excluded = [...config.slice(config.indexOf("exclude:")).matchAll(/^\s+-\s+(\S+)\s*$/gm)].map((m) => m[1]);
  assert.ok(excluded.length >= 5, "an exclude list");
  const served = new Set(PUBLIC.map((p) => p.split("/")[0]));
  // Jekyll itself skips entries that start with a dot or an underscore, and node_modules
  const entries = readdirSync(ROOT).filter((n) => !/^[._]/.test(n) && n !== "node_modules");
  const loose = entries.filter((n) => !served.has(n) && !excluded.includes(n));
  assert.deepEqual(loose, [], "entries that would go online without anyone deciding so");
  for (const n of excluded) assert.ok(!served.has(n), `${n} is both served and excluded`);
  // print/ is served only for the 90-day page
  assert.deepEqual(readdirSync(path.join(ROOT, "print")).filter((n) => !n.startsWith(".")), ["90-days"]);
  assert.ok(!existsSync(path.join(ROOT, ".nojekyll")), "with .nojekyll the whole repository would be served");
  assert.ok(!existsSync(path.join(ROOT, ".github", "workflows", "pages.yml")), "one way of publishing only");
});

test("the front page: seven links, the concept note, the author, no address of any other site", () => {
  const html = readFileSync(path.join(ROOT, "index.html"), "utf8");
  const hrefs = [...html.matchAll(/<a\b[^>]*\shref="([^"]*)"/g)].map((m) => m[1]);
  assert.deepEqual(hrefs, FRONT_LINKS);
  assert.match(html, /<meta name="robots" content="noindex, nofollow">/);
  assert.match(html.replace(/<[^>]+>/g, ""), /A concept study, not the official website of Borgo Santo\./);
  assert.match(html, /Bettina Ballin/);
  assert.doesNotMatch(html.replace(/xmlns="http:\/\/www\.w3\.org\/2000\/svg"/g, ""), /https?:\/\/|mailto:|@[a-z0-9-]+\.[a-z]{2,}/i, "no outside address, no e-mail");
});
