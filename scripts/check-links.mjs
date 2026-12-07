#!/usr/bin/env node
// Checks every internal href/src in dist/ resolves to a built file. Run after `npm run build`.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = 'dist';
const BASE = '/anishansu-personal-website';

const files = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith('.html')) files.push(p);
  }
};
if (!existsSync(DIST)) {
  console.error('dist/ not found. Run `npm run build` first.');
  process.exit(1);
}
walk(DIST);

const broken = [];
for (const file of files) {
  const html = readFileSync(file, 'utf8');
  for (const [, ref] of html.matchAll(/\s(?:href|src)="([^"#?]+)[^"]*"/g)) {
    if (/^(https?:|mailto:|data:|\/\/)/.test(ref)) continue;
    if (!ref.startsWith('/')) continue;
    if (!ref.startsWith(BASE)) {
      broken.push(`${relative(DIST, file)}: ${ref} (missing base path)`);
      continue;
    }
    const target = join(DIST, ref.slice(BASE.length));
    const ok = existsSync(target) && (statSync(target).isFile() || existsSync(join(target, 'index.html')));
    if (!ok) broken.push(`${relative(DIST, file)}: ${ref}`);
  }
}

if (broken.length) {
  console.error(`Broken internal links (${broken.length}):\n  ${broken.join('\n  ')}`);
  process.exit(1);
}
console.log(`Checked ${files.length} pages: no broken internal links.`);
