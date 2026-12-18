// What is published, and the rules it must keep. Used by tests/publish.test.mjs (on the repository)
// and by tools/publish/build.sh (on the assembled folder).
// node tools/publish/check.mjs [root]   prints the problems and exits 1 if there are any.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname, resolve, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

// The only paths a visitor may reach.
export const PUBLIC = ['index.html', 'site', 'print/90-days'];
// The front page links to these seven and to nothing else: the five parts, and the Italian dashboard and plan.
export const FRONT_LINKS = ['site/home/', 'site/home-still/', 'site/home/brand.html', 'site/dashboard/', 'site/dashboard/it.html', 'print/90-days/the-next-90-days.pdf', 'print/90-days/i-prossimi-90-giorni.pdf'];

const walk = (p) => (statSync(p).isDirectory() ? readdirSync(p).filter((n) => n !== '.DS_Store').flatMap((n) => walk(join(p, n))) : [p]);
export const publicFiles = (root) => PUBLIC.map((p) => join(root, p)).filter(existsSync).flatMap(walk);
const isPublic = (root, file) => { const r = relative(root, file).split(sep).join('/'); return PUBLIC.some((p) => r === p || r.startsWith(p + '/')); };

export function problems(root) {
  root = resolve(root);
  const out = [];
  for (const p of PUBLIC) if (!existsSync(join(root, p))) out.push(`missing: ${p}`);
  const files = publicFiles(root);
  for (const file of files) {
    const rel = relative(root, file);
    if (!/\.(html|css)$/.test(file)) continue;
    const src = readFileSync(file, 'utf8');
    if (file.endsWith('.html') && !/<meta\s+name="robots"\s+content="noindex/.test(src)) out.push(`${rel}: no noindex`);
    const refs = file.endsWith('.html')
      ? [...src.matchAll(/\s(?:href|src|poster)="([^"]*)"/g)].map((m) => m[1])
      : [...src.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)].map((m) => m[1]);
    for (const ref of refs) {
      if (!ref || /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(ref)) continue;      // another site, data:, mailto:, an anchor
      if (ref.startsWith('/')) { out.push(`${rel}: ${ref} starts at the server's root`); continue; }
      let target = resolve(dirname(file), decodeURIComponent(ref.split(/[?#]/)[0]));
      if (existsSync(target) && statSync(target).isDirectory()) target = join(target, 'index.html');
      if (!existsSync(target)) out.push(`${rel}: ${ref} leads nowhere`);
      else if (!isPublic(root, target)) out.push(`${rel}: ${ref} leaves what is published`);
    }
  }
  const front = join(root, 'index.html');
  if (existsSync(front)) {
    const hrefs = [...readFileSync(front, 'utf8').matchAll(/<a\b[^>]*\shref="([^"]*)"/g)].map((m) => m[1]);
    if (JSON.stringify(hrefs) !== JSON.stringify(FRONT_LINKS)) out.push(`index.html: links are ${JSON.stringify(hrefs)}, expected ${JSON.stringify(FRONT_LINKS)}`);
  }
  return out;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = process.argv[2] || join(dirname(fileURLToPath(import.meta.url)), '..', '..');
  const found = problems(root);
  for (const p of found) console.error(p);
  console.log(found.length ? `${found.length} problems` : `ok: ${publicFiles(resolve(root)).length} files may be read online`);
  process.exit(found.length ? 1 : 0);
}
