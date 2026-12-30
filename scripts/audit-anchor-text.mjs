import fs from 'node:fs';
import path from 'node:path';

function walkHtml(dir, acc = []) {
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    if (fs.statSync(p).isDirectory()) walkHtml(p, acc);
    else if (name.endsWith('.html')) acc.push(p);
  }
  return acc;
}

function decode(text) {
  return text
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

const mismatches = new Map();
const perPageDupes = [];

for (const file of walkHtml('dist')) {
  const rel = path.relative('dist', file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');
  const onPage = new Map();

  for (const m of html.matchAll(/<a\s+([^>]*?)>([\s\S]*?)<\/a>/gi)) {
    const attrs = m[1];
    const hrefMatch = attrs.match(/\bhref\s*=\s*"([^"]*)"/i);
    if (!hrefMatch) continue;
    const href = hrefMatch[1];
    const text = decode(m[2].replace(/<[^>]+>/g, ' '));
    if (!text) continue;
    const key = text.toLowerCase();

    if (!onPage.has(key)) onPage.set(key, []);
    onPage.get(key).push(href);

    if (!mismatches.has(key)) mismatches.set(key, new Map());
    const hrefMap = mismatches.get(key);
    if (!hrefMap.has(href)) hrefMap.set(href, new Set());
    hrefMap.get(href).add(rel);
  }

  const dupes = [...onPage.entries()].filter(([, hrefs]) => hrefs.length > 1);
  if (dupes.length) {
    perPageDupes.push({ rel, dupes: dupes.map(([t, h]) => ({ text: t, count: h.length, hrefs: [...new Set(h)] })) });
  }
}

console.log('=== Same anchor text -> different URLs (site-wide) ===');
for (const [text, hrefMap] of [...mismatches.entries()].filter(([, m]) => m.size > 1).sort((a, b) => b[1].size - a[1].size)) {
  console.log(`\n"${text}" -> ${hrefMap.size} targets:`);
  for (const [href, files] of hrefMap) {
    console.log(`  ${href} (${files.size} pages)`);
  }
}

console.log('\n=== Per-page repeated anchor text (2+ on same page) ===');
for (const { rel, dupes } of perPageDupes.sort((a, b) => b.dupes.length - a.dupes.length).slice(0, 25)) {
  console.log(`\n${rel}`);
  for (const d of dupes.slice(0, 15)) {
    console.log(`  "${d.text}" x${d.count} -> ${d.hrefs.join(', ')}`);
  }
}