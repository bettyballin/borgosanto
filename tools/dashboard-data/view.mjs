/*
 * Prints what the dashboard's model makes of the made-up records, so that anyone designing or checking the
 * screen can read the real figures and sentences.
 *   node tools/dashboard-data/view.mjs            the whole view
 *   node tools/dashboard-data/view.mjs month      one part (a path with dots: twoWeeks.houses.0)
 *   node tools/dashboard-data/view.mjs --keys     the parts and what kind of thing each is
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const { buildView } = await import(path.join(root, 'site/dashboard/js/model.js'));
const data = JSON.parse(readFileSync(path.join(root, 'site/dashboard/data/portfolio.json'), 'utf8'));
const view = buildView(data);
const arg = process.argv[2];
if (arg === '--keys') {
  for (const [k, v] of Object.entries(view)) console.log(k.padEnd(18), Array.isArray(v) ? `list of ${v.length}` : v && typeof v === 'object' ? `{ ${Object.keys(v).join(', ')} }` : JSON.stringify(v));
} else {
  let at = view;
  for (const step of (arg ? arg.split('.') : [])) at = at == null ? undefined : at[step];
  console.log(JSON.stringify(at, null, 1));
}
