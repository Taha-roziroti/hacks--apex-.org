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
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .trim();
}

const byKey = new Map();
const perFile = new Map();

for (const file of walkHtml('dist')) {
  const rel = path.relative('dist', file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');
  const local = [];
  for (const m of html.matchAll(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi)) {
    const level = m[1];
    const text = decode(m[2].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '));
    if (!text) continue;
    local.push(`${level}:${text}`);
    const key = `${level}:${text.toLowerCase()}`;
    if (!byKey.has(key)) byKey.set(key, []);
    byKey.get(key).push(rel);
  }
  perFile.set(rel, local);
}

console.log('=== Duplicate headings across different HTML files ===');
for (const [key, files] of [...byKey.entries()].filter(([, f]) => f.length > 1).sort((a, b) => b[1].length - a[1].length)) {
  console.log(key, '->', [...new Set(files)].join(', '));
}

console.log('\n=== Duplicate headings within same file ===');
for (const [rel, headings] of perFile) {
  const seen = new Set();
  const dups = [];
  for (const h of headings) {
    const k = h.toLowerCase();
    if (seen.has(k)) dups.push(h);
    seen.add(k);
  }
  if (dups.length) console.log(rel, '->', [...new Set(dups)].join(' | '));
}